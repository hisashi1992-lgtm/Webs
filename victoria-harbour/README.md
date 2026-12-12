# Victoria Harbour · 維港夜行

[Play in your browser](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/)

In V2, walk up the harbour steps at K11 MUSEA, cross the ground-floor atrium under the golden sculpture and exit towards the East Tsim Sha Tsui bus stop. Follow the promenade west to the Clock Tower and Star Ferry bus terminus, then cross the six bays to see the McDonald's and Watsons storefronts at Star House.

The 990 m waterfront uses a straightened coastline, with about 640 m between K11 and the ferry terminus. Building dimensions, shop locations and bus bays are approximate. The stores are exterior scenery.

The game uses Three.js and switches to a CPU renderer if WebGL 2 is unavailable. Some Cantonese captions include profanity. Speech requires a Cantonese voice on the device.

## Quick travel

Press G, tap the map icon or tap the minimap. Number keys jump directly to each stop.

| Key | Destination |
| --- | --- |
| 1 | K11 MUSEA waterfront stairs |
| 2 | East Tsim Sha Tsui bus stop |
| 3 | Clock Tower |
| 4 | Star Ferry bus terminus |
| 5 | Star House |
| 6 | Salisbury Road neon street |
| 7 | K11 MUSEA atrium |

## Controls

- Use WASD to move and drag to look around. Hold Shift to run up to 40 km/h or press R to toggle auto-run.
- On touch screens, use the left stick, drag on the right to look around, and hold the running button to sprint.
- Press M for sound, P for settings, F for full screen and H to toggle the HUD. Movement or a tap unlocks audio.
- Progress and settings stay in the browser. Use 返回起點 in settings to reset your position.

## Development

Edit the files in `src/`. From `victoria-harbour/`, run `npm ci`, `node check.mjs` and `npm run build` with Node.js 20 or newer. The build writes the static files directly into this folder for GitHub Pages. Commit the rebuilt files alongside source changes.

The game generates its textures at startup. It reuses a texture atlas, batches instanced geometry by 32 m street section and lowers detail at a distance. See `credits.txt` for third-party licenses.
