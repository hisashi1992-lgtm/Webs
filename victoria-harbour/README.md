# Victoria Harbour · 維港夜行

[Play in your browser](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/)

Start at Ocean Terminal forecourt and walk straight ahead up the 24 steps or ride the escalators on the right. Go through the sliding doors, follow the shopping gallery and climb the 30 steps to the rooftop lawn. Turn left for the harbour panorama. The street underneath the deck remains walkable. Existing saved positions are kept.

- [Star House corner](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/?start=5)
- [Ferry bus terminus](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/?start=4)
- [Main entrance](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/?start=8)
- [Shopping gallery](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/?start=9)
- [Ocean Terminal Deck](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/?start=0)

Walk up the harbour steps at K11 MUSEA, cross the ground-floor atrium under the golden sculpture and exit towards the East Tsim Sha Tsui bus stop. Follow the promenade west to the Clock Tower and Star Ferry bus terminus, then cross the six bays to see the McDonald's and Watsons storefronts at Star House.

At stop 5 the camera points 353.9° with a 14.82° upward tilt, based on the supplied street view near 22.2942645, 114.1686758. On narrow screens the camera starts a few metres farther back. Turn left past the covered walkway to reach the Ocean Terminal forecourt. The shopfront and the diagonal bus stands use separate rotations for the scenery, walking routes, minimap and collisions. Visitors pause at each turnaround, and escalator riders cross between belts on the landings.

The 990 m waterfront uses a straightened coastline, with about 640 m between K11 and the ferry terminus. Building dimensions, shop locations and bus bays are approximate. The mall corridor and deck are walkable. Individual store interiors are scenery. This is an interpretation with a compressed mall layout, fictional visitors and an illustrated panorama.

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
| 8 | Harbour City main entrance |
| 9 | Ocean Terminal shopping gallery |
| 0 | Ocean Terminal Deck |

## Controls

- Use WASD to move and drag to look around. Hold Shift to run up to 40 km/h or press R to toggle auto-run.
- On touch screens, use the left stick, drag on the right to look around, and hold the running button to sprint.
- Press M for sound, P for settings, F for full screen and H to toggle the HUD. Movement or a tap unlocks audio.
- Progress and settings stay in the browser. Use 返回起點 in settings to reset your position.

## Development

Edit the files in `src/`. From `victoria-harbour/`, run `npm ci`, `node check.mjs` and `npm run build` with Node.js 20 or newer. The build writes the static files directly into this folder for GitHub Pages. Commit the rebuilt files alongside source changes.

Three local WebP assets supply original AI-generated face, showcase and skyline textures. The rest are generated at startup. Keep these files next to the built game. Near visitors use articulated instanced meshes and distant visitors share the CPU impostor path. High quality adds a low-resolution planar reflection pass in the mall district. Auto disables that pass under load, and Eco skips it. It reuses a texture atlas, batches instanced geometry by 32 m street section and lowers detail at a distance. See `credits.txt` for third-party licenses.


## Architectural references

- [Harbour City, Ocean Terminal Deck](https://www.harbourcity.com.hk/en/explore-hc/services-facilities/ocean-terminal-deck/)
- [Harbour City, Ocean Terminal entrance and staircase](https://www.harbourcity.com.hk/en/article/sweet-blessings-harbour-city/)
- [RLP Asia, Ocean Terminal extension](https://rlp.asia/en/project/ocean-terminal-extension/)
