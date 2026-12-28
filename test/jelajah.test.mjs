import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { withPage } from '../mcp/browser.mjs';
const page = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../examples/kota-lama/index.html') + '?mutu=rendah', pos = p => p.evaluate(() => stage.camera.position.toArray());
test('berjalan, menabrak dinding, menoleh, tur, dan suasana', { timeout: 60000 }, () => withPage(page, { wait: 300 }, async (p, i) => {
  const a = await pos(p); await p.keyboard.down('KeyW'); await p.waitForTimeout(1200); await p.keyboard.up('KeyW'); const b = await pos(p); assert.ok(Math.hypot(b[0] - a[0], b[2] - a[2]) > 1.5, 'harus maju'); assert.ok(b[2] < a[2], 'maju ke arah gereja');
  await p.evaluate(() => { stage.camera.position.set(3, 1.7, 41); }); await p.keyboard.down('KeyA'); await p.keyboard.down('ShiftLeft'); await p.waitForTimeout(3000); await p.keyboard.up('KeyA'); await p.keyboard.up('ShiftLeft'); const w = await pos(p); assert.ok(w[0] < -10 && w[0] > -16.6, `dinding Jiwasraya di x=-17 harus menahan, x=${w[0]}`);
  const q = () => p.evaluate(() => stage.camera.rotation.y), y = await q(); await p.mouse.move(700, 300); await p.mouse.down(); await p.mouse.move(900, 300, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(150); assert.ok(Math.abs(await q() - y) > .3, 'harus menoleh');
  await p.click('[data-suasana=hujan]'); await p.waitForTimeout(700); assert.equal(await p.evaluate(() => __swastamita.preset), 'hujan'); assert.equal(await p.getAttribute('[data-suasana=hujan]', 'aria-pressed'), 'true');
  await p.click('[data-tempat=polder]'); await p.waitForTimeout(600); assert.equal(await p.innerText('#nama'), 'Polder Tawang'); await p.click('#tur'); const t = await pos(p); await p.waitForTimeout(700); assert.notDeepEqual(await pos(p), t); await p.keyboard.press('KeyS'); assert.equal(await p.getAttribute('#tur', 'aria-pressed'), 'false');
  await p.click('#tur').catch(() => {}); await p.keyboard.press('KeyS'); await p.selectOption('#mutu', 'rendah'); const m = await pos(p); await p.keyboard.down('KeyS'); await p.waitForTimeout(500); await p.keyboard.up('KeyS'); const m2 = await pos(p); assert.ok(Math.hypot(m2[0] - m[0], m2[2] - m[2]) > .5, 'WASD tetap hidup setelah mengganti mutu');
  await p.evaluate(() => { stage.setView('atas'); stage.camera.position.set(-1.2, 40, -4); }); await p.keyboard.press('KeyF'); await p.waitForTimeout(1500); const d = await pos(p); assert.ok(d[1] < 2 && Math.hypot(d[0] + 1.2, d[2] + 4) > 9, `mendarat di luar gereja, bukan di dalamnya: ${d}`);
  await p.click('summary'); await p.click('[data-efek=bloom]'); assert.equal(await p.evaluate(() => __swastamita.effects.bloom.get()), false); await p.keyboard.press('KeyH'); assert.ok(!await p.isVisible('#bar')); await p.click('#tampil'); assert.ok(await p.isVisible('#bar')); assert.deepEqual(i.errors, []);
}));
test('berlari pada FPS rendah tidak menembus dinding', { timeout: 60000 }, () => withPage(page, { wait: 200 }, async p => {
  await p.evaluate(() => { stage.setView('blenduk'); stage.camera.position.set(3, 1.7, 41); const r = stage.render.bind(stage); stage.render = dt => { const t = performance.now(); while (performance.now() - t < 95); r(dt); }; }); await p.keyboard.down('KeyA'); await p.keyboard.down('ShiftLeft'); await p.waitForTimeout(3500); await p.keyboard.up('KeyA'); await p.keyboard.up('ShiftLeft'); const w = await pos(p); assert.ok(w[0] < -10 && w[0] > -16.6, `x=${w[0]}`);
}));
test('layar HP tidak meluber dan bisa disentuh', { timeout: 60000 }, () => withPage(page, { width: 390, height: 844, mobile: true, wait: 300 }, async (p, i) => {
  const s = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, small: [...document.querySelectorAll('#bar button,#bar select')].filter(b => b.offsetHeight < 44).length })); assert.ok(s.w <= 390); assert.equal(s.small, 0);
  const a = await pos(p), c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await T('touchStart', 70, 500); await T('touchMove', 70, 430); await p.waitForTimeout(900); await T('touchEnd'); const b = await pos(p); assert.ok(Math.hypot(b[0] - a[0], b[2] - a[2]) > .8, 'geser kiri harus berjalan');
  if (process.env.POTRET) await p.screenshot({ path: process.env.POTRET }); assert.deepEqual(i.errors, []);
}));
