import * as THREE from 'three';
import * as S from '../../../skills/swastamita/assets/lib/index.js';
import data from '../data/madinah.json';
import medan from '../data/medan.json';
import { buatBahan } from './bahan.js';
import { buatKota, buatTanah, buatCakrawala, PELATARAN } from './kota.js';
import { buatNabawi, buatPayung } from './nabawi.js';
import { buatOrang } from './orang.js';
import { buatProps } from './props.js';
import { pasangJelajah, tandaiSuasana } from '../../bersama/jelajah.js';
const $ = s => document.querySelector(s), touch = matchMedia('(pointer:coarse)').matches, q = new URLSearchParams(location.search), P = S.PRESETS;
delete P.hujan; const kering = { wet: 0, rain: 0, fogFall: .012 };
Object.assign(P, {
  subuh: { ...P.senja, ...kering, sun: [104, 3], sunColor: [1, .62, .42], sunPower: .55, zenith: [.035, .07, .2], horizon: [.42, .27, .3], glow: [.75, .33, .16], cloudLit: [.55, .3, .28], cloudDark: [.07, .08, .15], cover: .42, fog: .00016, night: .95, exposure: 1.2, stars: .5, shafts: 0, env: 1, tint: [1, 1, 1.02] },
  pagi: { ...P.pagi, ...kering, sun: [112, 42], sunColor: [1, .9, .74], sunPower: 4.4, zenith: [.17, .29, .5], horizon: [.8, .78, .74], glow: [.7, .56, .36], cover: .3, fog: .00011, exposure: .95, shafts: .1, env: .72 },
  senja: { ...P.senja, ...kering, sun: [252, 13], fog: .00018, night: .5, exposure: .84, shafts: .5 }, malam: { ...P.malam, ...kering, fog: .00014, cover: .3, exposure: 1.35 },
});
const PLACES = {
  hijau: { nama: 'Kubah Hijau', from: [-14, 1.7, 112], to: [24, 17, 26], teks: 'Kubah di sisi selatan Masjid Nabawi, di atas makam Nabi Muhammad ﷺ. Dicat hijau pada 1837.' },
  payung: { nama: 'Payung pelataran', from: [-96, 1.7, -292], to: [-20, 10, -236], teks: 'Payung raksasa meneduhkan pelataran marmer di siang hari dan dilipat saat matahari terbenam. Tekan Payung untuk mencobanya.' },
  baqi: { nama: 'Baqi', from: [345, 5.5, 72], to: [140, 13, -20], terbang: true, teks: 'Pemakaman utama Madinah sejak masa Nabi, tepat di timur pelataran. Makamnya sederhana, tanpa nama.' },
  ghamama: { nama: 'Masjid Ghamama', from: [-412, 1.7, 262], to: [-430, 7, 215], teks: 'Masjid kecil di barat daya. Menurut riwayat, tempat ini pernah dipakai Nabi untuk salat Id.' },
  kiblat: { nama: 'Pelataran selatan', from: [-104, 1.7, 184], to: [-4, 24, 30], teks: 'Sisi kiblat menghadap selatan, ke arah Makkah.' },
  hotel: { nama: 'Kawasan hotel utara', from: [-250, 42, -262], to: [-60, 16, -430], terbang: true, teks: 'Deretan hotel di utara masjid. Tinggi gedungnya perkiraan karena belum tercatat di peta.' },
  uhud: { nama: 'Arah Gunung Uhud', from: [20, 78, 150], to: [40, 40, -700], terbang: true, teks: 'Gunung Uhud di cakrawala utara. Bentuk gunungnya dari data ketinggian asli.' },
  atas: { nama: 'Dari atas', from: [330, 215, 330], to: [-10, 0, -90], terbang: true, teks: 'Denah masjid, menara, dan jalan mengikuti data OpenStreetMap.' },
};
async function boot() {
  const say = t => { $('#status').textContent = t; return new Promise(r => setTimeout(r, 30)); };
  const stage = window.stage = new S.Stage($('#scene'), { far: 14000, near: .25, quality: q.get('mutu') ?? (touch ? 'rendah' : 'tinggi'), preset: 'pagi', auto: !q.has('mutu') }), { scene, camera, uniforms: u, renderer, atmosphere: atm } = stage;
  await say('Menyiapkan marmer dan batu'); const { M, polos } = buatBahan(u); await say('Membangun kota'); const tanah = buatTanah(data, M, scene), kota = buatKota(data, M, scene); await say('Membangun Masjid Nabawi'); buatNabawi(data, M, scene); const payung = buatPayung(u, scene, kota.at, kota.col); await say('Membentuk pegunungan'); const jauh = buatCakrawala(medan, M, scene);
  await say('Menanam kurma'); const props = buatProps(stage, data, kota, payung, M, polos); await say('Menyambut peziarah'); const tiang = new Set(payung.titik.flatMap(t => [0, 1, -1].flatMap(i => [0, 1, -1].map(j => `${Math.round(t.x) + i},${Math.round(t.z) + j}`)))), bebas = (x, z) => props.kosong(x, z, .8) && !tiang.has(`${Math.round(x)},${Math.round(z)}`) && !S.inside(props.makam, x, z) && (S.inside(PELATARAN, x, z) || !props.dijalan(x, z, .3)), orang = stage.orang = buatOrang(stage, bebas, props.jalur);
  stage.mirror.hide.push(...tanah, ...jauh, ...orang.bayangan, ...props.armada); stage.mirror.always = c => c.position.y < 60; stage.effects.orang = { get: () => !orang.mati, set: v => orang.tampil(v) };
  const sorot = new THREE.DirectionalLight(0xffd7a0, 0); sorot.position.set(300, 160, 420); scene.add(sorot); // lampu sorot malam, memberi bentuk pada menara dan kubah
  let buka = 1; const setBuka = v => { buka = v; $('#payung').setAttribute('aria-pressed', !!v); }; $('#payung').onclick = () => setBuka(buka ? 0 : 1);
  stage.hooks.push(dt => { const b = payung.uBuka; if (b.value !== buka) { b.value += Math.sign(buka - b.value) * Math.min(Math.abs(buka - b.value), dt / 5); atm.sun.shadow.needsUpdate = true; } atm.setRange(camera.position.y > 45 ? 380 : camera.position.y > 14 ? 190 : 95); });
  const suasana = () => { const n = u.uNight.value; M.malam(n); props.malam(n); sorot.intensity = n > .4 ? n * .55 : 0; payung.kain.emissiveIntensity = .06 * (1 - n) ** 2 + .02; orang.malam(Math.min(1, n * 1.05)); tandaiSuasana(stage); setBuka(stage.preset === 'pagi' ? 1 : 0); if (!stage.siap) payung.uBuka.value = buka; }; stage.onpreset = suasana; suasana();
  stage.onquality = n => orang.atur({ rendah: .45, sedang: .75 }[n] ?? 1); stage.onquality(stage.quality); Object.assign(stage.views, PLACES);
  const step = pasangJelajah(stage, PLACES, kota.col, { batas: 860, tinggi: 420, tanpa: ['wet'], awal: 'tinggi', isi: (x, z) => !!kota.at(x, z) || S.inside(props.makam, x, z) }); delete stage.effects.rain;
  stage.setView(q.get('tempat') in PLACES ? q.get('tempat') : 'hijau'); if (q.get('suasana') in P) stage.setPreset(q.get('suasana'));
  await say('Menyalakan lampu'); await renderer.compileAsync(scene, camera); stage.render(0); stage.siap = true; $('#muat').hidden = true; $('#ui').hidden = false; stage.start(step);
}
boot().catch(e => { console.error(e); $('#status').textContent = 'Scene gagal dimuat. Pastikan akselerasi grafis (WebGL 2) di browser aktif, lalu muat ulang halaman. Rincian: ' + e.message; });
