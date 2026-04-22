import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/** Europa — icy white. */
export function drawEuropa(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.bg,
    night: palette.blue,
    stroke: palette.ink,
    strokeWidth: 1,
  });
}
