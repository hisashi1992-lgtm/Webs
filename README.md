# Webs

Independent static website previews in a single repository. Each site lives in its own root-level folder and has its own `index.html`.

- `teratech/`: Teratech preview placeholder (not the finished website).
- `website-b/`: WAGO SUPPLY interactive e-commerce demo.
- `component/`: independent UI component and interaction playground.

- `view-port/`: mobile 3D touch rig playground with local GLB import, two-finger camera pan and pinch zoom. Uses Three.js via CDN; experimental two-joint CCD posing without anatomical constraints.

- `lifelog/`: independent Flutter Web recorder prototype (source and build instructions).

- [Victoria Harbour](./victoria-harbour/), a first-person Three.js game set along a stylised Hong Kong waterfront.

- [Bukit Bintang](./bukit-bintang/), a first-person Three.js game with a walkable Kuala Lumpur route, a rideable monorail and bus, and touch and keyboard controls.

- [Touge Rush](./touge-rush/), a downhill racing game with seven cars, six courses, and head-to-head AI races. [Play on GitHub Pages](https://hisashi1992-lgtm.github.io/Webs/touge-rush/).

- [Rosso GP](./rosso-gp/), a 20-car race with ten teams, four circuits, 1–30 laps, wet or dry conditions, DRS and pit stops. [Play on GitHub Pages](https://hisashi1992-lgtm.github.io/Webs/rosso-gp/).

- [APEX 20](./apex-20/) brings adaptive rendering, streamed scenery, day and night races and independent tyre strategies to the 20-car field. [Play on GitHub Pages](https://hisashi1992-lgtm.github.io/Webs/apex-20/).

- [Orbital](./orbital/) is a 3D Earth sandbox with 40 cities, street views, disasters and growing settlements. [Play on GitHub Pages](https://hisashi1992-lgtm.github.io/Webs/orbital/).

- [Ferrari F40](./ferrari-f40/), an interactive Three.js studio with opening doors, pop-up headlights, nine camera views and an animated GLB download.

## Publish
In repository Settings → Pages, choose Deploy from a branch, select `main` and `/(root)`, then Save. The expected project URL is `https://hisashi1992-lgtm.github.io/Webs/`.

## Add a website
Create a lowercase folder such as `my-site/` with `index.html`, local CSS/JS/assets as needed, and add a link to the root `index.html`. Use relative asset paths. Each site can be visited directly at `/Webs/my-site/` after deployment. Keep secrets and private data out of this public repository.
