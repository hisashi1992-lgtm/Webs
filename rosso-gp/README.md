# Rosso GP

Pick a team, then one of its two numbered cars. Race 1–30 laps at Yas Marina, Sepang, Monza or the Red Bull Ring in dry or wet conditions. Start from P10 in a 20-car field inspired by the 2025 Abu Dhabi entry list.

Automatic throttle keeps the car accelerating. Brake before tight bends and steer through them. Releasing the arrows leaves you in your lane on a straight. In corners the car runs wide without steering. The turn and brake cues are advisory. DRS opens in the green map sections, with a 350 km/h speed cap. Choose your own overtaking line. Rivals look for a clear lane or slow down when another car is in their path.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Steer | A/D or left/right | Hold a direction |
| Brake | Space, S or down | Hold Brake |
| Open or arm DRS | E or left Shift | Tap DRS |
| Pit strategy | C | Tap Crew |
| Pause | P or Escape | Tap pause |
| Sound | M | Tap speaker |

Braking, leaving a DRS zone or contact closes the flap. Each contact adds 5 percentage points of damage. A heavy wall strike in a bend induces a recoverable spin. Soft tyres are initially fitted. Crew lets you set the next compound and order a stop at the next pit entrance. The car slows to the pit limiter, leaves the racing line, stops for 2.2 seconds and returns with new tyres and full repairs. Best laps are stored on the device per circuit and weather type.

## Source and checks

Serve the rosso-gp directory over HTTP. There is no install or build step to play. All assets ship locally, including Three.js. From this directory, run `node check.mjs` for simulation, geometry, input and regression checks. Run `node clearance.mjs` to check the track and pit apron for obstructions at 50 cm intervals. The default renderer uses WebGL 2 and two instanced levels of detail for opponents. A WebAssembly rasterizer can render the Three.js camera and geometry when WebGL 2 is unavailable. Its compiled module ships in lib. To modify this fallback, compile software.ts with AssemblyScript 0.28.8 using `asc software.ts -o lib/raster.wasm --runtime stub --noAssert -O3`.

The garage loads one compressed team image at a time. The racing field uses a shared custom chassis with team colours, original livery and player-specific numbers. All driver identities are text and car markings. The scenery, elevations, DRS zones and driving model are approximations for arcade play.

Attributions are in lib/credits.txt.
