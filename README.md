# Hotel on TV

A lightweight, responsive hotel-room welcome display designed for televisions, tablets, and phones. Built with vanilla HTML, CSS, and JavaScript; no framework, build step, account, or external API is required.

## Features

- Premium, low-distraction hotel welcome screen
- Live local clock and date
- Configurable hotel name, room number, guest message, checkout time, and footer notice
- Japanese / English interface toggle
- Five built-in ambient background themes
- Large TV-friendly controls and native keyboard / remote focus navigation
- Ambient clock mode, entered manually or after eight minutes of inactivity
- Full-screen mode with F11 where supported
- Local settings persistence using localStorage
- PWA manifest and offline app-shell service worker
- Responsive layout for TV, desktop, tablet, and mobile

## Use

1. Enable GitHub Pages for the repository, using the main branch and root folder.
2. Open the published Pages URL on the TV or device browser.
3. Open Settings to customize the hotel and room details.
4. Select Ambient for a quiet clock display.

The page can also be opened directly as index.html. Offline caching requires HTTPS or localhost; opening the file directly does not enable service workers.

## TV and remote controls

- Use the remote's arrow / focus controls to move between buttons.
- Press OK / Enter to activate a focused button.
- Press Escape / Back to close settings or leave ambient mode.
- Press F11 on compatible desktop browsers to toggle full screen.
- Select Ambient to enter the clock-only screen. Any key or click returns to the home screen.

Actual TV-browser key mappings and pop-up policies vary by manufacturer and browser. External entertainment services require an internet connection and may require their own account or sign-in.

## Privacy and limitations

- Settings are stored only in the current browser's local storage.
- No analytics, tracking, user accounts, or external data APIs are included.
- Clock and date use the device's local time zone.
- The hotel guide button currently displays a front-desk notice; it does not connect to a hotel management system.
- Weather, live hotel information, room-service ordering, and remote administration are not included because they require a trusted data source or backend.
- The offline service worker caches the app shell only. External video and music services are not cached.

## Files

- index.html — complete application
- favicon.svg — application mark
- manifest.webmanifest — install metadata
- sw.js — app-shell offline cache
