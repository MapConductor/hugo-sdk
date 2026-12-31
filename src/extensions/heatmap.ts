/** hugo-heatmap: HeatmapOverlay { HeatmapPoint / HeatmapPoints } for the blocks of a Hugo site (astro-heatmap). */
import dsl from '@mapconductor/astro-heatmap/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-heatmap/client'));
