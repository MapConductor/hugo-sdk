/** hugo-geojson: GeoJSONLayer for the blocks of a Hugo site (js-elements' geojson). */
import dsl from '@mapconductor/js-elements/geojson/dsl';
import { registerModule } from '@mapconductor/hugo-sdk';

registerModule(dsl, () => import('@mapconductor/js-elements/geojson'));
