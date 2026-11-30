# TODO

## Soon
- [ ] **Update `SEASONS` for 2027** when GNB posts the spring notice, usually March or April (see README, "Schedule data").
- [ ] Check the island-run skip times against the 2027 Kennebecasis Island table.
- [x] Test leave-time reminders end to end on a real phone (confirmed working 2026-11-29).
- [x] Put the project in git (`main`, tagged `v1.1.1`).
- [ ] Push to a private GitHub repo for off-site backup.

## Ideas
- [ ] Re-time reminders when the drive time changes. If the app is open and the leave-by time moves by more than 2 min, update the stored reminder.
- [ ] "Daily commute" reminders: a repeating weekday reminder for a chosen sailing.
- [ ] Real traffic-aware drive times. That needs a keyed routing API (for example Mapbox or Google), which means a key held in a Netlify function.
- [ ] **Live ferry status from 511.** Read the [511 NB ferry terminals list](https://511.gnb.ca/list/pois/ferryterminals?start=0&length=25&order%5Bi%5D=1&order%5Bdir%5D=asc) and show the current status of the Peninsula Princess and Gondola Point ferries in the app.
  - **Why:** the Gondola Point crossing is sometimes down to **a single boat**, which causes long lines. The app currently assumes a fixed ~10 min wait there, so it can recommend Gondola Point when it's actually the slower choice.
  - **Use it in the answer:**
    - Gondola Point running one boat: raise its wait estimate (for example to 20–30 min) and show a "Gondola Point has one ferry running, expect lines" notice.
    - Princess out of service: say so plainly and recommend Gondola Point (or flag both if both are affected).
    - Show the status text and "as of" time beside each route in **Your routes**.
  - **How:** the browser can't read 511 directly (cross-site), so add a Netlify function (for example `/api/ferry-status`) that fetches the 511 data and returns just the two ferries' status. Cache the result for about 5 minutes (Netlify Blobs or cache headers), so many people opening the app don't each hit 511.
  - **When to fetch:** keep the open, check, close model. Fetch once when the app opens, alongside the drive times. Don't poll in the background.
  - **Permission requested:** a bilingual question went to 511 NB through https://511.gnb.ca/contact on 2026-11-30 and was accepted ("successfully submitted"). It asked whether camera and status reuse is OK, what attribution and caching rules apply, and whether 511 reports single-boat operation at Gondola Point. **Waiting for a reply. Don't build either 511 feature until they answer.**
  - **First:** checked 2026-11-30. There is an official API with a `ferryterminals` endpoint (needs a free developer key, limited to 10 calls a minute). See README, "511 NB data for future features". Next: get a key, look at the real `Status`, `Delays` and `ServiceDisruption` text for Gondola Point, especially how "one boat" is reported, and confirm the terms with 511 or DTI. If 511 is unreachable, the app should quietly fall back to the timetable and the "check 511" link.
  - **Cost:** about one function call per app open (web requests plus a few ms of compute). Small, but it adds up with a community group; the cache keeps it down.
  - **Quick interim step:** done. A "Check live ferry status on 511" button is in the app footer (committed, waiting for the next deploy).
- [ ] **Gondola Point camera snapshot (second planned feature, after live 511 status).** 511 NB has live traffic cameras on the **Quispamsis (Rothesay) side** of the Gondola Point ferry: [511 cameras, filtered to "Gondola Point"](https://511.gnb.ca/cctv?start=0&length=10&order%5Bi%5D=1&order%5Bdir%5D=asc&search=Gondola+Point).
  - **Goal:** a "See the line" button on the Gondola Point route that pops up the latest camera image, so people heading over to the Kingston Peninsula can see how long the line is before they commit to that route.
  - **Where:** in **Your routes**, on the Gondola Point card, and in the main answer when the app recommends Gondola Point. Show the picture in a simple pop-up with its "taken at" time and a link to the 511 camera page.
  - **Coverage:** the cameras only show the Quispamsis side. That suits trips toward the peninsula, but it can't show the line on the peninsula side for trips back. Say so in the pop-up.
  - **How:** checked 2026-11-30. The still image is `https://511.gnb.ca/map/Cctv/66` (camera site 57; it refreshes every 15 s and has a timestamp in the image), and a download test worked. See README, "511 NB data for future features". Load the image only when someone taps the button: no background loading, which keeps the open, check, close model and saves data. Use a plain `<img>` with a `?t=` timestamp, which needs no CORS. Don't `fetch()` it, because 511's CORS header is malformed. A Netlify proxy is only needed if 511 starts blocking hot-linking.
  - **First:** check 511's terms of use for embedding or reusing camera images, and credit 511 NB on the picture.
  - **Fallback:** if the image can't load, show "Camera unavailable" with the link to the 511 camera page.
  - **Pairs well with** the 511 status item above: when Gondola Point is down to one boat, show the camera button prominently.
- [ ] Westfield ferry as a third route option, for trips toward Grand Bay-Westfield.
- [ ] iOS splash screens (`apple-touch-startup-image`) and a maskable icon with safe padding.
- [ ] French translation (the GNB schedules are bilingual).
- [ ] Remember several saved places (Home, Work, School) for one-tap starts.

## Known limitations
- The ferry position in the river scene is estimated from the timetable, not live tracking.
- The Gondola Point wait is a fixed estimate (about 10 min). It doesn't know when only one boat is running (see "Live ferry status from 511" above).
- OSRM's public demo server has no traffic data, no uptime guarantee and a fair-use limit.
- Reminders can arrive up to about a minute late, because the scheduler runs once a minute.
- The early-season "daylight hours only" period and unplanned closures aren't modelled.
