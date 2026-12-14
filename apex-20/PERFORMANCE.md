# APEX 20 performance notes

## Onboard camera, spray and pit crew

The following comparison uses the same host and harness for the version at 10ca509c and the new chase view. Each of three runs per build includes 180 frames per scenario at 701 × 324 after eight warmup frames. Build order was reversed for the second pair. These tests also include the 844 × 390 effects canvas with a pixel read to flush commands. Each frame advances three 90 Hz simulation ticks. The sky, final presentation, DOM, audio, browser scheduling and GPU time are excluded. The numbers are medians of each run's p50 and p95 in milliseconds.

| Scenario | Before p50 / p95 | Updated p50 / p95 | Calls before → after | Updated triangles |
| --- | --- | --- | --- | --- |
| Standing start | 13.77 / 22.83 | 12.46 / 16.34 | 78 → 74 | 28,586 |
| DRS pass | 11.91 / 15.17 | 11.23 / 13.92 | 59 → 55 | 23,860 |
| Wet night | 12.68 / 16.77 | 11.51 / 14.16 | 51 → 47 | 20,306 |
| Pit service | 12.18 / 15.14 | 11.68 / 13.66 | 71 → 69 | 26,386 |

Frame times vary between runs. For example, the three updated wet p95 samples ranged from 13.28 to 16.88 ms. The pit case covers the approach, a full tyre change and the exit. In a separate single run, the optional onboard camera measured 14.09, 11.79, 12.74 and 12.43 ms at the median, respectively. The near car covers more screen pixels in this view. No physical Android frame rate has been measured.

The Yas Marina WebGL scene graph used 288 geometries, 5,250,154 geometry bytes (previously 5,468,042) and the same six maps estimated at 19.75 MB. The cars' contact shadows now share one instanced batch. The wheel sidewall decals are skipped when the camera cannot see them. The software geometry buffers fell from 7.94 MB to 6.74 MB. WASM linear memory by the pit case fell from 28.70 MB to 24.51 MB in chase view. The separate onboard run reached 28.70 MB. Effect sprites are generated locally and are outside the map estimate.

Compared with c7063776, indexing the wheel faces and sharing the mechanic mesh reduced the Yas Marina geometry buffers by 72,240 bytes on WebGL and 166,044 bytes on the software renderer. Four crew members use one instanced WebGL draw, plus one draw for the four contact shadows. The software renderer uses four clones of one geometry and the same shadow mesh. Spray now uses a single 192 × 80 RGBA sprite for both tyres of each visible rival. It replaces three to six separate mist draws per car, with a clear centre for the rain light. The new sprite takes 61,440 raw bytes and is only generated for wet races.

There are no additional downloaded image or sound assets. HTML, CSS and production JS total 209,358 bytes with individual Node 24 gzip level 9 compression, up 8,200 bytes from 10ca509c and 380 bytes from c7063776. The software benchmark is repeatable with the following commands, using a local copy of the previous version in the comparison directory.

```sh
EFFECTS=1 node --expose-gc bench.mjs ../previous
EFFECTS=1 node --expose-gc bench.mjs
EFFECTS=1 ONBOARD=1 node --expose-gc bench.mjs
```

## Lighting and instrument update

Three 180-frame software runs per version at 701 × 324 compared the new race scene and the version at bd17e2ba on the same host. Each entry reports the median across runs of the per-run p50 and p95 frame times in milliseconds. The simulation runs three 90 Hz steps per measured frame. The standing start covers acceleration away from the grid. These measurements exclude audio, HUD, rain and glow compositing, sky, canvas presentation, browser scheduling and GPU time.

| Scenario | Before p50 / p95 | Updated p50 / p95 | Calls in both | Updated triangles |
| --- | --- | --- | --- | --- |
| Standing start | 12.43 / 16.05 | 12.76 / 15.79 | 78 | 29,244 |
| DRS pass | 10.72 / 13.12 | 10.85 / 13.63 | 59 | 23,676 |
| Wet night | 10.51 / 13.88 | 10.65 / 13.23 | 51 | 21,290 |
| Pit service | 11.05 / 13.15 | 11.48 / 14.54 | 71 | 25,400 |

The additional geometry raises median frame times by 0.13–0.43 ms in this sample. The WebGL scene test on Yas Marina still reports 289 geometries and six active maps at 19.75 MB including estimated mipmaps. Indexing the tyre profiles and road sections reduced geometry buffers from 5.59 to 5.47 MB. The packed scenery pages grew from 0.42 to 0.50 MB. These are scene graph estimates. The browser and graphics driver allocate other buffers.

All assets are unchanged. The HTML, stylesheet and three production modules together grew from 193,758 to 201,158 bytes when individually compressed with gzip level 9. Actual network transfer depends on server compression and caching. Desktop Chrome layout tests used 390 × 844, 872 × 393 and 667 × 375 frames. No physical phone frame rate has been measured.

## 2026 team update

The default Ferrari garage image is 62,674 bytes. The other ten team images total 581,832 bytes and load on selection. Engine audio is generated at runtime. The player uses three oscillators for the power unit, with one more per audible rival capped at two. The same graph is reused for the rev preview. An offline mono render at 24 kHz with 60 updates per second measured RMS amplitude 0.1270–0.1286 across all 11 three-second engine sweeps, with the largest absolute peak below 0.68 before the effects and master bus.

A 701 × 324 software run compared the update against commit 27713c6c on the same host, 180 measured frames per case. Each figure is milliseconds per frame. These single runs show scheduling noise. Use them to check workload and budget, without inferring a speed improvement.

| Scenario | Before p50 / p95 | Updated p50 / p95 | Calls in both | Updated triangles |
| --- | --- | --- | --- | --- |
| Standing start | 25.69 / 37.35 | 24.33 / 38.49 | 78 | 27,910 |
| DRS pass | 22.00 / 34.46 | 18.17 / 28.08 | 59 | 22,404 |
| Wet night | 18.15 / 26.39 | 19.00 / 29.74 | 51 | 20,134 |
| Pit service | 19.37 / 26.33 | 19.01 / 32.35 | 71 | 24,094 |

The WebGL scene graph test at Yas Marina counted 289 geometries, 5.59 MB of buffers, 0.42 MB of packed detail pages and six active maps estimated at 19.75 MB. The software path used 318 geometries, 8.23 MB of buffers, 12.58 MB of maps and 28.70 MB of WASM memory by the pit test. The player skin adds one 1024 × 512 map, about 2.80 MB with mipmaps. All rival wing plates share existing atlas space. No additional draw submissions were needed in the four software measurements.

## Historical comparison before the team update

The table compares Rosso GP at c41364c0 with APEX 20. The same Node 24.24.0 harness ran each version three times in alternating order. Each case warmed up for eight frames and recorded 180 frames at 701 × 324 pixels in the software rasterizer. Each frame also included three 90 Hz physics steps. Times are the median across the three runs of each run's median and 95th percentile in milliseconds. Calls and triangles are median software submissions.

| Yas Marina scenario | Rosso p50 / p95 | APEX p50 / p95 | Rosso calls / triangles | APEX calls / triangles |
| --- | --- | --- | --- | --- |
| Standing start | 10.66 / 14.92 | 10.85 / 16.06 | 57 / 25,906 | 78 / 27,862 |
| DRS pass | 8.77 / 11.68 | 8.72 / 11.34 | 53 / 20,988 | 59 / 22,364 |
| Wet race | 8.46 / 11.82 | 8.49 / 10.46 | 44 / 19,350 | 51 / 20,094 |
| Pit service | 12.30 / 17.52 | 9.04 / 11.01 | 63 / 25,580 | 71 / 24,054 |

The new grid spends more work on independent wheels, rival details and scenery. The pit case goes from 36 m before the stall through a complete tyre change. Wet racing uses night settings in APEX 20. Rosso GP has no night selector. These measurements exclude audio, sky and particle compositing, canvas presentation, the HUD, browser scheduling and GPU time. They cannot predict a phone's frame rate.

```sh
node --expose-gc bench.mjs ../rosso-gp
RELOADS=1 node --expose-gc bench.mjs
```

## Historical memory and reuse

All figures use decimal MB.

| Yas Marina resource | Rosso GP | APEX 20 |
| --- | --- | --- |
| Unique software scene geometries | 382 | 315 |
| Geometry attribute and index bytes | 8,752,574 | 7,977,194 |
| Active scene map estimate, RGBA8 including mipmaps | 30.76 MB | 9.79 MB |
| WASM linear memory at the end of pit case | 42.73 MB | 24.51 MB |
| Node JS heap after GC in pit case | 15.10 MB | 19.16 MB |

The fallback uses a 1024 px square atlas to support bit-mask addressing and retains more JavaScript bookkeeping. Its map estimate is for comparison. The rasterizer reads raw pixels from WASM memory. These categories overlap and should not be added together.

The WebGL scene uses a 1536 px atlas. An offline inspection of the Yas Marina scene graph found 289 unique geometries, 5.59 MB of attribute and index buffers, 0.42 MB of packed detail pages and five active maps estimated at 16.95 MB with mipmaps. These are resource estimates. Actual GPU allocations depend on uploads, framebuffers, multisampling and the filtered environment map. The sky, alternate wet or dry map and browser caches are outside these estimates.

Two passes through all four circuits returned identical per-track geometry, texture and buffer counts. The graph test also checked disposal of previous scene resources. It does not require a GL driver. Two high-speed sweeps per circuit checked the ten reusable mesh slots through the start/finish wrap and the forward buffer out to 460 m at 350 km/h.

## Browser measurements

Enable Performance stats from Pause or load [the instrumented game](https://hisashi1992-lgtm.github.io/Webs/apex-20/?profile=1). The overlay samples recent frame intervals and shows draw submissions, triangle count, heap where available, and actual browser resource timing. For a cold measurement use a fresh browser cache, keep the default Ferrari selected, and start a race. Measure again after all resources finish. Transfer includes the browser's estimate for response headers. Encoded and decoded byte counts are resource bodies. The software renderer fetches an extra small WASM file.

A first visit to the published 1cf4cdb6 build in Chromium with the default Ferrari, Yas Marina and the fallback rasterizer reported **685,311 bytes transferred** through the race start. The encoded bodies totalled 680,511 bytes and decoded bodies totalled 1,142,358 bytes. The browser included two repeated zero-transfer entries. The decoded total matches the 17 distinct runtime files plus two extra 150-byte logo reads. This measurement predates the small grid DRS distance correction. A short grid sample showed p50 33.3 ms and p95 83.3 ms in the hosted software browser. Frame pacing here was uneven.

The desktop browser checks include a narrow 390 × 844 portrait layout and 872 × 393 and 667 × 375 landscape layouts. A sustained mid-range Android run and real GPU profiling remain outstanding. The target is 30 FPS, with 60 FPS where there is headroom.
