import type { PlanetRenderProps } from './index';

/**
 * The Sun — a solid yellow disk with a flat concentric ring and radial ticks,
 * in the Bauhaus geometric-decorative mode.
 */
export function drawSun(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  ctx.fillStyle = palette.yellow;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = palette.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
  ctx.stroke();

  // A red dot at center — a Bauhaus-style primary accent on the Sun.
  ctx.fillStyle = palette.red;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.18, 0, Math.PI * 2);
  ctx.fill();
}
