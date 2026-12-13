# APEX 20 performance notes

## Reproducible comparison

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

## Memory and reuse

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

Enable Performance stats from Pause or load [the instrumented game](https://hisashi1992-lgtm.github.io/Webs/apex-20/?profile=1). The overlay samples recent frame intervals and shows draw submissions, triangle count, heap where available, and actual browser resource timing. For a cold measurement use a fresh browser cache, keep the default Ferrari selected, and start a race. Measure again after all resources finish. Transfer includes the browser's estimate for response headers. Encoded and decoded byte counts are resource bodies. Other team images are optional and total 434,914 bytes. The software renderer fetches an extra small WASM file.

A first visit to the published 1cf4cdb6 build in Chromium with the default Ferrari, Yas Marina and the fallback rasterizer reported **685,311 bytes transferred** through the race start. The encoded bodies totalled 680,511 bytes and decoded bodies totalled 1,142,358 bytes. The browser included two repeated zero-transfer entries. The decoded total matches the 17 distinct runtime files plus two extra 150-byte logo reads. This measurement predates the small grid DRS distance correction. A short grid sample showed p50 33.3 ms and p95 83.3 ms in the hosted software browser. Frame pacing here was uneven.

The desktop browser checks include a narrow 390 × 844 portrait layout and 872 × 393 and 667 × 375 landscape layouts. A sustained mid-range Android run and real GPU profiling remain outstanding. The target is 30 FPS, with 60 FPS where there is headroom.
