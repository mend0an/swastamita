import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
test('pemasang tidak merusak konfigurasi yang ada dan bisa diulang', () => {
  const h = fs.mkdtempSync(path.join(os.tmpdir(), 'swastamita-')), w = (f, s) => { fs.mkdirSync(path.dirname(path.join(h, f)), { recursive: true }); fs.writeFileSync(path.join(h, f), s); }, rd = f => fs.readFileSync(path.join(h, f), 'utf8');
  const run = (...a) => spawnSync(process.execPath, [path.join(root, 'install.mjs'), ...a], { env: { ...process.env, SWASTAMITA_HOME: h }, encoding: 'utf8' });
  try {
    w('.claude.json', '{"lain":1,"mcpServers":{"rea":{"command":"x"}}}'); w('.claude/a', ''); w('.gemini/config/mcp_config.json', ''); const toml = 'model = "a"\n\n[mcp_servers.lain]\ncommand = "y"\n\n[mcp_servers.lain.env]\nA = "1"\n'; w('.codex/config.toml', toml);
    for (let i = 0; i < 2; i++) { const r = run(); assert.equal(r.status, 0, r.stderr); }
    const c = JSON.parse(rd('.claude.json')); assert.equal(c.lain, 1); assert.ok(c.mcpServers.rea && c.mcpServers.swastamita); assert.ok(JSON.parse(rd('.gemini/config/mcp_config.json')).mcpServers.swastamita); assert.equal(rd('.codex/config.toml').match(/\[mcp_servers\.swastamita\]/g).length, 1); assert.ok(rd('.codex/config.toml').startsWith(toml.trimEnd()));
    for (const s of ['.claude/skills', '.codex/skills', '.gemini/config/skills']) assert.ok(fs.existsSync(path.join(h, s, 'swastamita/SKILL.md')), s);
    assert.equal(run('--uninstall').status, 0); assert.equal(rd('.codex/config.toml'), toml); assert.ok(!JSON.parse(rd('.claude.json')).mcpServers.swastamita); assert.ok(!fs.existsSync(path.join(h, '.codex/skills/swastamita')));
    w('.claude.json', '{rusak'); const bad = run('--only', 'claude'); assert.equal(bad.status, 1); assert.equal(rd('.claude.json'), '{rusak'); assert.equal(run('--only', 'ngawur').status, 1);
  } finally { fs.rmSync(h, { recursive: true, force: true }); }
});
