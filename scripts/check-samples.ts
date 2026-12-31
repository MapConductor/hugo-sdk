/**
 * Compiles every ```mapconductor block of astro-sdk's samples in the given
 * languages (all when none): a translation must compile wherever the Japanese
 * page does. `npm run check-samples -- en de`
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { blockToHtml, defaultMapId } from '../src/core/compile';
import { DSL_MODULES } from '../src/dsl-modules';
import { DEFAULT_LANGUAGE, LANGUAGES, SOURCE, blocksOf } from './samples';

const langs = process.argv.slice(2).length ? process.argv.slice(2) : LANGUAGES;
const compileErrors = (file: string): string[] => {
  const out: string[] = [];
  for (const b of blocksOf(readFileSync(file, 'utf8'))) {
    const where = { path: file, fenceLine: b.fenceLine, defaultMapId: defaultMapId(file, 0) };
    try {
      blockToHtml(b.source, where, { modules: DSL_MODULES });
    } catch (e) {
      out.push((e as Error).message);
    }
  }
  return out;
};

let failed = 0;
let checked = 0;
for (const page of readdirSync(SOURCE).sort()) {
  const ja = join(SOURCE, page, `${DEFAULT_LANGUAGE}.md`);
  if (!existsSync(ja) || compileErrors(ja).length) continue; // not shown here
  const jaBlocks = blocksOf(readFileSync(ja, 'utf8')).length;
  for (const lang of langs) {
    const file = join(SOURCE, page, `${lang}.md`);
    if (lang === DEFAULT_LANGUAGE || !existsSync(file)) continue;
    checked++;
    const errors = compileErrors(file);
    const blocks = blocksOf(readFileSync(file, 'utf8')).length;
    if (blocks !== jaBlocks) errors.push(`${blocks} blocks, the Japanese page has ${jaBlocks}`);
    for (const e of errors) console.log(`✖ ${page}/${lang}.md: ${e}`);
    if (errors.length) failed++;
  }
}
console.log(`${checked} translations checked, ${failed} failed`);
process.exit(failed ? 1 : 0);
