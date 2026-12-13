# Rosso GP

Three-lap arcade racer on Yas Marina. Start from the tenth spot in a field of 20. The player has automatic throttle and steering assistance. Lateral steering, braking, tyre strategy and DRS are under player control.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move across the track | A/D or left/right | Hold a direction |
| Brake | Space, S or down | Hold Brake |
| Open or arm DRS | E or left Shift | Tap DRS |
| Pit strategy | C | Tap Crew |
| Pause | P or Escape | Tap pause |
| Sound | M | Tap speaker |

Braking, leaving a DRS zone or contact closes the flap. Each contact adds 5 percentage points of damage. A heavy wall strike in a bend induces a recoverable spin. Soft tyres are initially fitted. Crew lets you set the next compound and order a stop at the next pit entrance. The car slows to the pit limiter, leaves the racing line, stops for 2.2 seconds and returns with new tyres and full repairs. Best laps are stored on the device per weather type.

## Source and checks

Serve the rosso-gp directory over HTTP. There is no install or build step to play. All assets ship locally, including Three.js. From this directory, run `node check.mjs` for simulation, geometry, input and regression checks. The default renderer uses WebGL 2 and two instanced levels of detail for opponents. A WebAssembly rasterizer can render the Three.js camera and geometry when WebGL 2 is unavailable. Its compiled module ships in lib. To modify this fallback, compile software.ts with AssemblyScript 0.28.8 using `asc software.ts -o lib/raster.wasm --runtime stub --noAssert -O3`.

Attributions are in lib/credits.txt.
