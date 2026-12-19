# MoBQue media audit

## What was confirmed

The deployed homepage used the original 6,557 × 4,371 burger JPEG as its video poster. Its direct response was 3,747,683 bytes. A separate Next.js request for that photo at 1,200px returned a 43,352-byte, 1,200 × 800 WebP.

The counter portrait exceeded [Vercel's 8,192px per-axis source limit](https://vercel.com/docs/image-optimization/limits-and-pricing#limits) in both dimensions. Requests to the deployed `/_next/image` endpoint with `q=75`, WebP support and widths of 640, 1,080 and 1,200 **each returned HTTP 200 with the original 10,661,620-byte, 9,999 × 14,999 JPEG**. The local production server successfully resized the same source. The affected photograph appears in the home service cards, the carousel and Gallery.

The strongest explanation for Safari's reloads is memory pressure while decoding these images alongside video playback and compositing. The iPhone crash itself was not reproduced. Four bytes per pixel gives the following estimates for one uncompressed bitmap. Actual peak memory depends on browser subsampling, lifetime, caching and GPU buffers.

| Image | Before | After |
| --- | ---: | ---: |
| Counter, even if served at source dimensions | 572.1 MiB | 9.4 MiB |
| Poster, 390px WebKit viewport at 3× | 109.3 MiB | 3.7 MiB |

## Source inventory

Sizes are bytes on disk. All eight conversions retain the original framing, using WebP quality 90. The remaining small files are unchanged. The total for all 12 public raster photos fell from 29,050,965 to 3,467,911 bytes (88.1%). This total includes two unused portraits and excludes the videos and vectors.

| Original file | Original pixels | Original bytes | Replacement | New pixels | New bytes |
| --- | ---: | ---: | --- | ---: | ---: |
| pexels-thisismitchhere-17201458.jpg | 9999 × 14999 | 10,661,620 | Same stem, WebP | 1280 × 1920 | 355,438 |
| pexels-enginakyurt-5374420.jpg | 6557 × 4371 | 3,747,683 | Same stem, WebP | 1920 × 1280 | 207,552 |
| pexels-magda-ehlers-pexels-34256178.jpg | 7705 × 5139 | 3,319,324 | Same stem, WebP | 1920 × 1280 | 433,850 |
| pexels-sheelu-cyriac-1146481451-25068361.jpg | 4132 × 5509 | 3,104,412 | Same stem, WebP | 1440 × 1920 | 707,212 |
| pexels-zubephotography-40864108.jpg | 5595 × 4000 | 2,447,982 | Same stem, WebP | 1920 × 1373 | 520,976 |
| fully_breakfast.png | 1086 × 1448 | 2,337,434 | Same stem, WebP | 1086 × 1448 | 281,766 |
| pexels-isabella-rubie-297239025-14064592.jpg | 6720 × 4480 | 1,939,275 | Same stem, WebP | 1920 × 1280 | 179,618 |
| glastonbury_festival.jpg | 3679 × 2453 | 938,138 | Same stem, WebP | 1440 × 960 | 226,402 |
| halloween.jpeg | 1600 × 1200 | 243,102 | JPEG | 1600 × 1200 | 243,102 |
| mark_alex_harry.jpeg | 1200 × 1151 | 188,483 | JPEG | 1200 × 1151 | 188,483 |
| Alex.png | 201 × 241 | 75,082 | Unused PNG | 201 × 241 | 75,082 |
| Mark.webp | 235 × 247 | 48,430 | Unused WebP | 235 × 247 | 48,430 |

The site icon is a 256-byte SVG with a 64 × 64 viewBox. The unused kitchen placeholder is a 629-byte SVG at 900 × 700. The 1440 × 3990 design reference (4,414,755 bytes) stays outside the public site.

The original 1920 × 1080 H.264 video (7,243,197 bytes) remains available for larger screens. Below 768px the hero selects a 1280 × 720 H.264 rendition (4,153,436 bytes), retaining the same frame, duration and 30 fps. Each frame has 56% fewer pixels. The source is selected once at first playback so rotation does not restart the download.

## Rendered dimensions

Measured CSS pixels in WebKit, rounded to whole numbers. The image boxes and crops were retained. The first six Pexels photos share the service, carousel and gallery layouts. Only the selected photo is mounted in the lightbox.

| Use | Phone 390 × 844 | Tablet 820 × 1180 | Desktop 1440 × 900 |
| --- | ---: | ---: | ---: |
| Home video and poster | 390 × 699 | 820 × 620 | 1440 × 739 |
| Home service card | 350 × 233 | 236 × 157 | 428 × 285 |
| Home breakfast counter | 350 × 292 | 756 × 630 | 689 × 574 |
| Home carousel, centre | 302 × 202 | 624 × 416 | 624 × 416 |
| About team and Menus burger hero | 350 × 280 | 756 × 605 | 689 × 551 |
| About festival | 350 × 233 | 358 × 239 | 632 × 422 |
| Services Halloween counter | 350 × 219 | 756 × 472 | 632 × 564 |
| Menus category, burger or breakfast | 350 × 280 | 756 × 605 | 539 × 431 |
| Menus sandwich | 350 × 292 | 756 × 630 | 563 × 469 |
| Gallery thumbnail | 350 × 304 | 370 × 322 | 428 × 372 |
| Gallery lightbox, burger | 358 × 239 | 756 × 504 | 1152 × 768 |

Contact has no content photographs. Lightbox dimensions also depend on the selected aspect ratio and viewport height.

## Browser comparison

These are **local production build** results, using fresh browser contexts and the same initial-load and scroll sequence. The deployed JPEG fallback above makes the local baseline conservative. Values sum image response bodies, excluding video, scripts, fonts and HTTP overhead. They do not measure resident memory or the exact number of bytes transferred over a network. Browsers can reuse cached responses.

| WebKit at 390 × 844, 3× | Before, bytes | After, bytes |
| --- | ---: | ---: |
| Home, initial | 3,791,035 | 78,304 |
| Home, through the carousel | 5,149,097 | 685,330 |
| Gallery, all thumbnails | 686,324 | 532,346 |
| About, full page | 162,072 | 136,952 |
| Menus, initial menu after scrolling | 117,660 | 99,186 |
| Services, full page | 100,290 | 85,826 |
| Contact | 0 | 0 |

- On the phone, the card and carousel both selected 1,080px variants. Home image responses fell from 14 to 8, including separate 1,200px poster and 1,080px card versions of the burger. Chrome also reported 8 responses after scrolling. WebKit reported the same burger URL twice on Menus where the photograph appears twice. Chrome reused it.
- At 820px and 2×, service cards selected 480px instead of 640px and carousel photos selected 1,280px instead of 1,920px. At 1440px and 1×, cards and carousel selected different sizes (480px and 640px), increasing desktop home image responses from 8 to 14 while reducing their total from 4,094,427 to 541,816 bytes.
- Carousel images mounted after hydration fell from 12 to 5 on phones and tablets and 7 on wide stages. Swiper retains its loop positions. The original six photographs remain available in a scrollable strip without JavaScript.
- No render loop, hydration error, large blur, backdrop filter, parallax or fixed background was observed. The existing one-shot reveals, shadows and coverflow transforms remain. WebKit occasionally warned about an unused preloaded Swiper stylesheet on other routes in both builds.

## Regression checks

Run `node --test tests/media.test.cjs` to check the public raster dimensions with the image processor installed by Next.js. The 1,920px cap reflects this site's current displays. Review the memory budget if a future layout needs larger sources.

After a separately authorised deployment, verify the new counter URL at 640, 1,080 and 1,200px on Vercel. On an affected iPhone, test cold loads, repeated scrolling through the service cards, rapid carousel swipes, album changes, lightbox navigation, rotation, backgrounding and returning to Safari. Repeat with Low Power Mode and Reduce Motion. Check device termination logs if any reload persists.

