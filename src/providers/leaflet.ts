/**
 * hugo-for-leaflet: LeafletMapView for the blocks of a Hugo site
 * (js-elements' Leaflet map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/leaflet/dsl';
import { registerModule } from '@mapconductor/hugo-sdk';

registerModule(dsl, () => import('@mapconductor/js-elements/leaflet'));
