// Bayangan lembut (PCSS): tajam di dekat benda, melebar di kejauhan. Mengganti pembacaan BasicShadowMap milik three, jadi berlaku untuk semua material.
import * as THREE from 'three';
const PCSS = `
float swTap(sampler2D m,vec2 uv,vec2 sz,float z){vec2 p=uv*sz-.5,f=fract(p);ivec2 i=ivec2(floor(p)),h=ivec2(sz)-1,o=ivec2(0);vec4 s=step(vec4(z),vec4(texelFetch(m,clamp(i,o,h),0).r,texelFetch(m,clamp(i+ivec2(1,0),o,h),0).r,texelFetch(m,clamp(i+ivec2(0,1),o,h),0).r,texelFetch(m,clamp(i+ivec2(1,1),o,h),0).r));return mix(mix(s.x,s.y,f.x),mix(s.z,s.w,f.x),f.y);}
vec2 swDisk(int i,float n,float a){float t=float(i)*2.39996323+a;return vec2(cos(t),sin(t))*sqrt((float(i)+.5)/n);}
float swSoft(sampler2D m,vec2 sz,float inten,float bias,float rad,vec4 co){
vec3 c=co.xyz/co.w,dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
vec2 g=abs(det)>1e-14?clamp(vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det,-8.,8.):vec2(0.);
c.z+=bias;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;
float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,px=1./sz.x,r=rad*px;
if(rad<0.){float R=clamp(-rad*.08,px*1.5,px*14.),b=0.,n=0.;for(int i=0;i<13;i++){vec2 o=i<5?(i<1?vec2(0.):swDisk(i,5.,a)*px*2.2):swDisk(i-5,8.,a)*R;float d=textureLod(m,c.xy+o,0.).r,z=c.z+dot(o,g);if(d<z){b+=z-d;n++;}}if(n<.5)return 1.;r=clamp(-rad*b/n,px*1.9,px*14.);}
float s=0.;for(int i=0;i<12;i++){vec2 o=swDisk(i,12.,a)*r;s+=swTap(m,c.xy+o,sz,c.z+dot(o,g));}return mix(1.,s/12.,inten);}
`;
/** Dipanggil Stage sebelum material pertama dikompilasi. shadow.radius negatif = PCSS, positif = lembut merata. */
export function installSoftShadow() {
  const C = THREE.ShaderChunk, src = C.shadowmap_pars_fragment; if (src.includes('swSoft')) return true;
  // Fungsi terakhir adalah versi BasicShadowMap. Komentar GLSL dibuang di build three, jadi jangan dipakai sebagai penanda.
  const at = src.lastIndexOf('float getShadow('), body = src.indexOf('{', at); if (at < 0 || !src.slice(at, body).includes('sampler2D shadowMap') || src.indexOf('SHADOWMAP_TYPE_VSM') > at) { console.warn('Swastamita: shader bayangan three versi ini tidak dikenal, bayangan lembut dilewati.'); return false; }
  C.shadowmap_pars_fragment = src.slice(0, at) + PCSS + src.slice(at, body + 1) + '\nif(shadowRadius!=0.)return swSoft(shadowMap,shadowMapSize,shadowIntensity,shadowBias,shadowRadius,shadowCoord);' + src.slice(body + 1); return true;
}
