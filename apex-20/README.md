# APEX 20

[Play the game](https://hisashi1992-lgtm.github.io/Webs/apex-20/) · [Performance measurements](PERFORMANCE.md) · [Original Rosso GP](../rosso-gp/)

Pick a team, then one of its two numbered cars. Race 1–30 laps at Yas Marina, Sepang, Monza or the Red Bull Ring in dry or wet conditions by day or night. Start from P10 in a 20-car field inspired by the 2025 Abu Dhabi entry list.

Automatic throttle is on by default. Open Controls in the garage for a manual pedal and the volume slider. Brake before tight bends and steer through them. Releasing the arrows leaves you in your lane on a straight. In corners the car runs wide without steering. The turn and brake cues are advisory. DRS opens in the green map sections, with a 350 km/h speed cap. Choose your own overtaking line. Rivals look for a clear lane or slow down when another car is in their path.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Steer | A/D or left/right | Hold a direction |
| Accelerate in manual mode | W or up | Hold Gas |
| Brake | Space, S or down | Hold Brake |
| Open or arm DRS | E or left Shift | Tap DRS |
| Pit strategy | C | Tap Crew |
| Pause | P or Escape | Tap pause |
| Sound | M | Tap speaker |

Arcade DRS is available in the marked zones in either weather without a gap requirement. It reduces drag and opens the flap progressively. Braking, leaving a DRS zone or contact closes the flap. Each new impact adds 5 percentage points of damage. A heavy wall strike in a bend induces a recoverable spin. Soft tyres are initially fitted. Crew lets you set the next compound and order a stop at the next pit entrance. The car slows to the pit limiter, leaves the racing line, stops for 2.2 seconds and returns with new tyres and full repairs. Best laps are stored on the device per circuit, weather and time of day.

## Implementation

The player and 19 rivals run a fixed 90 Hz simulation with interpolated rendering. Race results and collision checks use the full field regardless of visibility. Nearby traffic is indexed in wrapping 32 m bins. Rivals look ahead for closing speeds, steer around occupied lanes and can pit for repairs or worn tyres.

Each track uses a smoothed centreline, banking, advisory speed profiles and a separate racing line. The game keeps the road, timing and collision data in memory. It packs roadside details into 96 m sections and reuses ten mesh pairs, including a three-second forward buffer with extra distance for sight lines. The whole field uses one chassis design. Nearby cars show individual race numbers. Three instanced rival batches share geometry in WebGL 2, while the player has moving suspension, wheels, steering, a DRS flap and a shared reflection map. The two closest rivals supply the positional engine mix.

Tracks use compact outlines for the garage map. Only the selected world and car preview are built or loaded. The main 3D renderer loads on Start race. All runtime files ship locally, with a software rasterizer for browsers without WebGL 2.

## Running and editing

Serve this directory over HTTP to play the checked-in production build. Node.js 22 or newer is recommended for development. Run these commands in this directory.

```sh
npm ci
npm test
npm run build
npm run profile
```

The build emits ES modules into dist. Commit the updated output after changing the JavaScript sources. The renderer fallback can be rebuilt with AssemblyScript 0.28.8 using `asc software.ts -o lib/raster.wasm --runtime stub --noAssert -O3`.

Driver identities appear as text and car markings. The lineup uses the 2025 Abu Dhabi round as a preset. The scenery, elevations, zones, vehicle physics and pit layout are arcade approximations. This independent game has no official affiliation. See [credits](lib/credits.txt).
