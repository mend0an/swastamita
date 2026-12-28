# Kota dari OpenStreetMap

1. Cetak kueri, lalu unduh lewat Overpass (minta izin pengguna sebelum mengakses internet):
   ```
   node scripts/osm-to-scene.mjs --query --center -6.9682,110.4275 --radius 500 > kueri.txt
   curl --data-urlencode data@kueri.txt https://overpass-api.de/api/interpreter -o osm.json
   ```
2. Ringkas: `node scripts/osm-to-scene.mjs osm.json kota.json --center -6.9682,110.4275 --radius 500`
3. Hasil dalam meter: X timur, Z selatan. `buildings[{ p, a, l, h, k, n }]` = denah datar, luas, lantai, tinggi, jenis, nama. Juga `roads, water, parks, trees, rail, areas` (alun-alun dan area pejalan kaki). Bangunan bisa punya `e` (nama Inggris), `m` (man_made, misalnya menara), dan `t` (tourism).

## Yang sering salah

- **Tinggi jarang tercatat.** Pakai `h`, lalu `l` × tinggi lantai, baru perkiraan dari luas. Sebutkan bahwa itu perkiraan.
- **Dinding menempel tetangga** tidak perlu jendela. Uji titik 0,7 m di luar dinding.
- **Persimpangan:** gambar pita kerb lebar dulu, lalu pita jalan di atasnya. Tepi persimpangan langsung rapi.
- **Bangunan penanda** dimodelkan khusus di atas denah aslinya. Periksa titiknya benar-benar di dalam denah supaya tidak melayang.
- **Tepi data** perlu pengisi cakrawala sederhana dan kabut. Tandai sebagai bukan bangunan nyata.
- **Lisensi ODbL:** tampilkan "© kontributor OpenStreetMap" dengan tautan ke openstreetmap.org/copyright.

Contoh lengkap: `examples/kota-lama` di repo Swastamita.
