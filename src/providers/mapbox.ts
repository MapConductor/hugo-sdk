/**
 * hugo-for-mapbox: MapboxMapView and MapboxMapView2D for the blocks of a Hugo site
 * (js-elements' Mapbox map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/mapbox/dsl';
import { registerModule } from '@mapconductor/hugo-sdk';

registerModule(dsl, () => import('@mapconductor/js-elements/mapbox'));
