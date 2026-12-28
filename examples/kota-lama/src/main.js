import * as THREE from 'three';
import * as S from '../../../skills/swastamita/assets/lib/index.js';
import data from '../data/kota-lama.json';
import { makeFacades } from './facades.js';
import { buildCity, buildGround, buildSuburbs } from './city.js';
import { blenduk, tawang } from './landmarks.js';
import { buildProps } from './props.js';
import { pasangJelajah, tandaiSuasana } from '../../bersama/jelajah.js';
const kolam = S.pairs(data.water[0]), inAir = (x, z) => S.inside(kolam, x, z);
const $ = s => document.querySelector(s), touch = matchMedia('(pointer:coarse)').matches, q = new URLSearchParams(location.search);
const PLACES = {
  blenduk: { nama: 'Gereja Blenduk', from: [3.4, 1.7, 41], to: [-1.5, 10.5, -4], teks: 'Sejarah gereja ini berawal pada 1753. Dalam bahasa Jawa, "mblenduk" berarti menggembung, seperti kubahnya.' },
  srigunting: { nama: 'Taman Srigunting', from: [47, 1.7, 9], to: [2, 8, -6], teks: 'Dahulu bagian dari lapangan parade. Sekarang menjadi taman teduh di samping Gereja Blenduk.' },
  marba: { nama: 'Gedung Marba', from: [19, 1.7, 15], to: [48, 4.2, 37], teks: 'Gedung bata merah ini berkaitan dengan saudagar Marta Badjunet. Namanya diambil dari nama itu.' },
  suprapto: { nama: 'Jalan Letjen Suprapto', from: [-72, 1.7, 33.5], to: [10, 5.5, 22], teks: 'Jalan utama Kota Lama, dari Jembatan Berok di barat menuju Bubakan di timur.' },
  spiegel: { nama: 'Gedung Spiegel', from: [90, 1.7, 26], to: [111, 4.4, 2], teks: 'Berawal sebagai toko serba ada pada 1895, lalu dipugar dan dipakai lagi sebagai tempat kuliner.' },
  polder: { nama: 'Polder Tawang', from: [101, 2.3, -291], to: [32, 7, -400], teks: 'Kolam pengendali banjir dan rob di depan Stasiun Tawang. Stasiun di seberangnya diresmikan pada 1 Juni 1914.' },
  atas: { nama: 'Dari atas', from: [118, 62, 128], to: [-6, 4, -22], terbang: true, teks: 'Denah bangunan dan jalan mengikuti data OpenStreetMap.' },
};
async function boot() {
  const say = t => { $('#status').textContent = t; return new Promise(r => setTimeout(r, 30)); };
  const stage = window.stage = new S.Stage($('#scene'), { quality: q.get('mutu') ?? (touch ? 'rendah' : 'sedang'), preset: 'senja', auto: !q.has('mutu') }), { scene, camera, uniforms: u, renderer } = stage;
  await say('Menyiapkan bahan bangunan'); const mats = makeFacades(u), std = (t, o = {}, k = 'plain') => S.patchSurface(new THREE.MeshStandardMaterial({ ...t, roughness: 1, ...o }), u, k), scaled = (t, m) => { for (const x of Object.values(t)) x.repeat.setScalar(1 / m); return t; }, off = n => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n * 6 });
  Object.assign(mats, { genteng: std(S.rooftile()), atapDatar: std(S.plaster({ seed: 12, stain: .5 }), { color: 0x9a968e }), tembaga: std({}, { color: 0x8a4a36, roughness: .52, metalness: .25, side: THREE.DoubleSide }), besi: std({}, { color: 0x20211f, roughness: .5 }), batu: std(scaled(S.plaster({ seed: 6 }), 1), { color: 0xa9a59c }), kaca: std({}, { color: 0x20272a, roughness: .1 }) });
  const slab = S.paving({ nx: 5, ny: 5, base: [.6, .57, .53], tintB: [.56, .43, .37], vary: .1, seed: 4, gap: .035, round: .05 }), sett = S.paving({ nx: 9, ny: 18, base: [.44, .42, .41], tintB: [.37, .35, .35], vary: .16, seed: 9, gap: .07 });
  Object.assign(mats, { trotoar: std(scaled(slab, 2.4), {}, 'ground'), trotoar2: std(slab, off(5), 'ground'), rumput: std(scaled(S.grass(), 3), off(1), 'ground'), air: std({}, { color: 0x1c3a35, ...off(2) }, 'water'), kerb: std({}, { color: 0xb9b4a8, roughness: .85, ...off(3) }, 'ground'), jalan: std(scaled(sett, 2.2), off(4), 'ground') });
  await say('Membangun 2.100 bangunan'); const ground = buildGround(data, mats, scene), city = buildCity(data, mats, scene); city.col.add(S.pairs(data.water[0])); stage.mirror.hide.push(...ground); blenduk(scene, mats); tawang(scene, mats);
  await say('Menanam pohon dan memasang lampu'); const props = buildProps(stage, data, city, mats); const flood = new THREE.SpotLight(0xffd9a0, 0, 90, .62, .8, 1.2); flood.position.set(-1, 1, 34); flood.target.position.set(-1, 13, -4); scene.add(flood, flood.target); const night = () => { props.night(u.uNight.value); flood.intensity = u.uNight.value > .5 ? 90 * u.uNight.value : 0; tandaiSuasana(stage); }; stage.onpreset = night; night(); buildSuburbs(data, mats, scene); stage.mirror.always = c => c.position.z < -190 || c.position.y > 12;
  Object.assign(stage.views, PLACES);
  const step = pasangJelajah(stage, PLACES, city.col, { tanpa: ['subsurface', 'rim'], isi: (x, z) => !!city.at(x, z) || inAir(x, z) });
  stage.setView(q.get('tempat') in PLACES ? q.get('tempat') : 'blenduk'); if (q.get('suasana') in S.PRESETS) stage.setPreset(q.get('suasana'));
  await say('Menyalakan lampu'); await renderer.compileAsync(scene, camera); stage.render(0); $('#muat').hidden = true; $('#ui').hidden = false; stage.start(step); 
}
boot().catch(e => { console.error(e); $('#status').textContent = 'Scene gagal dimuat. Pastikan akselerasi grafis (WebGL 2) di browser aktif, lalu muat ulang halaman. Rincian: ' + e.message; });
