# Swastamita

Skill untuk Claude Code, Codex, dan Antigravity yang membantu agen mempercantik scene 3D Three.js: memilih teknik sesuai suasana, menerapkannya berurutan, lalu mengukur biaya GPU-nya.

*Swastamita* berarti pemandangan matahari terbenam.

![Gereja Blenduk saat senja](docs/blenduk-senja.jpg)

| Malam | Hujan | Polder Tawang |
|---|---|---|
| ![Blenduk malam](docs/blenduk-malam.jpg) | ![Jalan Letjen Suprapto saat hujan](docs/suprapto-hujan.jpg) | ![Refleksi Stasiun Tawang](docs/polder-senja.jpg) |

Keempat gambar berasal dari contoh [Jelajah Kota Lama Semarang](examples/kota-lama).

## Pasang

Butuh [Node.js](https://nodejs.org) 20 atau lebih baru, Git, dan Chrome atau Edge.

```
git clone https://github.com/mend0an/swastamita.git
cd swastamita
node install.mjs
```

Pemasang mencari agen yang ada, menyalin skill, dan mendaftarkan server MCP. Konfigurasi lama disalin dulu ke berkas `.bak-swastamita`. Setelah itu, mulai ulang agennya. Folder repo jangan dipindah atau dihapus, karena server MCP berjalan dari sana.

| Perintah | Guna |
|---|---|
| `node install.mjs --dry-run` | Lihat rencana tanpa mengubah apa pun |
| `node install.mjs --only codex` | Pasang untuk satu agen |
| `git pull`, `npm ci`, lalu `node install.mjs` | Perbarui |
| `node install.mjs --uninstall` | Lepas |

## Pakai

> Pakai swastamita, buat scene ini terasa habis hujan sore hari.

> Pakai swastamita, FPS-nya turun. Cari efek mana yang paling mahal.

## Isi

- **Skill** (`skills/swastamita`): alur kerja, panduan memilih teknik, dan modul Three.js siap pakai: tekstur PBR prosedural, instancing, bayangan, ambient occlusion, kabut, permukaan basah, refleksi, hujan, bloom, ACES, dan color grading.
- **Server MCP** (`mcp`): `inspect_scene`, `capture_scene`, `measure_scene`, `compare_effect`. Berjalan lokal dengan Chrome tanpa jendela, dan tidak mengirim data ke mana pun.
- **Contoh** (`examples/kota-lama`): buka `index.html` langsung di Chrome atau Edge, tanpa server.

## Kembangkan

```
npm ci
npm run build    # examples/kota-lama/src menjadi app.js
npm test
```

Uji grafis membuka Chrome dan memakai GPU, jadi jalankan di komputer dengan akselerasi grafis.

## Batas

- Hanya Three.js dengan `WebGLRenderer`. WebGPU belum didukung.
- Belum ada awan volumetrik, SSR, caustics, dan motion blur.
- Di contoh Kota Lama, denah, jalan, dan sebagian pohon dari OpenStreetMap. Tinggi bangunan, fasad, warna, dan letak lampu sebagian besar perkiraan. Rumah di luar radius 520 m hanya latar.

## Lisensi

Kode: [MIT](LICENSE). Data peta di `examples/kota-lama/data` dan yang tertanam di `app.js`: © [kontributor OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0. Three.js: MIT.
