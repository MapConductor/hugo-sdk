/** hugo-marker-clustering: MarkerClusterGroup for the blocks of a Hugo site (astro-marker-clustering). */
import dsl from '@mapconductor/astro-marker-clustering/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-marker-clustering/client'));
