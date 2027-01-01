/**
 * hugo-for-maplibre: MapLibreMapView and MapLibreMapView2D for the blocks of
 * a Hugo site (js-elements' MapLibre map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/maplibre/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, async () => {
  // maplibre's worker is shipped next to this script (scripts/build.mjs).
  const { setWorkerUrl } = await import('maplibre-gl');
  setWorkerUrl(new URL('./maplibre-gl-worker.mjs', import.meta.url).href);
  await import('@mapconductor/js-elements/maplibre');
});
