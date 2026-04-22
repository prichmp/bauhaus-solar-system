import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/**
 * Saturn — ring drawn first so the disk overlaps its foreground half.
 * The ring is a straight flat ellipse; top-down projection means rings are
 * nearly edge-on, but a small tilt reads as Bauhaus and hints at the shape.
 */
export function drawSaturn(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  const ringOuter = radius * 1.9;
  const ringInner = radius * 1.25;
  const ringTiltY = radius * 0.35;

  // Back half of ring — draw behind the disk.
  ctx.save();
  ctx.strokeStyle = palette.ink;
  ctx.fillStyle = palette.yellow;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 0, ringOuter, ringTiltY, 0, Math.PI, Math.PI * 2);
  ctx.ellipse(0, 0, ringInner, ringTiltY * (ringInner / ringOuter), 0, Math.PI * 2, Math.PI, true);
  ctx.closePath();
  ctx.fill();
  //ctx.stroke();  
  ctx.restore();

  // Planet disk.
  dayNightDisk(ctx, radius, {
    day: '#fee7be',
    night: palette.ink,
    stroke: palette.ink,
    strokeWidth: 1,
  });

  // Front half of ring — on top of the disk.
  ctx.save();
  ctx.strokeStyle = palette.ink;
  ctx.fillStyle = palette.yellow;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 0, ringOuter, ringTiltY, 0, 0, Math.PI);
  ctx.ellipse(0, 0, ringInner, ringTiltY * (ringInner / ringOuter), 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fill();
  //ctx.stroke();
  ctx.restore();

}
