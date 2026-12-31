/** hugo-vectortile: VectorTileLayer for the blocks of a Hugo site (astro-vectortile). */
import dsl from '@mapconductor/astro-vectortile/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-vectortile/client'));
