/**
 * The DSL definitions of the providers and extensions this repository has
 * modules for (hugo-for-*, hugo-*). The tests compile the samples with them;
 * add one here with its module (scripts/build.mjs MODULES).
 */
import type { DslModule } from '@mapconductor/js-map-dsl';
import maplibre from '@mapconductor/js-elements/maplibre/dsl';
import arcgis from '@mapconductor/js-elements/arcgis/dsl';
import azuremaps from '@mapconductor/js-elements/azuremaps/dsl';
import cesium from '@mapconductor/js-elements/cesium/dsl';
import deckgl from '@mapconductor/js-elements/deckgl/dsl';
import googlemaps from '@mapconductor/js-elements/googlemaps/dsl';
import here from '@mapconductor/js-elements/here/dsl';
import leaflet from '@mapconductor/js-elements/leaflet/dsl';
import longdo from '@mapconductor/js-elements/longdo/dsl';
import mapbox from '@mapconductor/js-elements/mapbox/dsl';
import mapkit from '@mapconductor/js-elements/mapkit/dsl';
import maptiler from '@mapconductor/js-elements/maptiler/dsl';
import openlayers from '@mapconductor/js-elements/openlayers/dsl';
import tomtom from '@mapconductor/js-elements/tomtom/dsl';
import geojson from '@mapconductor/js-elements/geojson/dsl';
import kml from '@mapconductor/js-elements/kml/dsl';
import heatmap from '@mapconductor/js-elements/heatmap/dsl';
import markerClustering from '@mapconductor/js-elements/marker-clustering/dsl';
import pmtiles from '@mapconductor/js-elements/pmtiles/dsl';
import geopackage from '@mapconductor/js-elements/geopackage/dsl';
import vectortile from '@mapconductor/js-elements/vectortile/dsl';

export const DSL_MODULES: DslModule[] = [
  maplibre,
  arcgis,
  azuremaps,
  cesium,
  deckgl,
  googlemaps,
  here,
  leaflet,
  longdo,
  mapbox,
  mapkit,
  maptiler,
  openlayers,
  tomtom,
  geojson,
  kml,
  heatmap,
  markerClustering,
  pmtiles,
  geopackage,
  vectortile,
];
