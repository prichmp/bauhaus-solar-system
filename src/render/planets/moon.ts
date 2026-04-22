import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/**
 * The Moon — small off-white disk with an ink night side, plus a tiny dark
 * crater dot on the day hemisphere as a Bauhaus accent.
 */
export function drawMoon(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.bg,
    night: palette.ink,
    stroke: palette.ink,
    strokeWidth: 1,
  });

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.rect(0, -radius, radius, radius * 2);
  ctx.clip();
  ctx.fillStyle = palette.ink;
  ctx.beginPath();
  ctx.arc(radius * 0.4, radius * 0.15, radius * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
