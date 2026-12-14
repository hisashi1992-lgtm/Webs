# APEX 20

[Play the game](https://hisashi1992-lgtm.github.io/Webs/apex-20/) · [Performance measurements](PERFORMANCE.md) · [Original Rosso GP](../rosso-gp/)

Pick one of 11 teams and either of its two drivers. Tap **Rev engine** under the car for a three-second sample of acceleration, an upshift and lift-off. Tap it again to stop. The audio button and volume slider control both the garage and the race.

Race 1–30 laps at Yas Marina, Sepang, Monza or the Red Bull Ring in dry or wet conditions by day or night. Start from P10 in a 20-car field. Both cars from the chosen team start. Two other teams field one car each so all 11 teams appear in every race.

Automatic throttle is on by default. Open Controls in the garage for a manual pedal and the volume slider. Brake before tight bends and steer through them. Releasing the arrows leaves you in your lane on a straight. In corners the car runs wide without steering. The turn and brake cues are advisory. DRS opens in the green map sections, with a 350 km/h speed cap. Choose your own overtaking line. Rivals look for a clear lane or slow down when another car is in their path.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Steer | A/D or left/right | Hold a direction |
| Accelerate in manual mode | W or up | Hold Gas |
| Brake | Space, S or down | Hold Brake |
| Open or arm DRS | E or left Shift | Tap DRS |
| Pit strategy | C | Tap Crew |
| Switch chase / onboard camera | V | Tap the camera button |
| Pause | P or Escape | Tap pause |
| Sound | M | Tap speaker |

Arcade DRS is available in the marked zones in either weather without a gap requirement. It reduces drag and opens the flap progressively. Braking, leaving a DRS zone or contact closes the flap. Each new impact adds 5 percentage points of damage. A heavy wall strike in a bend induces a recoverable spin. Soft tyres are initially fitted. Crew lets you set the next compound and order a stop at the next pit entrance. The car slows to the pit limiter, leaves the racing line, stops for 2.2 seconds and returns with new tyres and full repairs. Best laps are stored on the device per circuit, weather and time of day.

## Two camera views

Use the camera button in the top right during the start lights or a race, or press **V**. Chase is the default. The onboard view sits above the cockpit, with a team badge and race number on the halo. The front wheels follow steering input. The camera temporarily returns to chase during a spin or while the car is lifted for service, then restores the selected view.

The mirrors are proximity displays. A small car in team colours represents the nearest trailing rival on each side within 52 metres, scaled by distance. They show relative position along the circuit, without a second 3D render or a line-of-sight check. The amber side arrows remain available in either view. Both views use the same steering, grip, damage and DRS simulation.

## Race display

The 16 shift lights track engine speed. BRK and THR indicate braking and throttle. When another car pulls alongside, an amber arrow appears on that side of the screen. The map uses team colours for opponents and a red direction arrow for your car. A bar under DRS fills over the last 500 m before a zone and empties through the zone.

Your first pass through each sector shows the sector time. Subsequent passes briefly show the difference from your best time for that sector in this race. Green means faster or equal. Amber means slower. The finish screen shows all three best sectors.

## Implementation

The garage picker draws small SVG car profiles locally. Track lighting uses vertex colours, baked rubber marks and a pair of dry and wet road textures. Rain flashes, brake lights and projected glows use small reusable sprites. The game keeps the still starting grid on screen during the countdown and updates audio, rain and instruments independently.

At night, the location of each floodlight determines the road lighting and the intensity of the finish on the car. The lights on the gantry follow the countdown. Rain streaks respond to speed and steering. Spray follows the rear wheels of nearby rivals while leaving the central rain light visible. Both trails use a single generated sprite. Crew suits and the service bay use team colours. Four mechanics share one mesh and move with the wheels during tyre changes.

The player and 19 rivals run a fixed 90 Hz simulation with interpolated rendering. Race results and collision checks use the full field regardless of visibility. Nearby traffic is indexed in wrapping 32 m bins. Rivals look ahead for closing speeds, steer around occupied lanes and can pit for repairs or worn tyres.

Each track uses a smoothed centreline, banking, advisory speed profiles and a separate racing line. The game keeps the road, timing and collision data in memory. It packs roadside details into 96 m sections and reuses ten mesh pairs, including a three-second forward buffer with extra distance for sight lines. The whole field uses one chassis design. Nearby cars show individual race numbers. Three instanced rival batches share geometry in WebGL 2, while the player has moving suspension, wheels, steering, a DRS flap and a shared reflection map. The nearest rivals show a team-specific rear wing, number, sidepod graphics and matching tyre rings. WebGL submits the contact shadows in one instanced group. All 22 wing plates fit into the existing decal atlas. A single 1024 × 512 procedural map covers the player’s sidepods, nose, cowl, wing endplates, tyre texture, mirrors and halo.

The garage and track use the same Web Audio synthesizer. The five engine families have different harmonics. Each of the 11 teams has its own pitch, resonance, intake, turbine, overrun and throttle response. Teammates share the same sound. The two nearest rivals within 80 m supply the positional mix, including a relative-speed pitch shift. No engine recordings are downloaded.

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

The optional garage rendering tools use the same panel art as the in-game car. With Blender 4.3 and the development dependencies installed, render to a temporary directory and review the WebP files before copying them into assets. The indices follow grid.js.

```sh
node tools/panels.mjs /tmp/apex-panels
blender -b -P tools/garage.py -- /tmp/apex-panels 0 1 2 3 4 5 6 7 8 9 10
```

Driver identities appear as text and car markings. Team, driver and power unit presets follow the 2026 Monaco entry list. The hand-drawn liveries and synthesized sounds are artistic interpretations. The scenery, elevations, zones, vehicle physics and pit layout are arcade approximations. This independent game has no official affiliation. See [credits](lib/credits.txt).
