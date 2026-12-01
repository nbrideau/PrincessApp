# Princess Ferry Planner

A small home-screen web app that answers one question: **can I make the next Peninsula Princess ferry, or should I go another way?**

It uses your phone's location to work out the drive time to the right landing (Millidgeville on the Saint John side, Summerville on the Kingston Peninsula). It checks that against the ferry timetable and compares it with going around by the Gondola Point ferry. It can also send you a push notification when it's time to leave.

Live at **https://princess-ferry-planner.netlify.app** (public).

## Features

- **Go / no-go answer**: the next ferry you can make, the time to leave by, and a countdown. Location and drive time are checked once each time you open the app.
- **Gondola Point comparison**: arrival time for each route, with the faster one marked.
- **Departure board**: the next 10 sailings from your side, each with a leave-by time.
- **Live river scene**: an estimate of where the ferry is right now, worked out from the timetable (not GPS tracking).
- **Leave-time reminders**: Web Push notifications that arrive even when the app is closed.
- **Destination search**: you can set a destination (the default is the opposite landing) and an arrive-early buffer.
- **Installable** on iPhone (Safari → Share → Add to Home Screen) and Android (Chrome → Install app).

## How it works

| Piece | Where | Notes |
| --- | --- | --- |
| App (UI, schedule logic) | `public/index.html` | One file of plain HTML, CSS and JS. No framework and no build step. |
| Offline shell and push display | `public/sw.js` | Network-first cache. Shows push notifications and focuses the app when one is tapped. |
| Install metadata | `public/manifest.webmanifest`, `public/icon-*.png`, `public/_headers` | |
| Reminder API | `netlify/functions/remind.mjs` | `GET /api/remind` returns the VAPID public key. `POST` stores a reminder. `DELETE ?id=` cancels one. |
| Reminder sender | `netlify/functions/send-reminders.mjs` | Scheduled function that runs **every minute** and pushes reminders that are due. |
| Reminder storage | Netlify Blobs store `reminders` | One blob per reminder, deleted once sent. Reminders more than 15 min overdue are dropped. |

External services the browser calls directly (all free, no keys):

- **Routing**: [OSRM demo server](https://router.project-osrm.org) (OpenStreetMap data), for drive times. It has no live traffic. If it's unreachable, the app falls back to straight-line estimates and says so.
- **Address search**: [Nominatim](https://nominatim.openstreetmap.org) (OpenStreetMap).

How the app stays within these free services' fair-use rules:

- **Nominatim** (limit: at most 1 request a second, and no search-as-you-type). The app searches only when someone taps **Search** or presses Enter, never while they type. It sends one request at a time, at least 1.1 s apart; repeated taps are ignored while a search runs. Results are cached for the session. A "busy" (429/503) or slow reply shows a friendly "try again in a few seconds" message.
- **OSRM** (public demo server, best-effort). The app is meant to be opened, checked and closed, so there is **no live tracking**. It gets one GPS fix and makes 1 to 3 small routing requests when it opens, or when you come back to it after more than 2 minutes. Nothing repeats in the background. Each request has an 8 s timeout and one retry after 2.5 s. If the server is still busy, the main answer shows a notice that drive times are rough estimates, with a **Try again** button.

**Privacy:** location never leaves the phone except as coordinates sent to OSRM to get drive times. The reminder backend stores only the push subscription endpoint, the time to send, and the notification text.

## Feedback (Netlify Forms)

The **Send feedback** panel posts to Netlify Forms, using the form `feedback` with fields `message`, `name` (optional) and `email` (optional). The owner's email address is never published. Messages appear in the Netlify dashboard under **Project → Forms → feedback** and are emailed to the owner through a private form notification.

- **Setup (one time, in the Netlify dashboard):** go to **Project configuration → Forms → Enable form detection**. Netlify finds the form in `public/index.html` *at deploy time*, so detection must be on **before** the deploy that adds the form. Then add **Forms → Form notifications → Email notification** for the `feedback` form.
- **Messages going to spam:** Netlify runs every submission through Akismet, and that can't be turned off. Short "test" messages from a new form are often flagged, and spam doesn't trigger the email notification. If a real message goes missing, check **Forms → feedback → Spam submissions** and mark it **Not spam**. This fixed the first test on 2026-11-30. If genuine messages keep getting flagged, a fallback is to push a notification to the owner's phone for every submission, reusing the reminder push setup.
- **Spam:** a hidden honeypot field (`company`, through `netlify-honeypot`) plus Netlify's built-in spam filtering. Check **Forms → Spam submissions** now and then. If spam gets through, Netlify can add reCAPTCHA (`data-netlify-recaptcha`).
- **Cost:** form submissions are free and unlimited on Netlify's credit-based plans.
- **Replying:** reply from a separate, app-only email address to keep your personal address private.
- **Local testing:** `netlify dev` does not process form submissions, so test the real thing on the live site after deploying.

## Schedule data

The timetable is encoded in `public/index.html`, at the top of the script:

```js
const SEASONS=[{open:'2026-04-05',close:'2027-01-02',island:['2026-06-08','2026-11-15']}];
const ISLAND_SKIP=[600,720,900,1080,1200,1320]; // Summerville minutes-of-day given to Kennebecasis Island
```

Rules, from the NB Department of Transportation and Infrastructure's 2026 seasonal ferry notice:

- Service runs from 6:00 AM to 11:45 PM daily. On Sundays (and on the season's opening day) it starts at 8:00 AM.
- Summerville departs on the hour and half hour. Millidgeville departs at quarter past and quarter to.
- During the island season, the Summerville departures at 10:00, 12:00, 3:00, 6:00, 8:00 and 10:00 (and 8:30 AM on Saturdays) go to Kennebecasis Island, and the matching Millidgeville departures 15 minutes later don't run.
- NB statutory holidays use the Saturday column. They're computed automatically, including Easter.
- The crossing takes about 15 min. For Gondola Point the app assumes a wait of about 10 min plus a 5 min crossing, with 24 h service.

**Each spring:** read the new notice on the [GNB ferries page](https://www.gnb.ca/en/topic/driving-transportation/bridges-ferries/ferries.html) ("Seasonal river ferry schedules"). Add a new entry to `SEASONS`, check the island times, and redeploy.

Landing coordinates come from OpenStreetMap ferry routes (Summerville–Millidgeville and Gondola Point).

## Development

Requirements: Node 20+ and the Netlify CLI (`npx netlify-cli`).

```sh
npm install
npx netlify-cli dev        # local server with functions at http://localhost:8888
```

You can open `public/index.html` straight from disk to work on the UI. GPS and reminders need HTTPS (or `localhost`).

### Testing on an Android phone (before deploying)

This runs the app from this PC on a real phone over Wi-Fi, so nothing goes live and no Netlify deploy credits are used. Firefox (and Chrome) treat `http://localhost` as a secure site, so GPS, the service worker, install and push all work.

One-time setup:

1. Install Android platform-tools: `winget install Google.PlatformTools`.
2. On the phone, go to **Settings → Developer options → Wireless debugging** (on) → **Pair device with pairing code**.
3. Run `adb pair <ip>:<port> <code>` with the IP, port and code the phone shows. The phone then reconnects automatically whenever Wireless debugging is on and it's on the same Wi-Fi as the PC.

Each session:

```sh
adb devices                 # the phone should be listed as "device"
npm run dev                 # local site + functions on http://localhost:8888
npm run phone               # adb reverse: the phone's localhost:8888 -> this PC
npm run phone:open          # opens the app in Firefox on the phone
```

- **Debugging:** in Firefox on the phone, turn on **Settings → Remote debugging via USB** (it also works over wireless debugging), then open `about:debugging` in Firefox on the PC to see the phone's page, its console and errors.
- **Screenshot from the phone:** `adb exec-out screencap -p > screen.png`.
- **Reminders locally:** `.env` holds a separate **test** VAPID key pair, which `netlify dev` uses instead of the production keys. The every-minute scheduler doesn't run locally, so set a reminder, then run `npm run send-reminders` to send whatever is due. Local reminders are stored in a local Blobs sandbox, separate from production.
- `.env` is git-ignored. If it's missing, recreate it with `node -e "import('web-push').then(m=>console.log(m.generateVAPIDKeys()))"` and the two lines `VAPID_PUBLIC_KEY=...` and `VAPID_PRIVATE_KEY=...`.
- If the phone disconnects, toggle Wireless debugging off and on, then run `adb devices` (or `adb connect <ip>:<port>` using the port on the Wireless debugging screen). Re-run `npm run phone` after any reconnect.

Workflow: change, test on the phone, then deploy once. Each production deploy costs 15 Netlify credits, out of 300 a month on the Free plan.

## Deploying

The site is linked to Netlify through `.netlify/state.json` (site `princess-ferry-planner`).

```sh
npx netlify-cli deploy --prod
```

`netlify.toml` publishes `public/` and bundles `netlify/functions/`.

**Before every deploy, bump `VERSION` in `public/sw.js`** so installed apps pick up the new page. The site is public and family members use it, so changes reach everyone right away: test first.

### Push (VAPID) keys

The keys are stored as Netlify environment variables:

| Variable | Scope | Purpose |
| --- | --- | --- |
| `VAPID_PUBLIC_KEY` | all contexts | Served to browsers by `GET /api/remind` |
| `VAPID_PRIVATE_KEY` | production, deploy previews and branch deploys (secret) | Signs pushes in `send-reminders` |
| `VAPID_SUBJECT` | optional | Contact URL or `mailto:` for push services. Defaults to the site URL. |

To rotate them:

```sh
node -e "import('web-push').then(m=>console.log(m.generateVAPIDKeys()))"
npx netlify-cli env:set VAPID_PUBLIC_KEY <public> --force
npx netlify-cli env:set VAPID_PRIVATE_KEY <private> --secret --context production deploy-preview branch-deploy --force
npx netlify-cli deploy --prod
```

Rotating the keys invalidates existing subscriptions. Each person just taps a bell again and their phone re-subscribes. If that fails, they clear the site's data.

## Notification support

| Platform | Works? |
| --- | --- |
| Android, Firefox / Chrome / Edge / Samsung Internet | Yes, in the browser or installed |
| iPhone / iPad, iOS 16.4+ | Only after **Add to Home Screen**, opened from the home-screen icon |
| Desktop Chrome / Edge / Firefox | Yes |
| iPhone in a Safari tab | No (Apple restriction). The app tells you to install it first. |

Reminders are sent within about a minute of their time, because the scheduled function runs once a minute.

## Costs

This all fits Netlify's free tier at family scale. The scheduler runs about 43,000 times a month, but each run is a few milliseconds when nothing is due. Check the Netlify usage page if more people start using it.

## Data sources and disclaimer

| What | Source |
| --- | --- |
| Timetable and season dates | NB Department of Transportation and Infrastructure: [ferries page](https://www.gnb.ca/en/topic/driving-transportation/bridges-ferries/ferries.html) and its "Seasonal river ferry schedules" notice |
| **Live ferry status** (closures, delays, terminal status) | **[511 New Brunswick: ferry terminals list](https://511.gnb.ca/list/pois/ferryterminals?start=0&length=25&order%5Bi%5D=1&order%5Bdir%5D=asc)**, or call **511** |
| **Gondola Point camera** (line on the Quispamsis side) | **[511 New Brunswick: cameras, "Gondola Point"](https://511.gnb.ca/cctv?start=0&length=10&order%5Bi%5D=1&order%5Bdir%5D=asc&search=Gondola+Point)**. Not used in the app yet; see TODO and below. |
| Landing locations | OpenStreetMap ferry routes (Summerville–Millidgeville, Gondola Point) |
| Drive times and address search | OSRM and Nominatim (OpenStreetMap), see "How it works" |

The app works only from the published timetable. It doesn't read live status, so weather, ice and breakdowns can stop service without the app knowing. Check the 511 ferry terminals list or call **511** before relying on it. This is an unofficial personal project, not affiliated with the Government of New Brunswick.

### 511 NB data for future features

Notes from checking 511 New Brunswick on 2026-11-30. Nothing here is used by the app yet; it's groundwork for the "Live ferry status" and "Gondola Point camera" TODO items.

**Gondola Point camera image.** A direct download works:

| | |
| --- | --- |
| Still image | `https://511.gnb.ca/map/Cctv/66` (JPEG, 640×385, about 24 KB) |
| Camera | 511 camera site **57**, image **66**, "Gondola Point Ferry", at `45.451159, -65.976856` (approach road on the Quispamsis / Rothesay side) |
| Refresh | 511 says every 15 s (`refreshRateMs: 15000`). The response has `Cache-Control: max-age=15` and a `Last-Modified` header. |
| Timestamp | Burned into the image, top-left (for example "Gondola Point Ferry, NB 2026-11-30 19:23:00 AST"). In the test, that was a few minutes older than `Last-Modified`, so show the time from the image or the header and don't promise "live". |
| Loading it in the app | A plain `<img src="https://511.gnb.ca/map/Cctv/66?t=…">` works across sites without CORS. Don't `fetch()` it from the browser: the `Access-Control-Allow-Origin` header comes back as an invalid combined value (`*,<origin>`), which browsers reject. Add a `?t=` timestamp to get a fresh picture each time the pop-up opens. |
| At night | The image is very dark, with headlights only, so the pop-up should mention that. |

The camera details came from the JSON the 511 website itself uses: `GET https://511.gnb.ca/List/GetData/Cameras?query=<DataTables JSON>&lang=en`, with `search.value = "Gondola Point"`, returning `images[0].imageUrl = "/map/Cctv/66"`. That endpoint isn't documented and could change, so prefer the official API below for anything automated.

**Official 511 NB API** ([developer docs](https://511.gnb.ca/developers/doc)):

- **Key:** requires a free developer key, sent as the `key` query parameter. Getting one needs a 511 account (register at 511.gnb.ca, then request the key on the docs page). Keep the key in a Netlify function environment variable (secret), never in `public/`.
- **Rate limit:** 10 calls every 60 seconds per key. That's another reason to fetch from a Netlify function with a few minutes of caching, not from each phone.
- **Ferry status:** `GET https://511.gnb.ca/api/v2/get/ferryterminals?key=…&format=json&lang=en`, with fields `Id`, `Name`, `Latitude`, `Longitude`, `Status`, `Delays`, `ServiceDisruption`, `Area`, `LastUpdated` (Unix time). The documented statuses are "In Service On Schedule", "In Service Off Schedule" and "Out of Service", but other text such as "24 Hour Notice of Closure" shows up, so treat `Status` as free text. There's **no documented per-boat field**, so the Gondola Point "one boat running" case may only appear in `Delays` or `ServiceDisruption` text. That needs checking against real data.
- **Cameras:** `GET https://511.gnb.ca/api/v2/get/cameras?key=…`, with fields `Id`, `Roadway`, `Location`, `Latitude`, `Longitude` and `Views` (each with `Id`, `Url`, `Status`, `Description`). The sample in the docs points to a staging host, so check the production `Url` values once there's a key.
- **Terms of use:** none found on the developer, About, FAQ or Help pages (no attribution, embedding or caching rules stated). Until confirmed, credit "Image and data: 511 New Brunswick" wherever they're shown, link back to 511, and consider emailing NB Department of Transportation and Infrastructure to confirm reuse is fine for a free community app.
