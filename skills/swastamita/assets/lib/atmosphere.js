// Langit, matahari, cahaya lingkungan, dan kabut dari satu fungsi yang sama, jadi warnanya selalu nyambung.
import * as THREE from 'three';
import { Pass } from './pass.js';
const v3 = (...a) => new THREE.Vector3(...a);
/** Warna linear. sun: [azimut dari utara searah jarum jam, tinggi] dalam derajat. */
export const PRESETS = {
  pagi: { sun: [82, 34], sunColor: [1, .84, .64], sunPower: 4.2, zenith: [.1, .24, .58], horizon: [.62, .73, .86], glow: [.8, .6, .36], cover: .5, cloudLit: [1.25, 1.2, 1.12], cloudDark: [.5, .57, .68], fog: .0009, fogFall: .03, wet: 0, rain: 0, night: 0, exposure: 1.02, tint: [1.01, 1, .98], saturation: 1.06, contrast: 1.05, stars: 0, shafts: .25, env: .85 },
  senja: { sun: [246, 11], sunColor: [1, .56, .26], sunPower: 5.2, zenith: [.13, .18, .4], horizon: [1.02, .53, .3], glow: [1.9, .78, .24], cover: .52, cloudLit: [1.7, .82, .42], cloudDark: [.3, .24, .34], fog: .0021, fogFall: .035, wet: .55, rain: 0, night: .55, exposure: .82, tint: [1.03, 1, .97], saturation: 1.05, contrast: 1.06, stars: 0, shafts: .8, env: .8 },
  malam: { sun: [130, 48], sunColor: [.5, .64, 1], sunPower: .5, zenith: [.009, .015, .042], horizon: [.075, .066, .085], glow: [.02, .025, .04], cover: .4, cloudLit: [.05, .052, .075], cloudDark: [.012, .014, .024], fog: .0026, fogFall: .04, wet: .6, rain: 0, night: 1, exposure: 1.5, tint: [1.01, 1, 1.01], saturation: 1, contrast: 1.04, stars: 1, shafts: 0, env: 1.1 },
  hujan: { sun: [235, 40], sunColor: [.8, .88, 1], sunPower: .45, zenith: [.2, .235, .29], horizon: [.36, .4, .45], glow: [.05, .05, .05], cover: .95, cloudLit: [.44, .48, .54], cloudDark: [.17, .2, .25], fog: .0058, fogFall: .018, wet: 1, rain: 1, night: .85, exposure: 1.05, tint: [.98, 1, 1.02], saturation: .92, contrast: 1.08, stars: 0, shafts: 0, env: 1 },
};
export const SKY_GLSL = `uniform vec3 uZen,uHor,uGlow,uSunDir;
vec3 skyBase(vec3 d){float h=max(d.y,0.),s=max(dot(d,uSunDir),0.);vec3 c=mix(uHor,uZen,1.-exp(-h*4.2));return c+uGlow*(pow(s,5.)*.32*exp(-h*2.6)+pow(s,48.)*.45);}`;
const BAKE = `${SKY_GLSL}uniform sampler2D uNoise;uniform vec3 uLit,uDark;uniform float uCover;varying vec2 vUv;
float f(vec2 p){float s=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){s+=a*texture2D(uNoise,p).r;p=r*p*2.03+.17;a*=.5;}return s/.97;}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.1415927;vec3 d=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 c=skyBase(d);
if(d.y>0.){vec2 p=d.xz/(d.y+.16)*.085;float e=mix(.66,.3,uCover),n=f(p),k=smoothstep(e,e+.2,n);float l=clamp((n-f(p+uSunDir.xz*.028))*4.5+.5,0.,1.);
vec3 cl=mix(uDark,uLit,l*(1.-k*.45));cl+=uGlow*pow(max(dot(d,uSunDir),0.),12.)*(1.-k)*.6;c=mix(c,cl,k*smoothstep(.0,.2,d.y)*.94);}
else c=mix(c,uHor*.22,smoothstep(0.,-.06,d.y));gl_FragColor=vec4(c,1.);}`;
export class Atmosphere {
  constructor(renderer, scene, { noise, shadowSize = 2048, shadowRange = 95, radius = 1800 } = {}) {
    this.r = renderer; this.scene = scene; this.range = shadowRange; this.state = {};
    this.u = { uZen: { value: v3() }, uHor: { value: v3() }, uGlow: { value: v3() }, uSunDir: { value: v3(0, 1, 0) }, uNoise: { value: noise }, uLit: { value: v3() }, uDark: { value: v3() }, uCover: { value: .5 } };
    this.rt = new THREE.WebGLRenderTarget(2048, 1024, { type: THREE.HalfFloatType, depthBuffer: false }); this.rt.texture.mapping = THREE.EquirectangularReflectionMapping; this.rt.texture.wrapS = THREE.RepeatWrapping;
    this.bake = new Pass(BAKE, this.u); this.pmrem = new THREE.PMREMGenerator(renderer);
    this.du = { uSky: { value: this.rt.texture }, uSunDir: this.u.uSunDir, uDisk: { value: v3() }, uStars: { value: 0 }, uTime: { value: 0 } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 16), new THREE.ShaderMaterial({ uniforms: this.du, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: `uniform sampler2D uSky;uniform vec3 uSunDir,uDisk;uniform float uStars,uTime;varying vec3 vD;
void main(){vec3 d=normalize(vD);vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5);vec3 c=texture2D(uSky,u).rgb;float s=dot(d,uSunDir);c+=uDisk*smoothstep(.99985,.99995,s);
if(uStars>0.&&d.y>0.){vec3 q=d*170.,i=floor(q);float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);c+=uStars*step(.9965,h)*smoothstep(.5,.0,length(fract(q)-.5))*(.5+.5*sin(uTime*2.+h*900.))*smoothstep(.02,.3,d.y)*.5;}gl_FragColor=vec4(c,1.);}` }));
    this.dome.frustumCulled = false; this.dome.renderOrder = -10; this.dome.matrixAutoUpdate = false; scene.add(this.dome);
    this.sun = new THREE.DirectionalLight(0xffffff, 1); this.sun.castShadow = true; scene.add(this.sun, this.sun.target);
    const s = this.sun.shadow; s.mapSize.set(shadowSize, shadowSize); s.camera.left = s.camera.bottom = -shadowRange; s.camera.right = s.camera.top = shadowRange; s.camera.near = 1; s.camera.far = 520; s.bias = -.0004; s.normalBias = .09; s.radius = 2.4; s.autoUpdate = false;
    this.last = v3(1e9, 0, 0); this.softness = .03; this.soft = false;
  }
  set(p) {
    this.state = p; const u = this.u, [az, el] = p.sun.map(THREE.MathUtils.degToRad); u.uZen.value.set(...p.zenith); u.uHor.value.set(...p.horizon); u.uGlow.value.set(...p.glow); u.uLit.value.set(...p.cloudLit); u.uDark.value.set(...p.cloudDark); u.uCover.value = p.cover;
    u.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); this.sun.color.setRGB(...p.sunColor); this.sun.intensity = p.sunPower;
    this.du.uDisk.value.set(...p.sunColor).multiplyScalar(p.cover > .9 ? 0 : p.sunPower * (p.stars ? 9 : 14)); this.du.uStars.value = p.stars;
    this.bake.render(this.r, this.rt); const old = this.env; this.env = this.pmrem.fromEquirectangular(this.rt.texture); this.scene.environment = this.env.texture; this.scene.environmentIntensity = p.env; old?.dispose(); this.last.x = 1e9;
  }
  /** Bayangan lembut PCSS. softness: lebar tepi per meter jarak penghalang (matahari asli sekitar .01). */
  setSoft(v) { this.soft = !!v; this.r.shadowMap.type = v ? THREE.BasicShadowMap : THREE.PCFShadowMap; this.fitSoft(); this.sun.shadow.needsUpdate = true; }
  fitSoft() { const s = this.sun.shadow, c = s.camera; s.radius = this.soft ? -this.softness * (c.far - c.near) / (c.right - c.left) : 2.4; }
  /** Memperluas bayangan untuk pandangan dari udara. */
  setRange(r) { if (r === this.range) return; this.range = r; const c = this.sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.far = 260 + Math.max(260, r * 1.6); c.updateProjectionMatrix(); this.fitSoft(); this.last.x = 1e9; }
  /** Bayangan mengikuti kamera dan dikunci ke texel, hanya digambar ulang setelah kamera berpindah. */
  update(cam, time) {
    this.du.uTime.value = time; const f = v3(); cam.getWorldDirection(f); f.y = 0; f.normalize().multiplyScalar(this.range * .55); const c = v3(cam.position.x + f.x, 0, cam.position.z + f.z);
    if (c.distanceTo(this.last) < this.range * .12) return; this.last.copy(c);
    const step = this.range * 2 / this.sun.shadow.mapSize.x, d = this.u.uSunDir.value, x = v3(0, 1, 0).cross(d).normalize(), y = v3().crossVectors(d, x), a = Math.round(c.dot(x) / step) * step, b = Math.round(c.dot(y) / step) * step, w = c.dot(d);
    this.sun.target.position.set(0, 0, 0).addScaledVector(x, a).addScaledVector(y, b).addScaledVector(d, w); this.sun.position.copy(this.sun.target.position).addScaledVector(d, Math.max(260, this.range * 1.6)); this.sun.target.updateMatrixWorld(); this.sun.updateMatrixWorld(); this.sun.shadow.needsUpdate = true;
  }
}
