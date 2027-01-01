/**
 * hugo-for-openlayers: OpenLayersMapView for the blocks of a Hugo site
 * (js-elements' OpenLayers map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/openlayers/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/openlayers'));
