// Pascaproses: AO, bayangan kontak, riwayat untuk SSR, kabut, berkas cahaya, bloom, tone mapping, dan color grading. Setiap efek bisa dimatikan sendiri.
import * as THREE from 'three';
import { Pass } from './pass.js';
import { SKY_GLSL } from './atmosphere.js';
const RECON = `uniform sampler2D tDepth;uniform mat4 uInvP;vec3 vp(vec2 u){float d=texture2D(tDepth,u).r;vec4 p=uInvP*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
const AO = `${RECON}uniform vec2 uTexel;uniform float uProj;varying vec2 vUv;
void main(){float d=texture2D(tDepth,vUv).r;if(d>=1.){gl_FragColor=vec4(1.,1.,0.,1.);return;}vec3 p=vp(vUv);vec3 r1=vp(vUv+vec2(uTexel.x,0.))-p,r2=p-vp(vUv-vec2(uTexel.x,0.)),u1=vp(vUv+vec2(0.,uTexel.y))-p,u2=p-vp(vUv-vec2(0.,uTexel.y));vec3 n=normalize(cross(abs(r1.z)<abs(r2.z)?r1:r2,abs(u1.z)<abs(u2.z)?u1:u2));
float R=1.5,sr=clamp(R*uProj/-p.z,.004,.16),a=ign(gl_FragCoord.xy)*6.2832,o=0.;const int N=12;for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),t=a+float(i)*2.39996;vec2 q=vUv+vec2(cos(t),sin(t)*uTexel.y/uTexel.x)*sr*f;vec3 v=vp(q)-p;float l=dot(v,v);o+=max(0.,dot(v,n)-.02-(-p.z)*.0012)/(l+.05)*smoothstep(R*R,R*R*.3,l);}
gl_FragColor=vec4(clamp(1.-o*2.1/float(N),0.,1.),-p.z,0.,1.);}`;
const BLUR = `uniform sampler2D tA;uniform vec2 uTexel;varying vec2 vUv;void main(){vec2 c=texture2D(tA,vUv).rg;float s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 q=texture2D(tA,vUv+(vec2(x,y)+.5)*uTexel).rg;float k=max(0.,1.-abs(q.g-c.g)/(.12+c.g*.03))+.001;s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`;
// Bayangan kontak: sinar pendek ke arah matahari. Hanya menggelapkan bagian yang menurut peta bayangan masih terkena matahari, sebesar porsi cahaya langsungnya.
const CONTACT = `${RECON}uniform vec2 uTexel;uniform mat4 uP,uCamW,uShM;uniform vec3 uSunV;uniform float uSunE,uSkyE,uLen;varying vec2 vUv;
#ifdef PCF
uniform highp sampler2DShadow tSh;float lit(vec3 c){return texture(tSh,c);}
#else
uniform highp sampler2D tSh;float lit(vec3 c){return step(c.z,textureLod(tSh,c.xy,0.).r);}
#endif
void main(){float d=texture2D(tDepth,vUv).r;gl_FragColor=vec4(1.,1e4,0.,1.);if(d>=1.)return;vec3 p=vp(vUv);float Z=-p.z;gl_FragColor.g=Z;
vec3 r1=vp(vUv+vec2(uTexel.x,0.))-p,r2=p-vp(vUv-vec2(uTexel.x,0.)),u1=vp(vUv+vec2(0.,uTexel.y))-p,u2=p-vp(vUv-vec2(0.,uTexel.y));vec3 n=normalize(cross(abs(r1.z)<abs(r2.z)?r1:r2,abs(u1.z)<abs(u2.z)?u1:u2));
float nl=dot(n,uSunV),fade=1.-smoothstep(35.,60.,Z);if(nl<.03||fade<=0.)return;
vec4 s=uShM*uCamW*vec4(p+n*.12,1.);s.xyz/=s.w;s.z-=.0004;if(all(greaterThan(s.xy,vec2(0.)))&&all(lessThan(s.xy,vec2(1.)))&&lit(s.xyz)<.5)return;
float L=uLen*(1.+Z*.04),j=ign(gl_FragCoord.xy),o=0.;p+=n*(.004+Z*.0012);const int N=16;for(int i=0;i<N;i++){float f=(float(i)+j)/float(N);f*=f;vec3 q=p+uSunV*(L*f+.004);vec4 c=uP*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float e=vp(u).z-q.z;if(e>.004+Z*.0015&&e<.3+Z*.01+L*f*.5){o=1.-f*f;break;}}
gl_FragColor.r=1.-o*fade*uSunE*nl/(uSunE*nl+uSkyE)*smoothstep(.03,.12,nl);}`;
const HIST = `uniform sampler2D tC,tDepth;uniform mat4 uInvP;varying vec2 vUv;void main(){float d=texture2D(tDepth,vUv).r;vec4 p=uInvP*vec4(vUv*2.-1.,d*2.-1.,1.);gl_FragColor=vec4(clamp(texture2D(tC,vUv).rgb,0.,20.),d>=1.?6e4:min(-p.z/p.w,6e4));}`;
const DOWN = `uniform sampler2D t;uniform vec2 uTexel;uniform float uFirst;varying vec2 vUv;void main(){vec3 a=texture2D(t,vUv).rgb*4.,m;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.);m=texture2D(t,vUv+o*uTexel).rgb;a+=uFirst>0.?min(m,vec3(24.)):m;}a/=8.;if(uFirst>0.){a=min(a,vec3(24.));float l=max(a.r,max(a.g,a.b));a*=smoothstep(.9,2.4,l);}gl_FragColor=vec4(a,1.);}`;
const UP = `uniform sampler2D t;uniform vec2 uTexel;varying vec2 vUv;void main(){vec3 a=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.);a+=texture2D(t,vUv+o*uTexel).rgb*2.;}a+=texture2D(t,vUv+vec2(2.,0.)*uTexel).rgb+texture2D(t,vUv-vec2(2.,0.)*uTexel).rgb+texture2D(t,vUv+vec2(0.,2.)*uTexel).rgb+texture2D(t,vUv-vec2(0.,2.)*uTexel).rgb;gl_FragColor=vec4(a/12.,1.);}`;
const SHAFT = `uniform sampler2D tC,tDepth;uniform vec3 uSunS;varying vec2 vUv;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec2 d=(uSunS.xy-vUv)*.9/20.,p=vUv+d*ign(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.;for(int i=0;i<20;i++){if(texture2D(tDepth,p).r>=1.)s+=min(texture2D(tC,p).rgb,vec3(3.))*w*smoothstep(.75,.0,distance(p,uSunS.xy));p+=d;w*=.955;}gl_FragColor=vec4(s/20.*uSunS.z,1.);}`;
const FINAL = `${RECON}${SKY_GLSL}uniform sampler2D tC,tAO,tCt,tB,tS;uniform mat4 uCamW;uniform vec3 uCam,uTint;uniform float uAO,uContact,uBloom,uShaft,uFog,uFogFall,uExposure,uTone,uSat,uCon,uGrade,uTime;varying vec2 vUv;
vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
void main(){vec3 c=texture2D(tC,vUv).rgb;float d=texture2D(tDepth,vUv).r;
if(d<1.){vec3 v=vp(vUv);if(uContact>0.)c*=mix(1.,texture2D(tCt,vUv).r,uContact*(1.-smoothstep(2.5,5.,max(c.r,max(c.g,c.b)))));if(uAO>0.){float a=mix(1.,texture2D(tAO,vUv).r,uAO);c*=mix(vec3(a),vec3(1.),smoothstep(.6,2.5,max(c.r,max(c.g,c.b)))*.7);}
if(uFog>0.){vec3 w=(uCamW*vec4(v,0.)).xyz;float L=length(w);w/=L;float k=uFogFall,o=uFog*exp(-k*max(uCam.y,0.))*(abs(w.y)>1e-4?(1.-exp(-min(k*w.y*L,40.)))/(k*w.y):L);c=mix(skyBase(normalize(vec3(w.x,max(w.y,.015),w.z))),c,exp(-max(o,0.)));}}
if(uShaft>0.)c+=texture2D(tS,vUv).rgb*uShaft;if(uBloom>0.)c+=texture2D(tB,vUv).rgb*uBloom;c*=uExposure;
if(uGrade>0.)c*=mix(vec3(1.),uTint,uGrade);c=uTone>.5?aces(c*1.35):clamp(c,0.,1.);
c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
if(uGrade>0.){float l=dot(c,vec3(.2126,.7152,.0722));vec3 g=mix(vec3(l),c,uSat);g=mix(g,g*g*(3.-2.*g),(uCon-1.)*3.);vec2 q=vUv-.5;g*=1.-dot(q,q)*.42;c=mix(c,g,uGrade);}
gl_FragColor=vec4(c+(ign(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.014,1.);}`;
export class Pipeline {
  constructor(renderer, atmosphere) {
    this.r = renderer; this.atm = atmosphere; this.on = { ao: true, contact: true, ssr: true, fog: true, bloom: true, shafts: true, tonemap: true, grading: true }; this.surface = null; this.contactLength = .45; this.amount = { ao: 1, contact: 1, bloom: .16, fog: 1 }; this.samples = 4; const val = v => ({ value: v }), V2 = () => val(new THREE.Vector2());
    this.depth = val(null); this.color = val(null); this.invP = val(new THREE.Matrix4());
    this.ao = new Pass(AO, { tDepth: this.depth, uInvP: this.invP, uTexel: V2(), uProj: val(1) }); this.blur = new Pass(BLUR, { tA: val(null), uTexel: V2() });
    this.contact = new Pass(CONTACT, { tDepth: this.depth, uInvP: this.invP, uTexel: V2(), uP: val(null), uCamW: val(null), uShM: val(null), uSunV: val(new THREE.Vector3()), uSunE: val(0), uSkyE: val(1), uLen: val(.45), tSh: val(null) }); this.hist = new Pass(HIST, { tC: this.color, tDepth: this.depth, uInvP: this.invP });
    this.down = new Pass(DOWN, { t: val(null), uTexel: V2(), uFirst: val(0) }); this.up = new Pass(UP, { t: val(null), uTexel: V2() }, { blending: THREE.AdditiveBlending, transparent: true });
    this.shaft = new Pass(SHAFT, { tC: this.color, tDepth: this.depth, uSunS: val(new THREE.Vector3()) }); const a = atmosphere.u;
    this.final = new Pass(FINAL, { tDepth: this.depth, tC: this.color, uInvP: this.invP, tAO: val(null), tCt: val(null), uContact: val(0), tB: val(null), tS: val(null), uCamW: val(null), uCam: val(null), uTint: val(new THREE.Vector3(1, 1, 1)), uAO: val(1), uBloom: val(.1), uShaft: val(0), uFog: val(0), uFogFall: val(.03), uExposure: val(1), uTone: val(1), uSat: val(1), uCon: val(1), uGrade: val(1), uTime: val(0), uZen: a.uZen, uHor: a.uHor, uGlow: a.uGlow, uSunDir: a.uSunDir });
  }
  resize(w, h) {
    this.dispose(); w = Math.max(8, w | 0); h = Math.max(8, h | 0); this.w = w; this.h = h; const o = { type: THREE.HalfFloatType, depthBuffer: false }, T = (k, x = {}) => new THREE.WebGLRenderTarget(Math.max(1, w / k | 0), Math.max(1, h / k | 0), { ...o, ...x });
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.aoA = T(2); this.aoB = T(2); this.ctA = T(2); this.ctB = T(2); this.hs = T(2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.lost(); this.sh = T(4); this.bl = [2, 4, 8, 16, 32, 64].map(k => T(k)); this.color.value = this.main.texture; this.depth.value = this.main.depthTexture;
    this.final.u.tAO.value = this.aoB.texture; this.final.u.tCt.value = this.ctB.texture; this.final.u.tB.value = this.bl[0].texture; this.final.u.tS.value = this.sh.texture;
  }
  dispose() { this.main?.depthTexture.dispose(); for (const t of [this.main, this.aoA, this.aoB, this.ctA, this.ctB, this.hs, this.sh, ...(this.bl ?? [])]) t?.dispose(); }
  /** Riwayat SSR tidak berlaku lagi: ukuran, suasana, atau adegan berganti. */
  lost() { if (this.surface) this.surface.uSsrOn.value = 0; }
  drawContact(cam, p) {
    const r = this.r, sun = this.atm.sun, sh = sun.shadow, u = this.contact.u, lum = c => c[0] * .2126 + c[1] * .7152 + c[2] * .0722, pcf = r.shadowMap.type === THREE.PCFShadowMap; if (!sun.castShadow || !sh.map?.depthTexture || p.sunPower <= 0) return false;
    if (this.contact.m.defines.PCF !== (pcf ? 1 : undefined)) { this.contact.m.defines = pcf ? { PCF: 1 } : {}; this.contact.m.needsUpdate = true; }
    u.uTexel.value.set(1 / this.ctA.width, 1 / this.ctA.height); u.uP.value = cam.projectionMatrix; u.uCamW.value = cam.matrixWorld; u.uShM.value = sh.matrix; u.tSh.value = sh.map.depthTexture; u.uSunV.value.copy(this.atm.u.uSunDir.value).transformDirection(cam.matrixWorldInverse); u.uSunE.value = lum(p.sunColor) * p.sunPower; u.uSkyE.value = Math.PI * p.env * (lum(p.zenith) + lum(p.horizon)) / 2; u.uLen.value = this.contactLength;
    this.contact.render(r, this.ctA); this.blur.u.tA.value = this.ctA.texture; this.blur.u.uTexel.value.copy(u.uTexel.value); this.blur.render(r, this.ctB); return true;
  }
  render(scene, cam, time) {
    const r = this.r, p = this.atm.state, u = this.final.u, on = this.on; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); this.stats = { calls: r.info.render.calls, triangles: r.info.render.triangles }; this.invP.value.copy(cam.projectionMatrixInverse);
    if (on.ao) { this.ao.u.uTexel.value.set(1 / this.aoA.width, 1 / this.aoA.height); this.ao.u.uProj.value = cam.projectionMatrix.elements[0] * .5; this.ao.render(r, this.aoA); this.blur.u.tA.value = this.aoA.texture; this.blur.u.uTexel.value.copy(this.ao.u.uTexel.value); this.blur.render(r, this.aoB); }
    const ct = on.contact && this.drawContact(cam, p), sf = this.surface; if (sf) { if (on.ssr) { this.hist.render(r, this.hs); sf.uSsr.value = this.hs.texture; sf.uSsrV.value.copy(cam.matrixWorldInverse); sf.uSsrP.value.copy(cam.projectionMatrix); sf.uSsrOn.value = 1; } else sf.uSsrOn.value = 0; }
    if (on.bloom) { let src = this.main; this.bl.forEach((t, i) => { this.down.u.t.value = src.texture; this.down.u.uTexel.value.set(1 / src.width, 1 / src.height); this.down.u.uFirst.value = i ? 0 : 1; this.down.render(r, t); src = t; }); for (let i = this.bl.length - 1; i > 0; i--) { this.up.u.t.value = this.bl[i].texture; this.up.u.uTexel.value.set(.5 / this.bl[i].width, .5 / this.bl[i].height); this.up.render(r, this.bl[i - 1]); } }
    const s = this.atm.u.uSunDir.value.clone().multiplyScalar(1000).add(cam.position).project(cam), front = this.atm.u.uSunDir.value.dot(cam.getWorldDirection(new THREE.Vector3())), sv = on.shafts && p.shafts > 0 && front > .15 ? Math.min(1, (front - .15) * 2.5) : 0;
    if (sv) { this.shaft.u.uSunS.value.set(s.x * .5 + .5, s.y * .5 + .5, sv); this.shaft.render(r, this.sh); }
    u.uAO.value = on.ao ? this.amount.ao : 0; u.uContact.value = ct ? this.amount.contact : 0; u.uBloom.value = on.bloom ? this.amount.bloom : 0; u.uShaft.value = sv ? p.shafts * .4 : 0; u.uFog.value = on.fog ? p.fog * this.amount.fog : 0; u.uFogFall.value = p.fogFall; u.uExposure.value = p.exposure; u.uTone.value = on.tonemap ? 1 : 0; u.uGrade.value = on.grading ? 1 : 0; u.uSat.value = p.saturation; u.uCon.value = p.contrast; u.uTint.value.set(...p.tint); u.uTime.value = time; u.uCamW.value = cam.matrixWorld; u.uCam.value = cam.position;
    this.final.render(r, null);
  }
}
