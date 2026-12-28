import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { withPage, applyState } from '../mcp/browser.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Kecerahan rata-rata berubah ke arah yang benar, dan hanya di sebagian gambar.
const HARAP = { contact: ['kontak', -1], softShadows: ['lembut', 0], ssr: ['ssr', 0], subsurface: ['tembus', 1], rim: ['tepi', 1] };
test('bayangan kontak, bayangan lembut, SSR, cahaya tembus, dan cahaya tepi mengubah gambar ke arah yang benar', { timeout: 90000 }, async () => {
  const d = fs.mkdtempSync(path.join(root, '.uji-')); try { await build({ entryPoints: [path.join(root, 'test/bahan/efek.js')], bundle: true, format: 'iife', outfile: path.join(d, 'a.js') }); fs.writeFileSync(path.join(d, 'index.html'), '<!doctype html><style>body{margin:0}canvas{position:fixed;width:100%;height:100%}</style><canvas></canvas><script src="a.js"></script>');
    await withPage(path.join(d, 'index.html'), { width: 960, height: 540, wait: 300 }, async (p, i) => {
      const baca = () => p.evaluate(() => { const w = __swastamita, gl = w.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, b = new Uint8Array(W * H * 4); w.render(); w.render(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = ''; for (let k = 0; k < b.length; k += 32768) s += String.fromCharCode(...b.subarray(k, k + 32768)); return btoa(s); }).then(s => Buffer.from(s, 'base64'));
      for (const [efek, [view, arah]] of Object.entries(HARAP)) {
        const g = []; for (const v of [false, true]) { await applyState(p, { view, effects: { [efek]: v } }); await p.waitForTimeout(500); g.push(await baca()); if (process.env.POTRET) await p.screenshot({ path: path.join(process.env.POTRET, `${efek}-${v ? 'nyala' : 'mati'}.png`) }); }
        let ubah = 0, jumlah = 0; for (let k = 0; k < g[0].length; k += 4) { const e = g[1][k] + g[1][k + 1] + g[1][k + 2] - g[0][k] - g[0][k + 1] - g[0][k + 2]; if (Math.abs(e) > 24) { ubah++; jumlah += e; } }
        const bagian = ubah / (g[0].length / 4); console.log(efek, `${(bagian * 100).toFixed(2)}% piksel, rata-rata ${(jumlah / ubah / 3).toFixed(1)}`); assert.ok(bagian > .0015 && bagian < .5, `${efek}: ${bagian}`); if (arah) assert.ok(jumlah * arah > 0, `${efek}: arah kecerahan salah`);
      } assert.deepEqual(i.errors, []); }); } finally { fs.rmSync(d, { recursive: true, force: true }); }
});
