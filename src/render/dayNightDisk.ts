import type { Palette } from '../theme/palette';

export interface DayNightStyle {
  day: string;
  night: string;
  /** Optional thin outline drawn on top of both hemispheres. */
  stroke?: string;
  strokeWidth?: number;
}

/**
 * Draws a half-lit disk centered at (0, 0) in the current context frame.
 * Assumes the caller has rotated the context so the Sun is in the +x direction;
 * the day side is the right-hand semicircle (x ≥ 0), night is the left.
 *
 * Because the terminator projects to a straight chord through the center
 * when viewing top-down onto the ecliptic, splitting along x = 0 gives a
 * correct day/night boundary.
 */
export function dayNightDisk(
  ctx: CanvasRenderingContext2D,
  radius: number,
  style: DayNightStyle,
): void {
  // Night hemisphere (full disk first, then day clips over the right half).
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = style.night;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, -radius, radius, radius * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = style.day;
  ctx.fill();
  ctx.restore();

  if (style.stroke) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.lineWidth = style.strokeWidth ?? 1;
    ctx.strokeStyle = style.stroke;
    ctx.stroke();

    // Terminator line — a subtle vertical chord emphasizes the Bauhaus geometry.
    ctx.beginPath();
    ctx.moveTo(0, -radius);
    ctx.lineTo(0, radius);
    ctx.stroke();
  }
}

export function defaultDayNightStyle(palette: Palette): DayNightStyle {
  return {
    day: palette.yellow,
    night: palette.night,
    stroke: palette.ink,
    strokeWidth: 1,
  };
}
