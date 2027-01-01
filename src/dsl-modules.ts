/**
 * The DSL definitions of the providers and extensions this repository has
 * modules for (hugo-for-*, hugo-*). The tests compile the samples with them;
 * add one here with its module (scripts/build.mjs MODULES).
 */
import type { DslModule } from '@mapconductor/js-map-dsl';
import maplibre from '@mapconductor/js-elements/maplibre/dsl';
import geojson from '@mapconductor/js-elements/geojson/dsl';
import kml from '@mapconductor/js-elements/kml/dsl';
import heatmap from '@mapconductor/js-elements/heatmap/dsl';
import markerClustering from '@mapconductor/js-elements/marker-clustering/dsl';
import pmtiles from '@mapconductor/js-elements/pmtiles/dsl';
import geopackage from '@mapconductor/js-elements/geopackage/dsl';
import vectortile from '@mapconductor/js-elements/vectortile/dsl';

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
