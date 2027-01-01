/**
 * hugo-for-googlemaps: GoogleMapView and GoogleMapView2D for the blocks of a Hugo site
 * (js-elements' Google Maps map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/googlemaps/dsl';
import { registerModule } from '../core/register-module';

registerModule(dsl, () => import('@mapconductor/js-elements/googlemaps'));
