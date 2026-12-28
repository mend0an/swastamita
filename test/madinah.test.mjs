import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { withPage } from '../mcp/browser.mjs';
const page = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../examples/madinah/index.html') + '?mutu=rendah', pos = p => p.evaluate(() => stage.camera.position.toArray());
test('Madinah: jalan, dinding masjid menahan, payung melipat, dan orang tidak menembus bangunan', { timeout: 60000 }, () => withPage(page, { wait: 300 }, async (p, i) => {
  const a = await pos(p); await p.keyboard.down('KeyW'); await p.waitForTimeout(1000); await p.keyboard.up('KeyW'); const b = await pos(p); assert.ok(b[2] < a[2] - 2, 'maju ke utara, ke arah masjid');
  await p.evaluate(() => { stage.views._ = { nama: '', teks: '', from: [0, 1.7, 62], to: [0, 1.7, 0] }; stage.setView('_'); }); await p.keyboard.down('ShiftLeft'); await p.keyboard.down('KeyW'); await p.waitForTimeout(2500); await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft'); const w = await pos(p); assert.ok(w[2] > 52 && w[2] < 53.5, `dinding selatan masjid di z=52 harus menahan, z=${w[2]}`);
  assert.equal(await p.getAttribute('#payung', 'aria-pressed'), 'true'); await p.click('[data-suasana=malam]'); await p.waitForTimeout(600); assert.equal(await p.getAttribute('#payung', 'aria-pressed'), 'false'); await p.click('#payung'); assert.equal(await p.getAttribute('#payung', 'aria-pressed'), 'true');
  const o = await p.evaluate(() => stage.orang.periksa()); assert.ok(o.jumlah > 2000, `orang: ${o.jumlah}`); assert.equal(o.salah, 0, 'lintasan orang harus bebas bangunan');
  await p.click('[data-tempat=ghamama]'); await p.waitForTimeout(3200); const g = await pos(p); assert.ok(Math.hypot(g[0] + 412, g[2] - 262) < 1, 'perpindahan tiba di tujuan'); assert.deepEqual(i.errors, []);
}));
test('Madinah: layar HP tidak meluber', { timeout: 60000 }, () => withPage(page, { width: 390, height: 844, mobile: true, wait: 300 }, async (p, i) => {
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 390); assert.ok(await p.isVisible('#terbang')); const h = await p.evaluate(() => ({ t: document.querySelector('#terbang').getBoundingClientRect().bottom, b: document.querySelector('#bar').getBoundingClientRect().top })); assert.ok(h.t <= h.b, 'tombol terbang tidak menutupi menu');
  if (process.env.POTRET) await p.screenshot({ path: process.env.POTRET }); assert.deepEqual(i.errors, []);
}));
