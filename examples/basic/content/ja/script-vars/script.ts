// This page's script: moves the bus along its loop by writing the block's
// `var busAt` (whenMapScript(id): getMapScript(id) once the map has started). The block is evaluated again on each write.
import { whenMapScript } from '@mapconductor/js-elements/interpreter';

// The same stops as the block's Polyline.
const STOPS: [number, number][] = [
  [35.6812, 139.7671],
  [35.6717, 139.7650],
  [35.6654, 139.7707],
  [35.6702, 139.7796],
  [35.6812, 139.7671],
];
const LAP_MS = 20000;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function positionAt(time: number): { latitude: number; longitude: number } {
  const legs = STOPS.length - 1;
  const at = ((time % LAP_MS) / LAP_MS) * legs;
  const i = Math.floor(at);
  const [from, to] = [STOPS[i]!, STOPS[i + 1]!];
  return { latitude: lerp(from[0], to[0], at - i), longitude: lerp(from[1], to[1], at - i) };
}

async function start() {
  const { vars } = await whenMapScript('bus-map');
  setInterval(() => {
    if (vars.running) vars.busAt = positionAt(performance.now());
  }, 200);
}
void start();
