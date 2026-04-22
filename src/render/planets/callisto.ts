import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/** Callisto — outermost, dark and cratered; red day side reads as the rust color. */
export function drawCallisto(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
        day: '#2d2f31',
    night: palette.night,
    stroke: palette.ink,
    strokeWidth: 1,
  });
}
