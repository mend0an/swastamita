# Memilih teknik

Biaya adalah tingkat relatif, bukan angka pasti. Ukur dengan `compare_effect` di scene Anda.

| Teknik | Pakai ketika | Biaya | Modul | Tanda gagal |
|---|---|---|---|---|
| Instancing | Benda sama muncul lebih dari 20 kali | Menghemat | `scatter.js` | Semua kembar: acak putaran, skala, warna |
| Geometri per petak | Dunia lebih luas dari pandangan | Menghemat | `ChunkGrid` | Petak terlalu kecil membuat draw call naik |
| Tekstur PBR prosedural | Permukaan tampak seperti plastik polos | Rendah | `textures.js` | Ubin berulang: campur noise skala besar |
| Parallax (POM) | Nat, kusen, atau relung tampak rata dari dekat | Rendah–sedang | `patchSurface` `parallax` | Tekstur berenang: kecilkan kedalamannya |
| Proyeksi kamera | Lukisan atau foto harus melekat pada bentuk kasar: gunung, latar, poster, slide | Rendah | `projector.js` `projection` | Gambar tertarik: kamera terlalu jauh dari posisi proyektor |
| Alpha cutout | Daun, pagar, atau pelepah dari bidang datar | Rendah | `cutout.js` `cutout` | Daun menipis di kejauhan: pakai `cutoutTexture`, bukan tekstur biasa |
| Noda cuaca | Bangunan tua atau luar ruang | Rendah | `surface.js` `facade` | Terlalu merata, seperti filter kotor |
| Bayangan mengikuti kamera | Selalu, untuk luar ruang | Sedang | `atmosphere.js` | Berkedip saat bergerak: kunci ke texel |
| Bayangan lembut (PCSS) | Bayangan benda tinggi tampak setajam bayangan benda pendek | Sedang | `softshadow.js` `softShadows` | Berbintik atau bergerigi: kecilkan `atmosphere.softness` |
| Bayangan kontak | Benda kecil tampak melayang | Rendah–sedang | `pipeline.js` `contact` | Garis gelap mengikuti siluet: pendekkan `contactLength` |
| Ambient occlusion | Sudut dan celah tampak mengambang | Sedang–tinggi | `pipeline.js` `ao` | Lingkaran gelap di tepi benda |
| Langit + cahaya lingkungan | Selalu, sebelum menambah lampu | Rendah (dipanggang) | `atmosphere.js` | Bayangan hitam pekat |
| Light baking | Gang, serambi, dan kolong sama terangnya dengan tempat terbuka | Rendah (dipanggang) | `lightbake.js` `bake` | Bawah atap hitam: naikkan `fill`. Cahaya bocor: kecilkan `cell` |
| Kabut tinggi | Butuh kedalaman atau menutup batas dunia | Rendah | `fog` | Warna beda dengan cakrawala |
| Refleksi bidang datar | Air, lantai mengilap, jalan basah | Tinggi: scene digambar dua kali | `mirror.js` | Pantulan bergeser: tinggi bidang salah |
| Refleksi layar (SSR) | Logam, kaca, atau lantai mengilap yang miring atau tidak di `mirror.y` | Sedang | `surface.js` `ssr` | Pantulan putus di tepi layar: wajar, memudar ke langit |
| Permukaan basah | Hujan atau sesudahnya | Rendah + refleksi | `surface.js` `ground` | Seluruh tanah seperti cermin |
| Cahaya tembus (subsurface) | Daun, kain, atau kulit membelakangi matahari | Rendah | `patchSurface` `subsurface` | Seperti lampu: turunkan nilainya |
| Cahaya tepi (rim) | Tokoh atau benda gelap menyatu dengan latar | Rendah | `patchSurface` `rim` | Garis putih seperti stiker |
| Animasi rangka | Orang atau hewan bergerak, satu sampai ribuan | Rendah–sedang, tergantung segitiga | `skeleton.js` | Kaki meluncur: samakan laju badan dengan `stride` |
| Animasi sprite | Burung, asap, atau api kecil di kejauhan | Rendah | `sprites.js` `sprites` | Terlihat pipih dari dekat: jauhkan atau pakai model |
| Hujan GPU | Hujan sedang turun | Rendah–sedang | `rain.js` | Garis terlalu tebal atau putih |
| Peta cahaya lampu | Puluhan sampai ribuan lampu jalan | Rendah | `bakeLamps` | Cahaya menembus dinding |
| Jendela menyala | Senja dan malam | Rendah | `surface.js` `facade` | Semua menyala atau seragam |
| Berkas cahaya | Matahari rendah dan terlihat di layar | Sedang | `shafts` | Tetap ada saat matahari di belakang |
| Bloom | Ada sumber cahaya terang | Sedang | `bloom` | Dinding putih ikut berpendar |
| Depth of field | Potret, produk, atau zoom dengan satu pusat perhatian | Sedang | `dof` | Seperti miniatur: besarkan `fstop` |
| Tone mapping ACES | Selalu, bila cahaya HDR | Rendah | `tonemap` | Warna pudar: cek exposure dulu |
| Color grading | Terakhir | Rendah | `grading` | Kulit dan putih berubah warna |

## Paket awal

- **Siang cerah:** PBR, bayangan lembut, bayangan kontak, AO, kabut tipis, ACES.
- **Sore sehabis hujan:** PBR, permukaan basah + refleksi, kabut hangat, berkas cahaya, bloom kecil.
- **Malam kota:** jendela menyala, peta cahaya lampu, refleksi, bloom, kabut.
- **Hujan:** langit mendung, permukaan basah + refleksi, hujan, kabut tebal, saturasi turun.
- **Produk di studio:** cahaya lingkungan, bayangan lembut, AO, ACES. Tanpa kabut dan bloom.

## Bila FPS kurang

Urutan yang biasanya paling cepat terasa: turunkan resolusi render → kecilkan atau matikan refleksi → matikan SSR, AO, dan depth of field → matikan bayangan lembut → kecilkan peta bayangan → kurangi segitiga di kejauhan. Teknik yang belum ada di sini: awan volumetrik, caustics, motion blur. Jangan mengaku memilikinya. Light baking di sini adalah cahaya langit ditambah satu pantulan perkiraan, bukan path tracing. `subsurface` adalah pendekatan cahaya tembus satu lapis, bukan simulasi hamburan di dalam bahan. SSR hanya memantulkan yang tampak di layar pada bingkai sebelumnya.
