/**
 * hugo-for-deckgl: DeckGLMapView for the blocks of a Hugo site
 * (js-elements' deck.gl map view elements and DSL definitions).
 */
import dsl from '@mapconductor/js-elements/deckgl/dsl';
import { registerModule } from '@mapconductor/hugo-sdk';

registerModule(dsl, () => import('@mapconductor/js-elements/deckgl'));
