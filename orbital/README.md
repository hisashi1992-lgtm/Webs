# Orbital · Earth Sandbox

[Play Orbital](https://hisashi1992-lgtm.github.io/Webs/orbital/)

Explore 40 city scenes on a rotating Earth. Choose a city, watch its residents and change how it develops. City layouts, populations and events are simulated.

- Drag the globe to rotate it, then pinch or scroll to zoom. Select a marker and choose **Enter city**.
- In **Inspect**, double-tap a building or street to see pedestrians. Drag to orbit, or switch **Rotate** to **Pan**.
- Use **Places** to visit a landmark or find wildlands. Choose **People** to start a settlement. Use **More** to explore disasters and **Restore** to repair damage.

Progress is stored in the browser on the current site. Other devices and website origins have separate saves.

## Run locally

From the Webs repository root, run `python3 -m http.server 8000` and open [localhost:8000/orbital/](http://localhost:8000/orbital/). The game includes local Three.js modules, fonts, flags, maps and materials. No build step is required.

## Check the project

Use Node.js 22.12 or later from this folder.

```sh
node tests/life.mjs
node tests/simulation.mjs
node tests/materials.mjs
```

The optional `tools/materials.py` script regenerates surface textures using Python, Pillow and NumPy. Third-party credits and licenses are in `lib/`.
