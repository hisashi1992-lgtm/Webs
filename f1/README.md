# F1 / Sepang Garage — Three.js port

Open https://hisashi1992-lgtm.github.io/Webs/f1/. The game automatically fetches `f1/assets.zip` when it is published alongside this page. The pack must contain `scripts/sepang_data.gd` and the original GLB models and road textures under `assets/`. If the hosted pack is absent, the game tries its existing IndexedDB cache and then offers manual ZIP import as a fallback. The hosted binary asset pack has not yet been committed. Internet is required for the pinned Three.js and JSZip modules. Use WebGL 2.

Reuses the original 2,048 centerline points and tangents, 8,868.8 m arcade layout, 32 m road, original red and holo Ferrari GLBs, Oracle GLB, AI car GLB, and original surface maps. Ports the close chase camera, day/night/rain, basic DRS zones, acceleration/braking/reverse, damage, tyre wear, simplified pit service with wheel replacement, AI path following, minimap and automatic render scaling. AI meshes are merged and instanced. Trackside buildings and pit geometry are simplified; AI strategy, full collision and damage visuals, original pit crew animation, full race rules and parity are not complete.

Controls: arrows/WASD, X reverse, F/Enter DRS; touch controls are provided. Garage lets you choose car, weather, grid, difficulty and quality. No APK build is needed.

Validation: JavaScript syntax checked; original track arrays contain 2,048 points and tangents. Browser rendering, deployment and device FPS have not been verified.
