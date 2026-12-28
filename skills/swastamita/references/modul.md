# API modul

Semua diekspor dari `assets/lib/index.js`. Satuan meter, Y ke atas, warna linear.

## Stage
```js
const stage = new Stage(canvas, { quality: 'sedang', preset: 'senja', auto: true, fov: 62 });
stage.scene; stage.camera; stage.uniforms; stage.effects.ao.set(false);
stage.views.depan = { from: [0, 1.7, 12], to: [0, 3, 0] };
stage.setPreset('hujan'); stage.setQuality('tinggi'); stage.setView('depan');
stage.start(dt => { /* gerak */ });
```
- Suasana: `pagi`, `senja`, `malam`, `hujan`. Suasana sendiri: `stage.setPreset({ ...PRESETS.senja, fog: .004 })`.
- Mutu: `rendah`, `sedang`, `tinggi`, `ultra`. `auto: true` menurunkan resolusi lalu mutu bila bingkai di atas 25 ms.
- Efek: `ao, contact, ssr, fog, bloom, shafts, tonemap, grading, mirror, shadows, softShadows, subsurface, rim, wet, rain, lamps, parallax, projection, bake, sprites, cutout, dof`. `contact` mati di `rendah`; `softShadows`, `ssr`, dan `dof` menyala mulai `tinggi`; `parallax` mulai `sedang`.
- Bayangan lembut: `stage.atmosphere.softness` (bawaan .03; matahari asli sekitar .01), lalu `stage.atmosphere.fitSoft()`. `Stage` menambal shader bayangan three secara global, jadi berlaku juga untuk material tanpa `patchSurface`.
- Bayangan kontak: `stage.pipeline.contactLength` (meter, bawaan .45) dan `stage.pipeline.amount.contact`. Tidak perlu mengubah material.
- `stage.mirror.hide.push(tanah)`: permukaan yang memantulkan wajib disembunyikan dari cermin.
- `stage.mirror.always = kamera => boolean`: refleksi tetap digambar saat kering, misalnya di dekat kolam.

## Permukaan
`patchSurface(material, stage.uniforms, jenis)` untuk `MeshStandardMaterial`. Jenis: `plain`, `facade`, `ground`, `water`, `polished` (marmer mengilap yang selalu memantul).
- Geometri butuh atribut `aTint` (rgb cat + angka acak). `MeshBuilder` membuatnya. Untuk geometri biasa: `material.userData.noTint = true` sebelum ditambal.
- `ground` dan `water` harus datar di `y = stage.mirror.y` (bawaan 0).
- `facade` membaca topeng dari `roughnessMap`: R cat, G kekasaran, B kaca. Buat dengan `canvasPBR(warna, tinggi, topeng)`.
- SSR otomatis untuk semua material yang ditambal dengan kekasaran di bawah .7. `ground`, `water`, dan `polished` memakai cermin bidang datar selama cermin aktif, dan SSR bila tidak.
- Cahaya tembus dan cahaya tepi dipilih per material: `patchSurface(m, u, 'plain', { subsurface: .7, subsurfaceColor: [1, .85, .6], thickness: .5, rim: .4 })`. `thickness` (meter) adalah tebal benda yang masih ditembus cahaya. Butuh matahari sebagai `DirectionalLight` pertama. Ubah saat berjalan lewat `m.userData.tembus`.
- Parallax: `{ parallax: .05, parallaxFar: 45, parallaxBase: 1 }`. Kedalaman dalam meter, dibaca dari alfa `roughnessMap` (`bakePBR` dan `canvasPBR` mengisinya). Semua peta harus memakai `repeat` yang sama. Untuk fasad pakai `parallaxBase: .5` supaya bidang dinding tetap di tempat di sudut bangunan.
- `bakeLamps(uniforms, [[x, z, kuat]], { half, radius })` untuk lampu jalan.

## Light baking
```js
await renderer.compileAsync(scene, camera);
stage.bakeLight({ min: [-60, 0, -60], max: [60, 24, 60], cell: [2, 1.5, 2], fill: .2, hide: [mobil, orang] });
stage.lightBake.restart(); // setelah bangunan berubah; dipanggang ulang bertahap, satu arah per bingkai
```
Menyimpan langit yang terlihat dan satu pantulan matahari di tekstur 3D, tanpa UV kedua. Berlaku untuk semua material yang ditambal `patchSurface`, termasuk benda bergerak. Pantulan ikut diperbarui saat `setPreset`. `fill` adalah cahaya terkecil di tempat tertutup: naikkan ke sekitar .5 bila peneduhnya kain. Dinding yang lebih tipis dari `cell` bisa bocor.

## Depth of field
`new Stage(canvas, { dof: true })`, lalu `stage.pipeline.lens = { fstop: 1.4, focus: 'auto', max: 14 }`. `focus` bisa jarak dalam meter. Mengikuti lensa asli: buram halus pada sudut lebar, kuat saat zoom.

## Alpha cutout
`patchSurface(cutout(new THREE.MeshStandardMaterial({ map: cutoutTexture(kanvas), side: THREE.DoubleSide })), u)`. Ukuran kanvas pangkat dua. Tepi halus butuh MSAA, jadi mulai mutu `sedang`.

## Animasi sprite
`stage.addSprites(new Sprites(flipbook((g, i, n) => { /* gambar bingkai i pada n x n */ }, { frames: 8, cols: 4 }), [{ x, y, z, s, fps, phase, radius, speed, bob }], { blend: 'cutout' }))`. `radius` di atas 0 membuatnya berkeliling, dan gambar harus menghadap kanan. `blend`: `cutout` burung, `alpha` asap, `add` api.

## Proyeksi kamera
```js
const p = new CameraProjector({ texture, from, to, fov: 30, aspect: 2, near: 1, far: 200, mode: 'color' });
patchSurface(material, u, 'plain', { projector: p });
p.occlude(renderer, objek); // sekali, atau setiap kali objeknya bergerak
```
Mode `color` (matte painting, poster), `multiply` (relief, abu-abu .5 netral), `light` (proyektor). Satu material menerima satu proyektor. Gambar tertarik bila dilihat jauh dari posisi proyektor.

## Animasi rangka
```js
const rig = humanRig(), klip = bakeClips(rig, [walkClip(rig, { stride: 1.4 }), idleClip(rig)]);
const orang = new SkinnedCrowd(skinGeometry(geometri, (x, y) => humanWeights(rig, 0, x, y)), material, klip, [{ x, z, ry, clip: 'walk', phase: .3, speed: 1 }]);
stage.hooks.push((dt, t) => orang.update(t));
```
- Dari glTF: `bakeClips({ root: gltf.scene, skeleton: mesh.skeleton }, gltf.animations, { bind: mesh.bindMatrix })`, lalu pakai `mesh.geometry`. Untuk satu tokoh, `SkinnedMesh` dan `AnimationMixer` milik three sudah cukup.
- Material `patchSurface` harus ditambal sebelum masuk `SkinnedCrowd`, dan tidak dipakai bersama benda lain.
- `SkinnedCrowd` tidak memindahkan orang. Kalau badan digeser, lajunya harus `stride x speed / duration` supaya telapak tidak meluncur. Untuk shader sendiri: `skinGLSL(n)` dan `klip.clips.walk.start`.

## Tekstur dan bentuk
- `paving, plaster, rooftile, grass, bakePBR(ukuran, (u, v) => ({ h, r, g, b, rough }))`
- `MeshBuilder`: `quad, tri, add(geometry, matrix, tint), build()`
- `sweep(builder, denah, [[keluar, y], ...], tint)`: lis, kornis, plint. `hipRoof`, `cap`, `ribbon`, `offsetRing`.
- `new ChunkGrid(100).at(x, z, namaMaterial)` lalu `.meshes(materials)`.
- `scatter(parent, [{ geometry, material }], [{ x, y, z, ry, s, color }])`.

Denah harus berluas positif menurut `ringArea`. Balik urutannya bila negatif.
Permukaan yang berhimpit di y = 0 (jalan di atas trotoar) memakai `polygonOffset` bertingkat, bukan jarak Y.
