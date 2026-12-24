<p align="center">
  <a href="https://ezscout.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="EzScout: a football match recorded on a pitch in perspective, with passes flying as white curves" width="100%"></a>
</p>

# EzScout

> ⚽ **A football scouting report, straight from the pitch**: mark passes, shots, duels and touches where they happened, and the heat map, the figures and the printed report follow

**EzScout** is a scouting desk for one player in one match. Everything happens in the browser: no account, no server, nothing is sent. It is a **demonstration project**: there is no agency or customer behind it, and the three players in the examples are made up and marked as examples.

[![Deploy](https://github.com/dawidolko/EzScout-Platform-NextJS/actions/workflows/deploy.yml/badge.svg)](https://github.com/dawidolko/EzScout-Platform-NextJS/actions/workflows/deploy.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![WCAG](https://img.shields.io/badge/WCAG%202.2-AA-16A34A?logo=accessibleicon&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://ezscout.dawidolko.pl/)** · [Screenshots](#️-screenshots) · [Getting started](#-getting-started) · [Changelog](CHANGELOG.md)

---

## 🎯 Key Features

- **Four events on a real pitch**: drag a pass with the mouse, tap its two ends with a finger, or walk a cross over the grass with the arrow keys. On a phone the pitch stands upright.
- **A match clock and a timeline**: start and stop it live, or move it by ten seconds with a recorded match. Pull the ends of the timeline to look at any part of the match.
- **Heat map drawn from the events**, in five levels, with the average position.
- **Report on one page**: 14 figures with values per 90 minutes, activity by quarter of an hour, five marks, notes and a verdict that stay apart from the figures.
- **Comparison of two reports**, with a warning when a sample is too small to be fair.
- **Take it along**: print on A4, save as a file that opens again, or export the events as CSV.
- **Every step can be undone**, and everything is kept on the device.
- **A blank template to print** and four guides, one of them with every definition the figures use.
- **English and Polish**, light and dark, installable, works offline after the first visit.

---

## 🖼️ Screenshots

| Home                                                                                             | Scouting desk                                                                            |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| ![Home page with a match played back on the pitch](docs/screenshots/home.webp)                   | ![The desk with the pitch, the clock and the list of events](docs/screenshots/desk.webp) |
| **Heat map and figures, dark**                                                                   | **Marks and verdict**                                                                    |
| ![The desk in the dark theme with the heat map and the figures](docs/screenshots/desk-dark.webp) | ![The desk with the marks, the verdict and the notes](docs/screenshots/verdict.webp)     |
| **Player report**                                                                                | **Comparison**                                                                           |
| ![The report of the example winger](docs/screenshots/report.webp)                                | ![Two example wingers compared per 90 minutes](docs/screenshots/compare.webp)            |
| **Template to print**                                                                            | **Guide**                                                                                |
| ![The blank scouting report template](docs/screenshots/template.webp)                            | ![The guide to heat maps](docs/screenshots/guide.webp)                                   |

<p align="center">
  <img src="docs/screenshots/phone-home.webp" alt="Home page on a phone" width="30%">
  <img src="docs/screenshots/phone-desk.webp" alt="The desk with the standing pitch on a phone" width="30%">
  <img src="docs/screenshots/phone-report.webp" alt="The report on a phone in the dark theme" width="30%">
</p>

---

## 🧮 How the Figures Are Made

1. An event is a kind, a time, a spot in metres on a pitch of 105 by 68 and, for a pass, its end. The player always attacks to the right, so both halves lie on top of each other.
2. `stats.ts` counts 14 figures. A pass is progressive when it is completed and ends at least 10 metres closer to the goal, or enters the penalty area. A figure with nothing to divide by shows a dash and never 0%.
3. `heat.ts` puts a small round hill under every event, adds them up and cuts the result at five heights with marching squares. The scale is the player's own busiest place.
4. Counts in the comparison are per 90 minutes; shares and distances stay as they are.
5. `files.ts` reads a saved report strictly: anything damaged is dropped, so a strange file cannot break the desk.

Other companies count differently, and the [page with the definitions](https://ezscout.dawidolko.pl/guides/match-event-definitions/) says how, with sources.

---

## 🧩 Application Layer

| Layer              | Responsibility                                                                  | Where                                                |
| ------------------ | ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| **Rules**          | Events, figures, heat map, files, camera of the first screen. No React, tested. | `src/lib`                                            |
| **State**          | One store: reports, undo, device storage                                        | `src/lib/store.ts`                                   |
| **Desk**           | Pitch that takes events, clock, list, marks, details                            | `src/components/desk`                                |
| **Pitch**          | Lines, events and heat map as plain SVG, already in the built page              | `src/components/pitch`                               |
| **Report**         | The sheet, the comparison and the blank template                                | `src/components/report`                              |
| **Controls**       | Select, date picker, range, sheet, message                                      | `src/components/ui`                                  |
| **Texts**          | Both languages, guides, sources                                                 | `src/content`                                        |
| **Search engines** | Routes, titles, structured data, sitemap                                        | `src/lib/routes.ts`, `src/lib/seo.ts`, `docs/seo.md` |

---

## 🎬 Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="Five passes and a goal are marked on the desk, then the heat map shows them" width="80%">
</p>

---

## 🛠️ Technology Stack

### Frontend

- **Next.js 16**: App Router with a full static export
- **React 19**: Server and Client Components
- **TypeScript 5**: `strict` mode
- **Plain CSS** with design tokens, no framework
- **next/font**: Besley and Libre Franklin (SIL OFL 1.1), 51 KB together, self-hosted with Polish glyphs

### Tooling & Quality

- **ESLint 9** and **Prettier 3**
- **node:test** for the rules and texts, `tests/export-check.mjs` for the built pages
- **axe-core** and **Playwright** through `scripts/check-browser.mjs`

### Infrastructure

- **GitHub Actions**: every check, then the deployment
- **GitHub Pages**: static hosting on a custom domain

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 22.18 or newer**, which runs the TypeScript tests without a build step
- **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/dawidolko/EzScout-Platform-NextJS.git
cd EzScout-Platform-NextJS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run

```bash
npm run dev        # http://localhost:3000
npm run build      # static export into out/
npm run serve      # preview the built output on :3000
```

### Available Scripts

| Command                           | Purpose                                                                                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `npm run verify`                  | Everything below that the workflow checks, in order                                                       |
| `npm run typecheck`               | TypeScript only                                                                                           |
| `npm run lint`                    | ESLint                                                                                                    |
| `npm run format` / `format:check` | Prettier                                                                                                  |
| `npm test`                        | Unit tests of the rules and texts                                                                         |
| `npm run check:export`            | Reads every page in `out/`: titles, links, languages, structured data                                     |
| `npm run check:browser`           | axe, six widths and the main features in a headless browser (needs Playwright, see `scripts/browser.mjs`) |
| `npm run images:render`           | Share pictures, icons and the pictures of this file                                                       |

---

## 🎨 Design

- **A ground on match day.** Claret `#6D1231`, sky `#9BD3F0`, grass `#236B42` and white, like a home shirt. In the dark theme the page turns into the pitch at night and sky becomes the main colour.
- **The picture is the product.** The first screen plays the example match event by event, and a click on the grass adds one more. The same drawing serves the desk, the report, the printer and the share pictures.
- **Shape before colour.** A pass is an arrow, a shot a large dot, a duel a square, a touch a small dot. Hollow or dashed means it failed.
- **Type.** Besley, a slab like the ones in match programmes, over Libre Franklin.
- **Motion.** Passes fly once. `prefers-reduced-motion` shows the finished match.

---

## ♿ Accessibility

- WCAG 2.2 AA checked with axe on every page, in both themes, on a desktop and on a phone.
- The pitch works with the keyboard alone: arrows move the cross, Enter marks the spot, 1 to 4 choose the event, X changes how it ended. The place of the cross and every new event are announced.
- The list of events says in words what the pitch shows in signs, and the figures stand in tables.
- Touch targets of 44 px and layouts from 320 px. A finger on the pitch still scrolls the page.
- An accessibility panel changes text size, contrast, font and motion, and remembers the choice on the device.

---

## 📁 Project Structure

```
src/
├── app/            routes of both languages, sitemap, robots, 404
├── components/     desk, pitch, report, texts, layout and controls
├── content/        interface texts, guides, sources
├── fonts/          self-hosted woff2 subsets and their licence
├── lib/            rules without React
└── styles/         tokens, controls, layout, texts, print
scripts/            fonts, pictures and the browser check
tests/              unit tests and the check of the built pages
docs/seo.md         phrases, titles and descriptions
```

---

## 📄 License

MIT, see [LICENSE](LICENSE). Besley and Libre Franklin are under the SIL Open Font License, see `src/fonts/OFL.txt`.

---

## 👨‍💻 Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
