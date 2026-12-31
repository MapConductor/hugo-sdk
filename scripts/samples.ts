/** Where astro-sdk's samples are, their languages, and their blocks (sync-samples, check-samples). */
export const SOURCE = 'astro-sdk/examples/basic/src/content/samples';
export const DEFAULT_LANGUAGE = 'ja';
export const LANGUAGES = ['ja', 'en', 'de', 'es-419', 'th', 'hi'];

/** The ```mapconductor blocks of a Markdown file, with their fence lines. */
export function blocksOf(text: string): { source: string; fenceLine: number }[] {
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
