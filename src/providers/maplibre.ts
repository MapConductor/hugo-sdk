/**
 * hugo-for-maplibre: MapLibreMapView and MapLibreMapView2D for the blocks of
 * a Hugo site (astro-for-maplibre's DSL definitions and Custom Elements).
 */
import dsl from '@mapconductor/astro-for-maplibre/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, async () => {
  // maplibre's worker is shipped next to this script (scripts/build.mjs).
  const { setWorkerUrl } = await import('maplibre-gl');
  setWorkerUrl(new URL('./maplibre-gl-worker.mjs', import.meta.url).href);
  await import('@mapconductor/astro-for-maplibre/client');
});
