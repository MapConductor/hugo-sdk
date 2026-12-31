/**
 * The DSL definitions of the providers and extensions this repository has
 * modules for (hugo-for-*). The sample sync and the tests compile with them;
 * add one here with its module.
 */
import type { DslModule } from '@mapconductor/js-map-dsl';
import maplibre from '@mapconductor/astro-for-maplibre/dsl';

export const DSL_MODULES: DslModule[] = [maplibre];
