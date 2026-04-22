# Solar System → Bauhaus

A static web app that takes the real positions of the planets on a given date and renders them as a Bauhaus-style composition. Each planet has a lit (day) and shadowed (night) side, oriented correctly relative to the Sun. Not to scale. Defaults to today; the user can pick any date.

## Tech stack

- **Vite** — build + dev server
- **React 19 + TypeScript** — UI
- **astronomy-engine** — heliocentric positions of the planets
- **Canvas 2D** — rendering. One `<canvas>` element owned by React; per-planet renderers are plain TypeScript draw functions that receive a `CanvasRenderingContext2D`. Imperative draws keep the registry simple (no JSX overhead per planet) and give us pixel-level control for the Bauhaus shapes. Crispness on hi-DPI displays is handled by sizing the backing store to `cssSize * devicePixelRatio` and scaling the context.
- **CSS Modules** (or plain CSS) — no Tailwind or UI lib needed; Bauhaus uses a tight palette and grid, which is easier to control by hand.

No router, no state library, no backend. Deployable as static files.

## Design principles

Bauhaus constraints keep the visual language consistent and make the "art" part tractable:

- **Palette:** red (#E63946-ish), blue (#1D3557-ish), yellow (#F1C40F-ish), black, off-white. Final hex values picked during step 5.
- **Shapes:** circles, squares, triangles, straight lines, arcs. No gradients, no shadows, no textures.
- **Composition:** asymmetric balance on a grid. The Sun is *not* necessarily dead-center; planet "orbits" may be shown as partial arcs, chords, or omitted entirely for planets the composition doesn't need.
- **Typography:** a geometric sans (Futura, or free alternative like Jost / Josefin Sans). Used for the date label and planet labels.

"Not to scale" means orbit radii in the render are a stylized mapping of the real ordering, not the real distances. Same for planet sizes.

## Architecture

```
src/
  main.tsx
  App.tsx
  astronomy/
    getPlanetPositions.ts    // wraps astronomy-engine, returns typed PlanetState[]
    types.ts                 // PlanetState, PlanetName, etc.
  render/
    SolarSystem.tsx          // owns the <canvas>, handles DPR + resize, runs draw on [positions, size]
    drawScene.ts             // (ctx, positions, layout) → draws background, orbits, sun, then each planet
    drawPlanet.ts            // (ctx, state, layout) → translates to orbit position, rotates, calls renderer
    dayNightDisk.ts          // reusable draw fn for a half-lit circle (clip + fill)
    planets/
      index.ts               // PLANET_RENDERERS registry: { mercury: drawMercury, ... }
      mercury.ts
      venus.ts
      earth.ts
      mars.ts
      jupiter.ts
      saturn.ts
      uranus.ts
      neptune.ts
      sun.ts
  ui/
    DatePicker.tsx           // <input type="date">, controlled
    Header.tsx               // title + date label
  theme/
    palette.ts               // named colors
    layout.ts                // orbit radii, planet sizes, canvas dimensions
  styles/
    global.css
```

### Data flow

```
date (state in App)
  → useMemo(() => getPlanetPositions(date), [date])   // astronomy-engine
  → PlanetState[]              // { name, heliocentricLongitude, sunDirection }
  → <SolarSystem positions={...} />
  → useEffect on [positions, size]: drawScene(ctx, positions, layout)
  → for each planet: drawPlanet(ctx, state, layout) → PLANET_RENDERERS[name](ctx, props)
```

### The `PlanetState` type (sketch)

```ts
type PlanetName = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune';

interface PlanetState {
  name: PlanetName;
  // Heliocentric ecliptic longitude in radians. Used to place the planet on its stylized orbit.
  heliocentricLongitude: number;
  // Angle (radians) from the planet toward the Sun, in the render's coordinate system.
  // The renderer uses this to orient the lit hemisphere. With the Sun at the render origin,
  // this is just `heliocentricLongitude + π` (modulo any axis flip in the projection).
  // Precomputed here so renderers don't need to know about the projection.
  sunDirection: number;
}
```

### Planet renderer contract

Every planet file exports a draw function with the same signature so they're interchangeable:

```ts
interface PlanetRenderProps {
  radius: number;          // render size, not real
  // sunDirection is *not* passed: drawPlanet has already rotated the context so that
  // +x points toward the Sun. Renderers draw centered at (0,0) in this rotated frame.
}

type PlanetRenderer = (ctx: CanvasRenderingContext2D, props: PlanetRenderProps) => void;
```

`drawPlanet` is responsible for `ctx.save()` → `translate(orbitX, orbitY)` → `rotate(sunDirection)` → call renderer → `ctx.restore()`. To redesign a planet, edit its single file — no other code changes, and the renderer never has to think about world coordinates or clipping the day side.

A default `dayNightDisk(ctx, radius, palette)` primitive handles the common case (half-lit circle, with the day side as a clipped right-hand semicircle in the rotated frame). Simple planets are one call; fancier planets (Saturn with rings, Jupiter with bands) layer extra `ctx` calls around or after it.

## Day/night rendering

For each planet, we know the direction to the Sun in the canvas's 2D projection. The lit hemisphere is the half of the disk facing that direction. Because `drawPlanet` rotates the context first, every renderer can assume "Sun is to the right (+x), night is to the left."

Implementation (in the rotated frame):
1. `ctx.fillStyle = night; ctx.beginPath(); ctx.arc(0, 0, radius, 0, 2π); ctx.fill();`
2. Layer atmospheric/surface decorations on top (don't forget Saturn's rings — those go *outside* the disk and want their own draw step before the clip).
3. `ctx.save()`, define a clip path covering the right-hand semicircle (`x ≥ 0`), redraw steps 1–2 using the day palette, then `ctx.restore()`.

We're projecting top-down onto the ecliptic plane (looking down each planet's pole). The day/night great circle on the sphere projects to a straight chord through the planet's center, perpendicular to the Sun direction — so the terminator is always a straight line, which is convenient and reads as Bauhaus.

## Milestones

1. **Scaffold** — `npm create vite@latest solar-system-to-bauhaus -- --template react-ts`, install `astronomy-engine`, strip the default boilerplate, commit a blank black-on-off-white page.
2. **Astronomy layer** — implement `getPlanetPositions(date)` and verify against a known date (e.g., a solstice) by logging longitudes. No UI yet.
3. **Layout + Sun** — mount the `<canvas>` with DPR-aware sizing (a `useResizeObserver`-style hook driving `[cssWidth, cssHeight]` state; backing store = css × DPR; `ctx.setTransform(DPR, 0, 0, DPR, 0, 0)` before each draw). Draw a stylized Sun and the 8 orbit rings/arcs at picked radii. Static, no planets yet.
4. **Day/night primitive** — build `dayNightDisk`, test it in isolation on a throwaway page with a slider that re-runs the draw with different `sunDirection` values.
5. **Wire planets** — implement the registry with all 8 planets using `dayNightDisk` as placeholders, plus `drawPlanet` for positioning/rotation. Confirm orientations look right (inner planets point "inward" toward the Sun).
6. **Date picker** — add `<DatePicker>`, default to today, re-compute on change. Memoize `getPlanetPositions(date)` with `useMemo` so unrelated re-renders don't redo the astronomy work, and only commit the date to state when the input parses to a valid `Date` (the native `<input type="date">` fires `onChange` mid-typing).
7. **Bauhaus pass** — finalize palette, redesign each planet individually (rings for Saturn, red spot for Jupiter, etc.), tune composition (grid lines, accent shapes, typography, asymmetric offset).
8. **Polish** — responsive sizing (ResizeObserver triggers a redraw, not a continuous rAF loop — the scene is static between date changes), date label styling, favicon, `README.md`, deploy target (GitHub Pages or Netlify).

## Open questions to resolve during build

- **Projection plane:** ecliptic top-down is simplest and what I'm assuming. Alternative (an edge-on view with planets on a line) could look more Bauhaus but loses the "configuration on a date" legibility. Start top-down, revisit in step 7.
- **Date range:** astronomy-engine is accurate for a wide range. Clamp the `<input type="date">` to something sane like 1900–2100 to avoid weird edge cases.
- **Orbit visibility:** drawing all 8 orbit circles may clutter the composition. Consider drawing some as full circles, others as arcs or chords, others omitted — a compositional choice per planet, stored in `layout.ts`.
