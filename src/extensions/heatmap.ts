/** hugo-heatmap: HeatmapOverlay { HeatmapPoint / HeatmapPoints } for the blocks of a Hugo site (js-elements' heatmap). */
import dsl from '@mapconductor/js-elements/heatmap/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/heatmap'));
