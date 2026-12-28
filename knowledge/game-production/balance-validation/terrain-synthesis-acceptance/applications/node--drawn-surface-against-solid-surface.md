---
layer: application
type: application
subject: terrain-synthesis-acceptance
technique: drawn-surface-against-solid-surface
stack: node
status: forged
verified_on: 2026-12-28
---

# three.js ground against a Rapier height field

Measured on a scratch patch (Rapier 0.21.0, three.js 0.188.0) and in a finished browser driving game on the same pair.

## The order

A usual drawing loop stores height as `H[j * NX + i]`, with `i` along x and `j` along z. Rapier's height field is stored
by columns: rows run along z, columns along x. Copying the array straight across compiles, runs and mirrors the land.

```js
const T = new Float32Array(NX * NZ);
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) T[i * NZ + j] = H[j * NX + i];
RAPIER.ColliderDesc.heightfield(NZ - 1, NX - 1, T, scale);
```

## The rays

Run in the page, where both exist. For each point: `Raycaster.intersectObject(chunk)` from above on the chunk at full detail,
and `collider.castRay(ray, 400, true)` on the ground. Compare heights.

| Level | Points | Worst ground gap | Worst rock gap |
| --- | --- | --- | --- |
| three levels | 1,500 each | 0.04 mm | 8.8 mm |

## Rocks

`ColliderDesc.convexHull(points)` drops every point inside the hull. Read the result back with `collider.vertices()` and build
the visible rock from it (`ConvexGeometry`, then normals smoothed below a crease angle). Before that change the drawn rock stood up to
9 cm away from the solid.

## Limits

The two measurements share both libraries. The rock check compares hull points with the collider they came from, so it proves the
wiring and not the look.
