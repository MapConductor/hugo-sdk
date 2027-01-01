/** hugo-geopackage: GeoPackageRasterLayer for the blocks of a Hugo site (js-elements' geopackage). */
import dsl from '@mapconductor/js-elements/geopackage/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/geopackage'));
