/** hugo-kml: KMLLayer for the blocks of a Hugo site (astro-kml). */
import dsl from '@mapconductor/astro-kml/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-kml/client'));
