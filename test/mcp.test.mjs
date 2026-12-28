import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), scene = path.join(root, 'examples/kota-lama/index.html');
test('server MCP', { timeout: 150000 }, async t => {
  const c = new Client({ name: 'uji', version: '1' }); await c.connect(new StdioClientTransport({ command: process.execPath, args: [path.join(root, 'mcp/server.mjs')] })); t.after(() => c.close());
  const call = (name, a) => c.callTool({ name, arguments: a }, undefined, { timeout: 100000 }), json = r => { assert.ok(!r.isError, r.content[0].text); return JSON.parse(r.content.at(-1).text); };
  assert.deepEqual((await c.listTools()).tools.map(x => x.name).sort(), ['capture_scene', 'compare_effect', 'inspect_scene', 'measure_scene']);
  const [a, b, d, e] = await Promise.all([call('inspect_scene', { target: scene }), call('capture_scene', { target: scene, view: 'polder', preset: 'malam' }), call('measure_scene', { target: 'C:/tidak/ada.html' }), call('capture_scene', { target: scene, view: 'ngawur' })]);
  const i = json(a); assert.deepEqual(i.errors, []); assert.ok(i.drawCalls > 50); assert.ok(i.scene.views.includes('blenduk')); assert.equal(b.content[0].type, 'image'); assert.deepEqual(json(b).errors, []); assert.ok(d.isError); assert.ok(e.isError && /ngawur/.test(e.content[0].text));
  const f = json(await call('compare_effect', { target: scene, view: 'suprapto', preset: 'hujan', quality: 'tinggi' })); console.log(f.gpu, JSON.stringify(f.effects)); assert.ok(f.effects.length > 5); const C = Object.fromEntries(f.effects.map(x => [x.effect, x])); const m = json(await call('compare_effect', { target: scene, view: 'suprapto', preset: 'hujan', quality: 'sedang', effects: ['mirror'] })).effects[0]; assert.ok(m.costMs > 0, 'refleksi menggambar scene dua kali, jadi harus berbiaya'); /* diukur tanpa SSR, karena di mutu tinggi SSR menggantikan cermin yang dimatikan */ for (const k of ['tonemap', 'grading']) assert.ok(Math.abs(C[k].costMs) < 4 + 3 * C[k].noiseMs, `${k} hanya beberapa instruksi`); assert.deepEqual(f.errors, []);
});
