// Bangunan, jalan, taman, dan air dari data OpenStreetMap.
import * as THREE from 'three';
import * as S from '../../../skills/swastamita/assets/lib/index.js';
import { BAY } from './facades.js';
const { pairs, outward, sweep, hipRoof, cap, inside } = S;
const PAINT = [[.95, .93, .87], [.93, .89, .78], [.9, .82, .64], [.86, .84, .8], [.92, .78, .62], [.78, .82, .78], [.97, .96, .93], [.84, .74, .62]], ROOF = [[1, .92, .86], [.86, .74, .68], [.72, .68, .66], [1.05, .82, .7]];
export const LANDMARK = { blenduk: 1418750680, marba: 340412397, jiwasraya: 342907139, spiegel: 346130942, tawang: 23960262, galeri: 343507705 };
/** Satu bidang dinding per jendela, supaya jendela menyala dan warnanya bisa berbeda-beda. */
export function wall(b, a, c, y0, y1, key, tint, r, bay = BAY) {
  const [, , l] = outward(a, c), n = Math.max(1, Math.round(l / bay)); for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, A = [a[0] + (c[0] - a[0]) * p, a[1] + (c[1] - a[1]) * p], C = [a[0] + (c[0] - a[0]) * q, a[1] + (c[1] - a[1]) * q], k = typeof key === 'function' ? key(i, n) : key; b(k).quad([C[0], y0, C[1]], [A[0], y0, A[1]], [A[0], y1, A[1]], [C[0], y1, C[1]], undefined, [...tint, r()]); }
}
export class Colliders {
  constructor() { this.m = new Map(); this.s = 8; }
  add(ring) { ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) + 1; const e = [a, b], done = new Set(); for (let k = 0; k <= n; k++) { const key = `${Math.floor((a[0] + (b[0] - a[0]) * k / n) / this.s)},${Math.floor((a[1] + (b[1] - a[1]) * k / n) / this.s)}`; if (!done.has(key)) { done.add(key); (this.m.get(key) ?? this.m.set(key, []).get(key)).push(e); } } }); }
  push(p, R = .4) { for (let it = 0; it < 3; it++) { const cx = Math.floor(p.x / this.s), cz = Math.floor(p.z / this.s); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [a, b] of this.m.get(`${cx + i},${cz + j}`) ?? []) { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((p.x - a[0]) * dx + (p.z - a[1]) * dz) / (dx * dx + dz * dz))), x = p.x - a[0] - dx * t, z = p.z - a[1] - dz * t, d = Math.hypot(x, z); if (d < R && d > 1e-4) { p.x += x / d * (R - d); p.z += z / d * (R - d); } } } }
}
export function buildCity(data, mats, parent) {
  const grid = new S.ChunkGrid(110), col = new Colliders(), list = data.buildings.map(b => ({ ...b, ring: pairs(b.p) })), cells = new Map(), CS = 20;
  for (const b of list) { const xs = b.ring.map(q => q[0]), zs = b.ring.map(q => q[1]); b.x = (Math.min(...xs) + Math.max(...xs)) / 2; b.z = (Math.min(...zs) + Math.max(...zs)) / 2; b.d = Math.hypot(b.x, b.z); b.r = S.rng(b.id);
    b.old = b.x > -290 && b.x < 330 && b.z > -300 && b.z < 180 && b.a > 60 && !(b.x > 150 && b.z > 40); const q = b.r(); b.lv = b.l || (b.a > 380 ? 2 : b.a > 120 && q > .5 ? 2 : 1); if (b.old && b.a > 220) b.lv = Math.max(2, b.lv); if (b.id === LANDMARK.tawang) b.lv = 1; b.fh = b.old ? 4.1 : 3.4; b.H = b.h || b.lv * b.fh + (b.old ? .7 : .3); if (b.id === LANDMARK.tawang) b.H = 6.4; if (b.id === LANDMARK.galeri) b.H = 7.2;
    for (let i = Math.floor(Math.min(...xs) / CS); i <= Math.max(...xs) / CS; i++) for (let j = Math.floor(Math.min(...zs) / CS); j <= Math.max(...zs) / CS; j++) { const k = `${i},${j}`; (cells.get(k) ?? cells.set(k, []).get(k)).push(b); } }
  const at = (x, z, not) => (cells.get(`${Math.floor(x / CS)},${Math.floor(z / CS)}`) ?? []).find(b => b !== not && inside(b.ring, x, z));
  for (const b of list) {
    col.add(b.ring); if (b.id === LANDMARK.blenduk) continue;
    const { r, ring, H } = b, B = k => grid.at(b.x, b.z, k), marba = b.id === LANDMARK.marba, brick = marba || (b.old && r() < .13), tint = brick ? (marba ? [1.05, .95, .9] : [.95, .9, .86]) : b.id === LANDMARK.spiegel || b.id === LANDMARK.jiwasraya ? [.97, .96, .92] : b.id === LANDMARK.tawang ? [.97, .95, .88] : PAINT[r() * PAINT.length | 0], q1 = r(), q2 = r(), far = b.d > 400 || b.a < 25;
    const lower = brick ? 'bataPintu' : b.old ? (q1 < .4 ? 'pintu' : q1 < .75 ? 'toko' : 'etalase') : q1 < .55 && b.lv > 1 ? 'rolling' : 'jendela', upper = brick ? 'bataJendela' : b.old ? (q2 < .6 ? 'jendela' : 'lengkung') : b.lv > 1 ? 'ruko' : 'jendela', plain = brick ? 'bata' : 'polos', step = q1 < .4 ? 2 : 3;
    ring.forEach((a, i) => { const c = ring[(i + 1) % ring.length], [nx, nz, l] = outward(a, c); if (l < .3) return; const nb = at((a[0] + c[0]) / 2 + nx * .7, (a[1] + c[1]) / 2 + nz * .7, b); if (nb && nb.H >= H - .3 && nb.id !== LANDMARK.blenduk) return; const blank = !!nb || l < 2.2, n = Math.round(l / BAY);
      for (let s = 0; s < b.lv; s++) { const y0 = s * H / b.lv, y1 = (s + 1) * H / b.lv, key = blank ? plain : s ? upper : (j, m) => far ? lower : lower === 'pintu' || lower === 'bataPintu' ? ((j + (q2 * 5 | 0)) % step ? (brick ? 'bataJendela' : 'jendela') : lower) : lower; wall(B, a, c, y0, y1, key, tint, r, far ? 6.5 : BAY); }
      if (b.old && !blank && b.d < 260 && l > 5 && n > 1) for (let j = 0; j <= n; j += n > 5 ? 2 : n) { const t = Math.min(.985, Math.max(.015, j / n)), x = a[0] + (c[0] - a[0]) * t, z = a[1] + (c[1] - a[1]) * t, ux = -nz, uz = nx, w = .26, o = .14, P = (s, d) => [x + ux * s + nx * d, z + uz * s + nz * d], sq = [P(-w, -.05), P(-w, o), P(w, o), P(w, -.05)]; if (S.ringArea(sq) < 0) sq.reverse(); sweep(B('polos'), sq, [[0, 0], [0, H - .25]], [...tint.map(v => Math.min(1.05, v * 1.06)), 0], .3); } });
    const trim = [...tint.map(v => Math.min(1.08, v * 1.08)), 0];
    if (b.old && b.d < 330) { sweep(B('polos'), ring, [[.1, 0], [.1, .55], [0, .62]], [...tint.map(v => v * .72), 0], .3); if (b.lv > 1) sweep(B('polos'), ring, [[0, H / b.lv - .16], [.16, H / b.lv - .08], [.16, H / b.lv + .08], [0, H / b.lv + .16]], trim, .3); sweep(B('polos'), ring, [[0, H - .5], [.12, H - .42], [.12, H - .26], [.34, H - .12], [.34, H + .04], [0, H + .1]], trim, .3); }
    const flat = !b.old && (b.lv > 2 || r() < .25) || (b.old && r() < .12 && !marba);
    if (flat) { sweep(B('polos'), ring, [[0, H], [0, H + .7], [-.2, H + .7], [-.2, H]], trim, .3); cap(B('atapDatar'), ring, H + .05, [.8, .8, .8, 0], .25); }
    else hipRoof(B('genteng'), ring, H, { pitch: b.old ? .68 : .5, eave: b.d > 400 ? .4 : .7, tint: [...ROOF[r() * 4 | 0].map(v => v * (.8 + r() * .3)), 0] });
  }
  for (const m of grid.meshes(mats)) parent.add(m);
  return { list, col, at };
}
export function buildGround(data, mats, parent) {
  const layer = (key, order, fill) => { const b = new S.MeshBuilder(); fill(b); if (b.empty) return; const m = new THREE.Mesh(b.build(), mats[key]); m.receiveShadow = true; m.renderOrder = order; m.matrixAutoUpdate = false; parent.add(m); return m; }, T = [1, 1, 1, 0], out = [];
  out.push(layer('trotoar', -6, b => { const R = 1500; b.quad([-R, 0, R], [R, 0, R], [R, 0, -R], [-R, 0, -R], [-R, R, R, R, R, -R, -R, -R], [.82, .8, .78, 0]); }));
  out.push(layer('rumput', -5, b => { for (const p of data.parks) cap(b, pairs(p.p), 0, T, 1); }));
  out.push(layer('air', -4, b => { for (const w of data.water) cap(b, pairs(w), 0, T, 1); }));
  const main = data.roads.filter(r => !/footway|path|cycleway|track|steps/.test(r.k));
  out.push(layer('kerb', -3, b => { for (const r of main) S.ribbon(b, pairs(r.p), r.w + .5, 0, T); }));
  out.push(layer('jalan', -2, b => { for (const r of main) S.ribbon(b, pairs(r.p), r.w, 0, T); }));
  out.push(layer('trotoar2', -1, b => { for (const r of data.roads) if (/footway|path/.test(r.k)) S.ribbon(b, pairs(r.p), Math.max(1.6, r.w), 0, T); }));
  const rim = new S.MeshBuilder(); sweep(rim, pairs(data.water[0]), [[.5, 0], [.5, .55], [0, .55], [0, 0]], [.8, .79, .76, 0], .3); const m = new THREE.Mesh(rim.build(), mats.polos); m.receiveShadow = m.castShadow = true; parent.add(m);
  return out.filter(Boolean);
}
/** Rumah latar di luar batas data: hanya pengisi cakrawala, bukan bangunan nyata. */
export function buildSuburbs(data, mats, parent) {
  const r = S.rng(99), grid = new S.ChunkGrid(700), water = data.water.map(pairs), B = (x, z) => k => grid.at(x, z, k);
  for (let gx = -1300; gx < 1300; gx += 21) for (let gz = -1300; gz < 1300; gz += 19) { const x = gx + r() * 7, z = gz + r() * 6, R = Math.hypot(x, z); if (R < 545 || R > 1290 || r() < .16 || water.some(w => inside(w, x, z)) || Math.abs(((x + 4000) % 190) - 95) < 7) continue; const w = 5 + r() * 4.5, d = 5 + r() * 4, h = r() < .1 ? 7 + r() * 6 : 3.2 + r() * 1.6, ring = [[x - w, z - d], [x + w, z - d], [x + w, z + d], [x - w, z + d]], t = PAINT[r() * PAINT.length | 0]; sweep(B(x, z)('polos'), ring, [[0, 0], [0, h]], [...t.map(v => v * .85), 0], .2); hipRoof(B(x, z)('genteng'), ring, h, { pitch: .45, eave: .5, tint: [...ROOF[r() * 4 | 0], 0] }); }
  for (const m of grid.meshes(mats)) { m.castShadow = false; parent.add(m); }
}
