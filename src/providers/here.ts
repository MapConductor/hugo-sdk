/**
 * hugo-for-here: HereMapView for the blocks of a Hugo site
 * (js-elements' HERE map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/here/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/here'));
