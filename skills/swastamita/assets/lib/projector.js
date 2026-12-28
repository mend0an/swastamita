// Proyeksi kamera: gambar dari satu kamera ditembakkan ke geometri kasar (matte painting, relief gunung, poster, slide), lengkap dengan halangan.
import * as THREE from 'three';
const MODE = { color: 0, multiply: 1, light: 2 };
export class CameraProjector {
  /** mode: 'color' mengganti warna sesuai alfa, 'multiply' mengalikan (abu-abu .5 netral), 'light' menambah cahaya seperti proyektor. feather: lebar pudar tepi 0..0.5. */
  constructor({ texture, from, to, fov = 40, aspect = 1, near = 1, far = 500, mode = 'color', strength = 1, feather = .05, bias = .0005, size = 1024 }) {
    if (!(mode in MODE)) throw Error(`Mode proyeksi tidak dikenal: ${mode}`); const c = this.camera = new THREE.PerspectiveCamera(fov, aspect, near, far); c.position.set(...from); c.lookAt(...to); c.updateMatrixWorld(); c.updateProjectionMatrix(); this.size = [size, Math.max(1, Math.round(size / aspect))];
    this.u = { uPjT: { value: texture }, uPjD: { value: null }, uPjM: { value: new THREE.Matrix4() }, uPjC: { value: c.position }, uPjK: { value: new THREE.Vector4(strength, feather, bias, MODE[mode]) }, uPjZ: { value: 0 } }; this.update();
  }
  /** Panggil setelah kamera proyektor dipindah. */
  update() { this.camera.updateMatrixWorld(); this.u.uPjM.value.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse); }
  /** Menggambar kedalaman dari proyektor supaya gambar tidak menembus ke benda di belakang. objek: scene atau satu Object3D. */
  occlude(renderer, object) { this.rt ??= new THREE.WebGLRenderTarget(...this.size, { depthTexture: new THREE.DepthTexture(...this.size, THREE.UnsignedIntType) }); const u = this.u, old = renderer.getRenderTarget(); u.uPjD.value = null; u.uPjZ.value = 0; renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(object, this.camera); renderer.setRenderTarget(old); u.uPjD.value = this.rt.depthTexture; u.uPjZ.value = 1; }
}
export const PROJECT_PARS = 'uniform sampler2D uPjT;uniform highp sampler2D uPjD;uniform mat4 uPjM;uniform vec3 uPjC;uniform vec4 uPjK;uniform float uPjZ,uPjOn;vec4 swPj=vec4(0.);';
/** Disisipkan setelah warna dasar. swPj.rgb dipakai lagi untuk mode cahaya. */
export const PROJECT_COLOR = `if(uPjOn>0.){vec4 pc=uPjM*vec4(vW,1.);if(pc.w>0.){vec3 q=pc.xyz/pc.w*.5+.5;vec2 e=min(q.xy,1.-q.xy);if(min(e.x,e.y)>0.&&q.z<1.){float k=uPjK.x*smoothstep(0.,max(uPjK.y,1e-4),min(e.x,e.y));if(uPjZ>0.)k*=step(q.z-uPjK.z,textureLod(uPjD,q.xy,0.).r);vec4 t=texture2D(uPjT,q.xy);
if(uPjK.w<.5)diffuseColor.rgb=mix(diffuseColor.rgb,t.rgb,t.a*k);else if(uPjK.w<1.5)diffuseColor.rgb*=mix(vec3(1.),t.rgb*2.,t.a*k);else swPj=vec4(t.rgb*t.a*k,1.);}}}`;
export const PROJECT_LIGHT = 'if(swPj.a>0.){vec3 pl=uPjC-vW;totalEmissiveRadiance+=diffuseColor.rgb*swPj.rgb*max(0.,dot(inverseTransformDirection(normal,viewMatrix),normalize(pl)));}';
