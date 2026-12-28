# The renderer and the preset module

Read when the repo has no component that draws a `TracedGlyph`, or before you add or change a
motion preset. There is one renderer and one preset module per app; every traced glyph uses
them, so tuning a timing there changes all of them at once.

## What the renderer must do

```ts
export interface GlyphElement { d: string; fill: string; delay: number }   // delay 0..1
export interface TracedGlyph { viewBox: string; data: GlyphElement[] }
```

Export `TracedGlyph` from the module you pass to `--type-import`. Props: `data`, `viewBox`,
`spread` (seconds that delay 0..1 maps into), `glow`, `entrance` (default `staggered-draw`),
`ambient`, `hover`.

- Draw the paths in array order. The order is the paint order; `delay` drives timing only.
- Turn a preset into `@keyframes` and `animation` scoped to the instance (`useId`).
- Replay the entrance through an `IntersectionObserver` when the glyph re-enters the viewport.
  A loop keeps its own clock.
- Chain entrance and loop as two comma-separated animations; the loop's delay is the entrance
  total plus 0.2 s. Give the loop `fill-mode: forwards`, not `both`: with `both` its dimmed
  first frame applies during the delay and fights the entrance.
- `hover-response` is a `transition` on the wrapper `<g>`, so it sits on top of anything.
- Light theme: emit a per-path fill override under the app's light-theme selector. Dark ink
  lifts toward slate, neon accents deepen by about 14%, `var(--background)` follows by itself.
- `glow` is an SVG filter (`feGaussianBlur` + `feMerge`) on accent paths only. An accent is a
  fill whose brightest channel is above 0x80. A faint radial gradient behind it reads as fog.
- Parse `#rgb` as well as `#rrggbb`: the SVG optimizer shortens colors.
- Reduced motion is a media query that follows each preset's `reduced` field.

## The preset shape

```ts
export interface MotionPreset {
  kind: 'entrance' | 'loop' | 'hover' | 'oneshot';
  keyframes: string;                    // body only; the renderer scopes it
  durationS: number;                    // loops: the period
  ease: string;
  stagger?: (delay: number, spread: number) => number;   // default: d => 0.08 + d * spread
  iteration?: 'infinite' | 1;           // loops: infinite, alternate
  reduced: 'opacity-only' | 'none';     // cross-fade only, or do not run
  accentOnly?: boolean;                 // loops and hover: accents, not line-work
}
```

| Preset | Kind | Default | Reduced |
|---|---|---|---|
| `draw` | entrance | stroke trace, 0.9 s, ease-out; stroke traces only | opacity-only |
| `staggered-draw` | entrance | per path: opacity 0 to 1, scale 0.35 to 1, 0.5 s, `cubic-bezier(0.16,1,0.3,1)`, staggered by `delay` x `spread` | opacity-only |
| `fade-pop` | entrance | whole glyph: opacity 0 to 1, scale 0.92 to 1, 0.35 s | opacity-only |
| `float` | loop | translateY +/-2 px, opacity +/-0.06, 5 s, alternate | none |
| `pulse` | loop | accent opacity 0.75 to 1, 3.5 s, alternate | none |
| `hover-response` | hover | scale 1 to 1.03 and a stronger accent, 0.18 s | opacity accent only |
| `success-settle` | oneshot | scale 1, 1.12, 1 in 0.42 s, `cubic-bezier(0.34,1.56,0.64,1)` | opacity-only |

A new preset declares its `reduced` field and stays inside the limits listed in SKILL.md
step 4. For frame-exact video, drive the same paths with Remotion's `interpolate`.
