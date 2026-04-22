import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/**
 * Uranus — pale blue (rendered as bg+blue mix via flat blue here) with
 * a vertical line as a nod to its ~98° axial tilt.
 */
export function drawUranus(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {

    const ringOuter = radius * 1.75;
  const ringInner = radius * 1.5;
  const ringTiltY = radius * 0.15;

  ctx.save();
  ctx.rotate(Math.PI / 2);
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

  dayNightDisk(ctx, radius, {
    day: '#23646a',
    night: palette.ink,
    stroke: palette.ink,
    strokeWidth: 1,
  });

  // Front half of ring — on top of the disk.
  ctx.save();
  ctx.rotate(Math.PI / 2);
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
