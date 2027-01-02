/**
 * The compiler of hugo-sdk (src/core/compile.ts), in Node: it needs no DOM.
 * Every block of the example site compiles, errors name the Markdown file and
 * its line, and a bubble's Markdown keeps only the HTML GitHub shows.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { DSL_MODULES } from '../src/dsl-modules';
import { blockToHtml, defaultMapId, hash } from '../src/core/compile';

const context = { modules: DSL_MODULES };
const where = (fenceLine = 1, path = 'test.md') => ({
  path,
  fenceLine,
  defaultMapId: defaultMapId(path, 0),
});

/** The ```mapconductor blocks of a Markdown file, with their fence lines. */
function blocksOf(text: string): { source: string; fenceLine: number }[] {
  const lines = text.split('\n');
  const out: { source: string; fenceLine: number }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const open = /^(`{3,})mapconductor\b/.exec(lines[i]!);
    if (!open) continue;
    const body: string[] = [];
    let j = i + 1;
    while (j < lines.length && !lines[j]!.startsWith(open[1]!)) body.push(lines[j++]!);
    out.push({ source: body.join('\n'), fenceLine: i + 1 });
    i = j;
  }
  return out;
}

function markdownFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? markdownFiles(p) : p.endsWith('.md') ? [p] : [];
  });
}

test('every block of the example site compiles', () => {
  const files = markdownFiles('examples/basic/content');
  let count = 0;
  for (const file of files) {
    for (const b of blocksOf(readFileSync(file, 'utf8'))) {
      const out = blockToHtml(b.source, where(b.fenceLine, file), context);
      assert.match(out.html, /<mc-[a-z]+-map-view[ -]/, file);
      count++;
    }
  }
  assert.ok(count >= 12, `only ${count} blocks`);
});

test('each translation has the blocks of its Japanese page', () => {
  const root = 'examples/basic/content';
  for (const page of readdirSync(join(root, 'ja'))) {
    const ja = join(root, 'ja', page, 'index.md');
    if (!statSync(join(root, 'ja', page)).isDirectory()) continue;
    const expected = blocksOf(readFileSync(ja, 'utf8')).length;
    for (const lang of readdirSync(root).filter((l) => l !== 'ja')) {
      const file = join(root, lang, page, 'index.md');
      try {
        statSync(file);
      } catch {
        continue; // not translated: the Japanese page is shown
      }
      assert.equal(blocksOf(readFileSync(file, 'utf8')).length, expected, file);
    }
  }
});

test('the map id: the block\'s id, else one keyed by the document', () => {
  const plain = blockToHtml('MapLibreMapView { }', where(1, 'a/b.md'), context);
  assert.match(plain.html, new RegExp(`id="mc-map-${hash('a/b.md')}-0"`));
  const named = blockToHtml('MapLibreMapView { id = "my-map" }', where(), context);
  assert.match(named.html, /id="my-map"/);
});

test('an error names the file and the line in it', () => {
  const source = 'MapLibreMapView {\n    Markr { }\n}';
  assert.throws(
    () => blockToHtml(source, where(7, 'samples/x/index.md'), context),
    /samples\/x\/index\.md:9:\d+: Unknown element Markr/,
  );
});

test('a bubble keeps only the HTML GitHub shows', () => {
  const source = [
    'MapLibreMapView {',
    '    Marker { id = "m"; position = (35.68, 139.76) }',
    '    InfoBubble {',
    '        marker = "m"',
    '        content {',
    '            **bold** <kbd>K</kbd> <script>alert(1)</script>',
    '            <img src="x.png" onerror="alert(1)">',
    '            [bad](javascript:alert(1))',
    '        }',
    '    }',
    '}',
  ].join('\n');
  const { html } = blockToHtml(source, where(), context);
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<kbd>K<\/kbd>/);
  assert.doesNotMatch(html, /<script>alert/);
  assert.doesNotMatch(html, /onerror/);
  assert.doesNotMatch(html, /javascript:/);
});

test('a block with vars carries its program for the interpreter', () => {
  const source = [
    'MapLibreMapView {',
    '    var selected = null',
    '    onMapClick { selected = null }',
    '}',
  ].join('\n');
  const out = blockToHtml(source, where(), context);
  assert.equal(out.interactive, true);
  assert.match(out.html, /<script type="application\/mapconductor\+json"/);
  const still = blockToHtml('MapLibreMapView { }', where(), context);
  assert.equal(still.interactive, false);
  assert.doesNotMatch(still.html, /<script/);
});

test("relative files resolve to where Hugo published the page's files", () => {
  const files = { 'photo.png': '/ja/x/photo.png', 'pin.png': '/ja/x/pin.png' };
  const source = [
    'MapLibreMapView {',
    '    Marker { id = "m"; position = (35.68, 139.76); icon = ImageIcon("./pin.png") }',
    '    InfoBubble {',
    '        marker = "m"',
    '        content {',
    '            ![a](./photo.png) <img src="photo.png" height="88" alt="b">',
    '            ![c](https://example.com/c.png) ![d](./missing.png)',
    '        }',
    '    }',
    '}',
  ].join('\n');
  const { html } = blockToHtml(source, { ...where(), files }, context);
  assert.match(html, /\/ja\/x\/pin\.png/);
  assert.equal(html.match(/src="\/ja\/x\/photo\.png"/g)?.length, 2);
  assert.match(html, /src="https:\/\/example\.com\/c\.png"/);
  assert.match(html, /src="\.\/missing\.png"/);
});

test('the partial’s import map is scripts/shared.json (the modules’ API, MODULES.md)', () => {
  const shared = JSON.parse(readFileSync('scripts/shared.json', 'utf8'));
  const partial = readFileSync('hugo-sdk/layouts/_partials/mapconductor.html', 'utf8');
  const imports = Object.fromEntries(
    [...partial.matchAll(/"(@mapconductor\/[^"]+)" \(printf "%s([^"]+)" \$core/g)].map((m) => [m[1], m[2]]),
  );
  assert.deepEqual(imports, shared);
});
