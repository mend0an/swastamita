// Refleksi bidang datar: satu gambar cermin dipakai bersama oleh jalan basah, genangan, dan kolam.
import * as THREE from 'three';
export class PlanarMirror {
  constructor({ y = 0, scale = .5 } = {}) { this.y = y; this.scale = scale; this.enabled = true; this.hide = []; this.cam = new THREE.PerspectiveCamera(); this.matrix = new THREE.Matrix4(); this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); }
  resize(w, h) { this.rt.setSize(Math.max(4, w * this.scale | 0), Math.max(4, h * this.scale | 0)); }
  render(r, scene, cam) {
    if (!this.enabled) return; const c = this.cam, p = cam.position, f = cam.getWorldDirection(new THREE.Vector3()), up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    c.position.set(p.x, 2 * this.y - p.y, p.z); c.up.set(-up.x, up.y, -up.z); if (Math.abs(f.y) > .999) c.up.set(0, 0, 1);
    c.lookAt(p.x + f.x, c.position.y - f.y, p.z + f.z); c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse); c.updateMatrixWorld();
    this.matrix.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    const was = this.hide.map(o => o.visible); this.hide.forEach(o => { o.visible = false; }); const old = r.getRenderTarget(); r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.setRenderTarget(old); this.hide.forEach((o, i) => { o.visible = was[i]; });
  }
}
