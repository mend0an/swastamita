// Angka acak berbenih dan noise yang bisa diulang mulus.
export function rng(seed = 1) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const h2 = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
/** Value noise pada u,v 0..1 dengan `freq` sel (bilangan bulat), mulus di tepi. */
export function tileNoise(u, v, freq, seed = 0) {
  const x = u * freq, y = v * freq, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, w = n => ((n % freq) + freq) % freq;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), a = h2(w(xi), w(yi), seed), b = h2(w(xi + 1), w(yi), seed), c = h2(w(xi), w(yi + 1), seed), d = h2(w(xi + 1), w(yi + 1), seed);
  return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
}
export function tileFbm(u, v, freq, oct = 4, seed = 0) { let s = 0, a = .5, t = 0; for (let i = 0; i < oct; i++) { s += a * tileNoise(u, v, freq, seed + i * 17); t += a; a *= .5; freq *= 2; } return s / t; }
export const cellHash = h2;
