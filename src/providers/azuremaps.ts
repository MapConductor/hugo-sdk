/**
 * hugo-for-azuremaps: AzureMapsMapView for the blocks of a Hugo site
 * (js-elements' Azure Maps map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/azuremaps/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/azuremaps'));
