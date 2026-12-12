# Victoria Harbour · 維港夜行

[Play in your browser](https://hisashi1992-lgtm.github.io/Webs/victoria-harbour/)

Walk a fictional 990 m stretch of the Tsim Sha Tsui waterfront with neon signs, boats, pedestrians and a clock tower. The game uses Three.js and switches to a CPU renderer if WebGL 2 is unavailable. Some Cantonese captions include profanity. Speech requires a Cantonese voice on the device.

## Controls

- Use WASD to move and drag to look around. Hold Shift to run up to 40 km/h or press R to toggle auto-run.
- On touch screens, use the left stick, drag on the right to look around, and hold the running button to sprint.
- Press M for sound, P for settings, F for full screen and H to toggle the HUD. Movement or a tap unlocks audio.
- Progress and settings stay in the browser. Use 返回起點 in settings to reset your position.

## Development

Edit the files in `src/`. From `victoria-harbour/`, run `npm ci`, `node check.mjs` and `npm run build` with Node.js 20 or newer. The build writes the static files directly into this folder for GitHub Pages. Commit the rebuilt files alongside source changes.

The game generates its textures at startup. It reuses a texture atlas, batches instanced geometry by 32 m street section and lowers detail at a distance. See `credits.txt` for third-party licenses.
