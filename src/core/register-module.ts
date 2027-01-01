/**
 * Registers a module's DSL definitions (js-elements') with the loader of its
 * elements: every tag loads it once (an extension's elements share one).
 */
import type { DslModule } from '@mapconductor/js-map-dsl';
import { registerProvider } from '@mapconductor/hugo-sdk';

export function registerModule(
  dsl: DslModule,
  load: () => Promise<unknown>,
): void {
  let loaded: Promise<unknown> | null = null;
  const once = () => (loaded ??= load());
  const tags = [
    ...(dsl.mapViews ?? []).map((v) => v.tag),
    ...Object.values(dsl.elements ?? {}).map((e) => e.tag),
  ];
  registerProvider({ dsl, clients: Object.fromEntries(tags.map((t) => [t, once])) });
}
