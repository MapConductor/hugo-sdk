/** hugo-geojson: GeoJSONLayer for the blocks of a Hugo site (astro-geojson). */
import dsl from '@mapconductor/astro-geojson/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-geojson/client'));
