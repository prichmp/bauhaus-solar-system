import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/**
 * Jupiter — day side is a set of flat bands (yellow / off-white / yellow)
 * with a red oval standing in for the Great Red Spot.
 */
export function drawJupiter(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.yellow,
    night: palette.ink,
  });

  // Bands: clipped to day hemisphere.
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.rect(0, -radius, radius, radius * 2);
  ctx.clip();

  const bandColor = palette.bg;
  const bandH = radius * 0.22;
  ctx.fillStyle = bandColor;
  ctx.fillRect(-radius, -bandH * 1.6, radius * 2, bandH * 0.45);
  ctx.fillRect(-radius, bandH * 0.4, radius * 2, bandH * 0.55);

  // Great Red Spot.
  ctx.fillStyle = palette.red;
  ctx.beginPath();
  ctx.ellipse(radius * 0.25, radius * 0.25, radius * 0.22, radius * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outline on top, full disk.
  ctx.strokeStyle = palette.ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
}
