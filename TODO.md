# TODO

Last tidied 2026-11-30. Live version: **v1.6.1** (deployed 2026-11-30). Netlify plan upgraded on 2026-11-30, so deploy credits are no longer tight.

## At a glance

| Group | Open tasks | Blocked? |
| --- | --- | --- |
| Deploy what’s queued | 0 | Nothing queued |
| Live ferry status from 511 (feature 1) | 4 prep, 5 after reply | Mostly on the 511 reply |
| Gondola Point camera (feature 2) | Built on branch `feature/gondola-camera`; phone test left | On the 511 reply to merge |
| GitHub backup | 3 | On the GitHub account fix |
| Spring 2027 schedule | 3 | Until GNB's spring notice |
| Ideas | 8 ideas, each split into steps | No |

Deploys are still **batched** and only happen when the owner asks. Each production deploy bumps `VERSION` in `public/sw.js` (now `pfp-v13`) and the `package.json` version (now 1.6.1) once for the whole batch. It also sets `APP_VERSION` in `public/index.html` and adds a plain-language entry to the **What’s new** panel (`dlgNew`), which users see after an update. List only new features users can use and bug fixes they'd notice, never layout or spacing tweaks; if a release has none, skip its entry.

## 1. Deploy what's queued

Nothing queued. v1.6.1 (What’s new trimmed to usable features and fixes) went live on 2026-11-30.

## 2. Waiting on someone else

- [ ] **511 NB reply** about reusing the Gondola Point camera image and ferry status. Submitted 2026-11-30 through the 511 contact form (see `docs/correspondence/`). Check for a reply; if nothing by mid-December, send a short follow-up.
- [ ] **GitHub account fixed** (owner will say). Then:
  - [ ] Create a private GitHub repo.
  - [ ] Add it as `origin` and push `main` with all tags.
  - [ ] Check that `.netlify/` and any secrets are not in the repo.

## 3. Feature 1: live ferry status from 511

Show the current status of the Peninsula Princess and Gondola Point ferries. **Why:** Gondola Point sometimes runs **one boat**, and the app assumes a fixed ~10 min wait there, so it can recommend Gondola Point when it's the slower choice.

### Prep (can start now, nothing goes live)

- [ ] Register a 511 developer account and get an API key (free, 10 calls a minute).
- [ ] Add the key to Netlify as a secret env var (for example `NB511_KEY`); never commit it.
- [ ] Write `netlify/functions/ferry-status`: fetch the 511 `ferryterminals` endpoint, keep only the two ferries, return `{ route, status, delays, disruption, asOf }`, cache about 5 min.
- [ ] Call it locally (`netlify dev`) a few times over a few days and save real `Status`, `Delays` and `ServiceDisruption` text, especially how "one boat" at Gondola Point is worded.

### After 511 says yes

- [ ] In the app, fetch `/api/ferry-status` once on open, alongside the drive times (no polling).
- [ ] Show the status text and "as of" time beside each route in **Your routes**.
- [ ] One boat at Gondola Point: raise its wait to about 20–30 min and show "Gondola Point has one ferry running, expect lines".
- [ ] Princess out of service: say so plainly and recommend Gondola Point; flag it if both are affected.
- [ ] Fallback: if the function fails or the format changes, quietly use the timetable and the "Check live ferry status" link. Test on the phone, then queue for a deploy.

Source details: README, "511 NB data for future features". Human page: [511 NB ferry terminals list](https://511.gnb.ca/list/pois/ferryterminals?start=0&length=25&order%5Bi%5D=1&order%5Bdir%5D=asc).

## 4. Feature 2: Gondola Point camera snapshot

A **See the line** button that pops up the latest 511 camera image. **Built on branch `feature/gondola-camera` (not merged, not deployed)** so it can be dropped if 511 says no. Merge into `main` only once 511 agrees. Tested locally in the browser on 2026-11-30 (works). Still image: `https://511.gnb.ca/map/Cctv/66` (camera site 57), refreshes every 15 s, timestamp burned in. [Camera page](https://511.gnb.ca/cctv?start=0&length=10&order%5Bi%5D=1&order%5Bdir%5D=asc&search=Gondola+Point).

### Prep (can start now, local only)

- [x] Build the pop-up markup and styles: image, "taken at" time, "Image: 511 New Brunswick" link, a note that it only shows the Quispamsis side and is dark at night.
- [x] Build the failure state: "Camera unavailable" plus the 511 link.

### After 511 says yes

- [x] Add the **See the line** button to the Gondola Point card in **Your routes**.
- [x] Also show it in the main answer when Gondola Point is recommended.
- [ ] Show it more prominently when feature 1 reports one boat (once feature 1 exists).
- [x] Load the image only on tap with a plain `<img src="…/map/Cctv/66?t=…">` (not `fetch()`: 511's CORS header is malformed).
- [ ] Test on the phone. Only if 511 blocks hot-linking, add a small Netlify proxy function.

## 5. Seasonal (spring 2027)

The 2026 season ends **2027-01-02**; after that the app shows the Princess as closed.

- [ ] When GNB posts the spring notice (usually March or April), update `SEASONS` in `public/index.html` (see README, "Schedule data").
- [ ] Check `ISLAND_SKIP` against the 2027 Kennebecasis Island table.
- [ ] Before sharing again, check `docs/announcements/` still matches the app.

## 6. Ideas (unscheduled, each split into steps)

### Feedback alerts

Useful now: Netlify's spam filter flags real feedback.

- [ ] Add a Netlify function triggered on form submission (`submission-created`).
- [ ] Have it send a push to the owner's phone, reusing the reminder push setup.
- [ ] Test with a real submission, including one that lands in spam.

### Re-time reminders when the drive time changes

- [ ] When drive time is re-checked, compare the new leave-by time with the reminder's.
- [ ] If it moved more than 2 min, reschedule the push and show a small "reminder moved" note.

### Daily commute reminders

- [ ] Add a "repeat on weekdays" option to a reminder.
- [ ] Make the scheduler re-arm it for the next weekday sailing, skipping season closures.
- [ ] Add a way to list and cancel repeating reminders.

### Saved places (Home, Work, School)

- [ ] Save the current start or destination under a name (stored on the device).
- [ ] Show them as one-tap chips in the Trip planner.

### iOS polish

- [ ] Make a maskable icon with safe padding and add it to the manifest.
- [ ] Add `apple-touch-startup-image` splash screens for common iPhone sizes.

### Westfield ferry as a third route

- [ ] Collect the Westfield (Grand Bay-Westfield) ferry schedule and season.
- [ ] Add it to the route comparison for trips toward Grand Bay-Westfield.

### Traffic-aware drive times

- [ ] Compare Mapbox and Google pricing for about one routing call per app open.
- [ ] Put the chosen API behind a Netlify function with a secret key; keep OSRM as the fallback.

### French version

- [ ] Move all app text into one strings table.
- [ ] Add French strings (GNB schedules are bilingual) and a language toggle.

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
- [x] Netlify plan upgraded (2026-11-30).
- [x] v1.5.0 (2026-11-30): interface reorganized. Menu with Options and About sheets, full-screen Ferry info and Send feedback on phones, centred answer, 3 departures, softer red, section bands.
