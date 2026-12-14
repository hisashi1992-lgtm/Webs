# 港行 · Hong Kong Walk

A Three.js walk from Ocean Terminal through the Star Ferry concourse and the waterfront to the Avenue of Stars. This version is independent of the earlier Victoria Harbour game.

[Play from the ferry exit](./dist/?start=18) · [Grand staircase](./dist/?start=8) · [Map sources and limitations](./dist/sources.html)

Use the left thumbstick and drag to look around. On desktop, use WASD, Shift, Space, E for interaction, G for destinations, V for vehicles and T for weather. The taxi and motorcycle use a limited stretch of Salisbury Road.

## Retro city views

[Sunset on the Avenue of Stars](./dist/?start=1&time=sunset) · [Curry fish balls](./dist/?start=19&time=sunset) · [Neon at night](./dist/?start=20&time=night)

At the stall, tap 食魚蛋 or press E to try a snack. Use H or choose 影相模式 from settings to hide the HUD. Drag to frame the scene, then tap to restore the controls. Append `&view=clean` to a scene link to start with the HUD hidden. Time options are `morning`, `day`, `sunset` and `night`.

The stall, neon shopfronts and autumn colours are artistic interpretations. The skyline and its water reflections share a procedurally painted panorama. The game uses instanced low-poly figures for nearby visitors and simplified silhouettes at a distance.

## Local development

Use Node.js 20 or newer. Run these commands from the game directory.

```sh
npm ci
node check.mjs
node build.mjs
python3 -m http.server 8080 --directory dist
```

Open [the ferry exit](http://localhost:8080/?start=18). Assets are included. The reproducible game bundle and static files live in `dist/`. The top-level HTML entry also works on GitHub Pages.

## Geometry

Each unit is one metre. The local grid is rotated 12 degrees from north. Ocean Terminal uses its own westward entrance and the ferry arcade crosses the waterfront diagonally. Rendering, walking, escalators, rain cover and map use the same reference frames. The positions, architecture and interior passage are approximations. Only the public walkway is accessible at the pier.

The regression test walks the concourse, both escalators, the stair and gallery route to the roof and back, and the coastal route to the statue. It also checks all 20 start positions, the K11 crossing and both vehicles.
