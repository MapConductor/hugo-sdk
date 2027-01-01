/**
 * hugo-for-arcgis: ArcGISMapView and ArcGISMapView2D for the blocks of a Hugo site
 * (js-elements' ArcGIS map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/arcgis/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/arcgis'));
