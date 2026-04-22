import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/**
 * Pluto — small icy disk with a prominent red mark on the day side
 * standing in for Tombaugh Regio (the famous heart-shaped feature).
 */
export function drawPluto(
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
  ctx.fillStyle = palette.red;
  ctx.beginPath();
  ctx.arc(radius * 0.3, radius * 0.05, radius * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
