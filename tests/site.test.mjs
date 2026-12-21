import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const astroBin = join(root, 'node_modules/astro/astro.js');

const CORE_EN =
  'A wordless puzzle adventure about befriending a dying giant who carries the last city of the world on its back.';
const CORE_DE =
  'Ein wortloses Rätsel-Abenteuer über die Freundschaft zu einem sterbenden Riesen, auf dessen Rücken die letzte Stadt der Welt lebt.';

function build(outDir, fixtures) {
  const env = { ...process.env, SG_OUT_DIR: outDir };
  if (fixtures) env.SG_CONTENT_DIR = './tests/fixtures/devlog';
  else delete env.SG_CONTENT_DIR;
  // the content layer caches its data store; a stale one would mix fixture and real posts
  rmSync(join(root, '.astro'), { recursive: true, force: true });
  rmSync(join(root, 'node_modules/.astro'), { recursive: true, force: true });
  execFileSync(process.execPath, [astroBin, 'build'], { cwd: root, env, stdio: 'pipe' });
}
const read = (d, p) => readFileSync(join(root, d, p), 'utf8');
const exists = (d, p) => existsSync(join(root, d, p));

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const f = join(dir, n);
    statSync(f).isDirectory() ? walk(f, out) : out.push(f);
  }
  return out;
}
const htmlFiles = (d) => walk(join(root, d)).filter((f) => f.endsWith('.html'));
const text = (html) =>
  html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

before(() => {
  build('dist-fixture', true);
  build('dist', false); // last, so the cached data store matches the real (empty) content
});

// ---------- core message and Steam ----------
test('core sentence appears verbatim in EN and DE', () => {
  assert.ok(read('dist', 'index.html').includes(CORE_EN));
  assert.ok(read('dist', 'de/index.html').includes(CORE_DE));
});

test('game data: steamUrl is null for now', async () => {
  const src = readFileSync(join(root, 'src/data/game.ts'), 'utf8');
  assert.match(src, /steamUrl:\s*string \| null\s*=\s*null/);
});

test('without steamUrl: no wishlist link, "coming soon" text instead', () => {
  const en = read('dist', 'index.html');
  const de = read('dist', 'de/index.html');
  assert.ok(en.includes('Steam page coming soon'));
  assert.ok(de.includes('Steam-Seite folgt'));
  for (const h of htmlFiles('dist')) {
    const html = readFileSync(h, 'utf8');
    assert.ok(!/store\.steampowered\.com/i.test(html), `steam link in ${h}`);
  }
  assert.ok(!/href="[^"]*(steam|wishlist)/i.test(en));
});

test('pages are labelled work in progress', () => {
  assert.match(read('dist', 'index.html'), /Work in progress/);
  assert.match(read('dist', 'de/index.html'), /in Arbeit/);
});

test('media files are small (<= 400 KB each)', () => {
  const files = walk(join(root, 'public/media'));
  assert.ok(files.length >= 2);
  for (const f of files) assert.ok(statSync(f).size <= 400 * 1024, f);
});

test('every image has alt text; screenshots are marked as prototype/WIP', () => {
  for (const f of ['index.html', 'de/index.html']) {
    const html = read('dist', f);
    const imgs = html.match(/<img\b[^>]*>/g) ?? [];
    assert.equal(imgs.length, 4);
    for (const i of imgs) assert.match(i, /alt="[^"]{10,}"/);
    for (const i of imgs) assert.match(i, /(Work in progress|work in progress|In Arbeit|in Arbeit)/);
  }
  assert.match(read('dist', 'index.html'), /Work in progress – style test/);
  assert.match(read('dist', 'de/index.html'), /In Arbeit – Stiltest/);
  assert.match(read('dist', 'index.html'), /German prototype labels/);
  assert.match(read('dist', 'index.html'), /prototype/i);
  assert.match(read('dist', 'de/index.html'), /Prototyp/);
});

test('no tracking, no external scripts or fonts', () => {
  for (const h of htmlFiles('dist')) {
    const html = readFileSync(h, 'utf8');
    assert.ok(!/<script[^>]+src=/i.test(html), h);
    assert.ok(!/fonts\.(googleapis|gstatic)|cdn\./i.test(html), h);
  }
});

// ---------- production build with zero posts ----------
test('production build with zero posts: empty-state text, no post pages', () => {
  assert.match(text(read('dist', 'devlog/index.html')), /No posts yet/);
  assert.match(text(read('dist', 'de/devlog/index.html')), /Noch keine Beiträge/);
  assert.ok(exists('dist', 'devlog/rss.xml'));
  assert.ok(exists('dist', 'de/devlog/rss.xml'));
  assert.ok(!/<item>/.test(read('dist', 'devlog/rss.xml')));
});

test('404 page exists, is noindex and has no canonical', () => {
  assert.ok(exists('dist', '404.html'));
  const h = read('dist', '404.html');
  assert.ok(!/rel="canonical"/.test(h));
  assert.match(h, /<meta name="robots" content="noindex"/);
});

test('deploy workflow: pages/id-token write only on the deploy job', () => {
  const y = readFileSync(join(root, '.github/workflows/deploy.yml'), 'utf8');
  const [head, deployJob] = y.split(/^  deploy:/m);
  assert.ok(deployJob, 'deploy job missing');
  assert.ok(!/pages: write|id-token: write/.test(head), 'write permissions outside the deploy job');
  assert.match(deployJob, /pages: write/);
  assert.match(deployJob, /id-token: write/);
  assert.match(head, /^permissions:\n  contents: read/m);
});

// ---------- fixtures: drafts, fallback, links ----------
test('draft: no page, not in list, not in RSS (EN and DE)', () => {
  const d = 'dist-fixture';
  assert.ok(!exists(d, 'devlog/2026-12-03-secret-draft/index.html'));
  assert.ok(!exists(d, 'de/devlog/2026-12-03-secret-draft/index.html'));
  for (const f of ['devlog/index.html', 'de/devlog/index.html', 'devlog/rss.xml', 'de/devlog/rss.xml']) {
    const c = read(d, f);
    assert.ok(!/secret-draft|Secret draft/.test(c), f);
  }
  for (const h of htmlFiles(d)) assert.ok(!/Secret draft|secret-draft/.test(readFileSync(h, 'utf8')), h);
});

test('published posts get pages; list is newest first', () => {
  const d = 'dist-fixture';
  assert.ok(exists(d, 'devlog/2026-12-01-first-post/index.html'));
  assert.ok(exists(d, 'devlog/2026-12-02-only-english/index.html'));
  const list = read(d, 'devlog/index.html');
  assert.ok(list.indexOf('Only in English') < list.indexOf('First fixture post'));
  assert.ok(!/No posts yet/.test(list));
});

test('English-only post appears under /de/devlog/ marked "(English)"', () => {
  const d = 'dist-fixture';
  const list = read(d, 'de/devlog/index.html');
  assert.match(list, /Only in English/);
  assert.match(text(list), /Only in English\s*\(English\)/);
  assert.ok(list.includes('/slow-giant/de/devlog/2026-12-02-only-english/'));
  const page = read(d, 'de/devlog/2026-12-02-only-english/index.html');
  assert.match(page, /\(English\)/);
  assert.match(page, /English only body/);
  // German post is shown in German without the marker
  assert.match(text(list), /Erster Testbeitrag mit Umlauten: Größe/);
  assert.ok(!/Erster Testbeitrag[^<]*<\/a>\s*<span[^>]*>\(English\)/.test(list));
});

test('devlog cover: file name resolves to exactly one /slow-giant/media/devlog/<slug>/ prefix', () => {
  const page = read('dist-fixture', 'devlog/2026-12-01-first-post/index.html');
  assert.match(page, /<img class="cover" src="\/slow-giant\/media\/devlog\/2026-12-01-first-post\/cover\.webp" alt="Fixture cover alt text"/);
  assert.ok(!page.includes('/slow-giant/slow-giant/'));
});

test('RSS: base in links, DE feed is German, drafts absent, fallback marked', () => {
  const en = read('dist-fixture', 'devlog/rss.xml');
  const de = read('dist-fixture', 'de/devlog/rss.xml');
  assert.match(en, /<link>https:\/\/games\.luport\.de\/slow-giant\/devlog\/2026-12-01-first-post\/<\/link>/);
  assert.match(de, /<language>de<\/language>/);
  assert.match(en, /<language>en<\/language>/);
  assert.match(de, /https:\/\/games\.luport\.de\/slow-giant\/de\/devlog\/2026-12-02-only-english\//);
  assert.match(de, /Only in English \(English\)/);
  assert.match(de, /Größe/);
});

test('all internal links and assets start with /slow-giant/', () => {
  for (const d of ['dist', 'dist-fixture']) {
    for (const h of htmlFiles(d)) {
      const html = readFileSync(h, 'utf8');
      const urls = [...html.matchAll(/\b(?:href|src|action)="([^"]*)"/g)].map((m) => m[1]);
      for (const u of urls) {
        if (u.startsWith('/')) assert.ok(u.startsWith('/slow-giant/'), `${relative(root, h)}: ${u}`);
      }
    }
  }
});

test('language switch is a plain link to the counterpart page', () => {
  const en = read('dist-fixture', 'devlog/index.html');
  const de = read('dist-fixture', 'de/devlog/index.html');
  assert.ok(en.includes('href="/slow-giant/de/devlog/"'));
  assert.ok(de.includes('href="/slow-giant/devlog/"'));
  assert.ok(read('dist', 'index.html').includes('href="/slow-giant/de/"'));
});

test('devlog page points to the feed; footer links the central legal pages', () => {
  const en = read('dist', 'devlog/index.html');
  assert.ok(en.includes('/slow-giant/devlog/rss.xml'));
  assert.ok(read('dist', 'index.html').includes('https://luport.de/impressum.html'));
  assert.ok(read('dist', 'de/index.html').includes('https://luport.de/privacy.html'));
});

test('no legal pages on this site; newsletter renders nothing while action is null', () => {
  assert.ok(!exists('dist', 'impressum/index.html'));
  assert.ok(!exists('dist', 'privacy/index.html'));
  assert.ok(!/<form/.test(read('dist', 'index.html')));
});

test('Grundgerüst: Brotkrumen Luport / Games / The Slow Giant (Kit v10)', () => {
  for (const f of ['index.html', 'de/index.html']) {
    assert.ok(read('dist', f).includes('<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="https://luport.de/" target="_top">Luport</a></li><li><a href="https://games.luport.de/" target="_top">Games</a></li><li><span aria-current="page">The Slow Giant</span></li></ol></nav>'), f);
    assert.ok(!read('dist', f).includes('site-home'), f);
  }
  assert.match(read('dist', 'devlog/index.html'), /<li><a href="\/slow-giant\/" target="_top">The Slow Giant<\/a><\/li><li><span aria-current="page">/);
  assert.match(readFileSync(join(root, '.github/workflows/deploy.yml'), 'utf8'), /KIT_REF: v10/);
});

test('volle Textbreite: keine schmaleren Textspalten (Lede, Devlog-Text) als die 1048 px des Kits', () => {
  const css = read('dist', 'index.html') + read('dist', 'devlog/index.html');
  assert.doesNotMatch(css, /max-width:(3\d|40)rem/);
});
