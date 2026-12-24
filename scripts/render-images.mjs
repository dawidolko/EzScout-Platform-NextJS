/*
 * Makes every picture that shows the site from the site itself: the share picture of each
 * page (public/og), the app icons and the pictures of the README. Run after `npm run build`,
 * then build again so the new files are in the export. Paths: see scripts/browser.mjs.
 * The short film of the README also needs Python with Pillow (PYTHON, default python3).
 *
 *   node scripts/render-images.mjs [og|icons|readme]
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { launch, root, serve } from './browser.mjs';
import '../tests/register.mjs';

const { PAGE_KEYS, pathOf } = await import('../src/lib/routes.ts');

const only = process.argv[2];
const site = await serve();
const browser = await launch();
const file = (...parts) => {
  const path = join(root, ...parts);
  mkdirSync(join(path, '..'), { recursive: true });
  return path;
};
const open = async (path, width, height, more = {}) => {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    ...more,
  });
  await page.goto(site.url + path, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  return page;
};

/** The browser itself writes WebP, so no picture library is needed. */
async function webp(png, path, quality = 0.86) {
  const page = await browser.newPage();
  const data = await page.evaluate(
    async ([source, quality]) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', quality);
    },
    [`data:image/png;base64,${png.toString('base64')}`, quality],
  );
  writeFileSync(path, Buffer.from(data.split(',')[1], 'base64'));
  await page.close();
}

/** What a share picture shows, by page: the thing itself, taken from the page. */
const SHOWN = [
  [/^(home|about|guides)$/, 'home', '.hero__scene'],
  [/^desk$/, null, '.only-wide .pitch, .field-of-play .pitch'],
  [/^report$/, null, '.paper'],
  [/^compare$/, null, '.versus'],
  [/^template$/, null, '.blank'],
  [/^guide-/, null, 'main .figure .pitch'],
];

async function og() {
  const pages = PAGE_KEYS.flatMap((key) =>
    ['en', 'pl'].map((locale) => ({ key, locale, path: pathOf(key, locale) })),
  );
  for (const { key, locale, path } of pages) {
    const [, from, selector] = SHOWN.find(([pattern]) => pattern.test(key));
    const page = await open(from ? pathOf(from, locale) : path, 1200, 630);
    const html = await page.evaluate((query) => document.querySelector(query)?.outerHTML, selector);
    if (!html) throw new Error(`Nothing to show for ${key} (${selector})`);
    if (from) await page.goto(site.url + path, { waitUntil: 'load' });
    const kind = selector.split(/[ ,]/)[0].replace(/^\.|^main$/g, '');
    await page.evaluate(
      ({ html, kind }) => {
        const title = document.querySelector('h1').textContent;
        const logo = document.querySelector('.logo').outerHTML;
        document.body.innerHTML = `<div class="share share--${kind || 'figure'}">
        ${logo}<h1></h1><div class="share__thing">${html}</div></div>
        <style>
          .share { position: fixed; inset: 0; overflow: hidden; background: #6d1231; color: #fff }
          .share::before { content: ''; position: absolute; inset: 0; background: #1b5635; clip-path: polygon(52% 0, 100% 0, 100% 100%, 38% 100%) }
          .share .logo { position: absolute; left: 60px; top: 48px; transform: scale(1.4); transform-origin: 0 0 }
          .share h1 { position: absolute; left: 60px; top: 150px; width: 440px; font-size: 52px; line-height: 1.06; color: #fff }
          .share :is(.paper, .blank) { color: #27101a }
          .share__thing { position: absolute; right: 44px; top: 0; bottom: 0; width: 600px; display: grid; align-items: center }
          .share--hero__scene .hero__scene { position: absolute; inset: 10px -30px 0 -40px; width: 670px; height: 610px; right: auto; top: 10px }
          .share--only-wide .pitch, .share--figure .pitch { width: 640px }
          .share--paper .paper { position: absolute; top: 44px; left: 40px; width: 960px; zoom: 0.62 }
          .share--blank .blank { position: absolute; top: 44px; left: 40px; width: 820px; zoom: 0.7 }
          .share--versus .share__thing { top: 44px; right: 0; bottom: 0; padding: 20px 28px; background: #fff; color: #27101a; align-items: start }
          .share--versus .versus { font-size: 17px }
        </style>`;
        document.querySelector('.share h1').textContent = title;
      },
      { html, kind },
    );
    await page.waitForTimeout(80);
    await page.screenshot({
      path: file('public/og', locale, `${key}.jpg`),
      type: 'jpeg',
      quality: 82,
    });
    await page.close();
  }
  console.log(`${pages.length} share pictures`);
}

async function icons() {
  const svg = readFileSync(join(root, 'public/favicon.svg'), 'utf8');
  const square = svg.replace(/ rx="8"/, '');
  const draw = async (name, size, source, inset = 0) => {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(
      `<style>body{margin:0;background:${inset ? '#6d1231' : 'transparent'};display:grid;place-items:center;height:100vh}svg{width:${100 - inset}vw;display:block}</style>${source}`,
    );
    await page.screenshot({ path: file('public', name), omitBackground: true });
    await page.close();
  };
  await draw('icon-192.png', 192, svg);
  await draw('icon-512.png', 512, svg);
  await draw('icon-maskable-512.png', 512, square, 16);
  await draw('apple-touch-icon.png', 180, square);
}

const TAB = (name) => `.desk__side label:has-text("${name}")`;
const HEAT = '.desk__look label:has-text("Heat map")';

async function readme() {
  const shots = [
    ['docs/screenshots/home.webp', '/', 1440, 1000],
    ['docs/screenshots/desk.webp', '/desk/', 1440, 1000],
    [
      'docs/screenshots/desk-dark.webp',
      '/desk/',
      1440,
      1000,
      { colorScheme: 'dark' },
      [HEAT, TAB('Figures')],
    ],
    ['docs/screenshots/verdict.webp', '/desk/', 1440, 1000, {}, [HEAT, TAB('Verdict')]],
    ['docs/screenshots/report.webp', '/report/', 1440, 1000],
    ['docs/screenshots/compare.webp', '/compare/', 1440, 1000],
    ['docs/screenshots/template.webp', '/scouting-report-template/', 1440, 1000],
    ['docs/screenshots/guide.webp', '/guides/how-to-read-a-heat-map/', 1440, 1000],
  ];
  const phone = { deviceScaleFactor: 2, hasTouch: true, isMobile: true };
  for (const [name, path, state] of [
    ['phone-home', '/'],
    ['phone-desk', '/desk/'],
    ['phone-report', '/report/', { colorScheme: 'dark' }],
  ])
    shots.push([`docs/screenshots/${name}.webp`, path, 390, 844, { ...phone, ...state }]);
  shots.push(['docs/readme/desktop.webp', '/', 1440, 900]);
  shots.push(['docs/readme/mobile.webp', '/', 390, 844, phone]);
  shots.push(['docs/readme/banner.webp', '/', 1440, 760]);
  for (const [path, address, width, height, more, clicks = []] of shots) {
    const page = await open(address, width, height, more);
    for (const click of clicks) await page.click(click);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    /* The reduced motion of these pages shows the finished match after a moment. */
    await page.waitForTimeout(700);
    await webp(await page.screenshot(), file(path));
    await page.close();
  }

  /* The film: a blank report, five passes, a goal, and the heat map they make. */
  const frames = mkdtempSync(join(tmpdir(), 'film-'));
  const page = await open('/desk/', 1200, 800);
  await page.click('.desk__example button');
  await page.click('dialog[open] .button--main');
  await page.waitForTimeout(4200);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.click('.clock__run');
  let count = 0;
  const film = async (total = 1) => {
    for (let index = 0; index < total; index += 1)
      await page.screenshot({ path: join(frames, `${String(count++).padStart(3, '0')}.png`) });
  };
  const at = (spot) =>
    page.evaluate(([x, y]) => {
      const point = new DOMPoint(x, y).matrixTransform(
        document.querySelector('.field-of-play .pitch').getScreenCTM(),
      );
      return [point.x, point.y];
    }, spot);
  await film(3);
  for (const [from, to] of [
    [
      [42, 52],
      [56, 44],
    ],
    [
      [60, 40],
      [72, 56],
    ],
    [
      [74, 58],
      [88, 52],
    ],
    [
      [66, 50],
      [82, 40],
    ],
    [
      [84, 56],
      [94, 40],
    ],
  ]) {
    const [x, y] = await at(from);
    const [a, b] = await at(to);
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let step = 1; step <= 4; step += 1) {
      await page.mouse.move(x + ((a - x) * step) / 4, y + ((b - y) * step) / 4);
      await film();
    }
    await page.mouse.up();
    await film(2);
  }
  await page.click('.kinds label:has-text("Shot")');
  await page.click('.desk__outcome label:has-text("Goal")');
  await film(2);
  await page.mouse.click(...(await at([95, 37])));
  await film(5);
  await page.click(HEAT);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await film(9);
  await page.close();
  const made = spawnSync(process.env.PYTHON ?? 'python3', [
    '-c',
    `import glob,sys
from PIL import Image
f=[Image.open(p).convert('RGB').resize((900,600)) for p in sorted(glob.glob(sys.argv[1]+'/*.png'))]
f[0].save(sys.argv[2],save_all=True,append_images=f[1:],duration=150,loop=0,quality=70,method=6)`,
    frames,
    file('docs/readme/demo.webp'),
  ]);
  if (made.status) console.error(String(made.stderr));
  console.log(`${shots.length} pictures and a film for the README`);
}

for (const [name, job] of Object.entries({ og, icons, readme }))
  if (!only || only === name) await job();
await browser.close();
site.close();
