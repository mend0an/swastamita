// Alpha cutout: daun, pagar, dan pelepah dari satu bidang bertekstur, tanpa menipis di kejauhan dan tanpa tepi gelap.
import * as THREE from 'three';
/** Tekstur dari kanvas transparan. Tiap mipmap diskalakan supaya luas yang lolos alphaTest tetap sama, dan warna tepi diambil dari bagian yang terisi. */
export function cutoutTexture(canvas, { alphaTest = .5, aniso = 4 } = {}) {
  let w = canvas.width, h = canvas.height; if ((w & w - 1) || (h & h - 1)) throw Error('cutoutTexture: ukuran kanvas harus pangkat dua'); const src = canvas.getContext('2d').getImageData(0, 0, w, h).data, L = [{ w, h, d: new Float32Array(src.length) }];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) L[0].d[((h - 1 - y) * w + x) * 4 + c] = src[(y * w + x) * 4 + c]; // baris dibalik: UV v ke atas
  while (w > 1 || h > 1) { const a = L.at(-1), W = Math.max(1, w >> 1), H = Math.max(1, h >> 1), d = new Float32Array(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let A = 0, n = 0; const s = [0, 0, 0], o = [0, 0, 0]; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const k = (Math.min(h - 1, y * 2 + j) * w + Math.min(w - 1, x * 2 + i)) * 4, q = a.d[k + 3]; A += q; n++; for (let c = 0; c < 3; c++) { s[c] += a.d[k + c] * q; o[c] += a.d[k + c]; } } const k = (y * W + x) * 4; for (let c = 0; c < 3; c++) d[k + c] = A ? s[c] / A : o[c] / n; d[k + 3] = A / n; } L.push({ w: W, h: H, d }); w = W; h = H; }
  for (let i = L.length - 2; i >= 0; i--) { const a = L[i], b = L[i + 1]; for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) { const k = (y * a.w + x) * 4; if (a.d[k + 3] > 8) continue; const q = (Math.min(b.h - 1, y >> 1) * b.w + Math.min(b.w - 1, x >> 1)) * 4; for (let c = 0; c < 3; c++) a.d[k + c] = b.d[q + c]; } }
  const luas = (d, s) => { let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k] * s >= alphaTest * 255) n++; return n * 4 / d.length; }, target = luas(L[0].d, 1);
  const mipmaps = L.map(({ w, h, d }, i) => { let s = 1; if (i && w * h > 4) { let lo = .25, hi = 8; for (let k = 0; k < 14; k++) { s = (lo + hi) / 2; luas(d, s) > target ? hi = s : lo = s; } } const data = new Uint8Array(d.length); for (let k = 0; k < d.length; k++) data[k] = Math.min(255, k % 4 === 3 ? d[k] * s : d[k]); return { data, width: w, height: h }; });
  const t = new THREE.DataTexture(mipmaps[0].data, canvas.width, canvas.height, THREE.RGBAFormat); t.mipmaps = mipmaps; t.generateMipmaps = false; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
/** Material yang tepinya dihaluskan MSAA (alpha to coverage). Dipakai efek `cutout` untuk mati/nyala. */
export const CUTOUTS = new Set();
export function cutout(material, { alphaTest = .5 } = {}) { material.alphaTest = alphaTest; material.alphaToCoverage = true; CUTOUTS.add(material); return material; }
