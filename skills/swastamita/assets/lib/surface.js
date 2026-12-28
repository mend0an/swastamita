// Tambalan MeshStandardMaterial: cat fasad, noda cuaca, permukaan basah, genangan, lampu jalan, dan jendela menyala.
import * as THREE from 'three';
import { PROJECT_PARS, PROJECT_COLOR, PROJECT_LIGHT } from './projector.js';
import { BAKE_PARS, BAKE_LIGHT } from './lightbake.js';
export function createSurfaceUniforms(noise, mirror) {
  return { uNoise: { value: noise }, uWet: { value: 0 }, uRain: { value: 0 }, uTime: { value: 0 }, uNight: { value: 0 }, uMirror: { value: mirror?.rt.texture ?? null }, uMirrorM: { value: mirror?.matrix ?? new THREE.Matrix4() }, uMirrorOn: { value: mirror ? 1 : 0 }, uLamp: { value: null }, uLampBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uLampColor: { value: new THREE.Color(1, .62, .3) }, uLampOn: { value: 1 },
    uSsr: { value: null }, uSsrV: { value: new THREE.Matrix4() }, uSsrP: { value: new THREE.Matrix4() }, uSsrOn: { value: 0 }, uSubOn: { value: 1 }, uRimOn: { value: 1 }, uRimSky: { value: new THREE.Vector3(.5, .5, .5) }, uShadowSpan: { value: 519 }, uParOn: { value: 1 }, uPjOn: { value: 1 },
    uBakeT: { value: null }, uBakeMin: { value: new THREE.Vector3() }, uBakeSize: { value: new THREE.Vector3(1, 1, 1) }, uBakeCell: { value: new THREE.Vector3(1, 1, 1) }, uBounce: { value: new THREE.Vector3() }, uBakeOn: { value: 0 }, uBakeFill: { value: .2 } };
}
/** Peta cahaya lampu dari atas: ratusan lampu jalan dengan biaya satu pembacaan tekstur. */
export function bakeLamps(u, lamps, { size = 1024, half = 420, radius = 11 } = {}) {
  const px = 2 * half / size, R = Math.ceil(radius / px), d = new Float32Array(size * size);
  for (const [x, z, k = 1] of lamps) { const cx = (x + half) / px, cy = (z + half) / px; for (let j = Math.max(0, cy - R | 0); j <= Math.min(size - 1, cy + R); j++) for (let i = Math.max(0, cx - R | 0); i <= Math.min(size - 1, cx + R); i++) { const q = Math.hypot(i + .5 - cx, j + .5 - cy) * px, f = Math.max(0, 1 - (q / radius) ** 2); d[j * size + i] += k * f * f / (1 + q * q * .09); } }
  const b = new Uint8Array(size * size * 4); for (let i = 0; i < d.length; i++) { b[i * 4] = Math.min(255, d[i] * 150); b[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(b, size, size); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; u.uLamp.value = t; u.uLampBox.value.set(-half, -half, 2 * half, 2 * half);
}
// Refleksi layar (SSR): sinar ditelusuri di gambar dan kedalaman bingkai sebelumnya, jadi memakai normal, kekasaran, dan warna logam yang benar.
const SSR = `uniform sampler2D uSsr;uniform mat4 uSsrV,uSsrP;uniform float uSsrOn;
vec4 swSsr(vec3 w,vec3 r,float rough,float lereng){vec3 o=(uSsrV*vec4(w,1.)).xyz,d=mat3(uSsrV)*r;float k=(1.-smoothstep(.45,.7,rough))*(1.-smoothstep(.1,.6,d.z));if(k<=0.||o.z>-.05)return vec4(0.);
vec2 sz=vec2(textureSize(uSsr,0));ivec2 hi=ivec2(sz)-1;float t0=0.,t=(.12-o.z*.006)*(1.+.24*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))),z=0.,b=0.;vec2 uv=vec2(0.);bool hit=false;
for(int i=0;i<30;i++){vec3 q=o+d*t;if(q.z>-.05)break;vec4 c=uSsrP*vec4(q,1.);uv=c.xy/c.w*.5+.5;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)break;float s=texelFetch(uSsr,min(ivec2(uv*sz),hi),0).a;z=-q.z-s;b=.01+s*.003+lereng*s*s/(o.z*o.z);if(z>b&&z<b+.3+(t-t0)*1.3){hit=true;break;}t0=t;t*=1.24;}
if(!hit)return vec4(0.);for(int i=0;i<5;i++){float m=(t0+t)*.5;vec3 q=o+d*m;vec4 c=uSsrP*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;float s=texelFetch(uSsr,min(ivec2(u*sz),hi),0).a,e=-q.z-s;if(e>b){t=m;uv=u;z=e;}else t0=m;}
if(z>b+.35-o.z*.02)return vec4(0.);vec2 e=smoothstep(vec2(0.),vec2(.1),uv)*smoothstep(vec2(0.),vec2(.1),1.-uv);k*=e.x*e.y*(1.-smoothstep(25.,60.,t));
return vec4(textureLod(uSsr,uv,clamp(log2(1.+rough*rough*sz.y*.8*t/(t-o.z)),0.,6.)).rgb,k);}`;
// Cahaya tembus (daun, kain, kulit) dan cahaya tepi. Pendekatan murah, bukan simulasi hamburan sungguhan.
const TEMBUS = (sub, rim) => `
{float nv=saturate(dot(geometryNormal,geometryViewDir));vec3 rl=uRimSky*(.6+.4*inverseTransformDirection(geometryNormal,viewMatrix).y)*.5;
#if NUM_DIR_LIGHTS>0
vec3 sl=directionalLights[0].direction,sc=directionalLights[0].color;float sh=1.;
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
if(receiveShadow)sh=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias-uSubThick/uShadowSpan,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
#endif
${sub ? 'float nl=dot(geometryNormal,sl),wr=max(0.,(nl+.5)/1.5)-max(nl,0.),bk=max(-nl,0.),vw=pow(saturate(dot(geometryViewDir,-normalize(sl+geometryNormal*.35))),4.);reflectedLight.directDiffuse+=sc*sh*uSubOn*uSub.a*uSub.rgb*diffuseColor.rgb*RECIPROCAL_PI*(.45*wr+.6*bk+1.4*vw);' : ''}
rl+=sc*sh*RECIPROCAL_PI*(.1+1.2*saturate(-dot(geometryViewDir,sl)));
#endif
${rim ? 'reflectedLight.directSpecular+=uRimOn*uRim*pow(1.-nv,3.2)*rl*mix(vec3(1.),diffuseColor.rgb,.5);' : ''}}`;
// Parallax occlusion mapping: sinar pandang ditelusuri di peta tinggi (alfa roughnessMap), jadi nat, kusen, dan relung punya kedalaman tanpa segitiga tambahan.
const PARALLAX = `
#ifdef USE_ROUGHNESSMAP
vec2 swUv=vRoughnessMapUv;{float jauh=1.-smoothstep(uPar.y*.6,uPar.y,length(vViewPosition));if(uParOn>0.&&jauh>0.){vec3 P1=dFdx(-vViewPosition),P2=dFdy(-vViewPosition),N=normalize(vNormal)*(gl_FrontFacing?1.:-1.),V=normalize(vViewPosition);vec2 a=dFdx(swUv),b=dFdy(swUv);vec3 c1=cross(P2,N),c2=cross(N,P1);float det=dot(P1,c1),nv=max(dot(N,V),.18);
if(abs(det)>1e-12){vec3 d=-(V-N*dot(N,V))/nv;vec2 geser=vec2(dot(c1*a.x+c2*b.x,d),dot(c1*a.y+c2*b.y,d))/det*uPar.x*jauh;swUv-=geser*(1.-uPar.z);float n=floor(mix(20.,8.,nv)),s=1./n,t=0.,h=1.,h0=1.;for(int i=0;i<20;i++){h0=h;h=textureGrad(roughnessMap,swUv+geser*t,a,b).a;if(1.-t<=h||t>=1.)break;t+=s;}
float e1=h-(1.-t),e0=(1.-t+s)-h0;t-=t>0.?s*clamp(e1/max(e1+e0,1e-4),0.,1.):0.;swUv+=geser*clamp(t,0.,1.);}}}
#define SW_GESER (swUv-vRoughnessMapUv)
#ifdef USE_MAP
vec2 swMapUv=vMapUv+SW_GESER;
#define vMapUv swMapUv
#endif
#ifdef USE_NORMALMAP
vec2 swNorUv=vNormalMapUv+SW_GESER;
#define vNormalMapUv swNorUv
#endif
#ifdef USE_EMISSIVEMAP
vec2 swEmUv=vEmissiveMapUv+SW_GESER;
#define vEmissiveMapUv swEmUv
#endif
#define vRoughnessMapUv swUv
#endif
`, ASLI = '#ifdef USE_NORMALMAP\n#undef vNormalMapUv\n#endif\n#include <normal_fragment_begin>\n#if defined(USE_NORMALMAP)&&defined(USE_ROUGHNESSMAP)\n#define vNormalMapUv swNorUv\n#endif\n';
/** kind: 'plain' | 'facade' | 'ground' | 'water' | 'polished' (marmer mengilap, selalu memantul) */
export function patchSurface(material, u, kind = 'plain', { subsurface = 0, subsurfaceColor = [1, .85, .6], thickness = .5, rim = 0, parallax = 0, parallaxFar = 45, parallaxBase = 1, projector = null } = {}) {
  const tembus = subsurface > 0 || rim > 0, own = { uSub: { value: new THREE.Vector4(...subsurfaceColor, subsurface) }, uSubThick: { value: thickness }, uRim: { value: rim }, uPar: { value: new THREE.Vector3(parallax, parallaxFar, parallaxBase) } }; if (parallax) material.userData.parallax = own.uPar; if (tembus) material.userData.tembus = own;
  const facade = kind === 'facade', water = kind === 'water', polished = kind === 'polished', ground = kind === 'ground' || water || polished;
  material.onBeforeCompile = s => {
    Object.assign(s.uniforms, u, own, projector ? projector.u : {});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec4 vTint;attribute vec4 aTint;').replace('#include <project_vertex>', `#include <project_vertex>
vec4 sw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nsw=instanceMatrix*sw;\n#endif\nvW=(modelMatrix*sw).xyz;${material.userData.noTint ? 'vTint=vec4(1.,1.,1.,0.);' : 'vTint=aTint;'}`);
    let f = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vW;varying vec4 vTint;uniform sampler2D uNoise,uMirror,uLamp;uniform float uWet,uRain,uTime,uNight,uMirrorOn,uLampOn;uniform mat4 uMirrorM;uniform vec4 uLampBox;uniform vec3 uLampColor;
float sPud=0.;vec2 sRip=vec2(0.);
vec2 ripple(vec2 p,float t){vec2 o=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(1.6+float(i)*.9)+float(i)*7.3,c=floor(q);vec3 h=fract(sin(vec3(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3)),dot(c,vec2(419.2,371.9))))*43758.5);vec2 d=fract(q)-.3-.4*h.xy;float a=fract(t*(.9+h.z*.5)+h.z),l=length(d),w=sin((l-a*.42)*46.)*smoothstep(.09,.0,abs(l-a*.42))*(1.-a);o+=d/max(l,.001)*w;}return o;}`);
    f = f.replace('#include <common>', `#include <common>\n${SSR}\n${BAKE_PARS}${parallax ? 'uniform vec3 uPar;uniform float uParOn;' : ''}${projector ? PROJECT_PARS : ''}${tembus ? '\nuniform vec4 uSub;uniform float uSubThick,uRim,uSubOn,uRimOn,uShadowSpan;uniform vec3 uRimSky;' : ''}`);
    if (tembus) f = f.replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>' + TEMBUS(subsurface > 0, rim > 0));
    f = f.replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
${BAKE_LIGHT}
float lereng=min(fwidth(vViewPosition.z)*3.,1.);if(uSsrOn>0.&&material.roughness<.7${ground ? '&&uMirrorOn<.5' : ''}){vec4 sr=swSsr(vW,inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix),material.roughness,lereng);radiance=mix(radiance,sr.rgb,sr.a);}`);
    f = f.replace('#include <map_fragment>', `#include <map_fragment>
vec3 bn=texture2D(uNoise,vW.xz*.011).rgb;
${facade ? `vec4 mk=texture2D(roughnessMap,vRoughnessMapUv);diffuseColor.rgb*=mix(vec3(1.),vTint.rgb,mk.r);
float st=texture2D(uNoise,vec2((vW.x+vW.z*1.3)*.17,vW.y*.02)).g,lo=texture2D(uNoise,vec2(vW.x+vW.z,vW.y)*.045).r;
diffuseColor.rgb*=1.-.34*smoothstep(.5,.72,st)*(1.-mk.b);diffuseColor.rgb*=mix(vec3(.6,.59,.54),vec3(1.),smoothstep(-.1,1.5,vW.y+(lo-.5)*2.2));diffuseColor.rgb*=.86+lo*.26;` : water ? '' : 'diffuseColor.rgb*=vTint.rgb*(.8+bn.r*.4);'}
${projector ? PROJECT_COLOR : ''}
${ground && !water && !polished ? 'float pn=bn.r*.62+texture2D(uNoise,vW.xz*.047).g*.38;sPud=smoothstep(.555,.585,pn+uWet*.1-.05)*smoothstep(.12,.5,uWet);diffuseColor.rgb*=mix(1.,.5,uWet*(.75+.25*sPud));' : ''}${water ? 'sPud=1.;' : ''}`);
    f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
${polished ? 'roughnessFactor=.36+roughnessFactor*.25;' : ground ? 'roughnessFactor=mix(mix(roughnessFactor,.38+roughnessFactor*.2,uWet),.035,sPud);' : 'roughnessFactor*=mix(1.,.72,uWet);'}`);
    if (ground) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
sRip=uRain>0.?ripple(vW.xz,uTime)*uRain*.22:vec2(0.);${water ? 'sRip+=(texture2D(uNoise,vW.xz*.05+uTime*.006).rg-.5)*.1+(texture2D(uNoise,vW.xz*.13-uTime*.011).gr-.5)*.09;' : 'sRip+=(texture2D(uNoise,vW.xz*.09+uTime*.01).rg-.5)*.012;'}
normal=normalize(mix(normal,nonPerturbedNormal,sPud*.96)+mat3(viewMatrix)*vec3(sRip.x,0.,sRip.y)*sPud);`);
    f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{vec3 wn=inverseTransformDirection(nonPerturbedNormal,viewMatrix);vec2 lu=(vW.xz+wn.xz*1.1-uLampBox.xy)/uLampBox.zw;float lm=uLampOn>0.&&all(greaterThan(lu,vec2(0.)))&&all(lessThan(lu,vec2(1.)))?texture2D(uLamp,lu).r:0.;
totalEmissiveRadiance+=diffuseColor.rgb*uLampColor*lm*uNight*uLampOn*1.9*(wn.y>.5?1.:.85*exp(-pow(max(0.,vW.y-3.)/3.6,2.)));
${facade ? 'vec2 iu=fract(vRoughnessMapUv);float la=fract(vTint.a+dot(floor(vRoughnessMapUv),vec2(.3717,.6131))),on=step(1.-uNight*.62,la);float room=.35+.65*texture2D(uNoise,iu*vec2(.35,.22)+la*9.).r;room*=smoothstep(1.05,.35,iu.y)*.75+.25;totalEmissiveRadiance+=mk.b*on*uNight*mix(vec3(1.,.5,.17),vec3(1.,.7,.38),fract(la*17.))*(.7+fract(la*7.)*.9)*room;' : ''}}`);
    if (ground) f = f.replace('#include <aomap_fragment>', `#include <aomap_fragment>
if(uMirrorOn>0.){vec4 mp=uMirrorM*vec4(vW.x,0.,vW.z,1.);vec3 vn=inverseTransformDirection(normal,viewMatrix);vec2 mu=mp.xy/mp.w+vn.xz*vec2(.05,.09);float w=${polished ? '.9' : 'max(sPud,uWet*.62)'},b=mix(${polished ? '1.8' : '3.2'},${water ? '.6' : '0.'},sPud),nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
vec3 rf=vec3(0.);for(int i=0;i<4;i++)rf+=texture2D(uMirror,mu+vec2(0.,(float(i)-1.5)*.02*(1.-sPud)),b).rgb*.25;
reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,min(rf,vec3(6.))*(.025+.975*pow(1.-nv,mix(4.2,5.,sPud)))*mix(.55,1.,sPud),w);}`);
    if (projector) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + PROJECT_LIGHT);
    if (parallax) f = f.replace('#include <map_fragment>', PARALLAX + '#include <map_fragment>').replace('#include <normal_fragment_begin>', ASLI);
    s.fragmentShader = f;
  };
  material.customProgramCacheKey = () => `swastamita-${kind}-${!!material.userData.noTint}-${subsurface > 0}-${rim > 0}-${parallax > 0}-${!!projector}`; return material;
}
