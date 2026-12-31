/**
 * The page script of hugo-sdk. The render hook wrote each ```mapconductor
 * block as `<pre data-mc-source>` (the source stays readable without
 * JavaScript); here each becomes its map, then the elements, the providers'
 * map elements and, for a block with vars or events, the interpreter load.
 */
import { blockToHtml, defaultMapId, errorHtml } from './compile';
import { registeredProviders } from './registry';

/** The values of the map views' `envParams`, from `params.mapconductor.env`. */
function readEnv(): Record<string, string> {
  const el = document.getElementById('mapconductor-env');
  try {
    const values = el?.textContent ? JSON.parse(el.textContent) : {};
    // Hugo lowercases param keys; the map views name them in capitals.
    return Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k.toUpperCase(), String(v)]),
    );
  } catch {
    return {};
  }
}

/** The page's files as published (the render hook's `data-mc-files`). */
function readFiles(pre: HTMLElement): Record<string, string> | undefined {
  try {
    return pre.dataset.mcFiles ? JSON.parse(pre.dataset.mcFiles) : undefined;
  } catch {
    return undefined;
  }
}

async function run(): Promise<void> {
  const sources = document.querySelectorAll<HTMLElement>('pre[data-mc-source]');
  if (!sources.length) return;
  const providers = registeredProviders();
  const context = { modules: providers.map((p) => p.dsl), env: readEnv() };
  const tags = new Set<string>();
  let interactive = false;
  const counts = new Map<string, number>();

  sources.forEach((pre) => {
    const path = pre.dataset.mcPath || undefined;
    const index = counts.get(path ?? '') ?? 0;
    counts.set(path ?? '', index + 1);
    const where = {
      path,
      fenceLine: Number(pre.dataset.mcLine ?? 0),
      defaultMapId: defaultMapId(path, index),
      files: readFiles(pre),
    };
    const holder = document.createElement('div');
    try {
      const out = blockToHtml(pre.textContent ?? '', where, context);
      out.tags.forEach((t) => tags.add(t));
      interactive ||= out.interactive;
      holder.innerHTML = out.html;
    } catch (e) {
      holder.innerHTML = errorHtml(e);
      console.error(e);
    }
    pre.before(...holder.childNodes);
    // show-code: the hook's highlighted copy of the block, under the map.
    const code = pre.nextElementSibling as HTMLElement | null;
    if (pre.dataset.mcShowCode !== undefined && code?.dataset.mcCode !== undefined) {
      code.hidden = false;
    }
    pre.remove();
  });

  await import('@mapconductor/astro-sdk/client');
  const loads: Promise<unknown>[] = [];
  const loaded = new Set<() => Promise<unknown>>();
  for (const tag of tags) {
    for (const p of providers) {
      const load = p.clients[tag];
      if (load && !loaded.has(load)) {
        loaded.add(load);
        loads.push(load());
      }
    }
  }
  await Promise.all(loads);
  if (interactive) {
    const m = await import('@mapconductor/astro-sdk/dsl-client');
    await m.startMapScripts();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void run());
} else {
  void run();
}
