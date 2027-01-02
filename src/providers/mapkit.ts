/**
 * hugo-for-mapkit: MapKitMapView for the blocks of a Hugo site
 * (js-elements' MapKit JS map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/mapkit/dsl';
import { registerModule } from '@mapconductor/hugo-sdk';

registerModule(dsl, () => import('@mapconductor/js-elements/mapkit'));
