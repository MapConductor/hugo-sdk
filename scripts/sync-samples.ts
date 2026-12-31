/**
 * examples/basic/content <- astro-sdk's sample site (astro-sdk/examples/basic/src/content/samples).
 *
 * The samples are astro-sdk's: one folder per page, one Markdown file per
 * language (<page>/<lang>.md), the files the page uses next to them. A page is
 * taken when this repository's modules can show it:
 *
 *   - every ```mapconductor block compiles with DSL_MODULES (its map view and
 *     elements have a hugo-for-* module);
 *   - its script.ts, if any, imports only what the page's import map gives
 *     (scripts/shared.json): Hugo builds it with no node_modules.
 *
 * Written as Hugo wants it:
 *
 *   content/<lang>/<page>/index.md   the page in that language
 *   content/ja/<page>/<file>         its files, in the default language's bundle
 *                                    (hugo.toml mounts content/ja under every
 *                                    language, so a page not written in a language
 *                                    yet is the Japanese one, files included)
 *   ```mapconductor show-code  ->  ```mapconductor {show-code=true}
 *
 * content/ is generated: edit the samples in astro-sdk.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { blockToHtml, defaultMapId } from '../src/core/compile';
import { DSL_MODULES } from '../src/dsl-modules';
import shared from './shared.json';

const SOURCE = 'astro-sdk/examples/basic/src/content/samples';
const OUT = 'examples/basic/content';
/**
 * The few words that are Astro's own, written for Hugo:
 *   overrides/<page>/<lang>.md    its `## ` sections replace the sample's sections of the same heading;
 *   overrides/<page>/<lang>.json  [from, to] pairs of text.
 * A heading or a text no longer in the sample stops the sync: the sample changed, look again.
 */
const OVERRIDES = 'examples/basic/overrides';
const DEFAULT_LANGUAGE = 'ja';
const LANGUAGES = ['ja', 'en', 'de', 'es-419', 'th', 'hi'];

/** The ```mapconductor blocks of a Markdown file. */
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

/** Why the page cannot be shown here, or null. */
function unsupported(page: string, files: string[]): string | null {
  for (const file of files.filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(join(SOURCE, page, file), 'utf8');
    for (const b of blocksOf(text)) {
      const where = { path: `${page}/${file}`, fenceLine: b.fenceLine, defaultMapId: defaultMapId(page, 0) };
      try {
        blockToHtml(b.source, where, { modules: DSL_MODULES });
      } catch (e) {
        return (e as Error).message;
      }
    }
  }
  if (files.includes('script.ts')) {
    const script = readFileSync(join(SOURCE, page, 'script.ts'), 'utf8');
    for (const m of script.matchAll(/^\s*import\s[^'"]*['"]([^'"]+)['"]/gm)) {
      if (!(m[1]! in shared)) return `script.ts imports ${m[1]}`;
    }
  }
  return null;
}

/** An astro-sdk package -> this repository's Hugo module (astro-for-x -> hugo-for-x, astro-x -> hugo-x). */
const hugoModule = (pkg: string) => pkg.replace(/^@mapconductor\/astro-/, 'hugo-');

/**
 * Markdown as Hugo wants it:
 *   - Hugo drops the words after a code block's language: show-code becomes an attribute;
 *   - `npm install @mapconductor/astro-…` becomes the modules to import in hugo.toml,
 *     and a package named in the text becomes its module.
 * Other words about Astro (hello-map's setup) are the sample's own.
 */
function forHugo(markdown: string): string {
  return markdown
    .replace(/MapConductor for Astro/g, 'MapConductor for Hugo')
    .replace(/^(`{3,})mapconductor show-code[ \t]*$/gm, '$1mapconductor {show-code=true}')
    .replace(/^(`{3,})(?:sh|bash|shell)?\nnpm install ((?:@mapconductor\/astro-[\w-]+ ?)+)\n\1$/gm, (_, fence: string, pkgs: string) => {
      const imports = pkgs
        .trim()
        .split(/\s+/)
        .map((p) => `[[module.imports]]\n  path = "github.com/MapConductor/hugo-sdk/${hugoModule(p)}"`);
      return `${fence}toml\n# hugo.toml\n${imports.join('\n')}\n${fence}`;
    })
    .replace(/`(@mapconductor\/astro-[\w-]+)`/g, (_, pkg: string) => `\`${hugoModule(pkg)}\``);
}

function overridden(page: string, lang: string, markdown: string): string {
  const base = join(OVERRIDES, page, lang);
  let out = markdown;
  if (existsSync(`${base}.md`)) {
    const sections = readFileSync(`${base}.md`, 'utf8').split(/^(?=## )/m).filter((t) => t.trim());
    for (const section of sections) {
      const heading = section.split('\n', 1)[0]!;
      const start = out.indexOf(`\n${heading}\n`);
      if (start < 0) throw new Error(`${base}.md: "${heading}" is not in ${page}/${lang}.md`);
      const next = out.indexOf('\n## ', start + heading.length + 1);
      const end = next < 0 ? out.length : next;
      out = `${out.slice(0, start + 1)}${section.trimEnd()}\n${out.slice(end)}`;
    }
  }
  if (existsSync(`${base}.json`)) {
    for (const [from, to] of JSON.parse(readFileSync(`${base}.json`, 'utf8')) as [string, string][]) {
      if (!out.includes(from)) throw new Error(`${base}.json: "${from}" is not in ${page}/${lang}.md`);
      out = out.split(from).join(to);
    }
  }
  return out;
}

rmSync(OUT, { recursive: true, force: true });
const taken: string[] = [];
const skipped: string[] = [];
for (const page of readdirSync(SOURCE).sort()) {
  const files = readdirSync(join(SOURCE, page));
  const why = unsupported(page, files);
  if (why) {
    skipped.push(`${page}: ${why}`);
    continue;
  }
  for (const file of files) {
    const lang = file.endsWith('.md') ? file.slice(0, -3) : null;
    if (lang && !LANGUAGES.includes(lang)) continue;
    const dir = join(OUT, lang ?? DEFAULT_LANGUAGE, page);
    mkdirSync(dir, { recursive: true });
    if (lang) {
      const markdown = readFileSync(join(SOURCE, page, file), 'utf8');
      writeFileSync(join(dir, 'index.md'), forHugo(overridden(page, lang, markdown)));
    } else {
      copyFileSync(join(SOURCE, page, file), join(dir, file));
    }
  }
  taken.push(page);
}
// The home page of each language: its words are in i18n/.
for (const lang of LANGUAGES) {
  mkdirSync(join(OUT, lang), { recursive: true });
  writeFileSync(join(OUT, lang, '_index.md'), '---\ntitle: MapConductor for Hugo\n---\n');
}

console.log(`${taken.length} samples: ${taken.join(', ')}`);
console.log(`skipped ${skipped.length}:\n  ${skipped.join('\n  ')}`);
