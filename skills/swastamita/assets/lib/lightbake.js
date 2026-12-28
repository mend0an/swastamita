// Light baking: seberapa banyak langit yang terlihat dan pantulan matahari dari tanah, dipanggang sekali ke tekstur 3D.
// Tidak butuh UV kedua, dan benda bergerak ikut menerimanya. Ini cahaya langit plus satu pantulan perkiraan, bukan path tracing.
import * as THREE from 'three';
import { Pass } from './pass.js';
const RUANG = 'uniform vec3 uMin,uSize;uniform float uLayer;varying vec2 vUv;';
const LANGIT = `${RUANG}uniform highp sampler2D tD;uniform mat4 uM;uniform vec3 uDir;uniform float uBias,uW;void main(){vec4 c=uM*vec4(uMin+vec3(vUv.x,uLayer,vUv.y)*uSize,1.);vec3 q=c.xyz*.5+.5;float v=any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q.xy,vec2(1.)))?1.:step(q.z-uBias,textureLod(tD,q.xy,0.).r);gl_FragColor=vec4(uDir*v,v)*uW;}`;
const JADI = `${RUANG}uniform highp sampler3D tA;uniform highp sampler2D tD;uniform mat4 uM;uniform float uBias,uBlur;
void main(){vec3 p=vec3(vUv,uLayer),px=1./vec3(textureSize(tA,0));vec4 a=texture(tA,p);if(a.a<.004){vec4 s=vec4(0.);float n=0.;for(int i=0;i<6;i++){vec3 o=vec3(0.);o[i/2]=i%2==0?1.:-1.;vec4 t=texture(tA,p+o*px);if(t.a>=.004){s+=t;n++;}}if(n>0.)a=s/n;}
vec4 c=uM*vec4(uMin+vec3(vUv.x,uLayer,vUv.y)*uSize,1.);vec3 q=c.xyz*.5+.5;float l=0.;for(int i=0;i<16;i++){float t=float(i)*2.39996;l+=step(q.z-uBias,textureLod(tD,q.xy+vec2(cos(t),sin(t))*sqrt((float(i)+.5)/16.)*uBlur,0.).r);}gl_FragColor=vec4(a.x,a.z,l/16.,a.a);}`;
export class LightBake {
  /** min/max: kotak dunia yang dipanggang. cell: ukuran sel [x, y, z] meter. fill: cahaya terkecil di tempat tertutup, pengganti pantulan berulang; besarkan bila atapnya kain. hide: benda bergerak yang tidak ikut menghalangi. show: benda yang dipaksa tampil. */
  constructor(stage, { min, max, cell = [4, 2, 4], directions = 48, depth = 1024, fill = .2, hide = [], show = [] }) {
    const u = this.u = stage.uniforms, S = max.map((v, i) => v - min[i]), n = S.map((v, i) => Math.max(2, Math.round(v / cell[i]))), V = a => ({ value: new THREE.Vector3(...a) }), W = v => ({ value: v }); if (n[0] * n[1] * n[2] > 4e6) throw Error('LightBake: sel terlalu banyak, besarkan cell'); this.stage = stage; this.hide = hide; this.show = show; this.n = n; this.i = 0; this.done = false;
    this.dirs = Array.from({ length: directions }, (_, i) => { const y = (i + .5) / directions, r = Math.sqrt(1 - y * y), a = i * 2.39996323; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); }).sort((a, b) => Math.sin(a.x * 97 + a.z * 31) - Math.sin(b.x * 97 + b.z * 31));
    const T = () => { const t = new THREE.WebGL3DRenderTarget(n[0], n[2], n[1], { type: THREE.HalfFloatType, depthBuffer: false }); t.texture.minFilter = t.texture.magFilter = THREE.LinearFilter; return t; }; this.acc = T(); this.out = T();
    this.rt = new THREE.WebGLRenderTarget(depth, depth, { depthTexture: new THREE.DepthTexture(depth, depth, THREE.UnsignedIntType) }); this.R = Math.hypot(...S) / 2; this.c = new THREE.Vector3(...min).add(new THREE.Vector3(...S).multiplyScalar(.5)); this.far = this.R * 2 + 400; this.texel = this.R * 2 / depth; this.cam = new THREE.OrthographicCamera(-this.R, this.R, this.R, -this.R, 1, this.far);
    const m = W(new THREE.Matrix4()), bias = W(0), dasar = { uMin: V(min), uSize: V(S), uLayer: W(0), tD: W(this.rt.depthTexture), uM: m, uBias: bias }; this.m = m.value; this.bias = bias;
    this.sky = new Pass(LANGIT, { ...dasar, uDir: V([0, 1, 0]), uW: W(1 / directions) }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, transparent: true }); this.final = new Pass(JADI, { ...dasar, tA: W(this.acc.texture), uBlur: W(5 / (this.R * 2)) });
    u.uBakeFill.value = fill; u.uBakeMin.value.set(...min); u.uBakeSize.value.set(...S); u.uBakeCell.value.set(S[0] / n[0], S[1] / n[1], S[2] / n[2]);
  }
  dalam(dir) { // kedalaman scene dilihat dari satu arah, memakai material asli supaya cutout dan geometri yang dilipat di shader ikut benar
    const { renderer: r, scene } = this.stage, c = this.cam, u = this.u, simpan = ['uBakeOn', 'uSsrOn', 'uMirrorOn'].map(k => [k, u[k].value]); c.position.copy(this.c).addScaledVector(dir, this.R + 300); c.up.set(0, Math.abs(dir.y) > .99 ? 0 : 1, Math.abs(dir.y) > .99 ? 1 : 0); c.lookAt(this.c); c.updateMatrixWorld(); c.updateProjectionMatrix(); this.m.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); this.bias.value = (.3 + Math.min(3, this.texel * .7 * Math.sqrt(1 - dir.y ** 2) / dir.y)) / this.far;
    const was = [...this.hide.map(o => [o, o.visible, false]), ...this.show.map(o => [o, o.visible, true])], old = r.getRenderTarget(); for (const [k] of simpan) u[k].value = 0; for (const [o, , v] of was) o.visible = v; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); for (const [o, v] of was) o.visible = v; for (const [k, v] of simpan) u[k].value = v; r.setRenderTarget(old);
  }
  lapis(pass, target) { const r = this.stage.renderer, a = r.autoClear, old = r.getRenderTarget(); r.autoClear = false; for (let y = 0; y < this.n[1]; y++) { pass.u.uLayer.value = (y + .5) / this.n[1]; r.setRenderTarget(target, y); r.render(pass.s, this.cam); } r.setRenderTarget(old); r.autoClear = a; }
  /** Memanggang semuanya sekarang. Panggil setelah shader siap, sebelum bingkai pertama. */
  bake() { this.restart(); while (!this.done) this.step(); }
  /** Memanggang ulang bertahap: panggil step() sekali per bingkai. Hasil lama tetap dipakai sampai selesai. */
  restart() { this.i = 0; this.done = false; }
  step() { if (this.done) return; const d = this.dirs[this.i], m = this.sky.m; this.dalam(d); this.sky.u.uDir.value.copy(d); m.blending = this.i ? THREE.CustomBlending : THREE.NoBlending; this.lapis(this.sky, this.acc); if (++this.i === this.dirs.length) { this.done = this.ready = true; this.sun(); } }
  /** Pantulan matahari untuk suasana sekarang: satu gambar kedalaman, jadi murah saat suasana berganti. */
  sun() { if (!this.ready) return; if (!this.done) return this.warna(); const d = this.stage.atmosphere.u.uSunDir.value.clone(); d.y = Math.max(d.y, .05); this.dalam(d.normalize()); this.lapis(this.final, this.out); this.u.uBakeT.value = this.out.texture; this.warna(); if (!this.off) this.u.uBakeOn.value = 1; }
  warna(albedo = [.5, .46, .4]) { const p = this.stage.atmosphere.state, k = p.sunPower * Math.max(0, this.stage.atmosphere.u.uSunDir.value.y); this.u.uBounce.value.set(...p.sunColor.map((v, i) => v * k * (this.albedo ?? albedo)[i])); }
}
export const BAKE_PARS = 'uniform highp sampler3D uBakeT;uniform vec3 uBakeMin,uBakeSize,uBakeCell,uBounce;uniform float uBakeOn,uBakeFill;';
/** irradiance dan radiance sudah berisi cahaya langit penuh; di sini dikurangi sesuai langit yang benar-benar terlihat, lalu ditambah pantulan tanah. */
export const BAKE_LIGHT = `if(uBakeOn>0.){vec3 wn=inverseTransformDirection(geometryNormal,viewMatrix),gn=inverseTransformDirection(nonPerturbedNormal,viewMatrix),q=(vW+gn*uBakeCell*.9-uBakeMin)/uBakeSize,e=min(q,1.-q);if(q.y<1.&&min(e.x,e.z)>0.){vec4 b=texture(uBakeT,vec3(q.x,q.z,max(q.y,.0)));float k=smoothstep(0.,.08,min(e.x,e.z))*smoothstep(0.,.12,1.-q.y),r=clamp((b.a*(.25+.25*wn.y)+.5*dot(wn.xz,b.xy)+.05)/(.3+.25*wn.y),0.,1.15);r=mix(1.,uBakeFill+(1.-uBakeFill)*r,k);irradiance=irradiance*r+uBounce*b.z*k*(.5-.42*wn.y);radiance*=mix(.3,1.,min(r,1.));}}`;
