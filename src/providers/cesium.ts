/**
 * hugo-for-cesium: CesiumMapView for the blocks of a Hugo site
 * (js-elements' Cesium map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/cesium/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/cesium'));
