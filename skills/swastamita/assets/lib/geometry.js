// Pembentuk geometri dari denah: dinding, profil keliling, dan atap.
import * as THREE from 'three';
/** Penampung segitiga dengan warna cat per titik (aTint: rgb + acak). */
export class MeshBuilder {
  constructor() { this.p = []; this.n = []; this.t = []; this.c = []; this.i = []; }
  get empty() { return !this.i.length; }
  quad(a, b, c, d, uv = [0, 0, 1, 0, 1, 1, 0, 1], tint = [1, 1, 1, 0], nrm) { // berlawanan jarum jam dari luar
    const k = this.p.length / 3; if (!nrm) { const x1 = c[0] - a[0], y1 = c[1] - a[1], z1 = c[2] - a[2], x2 = d[0] - b[0], y2 = d[1] - b[1], z2 = d[2] - b[2], x = y1 * z2 - z1 * y2, y = z1 * x2 - x1 * z2, z = x1 * y2 - y1 * x2, l = Math.hypot(x, y, z) || 1; nrm = [x / l, y / l, z / l]; }
    this.p.push(...a, ...b, ...c, ...d); for (let q = 0; q < 4; q++) { this.n.push(...nrm); this.c.push(...tint); } this.t.push(...uv); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  tri(a, b, c, uv = [0, 0, 1, 0, .5, 1], tint = [1, 1, 1, 0]) { const k = this.p.length / 3, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], x = u[1] * v[2] - u[2] * v[1], y = u[2] * v[0] - u[0] * v[2], z = u[0] * v[1] - u[1] * v[0], l = Math.hypot(x, y, z) || 1; this.p.push(...a, ...b, ...c); for (let q = 0; q < 3; q++) { this.n.push(x / l, y / l, z / l); this.c.push(...tint); } this.t.push(...uv); this.i.push(k, k + 1, k + 2); }
  /** Menambah BufferGeometry apa pun dengan matriks dan warna. */
  add(g, m, tint = [1, 1, 1, 0], uvScale = 1) {
    const k = this.p.length / 3, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.t.push(U ? U.getX(i) * uvScale : 0, U ? U.getY(i) * uvScale : 0); this.c.push(...tint); }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(k + g.index.getX(i)); else for (let i = 0; i < P.count; i++) this.i.push(k + i);
  }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.t, 2)); g.setAttribute('aTint', new THREE.Float32BufferAttribute(this.c, 4)); g.setIndex(this.i); return g; }
}
export const pairs = flat => { const r = []; for (let i = 0; i < flat.length; i += 2) r.push([flat[i], flat[i + 1]]); return r; };
export const ringArea = p => p.reduce((s, [x, z], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * z; }, 0) / 2;
export const outward = (a, b) => { const x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z) || 1; return [z / l, -x / l, l]; };
export const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
/** Geser denah keluar (+) atau masuk (-) dengan sudut tersambung. Cincin harus berluas positif. */
export function offsetRing(p, d) {
  return p.map((q, i) => { const a = outward(p[(i + p.length - 1) % p.length], q), b = outward(q, p[(i + 1) % p.length]), k = Math.max(.35, 1 + a[0] * b[0] + a[1] * b[1]); return [q[0] + (a[0] + b[0]) / k * d, q[1] + (a[1] + b[1]) / k * d]; });
}
/** Menyapu profil [[keluar, y], ...] mengelilingi denah: lis, kornis, plint. */
export function sweep(b, ring, profile, tint, uv = 1) {
  const R = profile.map(([o]) => o ? offsetRing(ring, o) : ring);
  for (let s = 1; s < profile.length; s++) { const lo = R[s - 1], hi = R[s], y0 = profile[s - 1][1], y1 = profile[s][1], dv = Math.hypot(y1 - y0, profile[s][0] - profile[s - 1][0]); let u = 0;
    for (let i = 0; i < ring.length; i++) { const j = (i + 1) % ring.length, l = outward(ring[i], ring[j])[2]; b.quad([lo[j][0], y0, lo[j][1]], [lo[i][0], y0, lo[i][1]], [hi[i][0], y1, hi[i][1]], [hi[j][0], y1, hi[j][1]], [u * uv, 0, (u + l) * uv, 0, (u + l) * uv, dv * uv, u * uv, dv * uv], tint); u += l; } }
}
export function cap(b, ring, y, tint, uv = 1) { const v = ring.map(q => new THREE.Vector2(q[0], q[1])); for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(v, [])) { const q = [i, k, j].map(n => ring[n]); b.tri(...q.map(r => [r[0], y, r[1]]), q.flatMap(r => [r[0] * uv, r[1] * uv]), tint); } }
/** Persegi panjang terkecil yang memuat denah: pusat, arah, setengah panjang, setengah lebar. */
export function orientedBox(p) {
  let best; for (let i = 0; i < p.length; i++) { const [nx, nz, l] = outward(p[i], p[(i + 1) % p.length]); if (l < 1) continue; const dx = -nz, dz = nx; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, z] of p) { const s = x * dx + z * dz, t = x * nx + z * nz; a = Math.min(a, s); b = Math.max(b, s); c = Math.min(c, t); d = Math.max(d, t); } const A = (b - a) * (d - c); if (!best || A < best.area) best = { area: A, x: (a + b) / 2 * dx + (c + d) / 2 * nx, z: (a + b) / 2 * dz + (c + d) / 2 * nz, dx, dz, hl: (b - a) / 2, hw: (d - c) / 2 }; }
  if (!best) return null; if (best.hw > best.hl) { [best.dx, best.dz] = [-best.dz, best.dx]; [best.hl, best.hw] = [best.hw, best.hl]; } return best;
}
/** Atap limasan. Denah mendekati persegi memakai bubungan penuh, denah lain memakai limas terpancung. */
export function hipRoof(b, ring, y, { pitch = .62, eave = .6, tint = [1, 1, 1, 0], uv = .28, maxRise = 7 } = {}) {
  const A = Math.abs(ringArea(ring)), o = orientedBox(ring);
  if (o && A / o.area > .8) {
    const L = o.hl + eave, W = o.hw + eave, rise = Math.min(maxRise, W * pitch), r = L - W, at = (s, t, h) => [o.x + o.dx * s - o.dz * t, h, o.z + o.dz * s + o.dx * t], y0 = y - eave * pitch * .5, sl = Math.hypot(W, rise) * uv;
    const q = (a1, a2, r2, r1, w) => b.quad(a1, a2, r2, r1, [0, 0, w * uv, 0, (w + r * 2) / 2 * uv, sl, (w - r * 2) / 2 * uv, sl], tint);
    q(at(L, -W, y0).map(Number), at(-L, -W, y0), at(-r, 0, y + rise), at(r, 0, y + rise), L * 2); q(at(-L, W, y0), at(L, W, y0), at(r, 0, y + rise), at(-r, 0, y + rise), L * 2);
    b.tri(at(L, W, y0), at(L, -W, y0), at(r, 0, y + rise), [0, 0, W * 2 * uv, 0, W * uv, sl], tint); b.tri(at(-L, -W, y0), at(-L, W, y0), at(-r, 0, y + rise), [0, 0, W * 2 * uv, 0, W * uv, sl], tint);
    b.quad(at(-L, -W, y0), at(L, -W, y0), at(L, W, y0), at(-L, W, y0), undefined, [tint[0] * .35, tint[1] * .35, tint[2] * .35, 0], [0, -1, 0]);
    return y + rise;
  }
  let d = Math.min(6, (o?.hw ?? 3) * .8), inn; for (; d > .4; d *= .75) { inn = offsetRing(ring, -d); const ok = inn.every(([x, z], i) => { const n = inn[(i + 1) % inn.length], a = ring[i], c = ring[(i + 1) % ring.length]; return inside(ring, x, z) && (n[0] - x) * (c[0] - a[0]) + (n[1] - z) * (c[1] - a[1]) > 0; }); if (ok && ringArea(inn) > 1) break; inn = null; }
  if (!inn) { cap(b, ring, y, tint, uv); return y; }
  const rise = Math.min(maxRise, d * pitch); sweep(b, ring, [[0, y - .06], [eave, y - eave * pitch * .5], [-d, y + rise]], tint, uv); cap(b, inn, y + rise, tint, uv); return y + rise;
}
/** Pita sepanjang garis (jalan, trotoar, rel) dengan ujung membulat. UV dalam meter dunia. */
export function ribbon(b, line, width, y, tint) {
  const w = width / 2, flat = (...q) => q.flatMap(v => [v[0], v[2]]), up = [0, 1, 0];
  for (let i = 1; i < line.length; i++) { const p = line[i - 1], q = line[i], [nx, nz, l] = outward(p, q); if (l < .05) continue; const v = [[p[0] - nx * w, y, p[1] - nz * w], [q[0] - nx * w, y, q[1] - nz * w], [q[0] + nx * w, y, q[1] + nz * w], [p[0] + nx * w, y, p[1] + nz * w]]; b.quad(...v, flat(...v), tint, up); }
  for (const p of line) for (let k = 0, n = 10; k < n; k++) { const a = k / n * 6.2832, c = (k + 1) / n * 6.2832, v = [[p[0], y, p[1]], [p[0] + Math.cos(c) * w, y, p[1] + Math.sin(c) * w], [p[0] + Math.cos(a) * w, y, p[1] + Math.sin(a) * w]]; b.tri(...v, flat(...v), tint); }
}
/** Memecah isi scene menjadi petak supaya yang di luar pandangan tidak digambar. */
export class ChunkGrid {
  constructor(size = 100) { this.size = size; this.m = new Map(); }
  at(x, z, key) { const k = `${Math.floor(x / this.size)},${Math.floor(z / this.size)}`; if (!this.m.has(k)) this.m.set(k, new Map()); const c = this.m.get(k); if (!c.has(key)) c.set(key, new MeshBuilder()); return c.get(key); }
  meshes(materials, setup) { const out = []; for (const c of this.m.values()) for (const [k, b] of c) { if (b.empty) continue; const m = new THREE.Mesh(b.build(), materials[k]); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; setup?.(m, k); out.push(m); } return out; }
}
