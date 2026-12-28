// Instancing per petak: ribuan objek, sedikit draw call, dan tetap bisa dipangkas kamera.
import * as THREE from 'three';
/** parts: [{ geometry, material, shadow }], items: [{ x, y, z, ry, s, color }] */
export function scatter(parent, parts, items, { cell = 120, far = Infinity } = {}) {
  const cells = new Map(); for (const o of items) { const k = `${Math.floor(o.x / cell)},${Math.floor(o.z / cell)}`; (cells.get(k) ?? cells.set(k, []).get(k)).push(o); }
  const M = new THREE.Object3D(), C = new THREE.Color(), groups = [];
  for (const list of cells.values()) { const g = new THREE.Group(); for (const { geometry, material, shadow = true } of parts) {
    const m = new THREE.InstancedMesh(geometry, material, list.length); list.forEach((o, i) => { M.position.set(o.x, o.y ?? 0, o.z); M.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0); const s = o.s ?? 1; Array.isArray(s) ? M.scale.set(...s) : M.scale.setScalar(s); M.updateMatrix(); m.setMatrixAt(i, M.matrix); if (o.color !== undefined) m.setColorAt(i, C.set(o.color)); });
    m.castShadow = shadow; m.receiveShadow = true; m.computeBoundingSphere(); g.add(m); }
    const c = list.reduce((s, o) => [s[0] + o.x / list.length, s[1] + o.z / list.length], [0, 0]); g.userData = { cx: c[0], cz: c[1], far }; parent.add(g); groups.push(g); }
  return { groups, cull(p) { for (const g of groups) g.visible = Math.hypot(g.userData.cx - p.x, g.userData.cz - p.z) < g.userData.far; } };
}
