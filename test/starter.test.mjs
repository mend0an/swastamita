import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { withPage, applyState } from '../mcp/browser.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
test('starter.js berjalan di semua suasana, sudut, dan mutu tanpa galat', { timeout: 60000 }, async () => {
  const d = fs.mkdtempSync(path.join(root, '.uji-')); try { await build({ entryPoints: [path.join(root, 'skills/swastamita/assets/starter.js')], bundle: true, format: 'iife', outfile: path.join(d, 'a.js') }); fs.writeFileSync(path.join(d, 'index.html'), '<!doctype html><style>body{margin:0}canvas{position:fixed;width:100%;height:100%}</style><canvas></canvas><script src="a.js"></script>');
    await withPage(path.join(d, 'index.html'), { width: 960, height: 540, wait: 200 }, async (p, i) => { for (const [quality, preset, view] of [['rendah', 'pagi', 'atas'], ['tinggi', 'hujan', 'jalan'], ['ultra', 'malam', 'jalan'], ['sedang', 'senja', 'jalan']]) { await applyState(p, { quality, preset, view }); await p.waitForTimeout(400); } if (process.env.POTRET) await p.screenshot({ path: process.env.POTRET }); assert.deepEqual(i.errors, []); }); } finally { fs.rmSync(d, { recursive: true, force: true }); }
});
