// Bahan dan fasad: marmer pelataran, dinding Masjid Nabawi, hotel, dan masjid kecil. Semua digambar, tanpa foto.
import * as THREE from 'three';
import * as S from '../../../skills/swastamita/assets/lib/index.js';
const { facadePad, canvasPBR, patchSurface, rng, tileFbm } = S;
const batu = (p, r, n = 8, m = 5) => { const { w, h } = p; p.box(0, 0, w, h, { color: '#ece6da', up: 128, paint: 1, rough: .82 }); for (let j = 0; j < n; j++) for (let i = -1; i < m; i++) { const k = r() > .5 ? 255 : 120, x = (i + (j % 2) * .5) * w / m, y = j * h / n; p.c.fillStyle = `rgba(${k},${k},${k * .94},${r() * .07})`; p.c.fillRect(x, y, w / m, h / n); p.c.fillStyle = 'rgba(90,78,62,.13)'; p.c.fillRect(x, y, 2, h / n); p.c.fillRect(0, y, w, 2); p.d.fillStyle = 'rgb(119,119,119)'; p.d.fillRect(x, y, 3, h / n); p.d.fillRect(0, y, w, 3); } };
const kaca = (p, x, y, W, H, nx, ny, frame, arch = 0, g = 6) => { p.box(x, y, W, H, { color: frame, up: 100, rough: .45, arch }); const cw = (W - g) / nx, ch = (H - g) / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = x + g + i * cw, Y = y + g + j * ch, dx = (X + cw / 2 - x - W / 2) / (W / 2 - 4), dy = Math.max(0, (y + arch - Y) / (arch || 1)); if (arch && dx * dx + dy * dy > .95) continue; p.box(X, Y, cw - g, ch - g, { color: '#1c2529', up: 78, rough: .1, glass: 1 }); } };
/** Lengkung dengan batu selang-seling terang gelap, ciri dinding luar perluasan masjid. */
function voussoir(p, cx, cy, r0, r1, n, a, b) { for (let i = 0; i < n; i++) for (const [g, col] of [[p.c, i % 2 ? a : b], [p.d, i % 2 ? 'rgb(176,176,176)' : 'rgb(168,168,168)'], [p.m, i % 2 ? 'rgb(0,150,0)' : 'rgb(0,120,0)']]) { g.beginPath(); g.arc(cx, cy, r1, Math.PI + i / n * Math.PI, Math.PI + (i + 1) / n * Math.PI); g.arc(cx, cy, r0, Math.PI + (i + 1) / n * Math.PI, Math.PI + i / n * Math.PI, true); g.closePath(); g.fillStyle = col; g.fill(); } }
function bintang(g, x, y, r, n, isi) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI, q = i % 2 ? r * .62 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = isi; g.fill(); }
function nabawi(p, r, pintu) { // petak 6 x 12,6 m pada 512 x 1024
  batu(p, r, 16, 3); const cx = 256, R = 148, cy = 420, emas = '#a98745';
  p.box(0, 0, 512, 40, { color: '#d9d2c4', up: 190, paint: .7 }); p.box(0, 60, 512, 86, { color: '#e2dac9', up: 150, paint: .6 }); for (let i = 0; i < 8; i++) { bintang(p.c, 32 + i * 64, 103, 28, 8, '#8f8a80'); bintang(p.c, 32 + i * 64, 103, 17, 8, '#efe9dc'); bintang(p.d, 32 + i * 64, 103, 28, 8, 'rgb(120,120,120)'); } p.shade(0, 146, 512, 30, .35);
  p.box(0, 940, 512, 84, { color: '#5d5a58', up: 160, paint: .1, rough: .35 }); p.box(0, 930, 512, 12, { color: '#cfc7b6', up: 190, paint: .5 });
  voussoir(p, cx, cy, R, R + 56, 17, '#f3efe6', '#7f8183'); for (const s of [-1, 1]) for (let j = 0; j < 12; j++) p.box(s < 0 ? cx - R - 56 : cx + R, cy + j * 43, 56, 43, { color: j % 2 ? '#f3efe6' : '#7f8183', up: j % 2 ? 176 : 168, rough: .55 });
  p.box(cx - R, cy - R, R * 2, 936 - cy + R, { color: '#3a342b', up: 60, arch: R, rough: .7 });
  kaca(p, cx - R + 14, cy - R + 14, R * 2 - 28, pintu ? 330 : 640, 8, pintu ? 10 : 19, emas, R - 14, 5);
  if (pintu) { p.box(cx - R + 10, 612, R * 2 - 20, 324, { color: '#4b3420', up: 96, rough: .4 }); for (const s of [0, 1]) { const x = cx - R + 16 + s * 136; p.box(x, 620, 130, 312, { color: '#5d4025', up: 118, rough: .4 }); for (let j = 0; j < 5; j++) for (let i = 0; i < 2; i++) { bintang(p.c, x + 33 + i * 64, 652 + j * 62, 27, 8, '#b8934a'); bintang(p.c, x + 33 + i * 64, 652 + j * 62, 15, 8, '#6b4a2a'); bintang(p.d, x + 33 + i * 64, 652 + j * 62, 27, 8, 'rgb(150,150,150)'); } } }
  p.shade(cx - R, cy - R, R * 2, 190, .6, R); p.shade(cx - R, cy - R, 34, 936 - cy + R, .5, R, false);
  for (const x of [cx - R - 6, cx + R - 14]) { p.box(x, cy + 4, 20, 520, { color: '#f1ede4', up: 205, rough: .35 }); p.box(x - 6, cy - 20, 32, 30, { color: emas, up: 220, rough: .3 }); p.box(x - 6, 906, 32, 30, { color: emas, up: 215, rough: .3 }); }
}
function hotel(p, r, jenis) { // satu petak 3,8 x 3,5 m, atau 5 m untuk toko
  const { w, h } = p, cx = w / 2; batu(p, r, 7, 3);
  if (jenis === 'hotelLengkung') { p.box(cx - 118, 92, 236, 452, { color: '#f4efe3', up: 165, paint: .7, arch: 118 }); kaca(p, cx - 88, 124, 176, 404, 3, 5, '#6e5a42', 88); p.shade(cx - 88, 124, 176, 90, .5, 88); p.box(cx - 130, 544, 260, 22, { color: '#e9e2d3', up: 200, paint: .8 }); p.shade(cx - 130, 566, 260, 40, .35); }
  if (jenis === 'hotelRawasyin') { p.box(cx - 130, 70, 260, 500, { color: '#6a4a2f', up: 205, rough: .6 }); p.box(cx - 142, 60, 284, 26, { color: '#553a24', up: 230 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) kaca(p, cx - 118 + i * 80, 108 + j * 148, 74, 132, 5, 8, '#7d5a3a', 0, 5); p.box(cx - 142, 566, 284, 24, { color: '#553a24', up: 230 }); p.shade(cx - 142, 590, 284, 44, .5); }
  if (jenis === 'hotelLurus') { p.box(56, 110, w - 112, 440, { color: '#d9d0be', up: 145, paint: .7 }); kaca(p, 76, 130, w - 152, 330, 4, 2, '#8a8172'); p.box(56, 470, w - 112, 90, { color: '#cdc3b0', up: 210, paint: .8 }); for (let i = 0; i < 9; i++) bintang(p.c, 90 + i * 41.5, 515, 17, 8, '#8d7d66'); p.shade(76, 130, w - 152, 70, .55); }
  if (jenis === 'toko') { p.box(0, 0, w, 100, { color: '#ddd3c0', up: 180, paint: .7 }); p.box(40, 112, w - 80, 74, { color: ['#2f5a48', '#6b4327', '#2b4a66'][r() * 3 | 0], up: 160, rough: .4 }); kaca(p, 40, 196, w - 80, h - 220, 4, 2, '#5a5148'); p.box(0, h - 26, w, 26, { color: '#6d655b', up: 170 }); p.shade(40, 196, w - 80, 90, .5); }
  if (jenis === 'masjid') { p.box(cx - 116, 96, 232, 500, { color: '#e9e4d8', up: 170, arch: 116, rough: .8 }); p.box(cx - 84, 130, 168, 440, { color: '#3b2a1c', up: 80, arch: 84 }); kaca(p, cx - 76, 138, 152, 424, 4, 9, '#7a5a36', 76, 5); p.shade(cx - 84, 130, 168, 100, .5, 84); }
}
/** Ubin marmer putih dengan bingkai dan bintang abu-abu. Satu ubin tekstur mewakili 12,8 meter. */
function marmer() {
  const p = facadePad(1024, 1024), r = rng(17), n = 16, s = 64; p.box(0, 0, 1024, 1024, { color: '#e4e1da', up: 150, rough: .5 });
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = 222 + r() * 20, rim = i === 0 || j === 0 || i === 15 || j === 15; p.box(i * s, j * s, s, s, { color: rim ? `rgb(${k * .66},${k * .63},${k * .6})` : `rgb(${k},${k * .985},${k * .95})`, up: 148 + r() * 5, rough: rim ? .4 : .32 + r() * .2 }); }
  for (const [g, a, b, c] of [[p.c, '#8d8880', '#efece4', '#a3695a']]) { g.save(); g.translate(512, 512); bintang(g, 0, 0, 236, 8, a); bintang(g, 0, 0, 206, 8, b); g.rotate(Math.PI / 8); bintang(g, 0, 0, 120, 8, a); bintang(g, 0, 0, 96, 8, c); bintang(g, 0, 0, 48, 8, b); g.restore(); }
  for (let i = 0; i < 90; i++) { p.c.strokeStyle = `rgba(120,118,116,${.05 + r() * .1})`; p.c.lineWidth = 1 + r() * 1.5; p.c.beginPath(); let x = r() * 1024, y = r() * 1024; p.c.moveTo(x, y); for (let k = 0; k < 4; k++) p.c.lineTo(x += r() * 70 - 35, y += r() * 70 - 35); p.c.stroke(); }
  for (const g of [p.c, p.d]) { g.fillStyle = g === p.c ? 'rgba(80,76,70,.5)' : 'rgb(118,118,118)'; for (let i = 0; i < n; i++) { g.fillRect(i * s, 0, 2, 1024); g.fillRect(0, i * s, 1024, 2); } }
  return canvasPBR(...p.C, 3);
}
const tanah = (a, b, seed, freq = 40) => S.bakePBR(512, (u, v) => { const n = tileFbm(u, v, freq, 4, seed), m = tileFbm(u, v, 4, 4, seed + 3), k = .7 + n * .5; return { h: n, r: (a[0] + (b[0] - a[0]) * m) * k, g: (a[1] + (b[1] - a[1]) * m) * k, b: (a[2] + (b[2] - a[2]) * m) * k, rough: .95 }; }, { strength: 4 });
export function buatBahan(u) {
  const std = (t, o = {}, k = 'plain') => patchSurface(new THREE.MeshStandardMaterial({ ...t, roughness: 1, ...o }), u, k), skala = (t, m) => { for (const x of Object.values(t)) x.repeat.setScalar(1 / m); return t; }, off = n => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n * 6 }), polos = (o, k) => { const m = new THREE.MeshStandardMaterial(o); m.userData.noTint = true; return patchSurface(m, u, k ?? 'plain'); };
  const r = rng(41), M = {}, fasad = (k, w, h, gambar, kuat = 7) => { const p = facadePad(w, h); gambar(p); const t = canvasPBR(...p.C, kuat); M[k] = std(t, {}, 'facade'); return t; };
  const terang = []; for (const [k, d] of [['nabawi', false], ['nabawiPintu', true]]) { const t = fasad(k, 512, 1024, p => nabawi(p, r, d)); M[k].emissiveMap = t.map; M[k].emissive.set(0xffdfae); terang.push(M[k]); }
  for (const k of ['hotelLengkung', 'hotelRawasyin', 'hotelLurus', 'toko', 'masjid']) fasad(k, 512, 640, p => hotel(p, r, k)); fasad('polos', 256, 256, p => batu(p, r, 4, 2), 4);
  const aspal = tanah([.24, .24, .245], [.3, .295, .29], 5, 60);
  Object.assign(M, {
    menara: std(skala(canvasPBR(...(p => (batu(p, r, 6, 3), p.C))(facadePad(512, 512)), 3), 1.4), { emissive: 0xffe3b8 }), emas: std({}, { color: 0xc89a3c, metalness: .85, roughness: .3, emissive: 0xc8923a }), kubahHijau: std({}, { color: 0x1d6b43, roughness: .5, emissive: 0x1d6b43 }), kubahPerak: std({}, { color: 0xb9bcbc, roughness: .34, metalness: .55, emissive: 0x9a9c9c }), kubahBatu: std({}, { color: 0xd9d2c3, roughness: .7, emissive: 0xd9c8a6 }),
    atap: std(skala(S.paving({ nx: 6, ny: 6, base: [.83, .8, .74], tintB: [.72, .68, .62], vary: .05, seed: 3, gap: .03, round: .04 }), 9)), atapDatar: std(skala(S.plaster({ seed: 12, stain: .3 }), 6), { color: 0xc9c2b4 }), besi: std({}, { color: 0x3b3a37, roughness: .5, metalness: .4 }),
    dasar: std(skala(S.paving({ nx: 8, ny: 8, base: [.66, .62, .55], tintB: [.6, .55, .49], vary: .07, seed: 4, gap: .014, round: .04, strength: 3 }), 5), {}, 'ground'), marmer: std(skala(marmer(), 12.8), { color: 0xfff1df, ...off(2) }, 'polished'), aspal: std(skala(aspal, 5), off(4), 'ground'), kerb: std({}, { color: 0xcfc8ba, roughness: .85, ...off(3) }, 'ground'), jalur: std(skala(S.paving({ nx: 5, ny: 10, base: [.72, .66, .58], tintB: [.62, .5, .43], vary: .08, seed: 8, gap: .05 }), 2.4), off(5), 'ground'), garis: std({}, { color: 0xd8d5cc, roughness: .8, ...off(6) }, 'ground'),
    rumput: std(skala(S.grass(), 3), off(5), 'ground'), pasir: std(skala(tanah([.58, .5, .41], [.68, .6, .5], 9), 7), off(3), 'ground'), gunung: std(skala(tanah([.8, .78, .76], [1, .98, .95], 11, 12), 420)),
  });
  M.malam = n => { for (const m of terang) m.emissiveIntensity = n * .26; M.menara.emissiveIntensity = n * .2; M.emas.emissiveIntensity = n * .45; M.kubahHijau.emissiveIntensity = n * .22; M.kubahPerak.emissiveIntensity = n * .3; M.kubahBatu.emissiveIntensity = n * .16; };
  return { M, polos };
}
