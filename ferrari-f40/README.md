# Ferrari F40

Open `index.html` in a browser or serve this directory as a static site. The viewer includes Three.js, its add-ons and the procedural model. It works offline without a build step.

## Controls

- Drag to orbit and pinch or scroll to zoom. Double-click to return to the starting view.
- Tap either door or use **Left door** and **Right door** to operate the hinges independently.
- Tap a headlight or choose **Lights** to raise the lamps and illuminate the rear lights.
- Use the camera menu to select one of nine views. **Cockpit** opens the driver's door.
- Choose a paint swatch or start automatic rotation with **360°**.
- Use the download menu to export the model with the current paint or save the Three.js module.

## Model files

- [Ferrari-F40.glb](./Ferrari-F40.glb) includes seven embedded textures and three animation clips named `Left door`, `Right door` and `Pop-up headlights`. Each clip moves from the closed pose to the open pose. Light emission and glare are handled by the viewer.
- [Ferrari-F40.js](./Ferrari-F40.js) exports `makeF40()` for a project with `three@0.160.0`. It returns a Three.js group with the clips in `car.animations`. The geometry uses metres, Y up and the nose pointing along negative X.

```js
import { makeF40 } from './Ferrari-F40.js'

const car = makeF40()
scene.add(car)
```

The standalone viewer embeds its own copy of the model code. Keep that copy in sync with the module if you modify the geometry.

## Credits

Independent fan-made model. Ferrari names and marks belong to Ferrari. The horse silhouette comes from Simple Icons. Three.js and the bundled add-ons are distributed under the MIT license included in the viewer.
