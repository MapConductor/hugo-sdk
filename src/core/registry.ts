/**
 * `@mapconductor/hugo-sdk` (in the page: the import map points it here): the
 * providers and extensions a site's Hugo modules bring. Each module's script
 * registers what its blocks may use before the page's blocks are compiled.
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
