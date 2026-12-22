#!/usr/bin/env node
/**
 * check-content.mjs - zero-dependency content checks for the TESCREAL guide.
 *
 * What is checked (all deterministic, offline by default):
 *   1. Internal links in HTML/Markdown resolve (a link to X.html may be
 *      satisfied by X.md, because GitHub Pages renders Markdown via Jekyll).
 *   2. Terminology: the deprecated translation "反熵主义" is gone; the
 *      canonical "扩展主义" is present; known stale strings are gone.
 *   3. Markdown frontmatter (when present) has valid required fields.
 *   4. Evidence tags use a defined class.
 *   5. Basic HTML tag balance for structural elements.
 *
 * Usage:
 *   node scripts/check-content.mjs            # offline checks (CI)
 *   node scripts/check-content.mjs --online   # also HEAD external links
 *
 * Exit code 0 = pass (warnings allowed), 1 = at least one error.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ONLINE = process.argv.includes('--online');

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

/** Recursively list files under ROOT, skipping VCS and dependency dirs. */
function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (['.git', 'node_modules', '.github'].includes(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);
const rel = (p) => relative(ROOT, p).replaceAll('\\', '/');
const htmlFiles = files.filter((f) => extname(f) === '.html');
const mdFiles = files.filter((f) => extname(f) === '.md');

// ---------------------------------------------------------------- 1. links
const EXTERNAL = /^(https?:|mailto:|tel:|javascript:|data:)/;
const linkRe = /(?:href|src)="([^"#]+)(?:#[^"]*)?"/g;
const mdLinkRe = /\]\(([^)\s#]+)(?:#[^)]*)?\)/g;

/** Resolve an internal target, allowing .html -> .md and directory indexes. */
function resolves(fromFile, target) {
  const base = dirname(fromFile);
  const candidates = [target];
  if (target.endsWith('.html')) candidates.push(target.replace(/\.html$/, '.md'));
  for (const cand of candidates) {
    const full = resolve(base, cand);
    if (existsSync(full) && statSync(full).isFile()) return true;
    // directory: served as README.md or index.html by GitHub Pages
    if (existsSync(full) && statSync(full).isDirectory()) {
      if (existsSync(join(full, 'index.html')) || existsSync(join(full, 'README.md'))) return true;
    }
  }
  return false;
}

const externalLinks = new Set();
for (const file of [...htmlFiles, ...mdFiles]) {
  const text = readFileSync(file, 'utf8');
  const mds = extname(file) === '.md';
  const re = mds ? mdLinkRe : linkRe;
  for (const m of text.matchAll(re)) {
    const target = m[1].trim();
    if (!target || target.startsWith('#')) continue;
    if (EXTERNAL.test(target)) {
      externalLinks.add(target);
      continue;
    }
    if (!resolves(file, target)) err(rel(file), `dead internal link: ${target}`);
  }
}

// ---------------------------------------------------------------- 2. terminology
const BANNED = [
  ['反熵主义', '旧译名，已统一为「扩展主义」'],
  ['麦askell', '错误音译，应为「麦卡斯基尔」'],
  ['有限与无限的游戏', '误引书目：麦卡斯基尔的是《What We Owe the Future》'],
  ['2030年将实现人类水平AI', '库兹韦尔本人的预测是 2029 前后'],
  ['超越极点', '赫胥黎相关文献应为《New Bottles for New Wine》（1957）'],
];
for (const file of [...htmlFiles, ...mdFiles]) {
  const text = readFileSync(file, 'utf8');
  // A line may document a deprecated term when it carries the terms-ok marker.
  const lines = text.split('\n').filter((l) => !l.includes('terms-ok'));
  const scannable = lines.join('\n');
  for (const [needle, why] of BANNED) {
    if (scannable.includes(needle)) err(rel(file), `banned string "${needle}" (${why})`);
  }
}
const index = readFileSync(join(ROOT, 'index.html'), 'utf8');
if (!index.includes('扩展主义')) err('index.html', 'canonical term 扩展主义 missing');
if (!index.includes('Extropianism')) err('index.html', 'Extropianism missing');

// ---------------------------------------------------------------- 3. frontmatter
const STATUS = new Set(['draft', 'reviewed', 'verified', 'deprecated']);
const CONFIDENCE = new Set(['high', 'medium', 'low']);
const TYPES = new Set(['figure', 'movement', 'critique', 'concept']);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
for (const file of mdFiles) {
  const text = readFileSync(file, 'utf8');
  if (!text.startsWith('---\n')) continue;
  const end = text.indexOf('\n---', 4);
  if (end === -1) {
    err(rel(file), 'frontmatter opened but not closed');
    continue;
  }
  const block = text.slice(4, end).split('\n');
  const fields = {};
  for (const line of block) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/);
    if (m) fields[m[1]] = m[2].trim();
  }
  for (const key of ['type', 'status', 'confidence', 'updated_at']) {
    if (!fields[key]) err(rel(file), `frontmatter missing required field "${key}"`);
  }
  if (fields.type && !TYPES.has(fields.type)) err(rel(file), `invalid type "${fields.type}"`);
  if (fields.status && !STATUS.has(fields.status)) err(rel(file), `invalid status "${fields.status}"`);
  if (fields.confidence && !CONFIDENCE.has(fields.confidence)) err(rel(file), `invalid confidence "${fields.confidence}"`);
  if (fields.updated_at && !DATE.test(fields.updated_at)) err(rel(file), `updated_at must be YYYY-MM-DD, got "${fields.updated_at}"`);
  if (!block.some((l) => l.startsWith('sources:'))) warn(rel(file), 'frontmatter has no sources list');
}

// ---------------------------------------------------------------- 4. evidence tags
const EV = /class="evidence-tag ([^"]+)"/g;
for (const file of htmlFiles) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(EV)) {
    if (!/^ev-(verified|primary|secondary|unverified)$/.test(m[1])) {
      err(rel(file), `unknown evidence tag class "${m[1]}"`);
    }
  }
}

// ---------------------------------------------------------------- 5. tag balance
const STRUCTURAL = ['section', 'div', 'table', 'ul', 'ol', 'li', 'article', 'nav', 'footer'];
for (const file of htmlFiles) {
  const text = readFileSync(file, 'utf8');
  for (const tag of STRUCTURAL) {
    const open = (text.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
    const close = (text.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (open !== close) err(rel(file), `tag balance <${tag}>: ${open} open vs ${close} close`);
  }
}

// ---------------------------------------------------------------- 6. optional online
if (ONLINE) {
  const urls = [...externalLinks];
  let checked = 0;
  for (const url of urls) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: controller.signal });
      clearTimeout(timer);
      checked += 1;
      if (res.status >= 400) warn('external', `${res.status} ${url}`);
    } catch (e) {
      warn('external', `unreachable (${String(e).slice(0, 60)}): ${url}`);
    }
  }
  console.log(`online: checked ${checked}/${urls.length} external links`);
}

// ---------------------------------------------------------------- report
console.log(`checked ${htmlFiles.length} HTML + ${mdFiles.length} Markdown files`);
if (warnings.length) {
  console.log(`\nWARNINGS (${warnings.length}):`);
  for (const w of warnings) console.log('  ! ' + w);
}
if (errors.length) {
  console.log(`\nERRORS (${errors.length}):`);
  for (const e of errors) console.log('  ✗ ' + e);
  process.exit(1);
}
console.log(`\nOK: 0 errors${warnings.length ? `, ${warnings.length} warnings` : ''}`);
