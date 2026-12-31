/** hugo-geopackage: GeoPackageRasterLayer for the blocks of a Hugo site (astro-geopackage). */
import dsl from '@mapconductor/astro-geopackage/dsl';
import { registerAstroModule } from '../core/register-astro';

registerAstroModule(dsl, () => import('@mapconductor/astro-geopackage/client'));
