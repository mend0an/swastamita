# window.__swastamita

Dibaca oleh server MCP. `Stage` membuatnya otomatis. Untuk scene lain, tambahkan:

```js
window.__swastamita = {
  version: 1, ready: false, renderer, scene, camera,
  presets: ['siang'], preset: 'siang', quality: 'standar',
  views: { depan: { from: [0, 2, 8], to: [0, 1, 0] } },
  effects: { bloom: { get: () => bloom.enabled, set: v => { bloom.enabled = v; } } },
  setView(n) { const v = this.views[n]; if (!v) throw Error(`Sudut tidak dikenal: ${n}`); camera.position.set(...v.from); camera.lookAt(...v.to); controls?.target.set(...v.to); },
  setPreset() {}, setQuality() {},
  render() { composer.render(); }, // satu bingkai lengkap, sinkron
};
// setelah semua aset dan shader siap:
window.__swastamita.ready = true;
```

| Alat MCP | Fungsi | Tanpa protokol |
|---|---|---|
| `inspect_scene` | GPU, FPS, draw call, galat, isi scene | Jalan, tanpa isi scene |
| `capture_scene` | Potret, bisa pilih sudut dan suasana | Jalan, sudut awal saja |
| `measure_scene` | FPS, p95, bingkai terburuk | Jalan, keadaan awal saja |
| `compare_effect` | Biaya GPU tiap efek, potret mati/nyala | Tidak tersedia |

FPS dibatasi 60 oleh vsync, jadi 60 berarti "minimal 60". Untuk membandingkan efek pakai `costMs`, dan abaikan nilai yang lebih kecil dari dua kali `noiseMs`.
