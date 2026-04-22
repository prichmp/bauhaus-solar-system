import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/**
 * Earth — blue day side, ink night side, with a single red continent-blob
 * on the day hemisphere as a Bauhaus accent.
 */
export function drawEarth(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: '#5d8aca',
    night: palette.blue,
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

  ctx.restore();
}
