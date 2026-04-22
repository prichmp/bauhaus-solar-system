import type { PlanetName } from '../../astronomy/types';
import type { Palette } from '../../theme/palette';

export interface PlanetRenderProps {
  radius: number;
  palette: Palette;
}

export type PlanetRenderer = (
  ctx: CanvasRenderingContext2D,
  props: PlanetRenderProps,
) => void;

import { drawMercury } from './mercury';
import { drawVenus } from './venus';
import { drawEarth } from './earth';
import { drawMars } from './mars';
import { drawJupiter } from './jupiter';
import { drawSaturn } from './saturn';
import { drawUranus } from './uranus';
import { drawNeptune } from './neptune';
import { drawPluto } from './pluto';

export const PLANET_RENDERERS: Record<PlanetName, PlanetRenderer> = {
  mercury: drawMercury,
  venus: drawVenus,
  earth: drawEarth,
  mars: drawMars,
  jupiter: drawJupiter,
  saturn: drawSaturn,
  uranus: drawUranus,
  neptune: drawNeptune,
  pluto: drawPluto,
};
