// Checks what `claude plugin validate` does not: links between files, tool
// names used in the skills, one repository address, one version, one path.
// Run: node scripts/check.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const read = (path) => readFileSync(join(root, path), 'utf8');

function files(dir = root) {
  return readdirSync(dir).flatMap((name) => {
    if (name === '.git' || name === 'node_modules') return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [relative(root, path).replaceAll('\\', '/')];
  });
}

const all = files();
const markdown = all.filter((file) => file.endsWith('.md'));

for (const file of all.filter((name) => name.endsWith('.json'))) {
  try { JSON.parse(read(file)); } catch (error) { problems.push(`${file}: ${error.message}`); }
}

const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
const market = JSON.parse(read('.claude-plugin/marketplace.json'));
if (market.plugins[0].name !== plugin.name) problems.push('marketplace.json and plugin.json name the plugin differently');

const released = read('CHANGELOG.md').match(/^## (\S+)/m)?.[1];
if (released !== plugin.version) problems.push(`CHANGELOG.md starts with ${released}, plugin.json has ${plugin.version}`);

// Links and pictures inside the repository, with their anchors.
const slug = (heading) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
for (const file of markdown) {
  const text = read(file);
  const targets = [...text.matchAll(/\]\(([^)\s]+)\)|(?:href|src)="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
  for (const target of targets) {
    if (/^(https?|mailto):/.test(target)) continue;
    const [path, anchor] = target.split('#');
    const full = path ? join(root, dirname(file), path) : join(root, file);
    if (!existsSync(full)) { problems.push(`${file}: no such file ${target}`); continue; }
    if (anchor) {
      const headings = [...readFileSync(full, 'utf8').matchAll(/^#+ (.+)$/gm)].map((m) => slug(m[1]));
      if (!headings.includes(decodeURIComponent(anchor))) problems.push(`${file}: no such heading ${target}`);
    }
  }
}

// Every tool a skill names is described in the tool reference.
const tables = read('skills/multogram/references/tools.md');
const tools = new Set([...tables.matchAll(/^\|([^|]+)\|/gm)].flatMap((row) => [...row[1].matchAll(/`([a-z_]+)`/g)].map((m) => m[1])));
const promised = Number(tables.match(/^(\d+) tools/m)?.[1]);
if (promised !== tools.size) problems.push(`tools.md promises ${promised} tools and lists ${tools.size}`);
for (const file of ['README.md', 'README.ru.md']) {
  const badge = Number(read(file).match(/MCP-(\d+)_tools/)?.[1]);
  if (badge !== tools.size) problems.push(`${file}: the badge says ${badge} tools, there are ${tools.size}`);
}
const family = /`((?:accounts|proxies|tasks|templates|settings|presets|modules|constructor|docs|interface|dialog|events|support|get|app)_[a-z_]+)/g;
const arguments_ = new Set(['accounts_filter']);
for (const file of markdown) {
  for (const [, name] of read(file).matchAll(family)) {
    if (!tools.has(name) && !arguments_.has(name)) problems.push(`${file}: unknown tool ${name}`);
  }
}

// One repository address everywhere, so moving it cannot leave a stale one.
const repository = plugin.repository.replace('https://github.com/', '');
const owner = repository.split('/')[0];
const known = [repository, `${owner}/multogram-messenger`];
for (const file of all.filter((name) => /\.(md|json|yml|toml)$/.test(name))) {
  for (const [, found] of read(file).matchAll(/github\.com\/([\w.-]+\/[\w.-]+)/g)) {
    if (!known.includes(found.replace(/\.git$/, ''))) problems.push(`${file}: another repository ${found}`);
  }
  for (const [, found] of read(file).matchAll(/marketplace add ([\w.-]+\/[\w.-]+)/g)) {
    if (found !== repository) problems.push(`${file}: another marketplace ${found}`);
  }
}

// One default path to the server in the manifest and the examples.
const path = plugin.userConfig.mcp_path.default;
for (const file of all.filter((name) => name.startsWith('examples/'))) {
  if (!read(file).includes(path)) problems.push(`${file}: does not use ${path}`);
}

if (problems.length) {
  console.error(problems.map((line) => `✗ ${line}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${all.length} files, ${tools.size} tools, version ${plugin.version}, ${owner}/${repository.split('/')[1]}`);
