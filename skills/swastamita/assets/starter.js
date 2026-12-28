// Scene awal: pelataran basah, beberapa bangunan, dan lampu. Ganti isinya dengan scene Anda.
import * as THREE from 'three';
import { Stage, MeshBuilder, sweep, hipRoof, cap, paving, plaster, rooftile, patchSurface, bakeLamps, scatter, rng } from './lib/index.js';
const stage = new Stage(document.querySelector('canvas'), { quality: 'sedang', preset: 'senja', auto: true }), { scene, uniforms: u } = stage;
const mat = (maps, kind = 'plain', extra = {}) => patchSurface(new THREE.MeshStandardMaterial({ ...maps, roughness: 1, ...extra }), u, kind);
const mats = { tanah: mat(paving(), 'ground'), dinding: mat(plaster()), atap: mat(rooftile()) }, b = { tanah: new MeshBuilder(), dinding: new MeshBuilder(), atap: new MeshBuilder() }, r = rng(7);
cap(b.tanah, [[-150, -150], [150, -150], [150, 150], [-150, 150]], 0, [1, 1, 1, 0], .45); // UV .45: satu ubin tekstur tiap 2,2 m
for (let i = 0; i < 14; i++) { const x = (i % 2 ? 1 : -1) * (13 + r() * 2), z = -Math.floor(i / 2) * 13, w = 5, d = 5.6, h = 5 + r() * 5, ring = [[x - w, z - d], [x + w, z - d], [x + w, z + d], [x - w, z + d]], tint = [.9, .75 + r() * .2, .6 + r() * .3, 0]; sweep(b.dinding, ring, [[.12, 0], [.12, .6], [0, .7], [0, h - .4], [.3, h - .2], [.3, h]], tint, .3); hipRoof(b.atap, ring, h); }
for (const k in b) { const m = new THREE.Mesh(b[k].build(), mats[k]); m.castShadow = k !== 'tanah'; m.receiveShadow = true; scene.add(m); if (k === 'tanah') stage.mirror.hide.push(m); }
const lamps = Array.from({ length: 12 }, (_, i) => ({ x: i % 2 ? 6 : -6, z: 6 - Math.floor(i / 2) * 14 })), iron = new THREE.MeshStandardMaterial({ color: 0x1c2422, roughness: .5 }), glow = new THREE.MeshStandardMaterial({ emissive: 0xffb765, emissiveIntensity: 5 });
scatter(scene, [{ geometry: new THREE.CylinderGeometry(.06, .1, 3.4, 10).translate(0, 1.7, 0), material: iron }, { geometry: new THREE.SphereGeometry(.2, 16, 12).translate(0, 3.55, 0), material: glow, shadow: false }], lamps); bakeLamps(u, lamps.map(l => [l.x, l.z]), { half: 150 });
Object.assign(stage.views, { jalan: { from: [0, 1.7, 14], to: [0, 3.2, -30] }, atas: { from: [30, 30, 25], to: [0, 0, -30] } });
stage.setView('jalan'); stage.start();
