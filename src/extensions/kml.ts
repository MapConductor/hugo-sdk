/** hugo-kml: KMLLayer for the blocks of a Hugo site (js-elements' kml). */
import dsl from '@mapconductor/js-elements/kml/dsl';
import { registerModule } from '@mapconductor/hugo-sdk';

registerModule(dsl, () => import('@mapconductor/js-elements/kml'));
