/** hugo-marker-clustering: MarkerClusterGroup for the blocks of a Hugo site (js-elements' marker-clustering). */
import dsl from '@mapconductor/js-elements/marker-clustering/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/marker-clustering'));
