// Adegan uji: tiap benda menonjolkan satu efek. Dipakai test/efek.test.mjs.
import * as THREE from 'three';
import { Stage, PRESETS, patchSurface } from '../../skills/swastamita/assets/lib/index.js';
PRESETS.uji = { ...PRESETS.pagi, sun: [250, 32], fog: 0, shafts: 0, cover: .3 };
const stage = new Stage(document.querySelector('canvas'), { quality: 'tinggi', preset: 'uji' }), { scene, uniforms: u } = stage;
const mat = (o, kind, opt) => { const m = new THREE.MeshStandardMaterial(o); m.userData.noTint = true; return patchSurface(m, u, kind, opt); };
const taruh = (g, m, x, y, z, bayang = true) => { const b = new THREE.Mesh(g, m); b.position.set(x, y, z); b.castShadow = bayang; b.receiveShadow = true; scene.add(b); return b; };
taruh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), mat({ color: 0x9a948a, roughness: .95 }), 0, 0, 0, false);
const abu = mat({ color: 0xb8aa98, roughness: .9 });
for (let i = 0; i < 9; i++) taruh(new THREE.BoxGeometry(.07, .05 + i * .012, .07), abu, -1.2 + i * .3, .03, 5); // benda kecil: bayangan kontak
taruh(new THREE.CylinderGeometry(.18, .18, 14, 20), abu, 7, 7, -6); taruh(new THREE.BoxGeometry(5, .3, 3), abu, 7, 9, -6); // tiang: bayangan melebar
taruh(new THREE.BoxGeometry(6, .3, 7), mat({ color: 0x30343a, roughness: .08, metalness: .9 }), 0, .25, -3.5); for (const [x, c] of [[-1.8, 0xc8402c], [0, 0xe0b030], [1.8, 0x2f7fc0]]) taruh(new THREE.BoxGeometry(.9, 2, .9), mat({ color: c, roughness: .7 }), x, 1.4, -4.5); // lantai mengilap bukan di y=0: SSR
taruh(new THREE.PlaneGeometry(2.6, 2.6, 1, 1), mat({ color: 0x5c9a3a, roughness: .7, side: THREE.DoubleSide }, 'plain', { subsurface: 1 }), -6, 1.6, -2).rotation.y = -1.2; // kain tipis
taruh(new THREE.SphereGeometry(1, 48, 32), mat({ color: 0x2a2f3a, roughness: .8 }, 'plain', { rim: 1 }), -4, 1, 2);
Object.assign(stage.views, { kontak: { from: [0, .7, 6.6], to: [0, 0, 4.9] }, lembut: { from: [2, 3, 4], to: [12, 0, -8] }, ssr: { from: [0, 2.2, 3], to: [0, .6, -4] }, tembus: { from: [-1, 1.7, 1], to: [-6, 1.5, -2] }, bola: { from: [-2.5, .8, 4.5], to: [-3.6, .3, 2] }, tepi: { from: [.5, 1.6, 4], to: [-4, 1, 2] } });
stage.setView('ssr'); stage.start();
