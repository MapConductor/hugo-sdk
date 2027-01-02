/**
 * `@mapconductor/hugo-sdk` (in the page: the import map points it here): the
 * providers and extensions a site's Hugo modules bring. Each module's script
 * registers what its blocks may use before the page's blocks are compiled.
 *
 * registerModule and registerProvider are the modules' API (MODULES.md): a
 * change to them is a breaking change of hugo-sdk. registeredProviders is the
 * page script's.
 */
import type { DslModule } from '@mapconductor/js-map-dsl';

export interface HugoProvider {
  /** The DSL definitions: map views (`MapLibreMapView`, …) and elements. */
  dsl: DslModule;
  /** Tag -> loads the element's client module (defines the Custom Element). */
  clients: Record<string, () => Promise<unknown>>;
}

const providers: HugoProvider[] = [];

export function registerProvider(provider: HugoProvider): void {
  providers.push(provider);
}

export function registeredProviders(): readonly HugoProvider[] {
  return providers;
}

/**
 * Registers a module's DSL definitions with the loader of its elements: every
 * tag of its map views and elements loads it, once (an extension's elements
 * share one). The loader imports the module that defines the Custom Elements.
 */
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
