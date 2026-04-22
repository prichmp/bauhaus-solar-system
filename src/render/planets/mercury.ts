import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

export function drawMercury(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.ink,
    night: palette.bg,
    stroke: palette.ink,
    strokeWidth: 1,
  });
}
