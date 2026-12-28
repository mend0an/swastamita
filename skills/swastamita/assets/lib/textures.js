// Tekstur PBR prosedural: warna, normal, dan kekasaran dari satu peta tinggi. Tanpa unduhan.
import * as THREE from 'three';
import { tileFbm, tileNoise, cellHash } from './random.js';
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

export function dataTexture(data, w, h, { srgb = false, aniso = 8 } = {}) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
/** Peta tinggi (Float32, 0..1) menjadi normal map. `strength` kira-kira tinggi maksimum dibagi lebar piksel. */
export function normalFromHeight(H, w, h, strength = 4) {
  const n = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H[y * w + (x + w - 1) % w] - H[y * w + (x + 1) % w]) * strength, dy = (H[((y + h - 1) % h) * w + x] - H[((y + 1) % h) * w + x]) * strength, l = 1 / Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    n[i] = 127.5 + 127.5 * dx * l; n[i + 1] = 127.5 + 127.5 * dy * l; n[i + 2] = 127.5 + 127.5 * l; n[i + 3] = 255;
  }
  return n;
}
/** sample(u,v) => { h, r,g,b (sRGB 0..1), rough } */
export function bakePBR(size, sample, { strength = 4, aniso } = {}) {
  const H = new Float32Array(size * size), c = new Uint8Array(size * size * 4), m = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const s = sample((x + .5) / size, (y + .5) / size), i = y * size + x, k = i * 4; H[i] = s.h;
    c[k] = Math.min(255, Math.max(0, s.r * 255)); c[k + 1] = Math.min(255, Math.max(0, s.g * 255)); c[k + 2] = Math.min(255, Math.max(0, s.b * 255)); c[k + 3] = 255;
    m[k] = 255; m[k + 1] = Math.min(255, Math.max(0, s.rough * 255)); m[k + 2] = 0; m[k + 3] = Math.min(255, Math.max(0, s.h * 255));
  }
  return { map: dataTexture(c, size, size, { srgb: true, aniso }), normalMap: dataTexture(normalFromHeight(H, size, size, strength), size, size, { aniso }), roughnessMap: dataTexture(m, size, size, { aniso }) };
}
/** Susunan batu/paving: nx × ny keping per ubin tekstur, bergeser tiap baris. */
export function paving({ size = 512, nx = 8, ny = 16, gap = .05, base = [.45, .43, .41], vary = .12, tintB = null, seed = 1, round = .16, strength = 5 } = {}) {
  return bakePBR(size, (u, v) => {
    const row = Math.floor(v * ny), ux = u * nx + (row % 2) * .5, col = ((Math.floor(ux) % nx) + nx) % nx, fx = ux - Math.floor(ux), fy = v * ny - row, asp = nx / ny;
    const ex = Math.min(fx, 1 - fx), ey = Math.min(fy, 1 - fy) * asp, e = Math.min(ex, ey), r = cellHash(col, row, seed), r2 = cellHash(col, row, seed + 9), n = tileFbm(u, v, 32, 3, seed), big = tileFbm(u, v, 3, 3, seed + 5);
    const top = smooth(gap * .4, gap * .4 + round, e), h = top * (.72 + r * .16) + n * .14, k = (1 - vary + r * vary * 2) * (.8 + n * .3) * (.86 + big * .28), d = .42 + .58 * smooth(gap * .3, gap + .03, e), b = tintB && r2 > .7 ? tintB : base;
    return { h, r: b[0] * k * d, g: b[1] * k * d, b: b[2] * k * d, rough: .92 - top * .22 + n * .1 };
  }, { strength });
}
export function plaster({ size = 512, seed = 3, stain = .05 } = {}) {
  return bakePBR(size, (u, v) => { const f = tileFbm(u, v, 24, 4, seed), b = tileFbm(u, v, 4, 4, seed + 7), c = smooth(.62, .7, b) * stain, k = .84 + f * .12 - c; return { h: f * .4 - smooth(.66, .7, b) * .2, r: k, g: k * .99, b: k * .97, rough: .86 + f * .1 }; }, { strength: 2.4 });
}
/** Genteng: nx keping mendatar, ny baris. */
export function rooftile({ size = 512, nx = 10, ny = 8, base = [.52, .34, .26], moss = .3, seed = 5 } = {}) {
  return bakePBR(size, (u, v) => {
    const row = Math.floor(v * ny), fy = v * ny - row, col = Math.floor(u * nx), fx = u * nx - col, r = cellHash(col, row, seed), n = tileFbm(u, v, 24, 3, seed), b = tileFbm(u, v, 3, 4, seed + 3);
    const wave = Math.sin(fx * Math.PI), h = wave * .45 + (1 - fy) * .4 + n * .1, k = (.68 + r * .4) * (.7 + n * .4) * (.55 + .45 * smooth(0, .22, 1 - fy)) * (.6 + wave * .45), m = smooth(.45, .75, b) * moss;
    return { h, r: (base[0] * (1 - m) + .2 * m) * k, g: (base[1] * (1 - m) + .21 * m) * k, b: (base[2] * (1 - m) + .16 * m) * k, rough: .88 };
  }, { strength: 6 });
}
export function grass({ size = 512, seed = 8 } = {}) {
  return bakePBR(size, (u, v) => { const n = tileFbm(u, v, 64, 3, seed), b = tileFbm(u, v, 5, 4, seed + 2), k = .55 + n * .7; return { h: n, r: (.2 + b * .2) * k, g: (.33 + b * .1) * k, b: .1 * k, rough: .95 }; }, { strength: 5 });
}
/** Noise besar untuk memecah pengulangan dan membentuk genangan. R,G,B = tiga skala. */
export function noiseTexture(size = 256, seed = 21) {
  const d = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const u = x / size, v = y / size, i = (y * size + x) * 4; d[i] = tileFbm(u, v, 4, 5, seed) * 255; d[i + 1] = tileFbm(u, v, 12, 4, seed + 1) * 255; d[i + 2] = tileNoise(u, v, 64, seed + 2) * 255; d[i + 3] = 255; }
  return dataTexture(d, size, size);
}
/** Dari kanvas: warna, tinggi (abu-abu), dan topeng (R cat, G kekasaran, B kaca). Tinggi ikut disimpan di alfa roughnessMap untuk parallax. */
export function canvasPBR(color, height, mask, strength = 5) {
  const w = color.width, h = color.height, g = c => c.getContext('2d').getImageData(0, 0, w, h).data, flip = s => { const o = new Uint8Array(s.length), r = w * 4; for (let y = 0; y < h; y++) o.set(s.subarray(y * r, y * r + r), (h - 1 - y) * r); return o; };
  const hd = flip(g(height)), tinggi = m => { for (let i = 0; i < m.length; i += 4) m[i + 3] = hd[i]; return m; }, H = new Float32Array(w * h); for (let i = 0; i < H.length; i++) H[i] = hd[i * 4] / 255;
  return { map: dataTexture(flip(g(color)), w, h, { srgb: true }), normalMap: dataTexture(normalFromHeight(H, w, h, strength), w, h), roughnessMap: dataTexture(tinggi(flip(g(mask))), w, h) };
}
