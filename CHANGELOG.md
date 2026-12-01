# Changelog

## 1.6.1 (2026-11-30)

- **What's new** now lists only features you can use and fixes you'd notice, not layout tweaks. The "Updated to version …" note appears only when a release has something listed there, so this release doesn't show it.

## 1.6.0 (2026-11-30)

- The version number now shows in the footer and in **About and privacy**, each with a **What's new** link.
- New **What's new** page (full screen on phones) listing recent changes in plain language.
- The first time someone opens the app after an update, a short "Updated to version …" note appears at the bottom for about 12 seconds, with a **What's new** link. New visitors don't see it.
- Notes at the bottom of the screen are no longer squeezed to half the screen width.

## 1.5.1 (2026-11-30)

- The ferry map is about 50% taller, so the crossing and the boat's position are easier to read. Labels and the boat stay the same size, and on short screens (a phone turned sideways) the map shrinks so it never pushes the answer off the screen.
- Less empty space at the top. The header subtitle is now one line (**Millidgeville ⇄ Summerville**), the gap above the answer is smaller, and the answer's label ("You can make the next ferry") sits between two thin lines that divide the header from the answer.
- The drive-time line under the sailing time is slightly smaller.

## 1.5.0 (2026-11-30)

- Tidier layout. The walls of text at the bottom are gone. A short menu (**Options**, **Ferry info**, **Send feedback**, **About and privacy**) opens each one on its own. On phones, **Options** and **About** slide up as short panels, and **Ferry info** and **Send feedback** open as full-screen pages with a back arrow. The phone's Back button closes any of them. A tap outside never throws away a half-written feedback message. Options and feedback are no longer drop-downs.
- **Next departures** shows the next 3 sailings, with **Show later sailings** for more.
- The answer at the top is centred, reads as a statement ("You can make the next ferry"), and puts the **Leave in** countdown beside the sailing time. Section and panel headings are centred too.
- Calmer colours and clearer sections. The "you'll miss it" red is a softer brick red, the coloured answer area has rounded bottom corners, a tinted band separates each area of the page, and the **Live status on 511** button is centred.
- A **Live status on 511** button, linking to the 511 NB ferry terminals list, now sits right under **Your routes** with a one-line note that the app follows the timetable and can't see closures, delays or days when Gondola Point runs only one boat.

## 1.4.0 (2026-11-30)

- No more live tracking. Location and drive times are checked once when the app opens, or when you come back to it after more than 2 minutes, instead of following GPS continuously and re-routing every few minutes. That fits the open, check, close use, saves battery, and cuts requests to the free map service.
- The "map service busy" notice now has a **Try again** button instead of retrying automatically.
- New **Send feedback** panel at the bottom: a message plus optional name and reply email, sent through Netlify Forms. Your email address is never shown on the site. It has a spam trap, and the visitor's message is kept if sending fails or they're offline.
- New **About and privacy** note in the footer.

## 1.3.1 (2026-11-30)

- Friendlier when the free map services are busy. If OSRM doesn't answer, the main answer shows a clear notice that drive times are rough estimates, and the app retries about a minute later. Requests now time out after 8 s and retry once.
- Fewer routing requests while driving: at most one re-route a minute instead of one every ~150 m.
- Address search is limited to one request at a time, at least 1.1 s apart, with session caching and a clear "busy, try again" message. It still runs only on Search or Enter, never while typing.

## 1.3.0 (2026-11-29)

- Calmer layout. Starting point and destination are behind a **Trip planner** bar, and the arrive-early and reminder settings are behind an **Options** bar near the bottom. Each bar shows a one-line summary while closed and remembers whether it was left open. Trip planner opens by itself if location is blocked or unavailable.
- Renamed the route comparison heading to **Your routes**. Search buttons now sit beside their boxes on phones.

## 1.2.0 (2026-11-29)

- Location is found automatically when the app opens. The last known spot shows instantly while GPS updates, and GPS restarts when you come back to the app after a while.
- If you last chose a searched address, the app keeps using it. If location is blocked, it doesn't keep asking.

## 1.1.2 (2026-11-29)

- Extra bottom padding so Netlify's floating badge no longer covers the Victoria signature.

## 1.1.1 (2026-11-29)

- Added a "designed by Victoria" signature in the footer (Great Vibes script with a wave flourish).

## 1.1.0 (2026-11-29)

- Leave-time push reminders: a **Remind me** button on the main answer and a bell on each departure, with a lead time you choose (0, 5, 10 or 15 min). Backed by Netlify Functions, Netlify Blobs and Web Push.
- A notification while the app is open also shows as a banner.
- Moved the site files into `public/`. Added `netlify.toml`, `package.json`, README, TODO and this changelog.

## 1.0.2 (2026-11-29)

- Site made public for family use. The manifest is now served as `application/manifest+json`, and `sw.js` is never cached.

## 1.0.1 (2026-11-29)

- Live river scene with an estimate of the ferry's current position, a "You" marker and a leave-in countdown.
- iPhone status-bar and safe-area support, and the app icon in the header.
- Recommends Gondola Point when the Princess wait is long and going around is faster.

## 1.0.0 (2026-11-29)

- First release: location, drive time to the right landing, next catchable sailing, Gondola Point comparison, departure board, and an installable home-screen app (Netlify hosting).
