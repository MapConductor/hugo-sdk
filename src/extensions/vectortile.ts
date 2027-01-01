/** hugo-vectortile: VectorTileLayer for the blocks of a Hugo site (js-elements' vectortile). */
import dsl from '@mapconductor/js-elements/vectortile/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/vectortile'));
