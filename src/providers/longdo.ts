/**
 * hugo-for-longdo: LongdoMapView and LongdoMapView2D for the blocks of a Hugo site
 * (js-elements' Longdo Map map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/longdo/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/longdo'));
