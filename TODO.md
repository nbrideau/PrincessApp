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
- [ ] Service alerts: show ferry interruption notices from the [511 NB ferry terminals list](https://511.gnb.ca/list/pois/ferryterminals?start=0&length=25&order%5Bi%5D=1&order%5Bdir%5D=asc), if it can be read reliably. The browser can't call 511 directly, so this probably needs a Netlify function that checks it and caches the result. Until then, add a "Check ferry status" link to that page in the app footer (small change, batch it with the next deploy).
- [ ] Westfield ferry as a third route option, for trips toward Grand Bay-Westfield.
- [ ] iOS splash screens (`apple-touch-startup-image`) and a maskable icon with safe padding.
- [ ] French translation (the GNB schedules are bilingual).
- [ ] Remember several saved places (Home, Work, School) for one-tap starts.

## Known limitations
- The ferry position in the river scene is estimated from the timetable, not live tracking.
- The Gondola Point wait is a fixed estimate (about 10 min).
- OSRM's public demo server has no traffic data, no uptime guarantee and a fair-use limit.
- Reminders can arrive up to about a minute late, because the scheduler runs once a minute.
- The early-season "daylight hours only" period and unplanned closures aren't modelled.
