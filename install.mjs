#!/usr/bin/env node
// Memasang skill dan MCP Swastamita ke Claude Code, Codex, dan Antigravity.
// node install.mjs [--only claude,codex,antigravity] [--dry-run] [--uninstall]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const ROOT = path.dirname(fileURLToPath(import.meta.url)), NAME = 'swastamita', args = process.argv.slice(2), HOME = process.env.SWASTAMITA_HOME ?? os.homedir(), dry = args.includes('--dry-run'), remove = args.includes('--uninstall'), oi = args.indexOf('--only');
const TARGETS = { claude: ['.claude', '.claude/skills'], codex: ['.codex', '.codex/skills'], antigravity: ['.gemini', '.gemini/config/skills'] }, only = oi < 0 ? Object.keys(TARGETS) : (args[oi + 1] ?? '').split(',');
for (const n of only) if (!TARGETS[n]) { console.error(`Agen tidak dikenal: "${n}". Pilihan: ${Object.keys(TARGETS).join(', ')}`); process.exit(1); }
if (+process.versions.node.split('.')[0] < 20) { console.error('Butuh Node.js 20 atau lebih baru.'); process.exit(1); }
const SERVER = path.join(ROOT, 'mcp', 'server.mjs'), H = p => path.join(HOME, ...p.split('/')), entry = { command: process.execPath, args: [SERVER] };
const save = (f, s) => { if (dry) return; fs.mkdirSync(path.dirname(f), { recursive: true }); if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak-swastamita'); const t = f + '.tmp-swastamita'; fs.writeFileSync(t, s); fs.renameSync(t, f); };
function editJSON(f) { const raw = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '') : ''; let j; try { j = raw.trim() ? JSON.parse(raw) : {}; } catch { throw Error(`${f} bukan JSON yang sah, jadi tidak diubah.`); } j.mcpServers ??= {}; if (remove) delete j.mcpServers[NAME]; else j.mcpServers[NAME] = f.endsWith('.claude.json') ? { type: 'stdio', ...entry } : entry; save(f, JSON.stringify(j, null, 2) + '\n'); }
function editTOML(f) { let s = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; s = s.replace(/(^|\n)\[mcp_servers\.swastamita\][^\n]*(\n(?!\[)[^\n]*)*/g, '$1').replace(/\s+$/, '\n'); if (!remove) s += `${s.trim() ? '\n' : ''}[mcp_servers.${NAME}]\ncommand = ${JSON.stringify(entry.command)}\nargs = ${JSON.stringify(entry.args)}\nstartup_timeout_sec = 20\ntool_timeout_sec = 120\n`; save(f, s); }
if (!remove && !fs.existsSync(path.join(ROOT, 'node_modules', 'playwright-core'))) { console.log('Memasang dependensi (npm ci)'); if (!dry) { const r = spawnSync('npm ci --no-fund --no-audit', { cwd: ROOT, stdio: 'inherit', shell: true }); if (r.status) { console.error('npm ci gagal. Periksa koneksi internet, lalu ulangi.'); process.exit(1); } } }
let done = 0, failed = 0;
for (const n of only) {
  const [base, skills] = TARGETS[n]; if (!fs.existsSync(H(base))) { console.log(`- ${n}: dilewati, ${H(base)} tidak ada`); continue; }
  try {
    const to = path.join(H(skills), NAME); if (!dry) { const st = fs.lstatSync(to, { throwIfNoEntry: false }); if (st?.isSymbolicLink()) fs.unlinkSync(to); else if (st) { if (!fs.existsSync(path.join(to, 'SKILL.md'))) throw Error(`${to} sudah ada tetapi bukan skill Swastamita.`); fs.rmSync(to, { recursive: true }); } if (!remove) fs.cpSync(path.join(ROOT, 'skills', NAME), to, { recursive: true }); }
    if (n === 'claude') editJSON(H('.claude.json')); if (n === 'antigravity') editJSON(H('.gemini/config/mcp_config.json')); if (n === 'codex') editTOML(H('.codex/config.toml')); console.log(`- ${n}: ${dry ? (remove ? 'akan dilepas' : 'akan dipasang') : remove ? 'dilepas' : 'terpasang'} (${to})`); done++;
  } catch (e) { console.error(`- ${n}: GAGAL, ${e.message}`); failed++; }
}
if (dry) console.log('Uji coba saja, tidak ada berkas yang diubah.'); else if (done) console.log(remove ? 'Selesai.' : 'Selesai. Mulai ulang agen, lalu coba: "Pakai swastamita, buat scene ini terasa habis hujan sore hari."');
if (failed) process.exitCode = 1;
