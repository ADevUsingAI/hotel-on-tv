# NEON VELOCITY — Original Arcade Racing PWA

A free, original 3D arcade racing game designed for iPhone Safari and installable PWA use. It is an independent game with fictional cars, original circuits, and its own interface; it does not reuse Asphalt 8 code, branding, vehicles, tracks, or assets.

## Features

- WebGPU-first 3D rendering with a WebGL 2 fallback
- Eight fictional cars, unlocked through driver level progression
- Three original circuits with distinct environments and difficulty
- Five AI rivals, lap racing, positions, race timer, collisions and finish results
- Acceleration, braking, steering, drift, nitro boost and automatic ramp jumps
- Career progression, XP, credits, garage, vehicle stats and local save data
- Touch controls for phones and keyboard controls for desktop
- Procedural sound effects generated locally with Web Audio
- Responsive portrait / landscape layouts and PWA install metadata
- Offline app shell and bundled game data after the first successful online load
- No account, paid API, external game engine, CDN, or third-party runtime dependency

## Play

1. Open the GitHub Pages URL over HTTPS while online for the first time.
2. Wait for the game to load fully so the service worker can cache the app shell and game bundle.
3. On iPhone, use Safari's Share menu and choose **Add to Home Screen**.
4. Once the first load and service-worker installation have completed, reopen it without a network connection.

Offline use depends on the browser retaining its PWA cache. Clearing website data or using private browsing can remove or prevent that cache. Career progress is stored separately in the browser's local storage on that device.

## Controls

| Action | Touch | Keyboard |
|---|---|---|
| Accelerate | Right pedal | W / ↑ |
| Brake | Brake pedal | S / ↓ |
| Steer | Left / right buttons | A / D or ← / → |
| Nitro | NITRO button | Space |
| Drift | DRIFT button | Shift |
| Pause / resume | Pause control | Escape |

## Graphics and compatibility

The game requests WebGPU first and uses WebGL 2 when WebGPU is unavailable or initialization fails. WebGPU availability does not guarantee identical performance on every iPhone; browser version, device thermals, memory pressure, and power mode can affect frame rate. Use the in-game graphics quality setting to reduce load on older or warmer devices.

The PWA bootstrapper expands game.bundle, a gzip-compressed copy of the self-contained game page, using the browser's DecompressionStream API. This keeps the offline payload compact. The game itself uses no remote assets.

## Repository files

- index.html — PWA boot page and bundle loader
- game.bundle — gzip-compressed self-contained game page
- sw.js — offline cache and navigation fallback
- manifest.webmanifest — PWA metadata
- favicon.svg and apple-touch-icon.png — app icons

A separate source ZIP includes the readable, uncompressed game-source.html for direct editing. After editing that source, regenerate game.bundle with gzip before publishing.

## Scope

This is a compact, original browser arcade racer, not a feature-for-feature recreation of a large commercial console/mobile racing title. Realistic licensed car collections, online multiplayer, cloud saves, voice chat, and high-resolution photorealistic asset libraries are not included. The project is free to play and has no in-app purchases.
