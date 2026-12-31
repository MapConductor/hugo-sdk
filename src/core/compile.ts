/**
 * One ```mapconductor block, compiled in the browser: the same `<mc-*>` HTML
 * astro-sdk's remark.ts writes at build time (astro-sdk/src/dsl/remark.ts,
 * `buildMap`). Hugo runs no JavaScript while it builds, so the render hook
 * writes the block's source and this turns it into the map.
 *
 * Keep it in step with `buildMap`: the elements, their attributes and the
 * interpreter's payload are the contract with astro-sdk's client.
 */
import {
  compileBlock,
  escapeHtml,
  insertValues,
  sanitizeMarkdown,
  valueText,
  type DslModule,
  type MdNode,
} from '@mapconductor/js-map-dsl';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';
import { toHast } from 'mdast-util-to-hast';
import { toHtml } from 'hast-util-to-html';

/** The `<script type>` of a block's program (astro-sdk's DSL_SCRIPT_TYPE). */
export const DSL_SCRIPT_TYPE = 'application/mapconductor+json';

const attr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** A bubble's Markdown -> mdast (GFM, as the page's own Markdown). */
function markdown(text: string): MdNode[] {
  const tree = fromMarkdown(text, {
    extensions: [gfm()],
    mdastExtensions: [gfmFromMarkdown()],
  });
  return (tree.children ?? []) as MdNode[];
}

function toHtmlString(nodes: MdNode[]): string {
  // sanitizeMarkdown has already cut its raw HTML down to GitHub's list.
  const hast = toHast({ type: 'root', children: nodes } as never, {
    allowDangerousHtml: true,
  });
  return toHtml(hast as never, { allowDangerousHtml: true });
}

/** JSON that is safe inside a <script> element. */
function scriptJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .split(' ').join('\\u2028')
    .split(' ').join('\\u2029');
}

/** FNV-1a, as remark.ts keys a document's maps. */
export function hash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** The map's id when the block gives none: unique in the page. */
export function defaultMapId(path: string | undefined, index: number): string {
  return `mc-map-${hash(path ?? '')}-${index}`;
}

export interface BlockWhere {
  /** The Markdown file, as Hugo names it (`.Page.File.Path`). */
  path: string | undefined;
  /** The line of the opening fence in that file (`.Position.LineNumber`). */
  fenceLine: number;
  defaultMapId: string;
}

export interface CompileContext {
  modules: readonly DslModule[];
  /** The values of the map views' `envParams` (API keys). */
  env?: Record<string, string>;
}

export interface CompiledHtml {
  html: string;
  /** The tags of the map: their client modules are loaded. */
  tags: Set<string>;
  /** Vars or events: the interpreter runs the block's program. */
  interactive: boolean;
}

/** One block -> the HTML that replaces it. Throws a located error. */
export function blockToHtml(
  source: string,
  where: BlockWhere,
  context: CompileContext,
): CompiledHtml {
  const mapViews = context.modules.flatMap((m) => m.mapViews ?? []);
  const elements = Object.assign(
    {},
    ...context.modules.map((m) => m.elements ?? {}),
  );
  const block = compileBlock(source, where, {
    mapViews,
    elements,
    env: context.env,
  });
  const { ctx, mapId, mapView } = block;
  const tags = new Set<string>([mapView.tag]);
  const valueSpan = (path: string): MdNode => ({
    type: 'html',
    value:
      `<span data-mc-value="${attr(path)}">` +
      `${escapeHtml(valueText(path, ctx))}</span>`,
  });
  const markdownOf = (text: string) =>
    toHtmlString(insertValues(sanitizeMarkdown(markdown(text)), valueSpan));

  let out =
    `<div class="mapconductor-map" data-mc-dsl-map="${attr(mapId)}" ` +
    'style="position:relative;height:var(--mapconductor-map-height,400px)">' +
    `<${mapView.tag} data-mc-map id="${attr(mapId)}" ` +
    `params="${attr(JSON.stringify(block.mapParams))}" ` +
    'style="display:block;position:relative;overflow:hidden;' +
    'width:100%;height:100%">' +
    '<div data-mc-canvas style="width:100%;height:100%"></div>';

  const emit = (items: typeof block.children) => {
    for (const child of items) {
      tags.add(child.tag);
      const scope = child.mapScope ? ' data-mc-map' : '';
      const open =
        `<${child.tag} id="${attr(child.key)}" data-mc-dsl-key ` +
        `data-mc-dsl-nid="${child.nid}"${scope} ` +
        `params="${attr(JSON.stringify(child.params))}"`;
      if (child.markdown !== null) {
        out +=
          `${open} style="display:block;position:absolute;left:0;top:0;` +
          'visibility:hidden"><div class="mc-info-bubble">' +
          markdownOf(child.markdown) +
          `</div></${child.tag}>`;
      } else if (child.children.length || child.mapScope) {
        out += `${open} style="display:contents">`;
        emit(child.children);
        out += `</${child.tag}>`;
      } else {
        out += `${open} hidden></${child.tag}>`;
      }
    }
  };
  emit(block.children);
  out += `</${mapView.tag}>`;

  if (block.shipped) {
    for (const bubble of block.bubbles) {
      out +=
        `<template id="${attr(mapId)}-content-${bubble.nid}">` +
        markdownOf(bubble.content!.markdown) +
        '</template>';
    }
    for (const def of Object.values(block.extensionElements)) {
      tags.add(def.tag);
    }
    const payload = {
      mapId,
      program: block.shipped,
      elements: block.extensionElements,
    };
    out +=
      `<script type="${DSL_SCRIPT_TYPE}" data-mc-dsl-for="${attr(mapId)}">` +
      `${scriptJson(payload)}</script>`;
  }
  out += '</div>';
  return { html: out, tags, interactive: !!block.shipped };
}

/** An error box in place of the map: what Astro's build would stop on. */
export function errorHtml(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  return (
    '<div class="mapconductor-error" role="alert">' +
    `MapConductor: ${escapeHtml(msg)}</div>`
  );
}
