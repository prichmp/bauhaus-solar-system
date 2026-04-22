import {
  PLANET_ORDER,
  type JupiterMoonName,
  type SystemState,
} from '../astronomy/types';
import type { SatelliteLayout, SceneLayout, OrbitStyle } from '../theme/layout';
import type { Palette } from '../theme/palette';
import { drawPlanet } from './drawPlanet';
import { drawSun } from './planets/sun';
import { drawMoon } from './planets/moon';
import { drawIo } from './planets/io';
import { drawEuropa } from './planets/europa';
import { drawGanymede } from './planets/ganymede';
import { drawCallisto } from './planets/callisto';
import type { PlanetRenderer } from './planets';

export interface SceneSize {
  width: number;
  height: number;
}

const JUPITER_MOON_RENDERERS: Record<JupiterMoonName, PlanetRenderer> = {
  io: drawIo,
  europa: drawEuropa,
  ganymede: drawGanymede,
  callisto: drawCallisto,
};

export function drawScene(
  ctx: CanvasRenderingContext2D,
  state: SystemState,
  layout: SceneLayout,
  palette: Palette,
  size: SceneSize,
): void {
  const { width, height } = size;
  const unit = Math.min(width, height);
  const sunX = layout.sunCenter[0] * width;
  const sunY = layout.sunCenter[1] * height;

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  drawBauhausAccents(ctx, { width, height, unit, sunX, sunY }, palette);
  drawOrbits(ctx, sunX, sunY, unit, layout, palette);

  ctx.save();
  ctx.translate(sunX, sunY);
  drawSun(ctx, { radius: layout.sunRadius * unit, palette });
  ctx.restore();

  // Outer planets first so smaller inner planets land on top in case of overlap.
  const ordered = [...state.planets].sort(
    (a, b) =>
      layout.planets[b.name].orbitRadius - layout.planets[a.name].orbitRadius,
  );
  for (const planet of ordered) {
    drawPlanet(ctx, planet, layout.planets[planet.name], {
      sunX,
      sunY,
      unit,
      palette,
    });
  }

  // Satellites drawn last so they sit on top of their parent planets.
  drawJupiterMoons(ctx, state, layout, palette, { sunX, sunY, unit });
  drawEarthMoon(ctx, state, layout, palette, { sunX, sunY, unit });
}

interface SceneCtx {
  sunX: number;
  sunY: number;
  unit: number;
}

/**
 * Draws a satellite at `(parentX + r·cos λ, parentY − r·sin λ)` and rotates
 * the local frame so the canvas Sun is at +x. With the parent body's canvas
 * position correctly reflecting its real orbital geometry, this yields the
 * right phase by construction (lit hemisphere always faces the Sun).
 */
function drawSatellite(
  ctx: CanvasRenderingContext2D,
  parentX: number,
  parentY: number,
  satellite: SatelliteLayout,
  longitude: number,
  scene: SceneCtx,
  palette: Palette,
  renderer: PlanetRenderer,
): void {
  const { sunX, sunY, unit } = scene;
  const r = satellite.orbitRadius * unit;
  const x = parentX + r * Math.cos(longitude);
  const y = parentY - r * Math.sin(longitude);
  const rotation = Math.atan2(sunY - y, sunX - x);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  renderer(ctx, { radius: satellite.size * unit, palette });
  ctx.restore();
}

function drawEarthMoon(
  ctx: CanvasRenderingContext2D,
  state: SystemState,
  layout: SceneLayout,
  palette: Palette,
  scene: SceneCtx,
): void {
  const earth = state.planets.find((p) => p.name === 'earth');
  if (!earth) return;
  const { sunX, sunY, unit } = scene;
  const earthOrbitR = layout.planets.earth.orbitRadius * unit;
  const earthX = sunX + earthOrbitR * Math.cos(earth.heliocentricLongitude);
  const earthY = sunY - earthOrbitR * Math.sin(earth.heliocentricLongitude);
  drawSatellite(
    ctx,
    earthX,
    earthY,
    layout.moon,
    state.moon.geocentricLongitude,
    scene,
    palette,
    drawMoon,
  );
}

function drawJupiterMoons(
  ctx: CanvasRenderingContext2D,
  state: SystemState,
  layout: SceneLayout,
  palette: Palette,
  scene: SceneCtx,
): void {
  const jupiter = state.planets.find((p) => p.name === 'jupiter');
  if (!jupiter) return;
  const { sunX, sunY, unit } = scene;
  const jOrbitR = layout.planets.jupiter.orbitRadius * unit;
  const jX = sunX + jOrbitR * Math.cos(jupiter.heliocentricLongitude);
  const jY = sunY - jOrbitR * Math.sin(jupiter.heliocentricLongitude);
  for (const moon of state.jupiterMoons) {
    drawSatellite(
      ctx,
      jX,
      jY,
      layout.jupiterMoons[moon.name],
      moon.jovicentricLongitude,
      scene,
      palette,
      JUPITER_MOON_RENDERERS[moon.name],
    );
  }
}

function drawOrbits(
  ctx: CanvasRenderingContext2D,
  sunX: number,
  sunY: number,
  unit: number,
  layout: SceneLayout,
  palette: Palette,
): void {
  ctx.save();
  ctx.strokeStyle = palette.ink;
  ctx.lineWidth = 1;

  for (const name of PLANET_ORDER) {
    const p = layout.planets[name];
    const r = p.orbitRadius * unit;
    drawOrbitPath(ctx, sunX, sunY, r, p.orbit);
  }

  ctx.restore();
}

function drawOrbitPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  style: OrbitStyle,
): void {
  if (style === 'none') return;
  ctx.beginPath();
  switch (style) {
    case 'full':
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      break;
    case 'arc-upper':
      ctx.arc(cx, cy, r, Math.PI, Math.PI * 2);
      break;
    case 'arc-lower':
      ctx.arc(cx, cy, r, 0, Math.PI);
      break;
    case 'arc-right':
      ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2);
      break;
    case 'arc-left':
      ctx.arc(cx, cy, r, Math.PI / 2, (Math.PI * 3) / 2);
      break;
    case 'chord':
      ctx.moveTo(cx - r * 0.92, cy - r * 0.38);
      ctx.lineTo(cx + r * 0.92, cy + r * 0.38);
      break;
  }
  ctx.stroke();
}

interface AccentCtx {
  width: number;
  height: number;
  unit: number;
  sunX: number;
  sunY: number;
}

function drawBauhausAccents(
  ctx: CanvasRenderingContext2D,
  s: AccentCtx,
  palette: Palette,
): void {
  const { width, height, unit, sunX, sunY } = s;

  ctx.save();
  ctx.strokeStyle = palette.ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, sunY);
  ctx.lineTo(width, sunY);
  ctx.stroke();

  const gridX = sunX + unit * 0.6;
  ctx.beginPath();
  ctx.moveTo(gridX, 0);
  ctx.lineTo(gridX, height);
  ctx.stroke();
  ctx.restore();

  const sqSize = unit * 0.09;
  ctx.fillStyle = palette.red;
  ctx.fillRect(width - unit * 0.14 - sqSize, unit * 0.08, sqSize, sqSize);

  const triSize = unit * 0.11;
  const triX = width - unit * 0.08;
  const triY = height - unit * 0.12;
  ctx.fillStyle = palette.blue;
  ctx.beginPath();
  ctx.moveTo(triX, triY - triSize);
  ctx.lineTo(triX - triSize, triY);
  ctx.lineTo(triX, triY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = palette.yellow;
  ctx.fillRect(unit * 0.04, height - unit * 0.08, unit * 0.2, unit * 0.01);
}
