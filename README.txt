MEE PWA PACKAGE

Files:
- index.html   Main app. Upload this as the repository's root index.html.
- manifest.json  PWA identity, display mode, start URL and icon metadata.
- sw.js       Same-origin Service Worker for app-shell/offline caching and updates.
- icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png  App icons.

Deployment:
1. Upload all four files to the SAME folder in your website/repository.
2. For GitHub Pages, publish from the branch/folder containing index.html.
3. Open the HTTPS website once while online.
4. Reload the website once while online after the first visit so the active Service Worker can cache app assets.
5. In Chrome on Android, use the browser menu > Install app / Add to Home screen.
6. After changing files, keep sw.js beside index.html. The cache version can be incremented in sw.js for a forced cache refresh.

Important limitations:
- Service Workers require HTTPS (localhost is allowed for development); they do not work from file://.
- The first visit must be online to download the app shell and external CDN/font assets.
- The app still references Tailwind CDN and Google Fonts, so first-time offline loading is not guaranteed. Once successfully fetched, supported browser caches may retain them.
- Browser alarms/notifications are not guaranteed to fire after the browser is closed or the device is asleep. A web app cannot provide native Android alarm reliability.
- IndexedDB/localStorage are device/browser-profile storage, not a cloud database. They can be cleared by browser settings; keep JSON backups.
