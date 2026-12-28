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
- Efek: `ao, contact, ssr, fog, bloom, shafts, tonemap, grading, mirror, shadows, softShadows, subsurface, rim, wet, rain, lamps`. `contact` mati di `rendah`; `softShadows` dan `ssr` menyala mulai `tinggi`.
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
- `bakeLamps(uniforms, [[x, z, kuat]], { half, radius })` untuk lampu jalan.

## Tekstur dan bentuk
- `paving, plaster, rooftile, grass, bakePBR(ukuran, (u, v) => ({ h, r, g, b, rough }))`
- `MeshBuilder`: `quad, tri, add(geometry, matrix, tint), build()`
- `sweep(builder, denah, [[keluar, y], ...], tint)`: lis, kornis, plint. `hipRoof`, `cap`, `ribbon`, `offsetRing`.
- `new ChunkGrid(100).at(x, z, namaMaterial)` lalu `.meshes(materials)`.
- `scatter(parent, [{ geometry, material }], [{ x, y, z, ry, s, color }])`.

Denah harus berluas positif menurut `ringArea`. Balik urutannya bila negatif.
Permukaan yang berhimpit di y = 0 (jalan di atas trotoar) memakai `polygonOffset` bertingkat, bukan jarak Y.
