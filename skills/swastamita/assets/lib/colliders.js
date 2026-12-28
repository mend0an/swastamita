// Tabrakan pejalan dengan tepi denah, disimpan per petak supaya murah.
export class Colliders {
  constructor() { this.m = new Map(); this.s = 8; }
  add(ring) { ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) + 1; const e = [a, b], done = new Set(); for (let k = 0; k <= n; k++) { const key = `${Math.floor((a[0] + (b[0] - a[0]) * k / n) / this.s)},${Math.floor((a[1] + (b[1] - a[1]) * k / n) / this.s)}`; if (!done.has(key)) { done.add(key); (this.m.get(key) ?? this.m.set(key, []).get(key)).push(e); } } }); }
  push(p, R = .4) { for (let it = 0; it < 3; it++) { const cx = Math.floor(p.x / this.s), cz = Math.floor(p.z / this.s); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [a, b] of this.m.get(`${cx + i},${cz + j}`) ?? []) { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((p.x - a[0]) * dx + (p.z - a[1]) * dz) / (dx * dx + dz * dz))), x = p.x - a[0] - dx * t, z = p.z - a[1] - dz * t, d = Math.hypot(x, z); if (d < R && d > 1e-4) { p.x += x / d * (R - d); p.z += z / d * (R - d); } } } }
}
