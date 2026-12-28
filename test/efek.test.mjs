import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { withPage, applyState } from '../mcp/browser.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Kecerahan rata-rata berubah ke arah yang benar, dan hanya di sebagian gambar.
const HARAP = { contact: ['kontak', -1], softShadows: ['lembut', 0], ssr: ['ssr', 0], subsurface: ['tembus', 1], rim: ['tepi', 1], parallax: ['parallax', 0], cutout: ['cutout', 0], sprites: ['sprites', -1], projection: ['proyeksi', 0], bake: ['bake', -1], dof: ['dof', 0] };
test('tiap efek layar dan material mengubah gambar ke arah yang benar', { timeout: 150000 }, async () => {
  const d = fs.mkdtempSync(path.join(root, '.uji-')); try { await build({ entryPoints: [path.join(root, 'test/bahan/efek.js')], bundle: true, format: 'iife', outfile: path.join(d, 'a.js') }); fs.writeFileSync(path.join(d, 'index.html'), '<!doctype html><style>body{margin:0}canvas{position:fixed;width:100%;height:100%}</style><canvas></canvas><script src="a.js"></script>');
    await withPage(path.join(d, 'index.html'), { width: 960, height: 540, wait: 300 }, async (p, i) => {
      const baca = () => p.evaluate(() => { const w = __swastamita, gl = w.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, b = new Uint8Array(W * H * 4); w.render(); w.render(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = ''; for (let k = 0; k < b.length; k += 32768) s += String.fromCharCode(...b.subarray(k, k + 32768)); return btoa(s); }).then(s => Buffer.from(s, 'base64'));
      for (const [efek, [view, arah]] of Object.entries(HARAP)) {
        const g = []; for (const v of [false, true]) { await applyState(p, { view, effects: { [efek]: v } }); await p.waitForTimeout(500); g.push(await baca()); if (process.env.POTRET) await p.screenshot({ path: path.join(process.env.POTRET, `${efek}-${v ? 'nyala' : 'mati'}.png`) }); }
        let ubah = 0, jumlah = 0; for (let k = 0; k < g[0].length; k += 4) { const e = g[1][k] + g[1][k + 1] + g[1][k + 2] - g[0][k] - g[0][k + 1] - g[0][k + 2]; if (Math.abs(e) > 24) { ubah++; jumlah += e; } }
        const bagian = ubah / (g[0].length / 4); console.log(efek, `${(bagian * 100).toFixed(2)}% piksel, rata-rata ${(jumlah / ubah / 3).toFixed(1)}`); assert.ok(bagian > .0015 && bagian < .5, `${efek}: ${bagian}`); if (arah) assert.ok(jumlah * arah > 0, `${efek}: arah kecerahan salah`);
      }
      const kaki = await p.evaluate(() => { const { klip, rig: { index: I, skeleton } } = window.rig, c = klip.clips.walk, d = klip.texture.image.data, w = klip.texture.image.width, h = v => { const s = v >> 15 ? -1 : 1, e = v >> 10 & 31, m = v & 1023; return s * (e ? 2 ** (e - 15) * (1 + m / 1024) : 2 ** -14 * m / 1024); }, tumit = f => { const o = ((c.start + f) * w + I.footL * 3) * 4, b = [-.09, .08, 0]; return [1, 2].map(r => [0, 1, 2].reduce((s, k) => s + h(d[o + r * 4 + k]) * b[k], h(d[o + r * 4 + 3]))); }; return Array.from({ length: c.frames }, (_, f) => tumit(f)); });
      const n = kaki.length, tapak = kaki.slice(1, Math.floor(n * .38)), laju = tapak.slice(1).map((k, i) => (tapak[i][1] - k[1]) * n); assert.ok(laju.every(v => Math.abs(v - 1.4) < .06), `telapak harus terkunci ke tanah: ${laju}`); assert.ok(Math.max(...kaki.map(k => k[0])) > .12, 'kaki harus terangkat saat mengayun');
      const gerak = await p.evaluate(async () => { const w = __swastamita, gl = w.renderer.getContext(), foto = () => { const b = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4); w.render(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; }; w.effects.dof.set(false); w.setView('rangka'); for (const o of orang) o.update(0); foto(); const a = foto(); for (const o of orang) o.update(.35); const b = foto(); let n = 0; for (let k = 0; k < a.length; k += 4) if (Math.abs(a[k] - b[k]) > 24) n++; return n / (a.length / 4); }); assert.ok(gerak > .002, `rangka harus bergerak: ${gerak}`); if (process.env.POTRET) await p.screenshot({ path: path.join(process.env.POTRET, 'rangka.png') });
      assert.deepEqual(i.errors, []); }); } finally { fs.rmSync(d, { recursive: true, force: true }); }
});
