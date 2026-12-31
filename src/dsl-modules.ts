/**
 * The DSL definitions of the providers and extensions this repository has
 * modules for (hugo-for-*, hugo-*). The sample sync and the tests compile with
 * them; add one here with its module (scripts/build.mjs MODULES).
 */
import type { DslModule } from '@mapconductor/js-map-dsl';
import maplibre from '@mapconductor/astro-for-maplibre/dsl';
import geojson from '@mapconductor/astro-geojson/dsl';
import kml from '@mapconductor/astro-kml/dsl';
import heatmap from '@mapconductor/astro-heatmap/dsl';
import markerClustering from '@mapconductor/astro-marker-clustering/dsl';
import pmtiles from '@mapconductor/astro-pmtiles/dsl';
import geopackage from '@mapconductor/astro-geopackage/dsl';
import vectortile from '@mapconductor/astro-vectortile/dsl';

export const DSL_MODULES: DslModule[] = [
  maplibre,
  geojson,
  kml,
  heatmap,
  markerClustering,
  pmtiles,
  geopackage,
  vectortile,
];
