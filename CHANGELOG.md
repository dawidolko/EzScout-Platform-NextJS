# Changelog

What changed for the people who use the project. Versions follow [SemVer](https://semver.org).

## 2.2.0 (2026-12-30)

The points on the match photograph open.

- Press 1, 2, 3 or the arrow and the photograph comes closer to that place. A note says what we see, why it matters and what goes into the report.
- The next note is one press or one arrow key away, Escape closes it. On a phone the note lies under the photograph.
- The titles of the three short notes under the photograph open the same notes.
- The addresses of the sections are in English in both languages: `#packages`, `#how-we-work`, `#results` and `#contact`. Links with the old Polish names still open the right section.

## 2.1.1 (2026-12-26)

New pictures for shared links.

- Shared links have a new picture: the page itself above a band with the logo, the name and the address.

## 2.1.0 (2026-12-25)

The page opens with a real match and shows what a report looks like.

- The first screen shows a photograph of a real match.
- A sample scouting report can be read on the page.
- Sample results are marked as made up, titles and texts are tidied.

## 2.0.1 (2026-12-24)

This release describes EzScout as it is published now.

Version 2.0.0 tried a new design. The application has gone back to the look and the features it had before, and those are the ones the README and the wiki describe. The code of 2.0.0 stays available under its tag.

### What is in it

- The offer laid out as an open scouting report, with four packages, the process and a FAQ
- An enquiry form that checks the fields in the browser and says that nothing is sent
- English and Polish
- Next.js 16, React 19 and Tailwind CSS 4, exported as a static site

### Links

- Live site: https://ezscout.dawidolko.pl
- Documentation: https://github.com/dawidolko/EzScout-Platform-NextJS/wiki

## 2.0.0 (2026-12-24)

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

## 1.1 (2026-12-07)

EzScout is redesigned as a confidential scouting dossier, served in English and Polish, and becomes an installable app with support links.

### Highlights
- New design: a confidential scouting dossier.
- English and Polish versions with a favicon.
- Installable PWA with support links and a navbar support menu.
- Accessibility panel and the shared quality standard.
- Only the serif face is preloaded.

### Added
- Web app manifest, service worker, install button, support links and a navbar support menu.
- English and Polish versions.
- Accessibility panel.
- robots.txt, a sitemap and the Search Console verification file.

### Changed
- Redesign as a scouting dossier, with new screenshots and banner.
- Only the serif face is preloaded.
- README unified with a demo; code comments in English.

### Fixed
- Every digit loads in the display font, and horizontal overflow is clipped.
- The site publishes whichever Pages source is selected.
- The language switcher's name includes its visible code.

**Live demo:** https://ezscout.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/EzScout-Platform-NextJS/compare/ver1.0...ver1.1

## 1.0 (2026-09-05)

First release of EzScout, scouting reports and match analysis for football clubs, agents and coaching staff, built as a static Next.js export.

### Highlights
- Scouting reports.
- Match analysis.
- Static site published on GitHub Pages.

### Added
- The EzScout scouting report site.
- GitHub Sponsors link.

**Live demo:** https://ezscout.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/EzScout-Platform-NextJS/commits/ver1.0
