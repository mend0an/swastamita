---
name: swastamita
description: Mempercantik scene 3D Three.js/WebGL (game, kota, lanskap, produk, digital twin) dengan teknik rendering yang dipilih sesuai suasana lalu diukur FPS-nya. Gunakan saat pengguna minta scene 3D dibuat lebih realistis, sinematik, bagus, atau tidak seperti kotak polos; saat menyebut PBR, bayangan, contact shadow, soft shadow, ambient occlusion, subsurface, rim light, refleksi, SSR, genangan, hujan, kabut, god rays, bloom, tone mapping, color grading, texture/normal/shadow mapping, sky dome, planar reflection, parallax, alpha cutout, camera projection, light baking, depth of field, sprite animation, atau skeletal animation; atau saat ingin membuat kota 3D dari OpenStreetMap. Use for making Three.js/WebGL scenes look realistic or cinematic, with measured GPU cost. Bukan untuk UI 2D, grafik data, atau render Blender/Unity/Unreal.
license: MIT
metadata:
  version: "0.3.0"
---

# Swastamita

Tujuan: scene 3D yang meyakinkan, sesuai suasana yang diminta, dan tetap lancar. Kualitas datang dari urutan dan pilihan, bukan dari banyaknya efek.

## Alur kerja

1. **Lihat dulu.** Panggil `inspect_scene` dan `capture_scene` (server MCP `swastamita`). Catat GPU, FPS, draw call, segitiga, dan simpan potret awal. Bila MCP tidak ada, jalankan scene dengan alat browser yang tersedia dan katakan bahwa FPS belum diukur.
2. **Tetapkan suasana dalam satu kalimat**: waktu, cuaca, sumber cahaya utama. Contoh: "sore sehabis hujan, matahari rendah dari barat, lampu mulai menyala". Bila pengguna sudah menyebutkannya, jangan bertanya lagi.
3. **Pilih 3 sampai 5 teknik** dari [references/teknik.md](references/teknik.md) yang paling mendukung kalimat itu. Jangan memasang semuanya.
4. **Terapkan berurutan**, dan potret setelah tiap lapis:
   bentuk dan skala → material → cahaya dan bayangan → permukaan basah/air → kabut → bloom, tone mapping, grading.
   Efek akhir tidak bisa menyelamatkan bentuk dan material yang lemah.
5. **Ukur** dengan `compare_effect` pada sudut terberat. Efek yang mahal tetapi hampir tak terlihat harus dilepas atau dipindah ke mutu tinggi.
6. **Periksa** daftar di bawah, lalu laporkan FPS sebelum/sesudah, GPU yang dipakai, dan apa yang dilepas.

## Memakai modul siap pakai

Salin `assets/lib/` ke proyek (butuh `three` 0.180 atau lebih baru; diuji pada 0.188), lalu mulai dari [assets/starter.js](assets/starter.js). `Stage` sudah merangkai langit, matahari, kabut, refleksi, hujan, efek akhir, dan mutu otomatis. API ada di [references/modul.md](references/modul.md).

Proyek sudah punya renderer sendiri? Jangan ganti semuanya. Ambil modul yang perlu saja: `textures.js`, `geometry.js`, dan `scatter.js` berdiri sendiri. Ikuti gaya kode dan bundler proyek itu.

Agar alat MCP bisa mengganti sudut, suasana, dan efek, scene harus membuka `window.__swastamita`. `Stage` melakukannya otomatis; untuk scene lain lihat [references/protokol.md](references/protokol.md).

## Kota dari data nyata

Baca [references/kota-osm.md](references/kota-osm.md) bila tempatnya sungguhan. Denah dan jalan harus dari data, bukan tebakan. Sebutkan mana yang data dan mana yang perkiraan. Atribusi OpenStreetMap wajib tampil.

## Periksa sebelum selesai

- Skala benar: mata manusia 1,6–1,7 m, lantai 3,2–4,2 m, pintu 2,1–3 m.
- Benda menapak tanah: ada bayangan dan tidak ada yang melayang atau tenggelam. Kaki orang yang berjalan tidak meluncur.
- Tidak ada ubin tekstur yang jelas berulang, sambungan, atau permukaan berkedip (z-fighting).
- Warna kabut sama dengan warna cakrawala.
- Putih tidak gosong dan bayangan tidak hitam pekat. Bloom hanya pada sumber cahaya.
- Dilihat dari minimal tiga sudut dan semua suasana, termasuk dari atas bila kamera bisa ke sana.
- Konsol tanpa galat. FPS diukur pada GPU sungguhan, bukan render perangkat lunak.
- Layar HP dicoba bila scene akan dibuka di HP.

## Jangan

- Menyebut efek yang tidak ada di kode, atau angka FPS yang tidak diukur.
- Memakai bloom, vignette, atau kabut tebal untuk menutupi model yang kasar.
- Menambah detail karangan pada bangunan nyata tanpa menandainya sebagai perkiraan.
- Mengunduh aset tanpa memeriksa lisensinya.
