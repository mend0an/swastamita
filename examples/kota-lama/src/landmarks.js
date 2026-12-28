// Bangunan penanda dimodelkan khusus. Denah dari OpenStreetMap, tinggi dan detail berupa perkiraan.
import * as THREE from 'three';
import * as S from '../../../skills/swastamita/assets/lib/index.js';
import { wall } from './city.js';
const { sweep, cap, outward } = S, W = [1, .99, .96], WT = [...W, 0], M = (x, y, z, sx = 1, sy = sx, sz = sx, ry = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sx, sy, sz));
const poly = (x, z, r, n, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; }), rect = (x, z, w, d) => [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]];
const lathe = (pts, n = 32) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n);
const CORNICE = y => [[0, y - .7], [.14, y - .6], [.14, y - .42], [.32, y - .22], [.5, y - .1], [.5, y + .08], [0, y + .16]];
function column(b, x, z, h, r = .36) { b('polos').add(lathe([[r * 1.45, 0], [r * 1.45, .22], [r * 1.15, .3], [r, .42], [r * 1.02, h * .35], [r * .84, h - .5], [r * 1.1, h - .42], [r * 1.35, h - .22], [r * 1.35, h]], 20), M(x, 0, z), WT); }
export function blenduk(parent, mats) {
  const map = {}, b = k => map[k] ??= new S.MeshBuilder(), r = S.rng(5), cx = -1.2, cz = -4, walls = (ring, y0, y1, key, bay) => ring.forEach((a, i) => wall(b, a, ring[(i + 1) % ring.length], y0, y1, key, W, r, bay));
  const body = poly(cx, cz, 11.6, 8, Math.PI / 8); walls(body, 0, 10, 'gereja', 4.45); sweep(b('polos'), body, [[.22, 0], [.22, .9], [0, 1.02]], WT, .3); sweep(b('polos'), body, CORNICE(10), WT, .3); sweep(b('genteng'), body, [[.5, 10.08], [-2.1, 11.5]], [.9, .8, .75, 0], .3);
  const drum = poly(cx, cz, 9.5, 32); sweep(b('polos'), drum, [[0, 11], [0, 13.1], [.3, 13.25], [.3, 13.5], [0, 13.6]], WT, .3);
  const dp = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * 1.46; dp.push([9.55 * Math.cos(a) ** .94, 13.55 + 8.9 * Math.sin(a)]); } b('tembaga').add(lathe(dp, 48), M(cx, 0, cz), [1, 1, 1, 0]);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, d = [Math.cos(a), Math.sin(a)], t = [-d[1], d[0]]; for (let s = 1; s < dp.length; s++) { const [r0, y0] = dp[s - 1], [r1, y1] = dp[s], P = (q, y, k) => [cx + d[0] * (q + .1) + t[0] * k, y + .04, cz + d[1] * (q + .1) + t[1] * k]; b('tembaga').quad(P(r0, y0, .09), P(r0, y0, -.09), P(r1, y1, -.09), P(r1, y1, .09), undefined, [.72, .68, .66, 0]); } }
  for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; b('kaca').add(new THREE.CylinderGeometry(.62, .62, .3, 20).rotateX(Math.PI / 2), M(cx + Math.cos(a) * 9.48, 12.2, cz + Math.sin(a) * 9.48, 1, 1, 1, Math.PI / 2 - a), WT); b('polos').add(new THREE.TorusGeometry(.7, .12, 8, 24), M(cx + Math.cos(a) * 9.6, 12.2, cz + Math.sin(a) * 9.6, 1, 1, 1, Math.PI / 2 - a), WT); }
  b('polos').add(lathe([[1.5, 22.1], [1.5, 22.5], [1.15, 22.6], [1.15, 24.5], [1.55, 24.7], [1.55, 24.9]], 16), M(cx, 0, cz), WT); b('tembaga').add(lathe([[1.5, 24.9], [1.3, 25.5], [.8, 26.1], [.25, 26.5], [.12, 27.4], [.3, 27.6], [.12, 27.9], [.03, 29.4], [0, 29.4]], 20), M(cx, 0, cz), [1, 1, 1, 0]); b('besi').add(new THREE.BoxGeometry(.9, .09, .06), M(cx, 28.7, cz), WT);
  for (const [x, z, w, d, ax] of [[11.6, cz, 5.4, 8.4, 0], [-14.8, cz, 6.4, 8.4, 0], [cx, -18.6, 8.4, 7, 1]]) { // tiga serambi samping dan belakang
    const g = rect(x, z, w, d); walls(g, 0, 7.4, 'gereja', 4.2); sweep(b('polos'), g, [[.18, 0], [.18, .9], [0, 1]], WT, .3); sweep(b('polos'), g, CORNICE(7.4), WT, .3); gable(b, x, z, w, d, ax, 7.5, 2.5); }
  for (const s of [-1, 1]) { const x = cx + s * 7.7, z = 7.6, t = rect(x, z, 4.3, 4.3); walls(t, 0, 7.2, 'gereja', 4.3); walls(t, 7.2, 13.2, 'lengkung', 4.3); sweep(b('polos'), t, [[.2, 0], [.2, .9], [0, 1]], WT, .3); sweep(b('polos'), t, [[0, 7], [.2, 7.12], [.2, 7.34], [0, 7.45]], WT, .3); sweep(b('polos'), t, CORNICE(13.2), WT, .3); cap(b('polos'), t, 13.3, WT, .3);
    const o = poly(x, z, 1.95, 8, Math.PI / 8); walls(o, 13.3, 16.9, 'lengkung', 1.5); sweep(b('polos'), o, [[.2, 13.3], [.2, 13.7], [0, 13.8]], WT, .3); sweep(b('polos'), o, [[0, 16.5], [.3, 16.75], [.3, 16.95], [0, 17]], WT, .3); b('tembaga').add(lathe([[2.1, 16.95], [2.05, 17.7], [1.6, 18.7], [.85, 19.4], [.35, 19.8], [.3, 20.3], [.42, 20.5], [.12, 20.8], [.03, 22], [0, 22]], 24), M(x, 0, z), [1, 1, 1, 0]); }
  const px = cx, pz = 9.2; b('batu').add(new THREE.BoxGeometry(12, .16, 7), M(px, .08, pz + 1.7), [.8, .8, .78, 0]); b('batu').add(new THREE.BoxGeometry(11.2, .16, 6.2), M(px, .24, pz + 1.5), [.85, .85, .83, 0]); // serambi depan
  walls([[px - 5.5, 6.4], [px + 5.5, 6.4], [px + 5.5, 7.4], [px - 5.5, 7.4]], 0, 7, (i, n) => n > 1 ? 'pintu' : 'polos', 3.6); for (const x of [-4.4, -1.6, 1.6, 4.4]) column(b, px + x, pz + 3.1, 6.4, .42);
  const ent = rect(px, pz + .8, 10.6, 5.8); sweep(b('polos'), ent, [[0, 6.4], [0, 7.2], [.3, 7.4], [.45, 7.55], [.45, 7.75], [0, 7.8]], WT, .3); cap(b('polos'), ent, 7.8, WT, .3); b('polos').add(new THREE.BoxGeometry(10.6, .05, 5.8), M(px, 6.4, pz + .8), [.8, .79, .77, 0]); gable(b, px, pz + .8, 10.6, 5.8, 1, 7.75, 2.7);
  for (const [k, q] of Object.entries(map)) { const m = new THREE.Mesh(q.build(), mats[k]); m.castShadow = m.receiveShadow = true; parent.add(m); }
}
/** Atap pelana dengan segitiga muka. ax 1: bubungan sejajar Z. */
function gable(b, x, z, w, d, ax, y, h) {
  const e = .55, a = (ax ? w : d) / 2 + e, l = (ax ? d : w) / 2 + e, P = (s, t, v) => ax ? [x + s, v, z + t] : [x - t, v, z + s], sl = Math.hypot(a, h) * .28, u = [0, 0, l * .56, 0, l * .56, sl, 0, sl], T = [.9, .8, .74, 0];
  b('genteng').quad(P(a, l, y), P(a, -l, y), P(0, -l, y + h), P(0, l, y + h), u, T); b('genteng').quad(P(-a, -l, y), P(-a, l, y), P(0, l, y + h), P(0, -l, y + h), u, T);
  const f = a - .1, k = l - .35; b('polos').tri(P(-f, k, y), P(f, k, y), P(0, k, y + h - .08), [0, 0, f * .6, 0, f * .3, h * .3], WT); b('polos').tri(P(f, -k, y), P(-f, -k, y), P(0, -k, y + h - .08), [0, 0, f * .6, 0, f * .3, h * .3], WT);
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const A = P(s * a, t * l, y), B = P(0, t * l, y + h), A2 = P(s * a, t * l, y - .3), B2 = P(0, t * l, y + h - .3); s * t > 0 ? b('polos').quad(A2, A, B, B2, undefined, WT) : b('polos').quad(A2, B2, B, A, undefined, WT); }
}
export function tawang(parent, mats) {
  const map = {}, b = k => map[k] ??= new S.MeshBuilder(), r = S.rng(9), x = 29, z = -402, a = Math.atan2(-94, 153) + Math.PI / 4, ring = poly(x, z, 14.2, 4, a), at = (R, n = 4, q = a) => poly(x, z, R, n, q);
  ring.forEach((p, i) => wall(b, p, ring[(i + 1) % 4], 0, 11.6, 'gereja', [.98, .96, .9], r, 4)); sweep(b('polos'), ring, CORNICE(11.6), WT, .3); sweep(b('genteng'), ring, [[.6, 11.6], [-3.4, 15.2]], [.85, .75, .7, 0], .3);
  const up = at(8.6); sweep(b('polos'), up, [[0, 14.8], [0, 16.8], [.3, 17], [.3, 17.2]], WT, .3); b('tembaga').add(lathe([[6.4, 17.1], [6.2, 18.6], [5.2, 20.4], [3.4, 21.8], [1.3, 22.5], [1.2, 24], [1.5, 24.2], [.8, 25.2], [.08, 25.8], [.04, 27.4], [0, 27.4]], 4), M(x, 0, z, 1, 1, 1, -a + Math.PI / 2), [1, 1, 1, 0]);
  for (const [k, q] of Object.entries(map)) { const m = new THREE.Mesh(q.build(), mats[k]); m.castShadow = m.receiveShadow = true; parent.add(m); }
}
