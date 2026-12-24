# Changelog

## 2.0.0 - 2026-12-24

### Added

- Scouting desk: passes, shots, duels and touches marked on a pitch by mouse, finger or keyboard, with a match clock, a timeline, a filter, undo and a list where every event can be corrected.
- Heat map drawn from the events, with the average position.
- Player report on one sheet: 14 figures with values per 90 minutes, activity by quarter of an hour, marks, notes and a verdict.
- Comparison of two reports, with a warning when a sample is too small.
- Print on A4, a saved file (JSON) that the desk opens again, and the events as CSV. Reports are kept on the device.
- A blank report template to print.
- A first screen that plays an example match back on the pitch and takes a touch from the visitor.
- Four guides, one with every definition and its sources, and a page that says what the project is, all in English and Polish.
- A share picture for every page, `docs/seo.md`, unit tests, a check of the built pages and a browser check with axe. The workflow runs the first three groups before it deploys.

### Changed

- New look: claret, sky and grass, set in Besley and Libre Franklin. Light and dark themes are both designed.
- One header row of 64 px on every width with a wide menu that shows a picture of each tool, and a full-height menu on a phone.
- Plain CSS with tokens instead of Tailwind.
- The tests need Node.js 22.18 or newer.

### Removed

- The scouting offer with its packages, prices, track record and enquiry form. Nobody sold scouting here, and the site now says so.
