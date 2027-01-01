/**
 * hugo-for-maptiler: MapTilerMapView and MapTilerMapView2D for the blocks of a Hugo site
 * (js-elements' MapTiler map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/maptiler/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, async () => {
  // maplibre-gl's worker is shipped next to this script (scripts/build.mjs).
  const { getWorkerUrl, setWorkerUrl } = await import('maplibre-gl');
  if (!getWorkerUrl()) setWorkerUrl(new URL('./maplibre-gl-worker.mjs', import.meta.url).href);
  await import('@mapconductor/js-elements/maptiler');
});
