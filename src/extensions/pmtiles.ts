/** hugo-pmtiles: PMTilesRasterLayer for the blocks of a Hugo site (astro-pmtiles). */
import dsl from '@mapconductor/astro-pmtiles/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-pmtiles/client'));
