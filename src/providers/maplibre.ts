/**
 * hugo-for-maplibre: MapLibreMapView and MapLibreMapView2D for the blocks of
 * a Hugo site (astro-for-maplibre's DSL definitions and Custom Elements).
 */
import { registerProvider } from '@mapconductor/hugo-sdk';
import dsl from '@mapconductor/astro-for-maplibre/dsl';

let client: Promise<unknown> | null = null;

/** maplibre's worker is shipped next to this script (scripts/build.mjs). */
function loadClient(): Promise<unknown> {
  client ??= (async () => {
    const { setWorkerUrl } = await import('maplibre-gl');
    setWorkerUrl(new URL('./maplibre-gl-worker.mjs', import.meta.url).href);
    await import('@mapconductor/astro-for-maplibre/client');
  })();
  return client;
}

registerProvider({
  dsl,
  clients: Object.fromEntries(dsl.mapViews!.map((v) => [v.tag, loadClient])),
});
