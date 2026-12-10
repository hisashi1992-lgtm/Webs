# F1 / Sepang Garage — Three.js port

Open https://hisashi1992-lgtm.github.io/Webs/f1/ and import the original `F1_Circuit_V9.1_Sepang_Garage_Edition.zip`. The source ZIP is not published in this repository; the browser reads it locally and attempts to cache it in IndexedDB. Internet is required for the pinned Three.js and JSZip modules. Use WebGL 2.

Reuses the original 2,048 centerline points and tangents, 8,868.8 m arcade layout, 32 m road, original red and holo Ferrari GLBs, Oracle GLB, AI car GLB, and original surface maps. Ports the close chase camera, day/night/rain, basic DRS zones, acceleration/braking/reverse, damage, tyre wear, simplified pit service with wheel replacement, AI path following, minimap and automatic render scaling. AI meshes are merged and instanced. Trackside buildings and pit geometry are simplified; AI strategy, full collision and damage visuals, original pit crew animation, full race rules and parity are not complete.

Controls: arrows/WASD, X reverse, F/Enter DRS; touch controls are provided. Garage lets you choose car, weather, grid, difficulty and quality. No APK build is needed.

Validation: JavaScript syntax checked; original track arrays contain 2,048 points and tangents. Browser rendering, deployment and device FPS have not been verified.
