<p align="center">
  <a href="https://ezscout.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="EzScout: web platform. A report that says whether he is worth buying" width="100%"></a>
</p>

# EzScout

> **A report that says whether he is worth buying** — scouting reports and match analysis written by an analyst who watched the match, not generated from a stats feed

**EzScout** is a product site for a football scouting service: packages, process, results and an enquiry form. The premise is deliberately narrow — data collected by hand, minute by minute, and conclusions written by the person who did the watching. Every section on the page exists to support that one claim.

There is no backend and no database. The whole site is prerendered to files and served by GitHub Pages; the only interactive parts — the match photograph, the mobile menu and the enquiry form — run in the browser.

[![Deploy](https://github.com/dawidolko/EzScout-Platform-NextJS/actions/workflows/deploy.yml/badge.svg)](https://github.com/dawidolko/EzScout-Platform-NextJS/actions/workflows/deploy.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![WCAG](https://img.shields.io/badge/WCAG%202.2-AA-16A34A?logo=accessibleicon&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://ezscout.dawidolko.pl/)** · [Screenshots](#screenshots) · [Getting started](#getting-started)

## Features

- **Four packages**: from a single-match screening to a monthly retainer, each with a stated number of matches watched and a stated delivery time.
- **The hero is a match you can open**: press one of the three numbers or the arrow on the photograph and it comes closer to that place, next to a note on what we see, why it matters and what goes into the report. Works with a mouse, a finger, arrow keys and Escape.
- **A sample report on the page**: ratings, a map of where duels are won and the written conclusion, so the visitor sees what is being bought before reading the offer.
- **Packages in rows**: one row per package, with matches watched and delivery time stated in each.
- **Honest results section**: the copy commits to publishing the misses alongside the hits, because a scouting service without misses is not credible.
- **CSS-only FAQ**: `<details>` and `<summary>`, no JavaScript, works with the script disabled.
- **Form that admits what it is**: validation runs in the browser and says plainly that nothing is sent. A demo that pretends to mail is worse than one that does not.

## Screenshots

<p align="center">
  <img src="docs/readme/desktop.webp" alt="EzScout on a desktop screen" width="74%">
  <img src="docs/readme/mobile.webp" alt="EzScout on a phone" width="22%">
</p>

| Hero with one point opened                                                                      | Packages                                                                        |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| ![The match photograph brought closer to the first point, with the note of the analyst open](docs/screenshots/hero.webp)                | ![The four scouting packages in rows, the most ordered one on green](docs/screenshots/packages.webp)        |

| How the service works                                                             | Frequently asked questions                                              |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| ![The three steps of an order on a green surface](docs/screenshots/how-we-work.webp) | ![The frequently asked questions as a list that opens](docs/screenshots/faq.webp) |

## Application Layer

| Layer            | Responsibility                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------- |
| `src/app`        | Routing, document metadata, fonts, JSON-LD and the 404 page. Two language routes, fully prerendered. |
| `src/components` | The page, header, footer and enquiry form. The match photograph, the header and the form run in the browser. |
| `src/components/content.ts` | All copy in both languages: packages, process steps, figures and FAQ entries. Editing the offer never means editing markup. |
| `src/components/MatchPhoto.tsx` | The match photograph: the places of the points, the zoom and the note. The texts of the notes are in `content.ts`. |
| `src/components/Drawings.tsx` | The inline SVG drawings: the duel map of the sample report, the arrow over the match photograph and the icons. |
| `src/app/globals.css`    | Design tokens and every surface on the page. Components use named classes and read tokens from here. |

## Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="EzScout: a short scroll through the live site" width="80%">
</p>

## Technology Stack

### Frontend

| Technology   | Version | Role                                            |
| ------------ | ------- | ----------------------------------------------- |
| Next.js      | 16      | App Router with `output: 'export'`               |
| React        | 19      | Component model                                  |
| TypeScript   | 5       | Strict mode, no implicit `any`                   |
| Tailwind CSS | 4       | Utility layer on top of a token theme            |

### Infrastructure

| Technology     | Role                                             |
| -------------- | ------------------------------------------------ |
| GitHub Actions | Typecheck, build and export verification         |
| GitHub Pages   | Static hosting behind a custom domain            |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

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
npm run verify     # typecheck + production build
npm run serve      # serve the exported site from out/
```

## Design

White paper, deep pitch green and one red that only ever means "order". The photographs carry the page; the interface stays quiet around them.

| Colour       | Value     | Used for                                             |
| ------------ | --------- | ---------------------------------------------------- |
| White        | `#ffffff` | The page, the sample report and the order form       |
| Pale green   | `#edf1ed` | Sections that need to stand apart                    |
| Pitch green  | `#0f3323` | The chosen package, the steps and the footer         |
| Grass        | `#1c6545` | Rating bars, the duel map and the verdict            |
| Red          | `#b3201b` | Actions that place an order, and form errors         |
| Ink          | `#13201a` | Text                                                 |

- **Hero:** the headline and the offer above one wide photograph. The numbers on it lead to three short notes below. An opened note lies beside the players on a wide screen and under the photo on a phone, and the page below never moves.
- **Type:** [Besley](https://github.com/indestructible-type/Besley) for headings and names, [Public Sans](https://github.com/uswds/public-sans) for everything that is read or compared. Both are self-hosted.
- **Photographs:** three crops of one public domain picture of a real match. Source and author are in [public/img/CREDITS.md](public/img/CREDITS.md).
- **Polish copy:** one-letter words and numbers keep to the word that follows them, so no line ends on "w" or "48".

Colours live as custom properties in `src/app/globals.css`, defined once.

## Accessibility

- One `<h1>` per page, no skipped heading levels.
- Skip link as the first focusable element, `<main id="main-content">` as its target.
- `:focus-visible` rings on every link, button and field, with a colour that stands out on white and on green.
- Form errors bound with `aria-describedby` and `aria-invalid`; the message is text, never colour alone.
- The submitted-state message is announced through `aria-live`, and so is every next note of the match photograph.
- The points on the photograph are buttons with names, at least 44 px large. Escape closes the note and gives the focus back. Without JavaScript the list under the photo tells the same in short.
- `prefers-reduced-motion` honoured across every transition; the photograph then changes at once, without the zoom.

An accessibility panel in the corner of every page changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

## Project Structure

```
src/
├── app/
│   ├── (en)/             English route with its metadata and JSON-LD
│   ├── (pl)/             Polish route with its metadata and JSON-LD
│   ├── fonts/            self-hosted woff2 subsets and their licence
│   ├── fonts.ts          font declarations
│   ├── csp.ts            Content Security Policy
│   ├── global-not-found.tsx
│   └── globals.css       design tokens and surfaces
└── components/
    ├── content.ts        all copy in both languages
    ├── HomePage.tsx      every section of the page
    ├── MatchPhoto.tsx    the match photograph with points that open
    ├── Drawings.tsx      inline SVG drawings
    ├── SiteHeader.tsx    navigation and the phone menu
    ├── SiteFooter.tsx
    ├── ContactForm.tsx
    └── OldAnchors.tsx    old Polish section links lead to the new ids
```

## Support

If EzScout was useful to you, you can support further work through [GitHub Sponsors](https://github.com/sponsors/dawidolko) or [Buy Coffee](https://buycoffee.to/dawidolko).

## License

[MIT](LICENSE) © [Dawid Olko](https://dawidolko.pl).

## Author

**Dawid Olko**, Fullstack / AI Developer

[Website](https://dawidolko.pl) · [Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
