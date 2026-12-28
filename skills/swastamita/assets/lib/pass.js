// Satu segitiga layar penuh untuk pass pascaproses.
import * as THREE from 'three';
const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)).setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)), cam = new THREE.Camera();
export class Pass {
  constructor(fragmentShader, uniforms = {}, opt = {}) { this.u = uniforms; this.m = new THREE.ShaderMaterial({ uniforms, fragmentShader, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', depthTest: false, depthWrite: false, toneMapped: false, ...opt }); this.q = new THREE.Mesh(geo, this.m); this.q.frustumCulled = false; this.s = new THREE.Scene().add(this.q); }
  render(r, target) { const a = r.autoClear; r.autoClear = false; r.setRenderTarget(target); r.render(this.s, cam); r.autoClear = a; }
}
