import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

export function drawNeptune(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.blue,
    night: palette.ink,
    stroke: palette.ink,
    strokeWidth: 1,
  });

  // A single dark spot on the day side — Neptune's transient storms.
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.rect(0, -radius, radius, radius * 2);
  ctx.clip();

  ctx.fillStyle = '#5d8aca';
  ctx.beginPath();
  ctx.ellipse(radius * 0.3, -radius * 0.2, radius * 0.18, radius * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
