/** hugo-pmtiles: PMTilesRasterLayer for the blocks of a Hugo site (js-elements' pmtiles). */
import dsl from '@mapconductor/js-elements/pmtiles/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/pmtiles'));
