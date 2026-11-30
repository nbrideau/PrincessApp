# TODO

Last tidied 2026-11-30. Live version: **v1.4.0**. See "Waiting to deploy" for what's committed but not live.

## Waiting to deploy

Deploys are **batched**: each production deploy costs 15 of the 300 monthly Netlify credits, and about 135 were left on 2026-11-30. **No deploys for the rest of November 2026.** When deploying, bump `VERSION` in `public/sw.js` and the `package.json` version once for the whole batch.

- [ ] Footer: **Check live ferry status on 511** button, plus the note that Gondola Point sometimes runs one boat (CHANGELOG "Unreleased").

## Waiting on someone else

- [ ] **511 NB reply** about reusing the Gondola Point camera image and ferry status (submitted 2026-11-30 through the 511 contact form, see `docs/correspondence/`). Their answer decides how, or whether, the two planned 511 features get built.
- [ ] **GitHub account fixed**, then push the repo to a private GitHub repo for off-site backup. On hold: no GitHub work until the owner says the account is sorted.

## Seasonal (every spring)

- [ ] **Update `SEASONS` for 2027** in `public/index.html` when GNB posts the spring notice, usually March or April (see README, "Schedule data"). The 2026 season ends **2027-01-02**; after that the app treats the Princess as closed.
- [ ] Check the island-run skip times (`ISLAND_SKIP`) against the 2027 Kennebecasis Island table.
- [ ] Before sharing in spring, check that `docs/announcements/` still matches the app.

## Planned features (in order)

### 1. Live ferry status from 511

Show the current status of the Peninsula Princess and Gondola Point ferries in the app.

- **Why:** Gondola Point is sometimes down to **a single boat**, which causes long lines. The app assumes a fixed ~10 min wait there, so it can recommend Gondola Point when it's actually the slower choice.
- **In the answer:**
  - Gondola Point running one boat: raise its wait estimate (for example to 20–30 min) and show "Gondola Point has one ferry running, expect lines".
  - Princess out of service: say so plainly and recommend Gondola Point (or flag both if both are affected).
  - Show the status text and "as of" time beside each route in **Your routes**.
- **Source:** the official 511 API `ferryterminals` endpoint. It needs a free developer key and allows 10 calls a minute. Human-readable page: [511 NB ferry terminals list](https://511.gnb.ca/list/pois/ferryterminals?start=0&length=25&order%5Bi%5D=1&order%5Bdir%5D=asc). Details are in README, "511 NB data for future features".
- **How:** a Netlify function (for example `/api/ferry-status`) holds the key as a secret env var. It fetches 511 and returns only the two ferries, cached for about 5 minutes so app opens don't each hit 511.
- **When to fetch:** once when the app opens, alongside the drive times. No background polling, to keep the open, check, close model.
- **Fallback:** if 511 is unreachable or its format changes, quietly fall back to the timetable and the "Check live ferry status" link.
- **Cost:** about one small function call per app open. The cache keeps it low.
- **Next steps (after 511 replies):**
  1. Register a 511 account and get a developer key.
  2. Look at real `Status`, `Delays` and `ServiceDisruption` text, especially how "one boat" at Gondola Point is reported.
  3. Build it, test it on the phone, then batch it into a deploy.

### 2. Gondola Point camera snapshot

A **See the line** button that pops up the latest 511 camera image, so people heading to the Kingston Peninsula can check the line first.

- **Where:** on the Gondola Point card in **Your routes**, and in the main answer when Gondola Point is recommended. Shown prominently when feature 1 reports one boat running.
- **Source:** checked 2026-11-30. The still image is `https://511.gnb.ca/map/Cctv/66` (camera site 57). It refreshes every 15 s, has a timestamp burned in, and a download test worked. Camera page: [511 cameras, "Gondola Point"](https://511.gnb.ca/cctv?start=0&length=10&order%5Bi%5D=1&order%5Bdir%5D=asc&search=Gondola+Point).
- **How:** load it only on tap, with a plain `<img src="…/map/Cctv/66?t=…">`. Don't `fetch()` it, because 511's CORS header is malformed. A Netlify proxy is only needed if 511 blocks hot-linking.
- **In the pop-up:** the "taken at" time, "Image: 511 New Brunswick" with a link, a note that the camera only covers the Quispamsis side, and that it's dark at night. If it fails, show "Camera unavailable" plus the link.

## Ideas (unscheduled)

- [ ] Re-time reminders when the drive time changes (if the leave-by time moves by more than 2 min while the app is open).
- [ ] "Daily commute" reminders: a repeating weekday reminder for a chosen sailing.
- [ ] Traffic-aware drive times. That needs a keyed routing API (for example Mapbox or Google) behind a Netlify function.
- [ ] Westfield ferry as a third route option, for trips toward Grand Bay-Westfield.
- [ ] Saved places (Home, Work, School) for one-tap starts.
- [ ] French version of the app (GNB schedules are bilingual).
- [ ] iOS splash screens (`apple-touch-startup-image`) and a maskable icon with safe padding.
- [ ] Feedback alerts: if real feedback keeps landing in Netlify's spam folder, push a notification to the owner's phone for every submission, reusing the reminder push setup.

## Known limitations

- The app follows the timetable only. Closures, delays and single-boat operation aren't known until feature 1 is built.
- The Gondola Point wait is a fixed estimate (about 10 min).
- The ferry's position in the river scene is estimated from the timetable, not tracked.
- Drive times come from OSRM's free demo server: no traffic, no uptime guarantee, a fair-use limit. The app checks once per open and shows a "busy" notice with **Try again** when it doesn't answer.
- Reminders can arrive up to about a minute late (the scheduler runs once a minute).
- The early-season "daylight hours only" period isn't modelled.
- Netlify's spam filter (Akismet) can't be switched off and sometimes flags genuine feedback. Check **Forms → feedback → Spam submissions**.

## Done (highlights)

- [x] v1.0–1.4 (2026-11-29/30): planner, Gondola Point comparison, installable app, push reminders, river scene, auto-location, Trip planner and Options panels, gentler use of the OpenStreetMap services, once-per-open checks, Send feedback form (tested working), About and privacy note. See `CHANGELOG.md`.
- [x] Reminders tested end to end on a real phone (2026-11-29).
- [x] Local git repo (`main`, tagged releases `v1.1.1` to `v1.4.0`).
- [x] Android phone testing over wireless debugging (see README, "Testing on an Android phone").
- [x] Ready-to-share community posts in `docs/announcements/`.
- [x] 511 data research and permission request (2026-11-30).
