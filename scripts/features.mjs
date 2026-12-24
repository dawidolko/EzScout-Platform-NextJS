/* The main features used through the interface, on a desktop and on a phone. */
import { readFileSync } from 'node:fs';

export async function features({ open, audit, fault, site, desktop, phone }) {
  let count = 0;
  const check = (ok, text) => {
    count += 1;
    if (!ok) fault('features', text);
  };
  const ground = '.field-of-play:visible .field-of-play__ground, .field-of-play__ground:visible';
  const rows = (page) => page.locator('.event-list > li').count();
  /** Where a spot in metres is on the screen. */
  const at = (page, x, y) =>
    page.evaluate(
      ([x, y]) => {
        const svg = [...document.querySelectorAll('.field-of-play .pitch')].find(
          (node) => node.getBoundingClientRect().width > 0,
        );
        const tall = svg.closest('.field-of-play').dataset.tall !== undefined;
        const spot = tall ? new DOMPoint(y, 105 - x) : new DOMPoint(x, y);
        const point = spot.matrixTransform(svg.getScreenCTM());
        return [point.x, point.y];
      },
      [x, y],
    );
  const click = async (page, x, y) => page.mouse.click(...(await at(page, x, y)));
  /** The open report as it is kept in the browser. */
  const saved = (page) =>
    page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('ezscout.reports.v1') ?? 'null');
      return state && state.reports.find((report) => report.id === state.open);
    });
  const near = ([x, y], [a, b]) => Math.hypot(a - x, b - y) < 1;
  const kind = (page, name) =>
    page.locator('.kinds').getByRole('radio', { name, exact: true }).check();
  const outcome = (page, name) =>
    page.locator('.desk__outcome').getByRole('radio', { name, exact: true }).check();
  const menu = async (page, name) => {
    await page.getByRole('button', { name: 'More', exact: true }).click();
    await page.locator('.menu-button__list').getByRole('button', { name }).click();
  };
  const reload = async (page) => {
    await page.reload();
    await page.waitForTimeout(250);
  };

  /* ---- A blank report, recorded with a mouse ---- */
  let page = await open('/desk/', desktop);
  check((await rows(page)) === 68, 'the example is on the desk');
  await page.locator('.desk__example').getByRole('button', { name: 'New report' }).click();
  await audit(page, 'desk with the details open');
  await page.getByLabel('Player', { exact: true }).fill('Test Player');
  await page.getByLabel('Number', { exact: true }).fill('9');
  await page.getByLabel('Minutes played').fill('200');
  check(await page.isVisible('.field__fault'), 'wrong minutes are explained');
  await page.getByLabel('Minutes played').fill('60');
  await page.getByRole('button', { name: 'Done' }).click();
  check((await rows(page)) === 0, 'a new report is blank');

  const [ax, ay] = await at(page, 40, 20);
  const [bx, by] = await at(page, 60, 30);
  await page.mouse.move(ax, ay);
  await page.mouse.down();
  await page.mouse.move((ax + bx) / 2, by, { steps: 4 });
  check((await page.locator('.draft path').count()) === 1, 'a line follows the mouse');
  await page.mouse.move(bx, by, { steps: 4 });
  await page.mouse.up();
  let report = await saved(page);
  check(
    report.events.length === 1 &&
      near(report.events[0].spot, [40, 20]) &&
      near(report.events[0].to, [60, 30]),
    'one drag is one pass from start to end',
  );
  await outcome(page, 'Failed');
  await click(page, 70, 40);
  check((await page.textContent('.desk__status')).includes('ended'), 'the desk asks for the end');
  await click(page, 80, 50);
  report = await saved(page);
  check(report.events.length === 2 && !report.events[1].ok, 'two clicks are one failed pass');
  await kind(page, 'Shot');
  await outcome(page, 'Goal');
  await page.getByRole('button', { name: 'Forward ten seconds' }).click();
  await click(page, 95, 36);
  report = await saved(page);
  check(report.events[2]?.goal && report.events[2].at === 10, 'a goal at the time of the clock');
  await kind(page, 'Duel');
  await click(page, 30, 50);
  await kind(page, 'Touch');
  check((await page.locator('.desk__outcome input').count()) === 0, 'a touch has no result');
  await click(page, 98, 34);
  check((await rows(page)) === 5, 'five events in the list');

  /* ---- Undo, the list, the clock ---- */
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  check((await rows(page)) === 4, 'undo takes the touch back');
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  check((await rows(page)) === 5, 'redo brings it again');
  await page.locator('.event-list button').first().click();
  await audit(page, 'desk with an event open');
  await page.getByLabel('Time, minutes and seconds').fill('99:99');
  check(await page.isVisible('.event-form .field__fault'), 'a wrong time is explained');
  await page.getByLabel('Time, minutes and seconds').fill('12:30');
  await page.keyboard.press('Enter');
  report = await saved(page);
  check(report.events.at(-1).at === 750, 'the time of an event can be corrected');
  await page.locator('.event-form').getByRole('radio', { name: 'Failed' }).check();
  check(!(await saved(page)).events.at(-1).ok, 'the result of an event can be corrected');
  await page.getByRole('button', { name: 'Delete the event' }).click();
  check((await rows(page)) === 4, 'an event can be deleted');
  await page.locator('.toast').getByRole('button', { name: 'Undo' }).click();
  check((await rows(page)) === 5, 'the message takes the deletion back');
  await page.getByRole('button', { name: 'Start the clock' }).click();
  await page.waitForTimeout(2300);
  await page.getByRole('button', { name: 'Stop the clock' }).click();
  const { clock } = await saved(page);
  check(clock >= 12 && clock <= 14, `the clock runs (${clock})`);

  /* ---- Keyboard ---- */
  await page.locator(ground).first().focus();
  for (const key of ['1', 'Enter', 'Shift+ArrowRight', 'ArrowRight', 'ArrowUp', 'x', 'Enter'])
    await page.keyboard.press(key);
  report = await saved(page);
  const keyed = report.events.find(({ spot }) => near(spot, [53, 34]));
  check(keyed && near(keyed.to, [59, 33]) && !keyed.ok, 'a failed pass made with keys alone');
  check((await page.textContent('body')).includes('59 m up the pitch'), 'the cross says its place');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  check((await page.locator('.draft').count()) === 0, 'Escape drops an unfinished pass');

  /* ---- Heat map, filter, timeline, figures, verdict ---- */
  await page.locator('.desk__look').getByRole('radio', { name: 'Heat map' }).check();
  check((await page.locator('.desk__field .heat').count()) === 5, 'the heat map has five levels');
  await audit(page, 'desk with the heat map');
  await page.locator('.desk__look').getByRole('radio', { name: 'Events' }).check();
  await page.locator('.desk__look [role="combobox"]').click();
  await page.locator('.desk__look').getByRole('option', { name: 'Shots' }).click();
  check((await rows(page)) === 1, 'the filter leaves the shots');
  await page.locator('.desk__look [role="combobox"]').click();
  await page.locator('.desk__look').getByRole('option', { name: 'All' }).click();
  await page.getByRole('slider', { name: 'From', exact: true }).focus();
  for (let step = 0; step < 5; step += 1) await page.keyboard.press('ArrowRight');
  check((await rows(page)) === 1, 'the timeline cuts a part of the match');
  await page.getByRole('button', { name: 'Whole match' }).click();
  await page.locator('.desk__side').getByRole('radio', { name: 'Figures' }).check();
  check(
    (await page.textContent('.figure-table')).includes('Goals11.5'),
    'one goal in 60 minutes is 1.5 per 90',
  );
  await page.locator('.desk__side').getByRole('radio', { name: 'Verdict' }).check();
  await page.locator('.judgement [role="combobox"]').click();
  await page.getByRole('option', { name: 'Recommend' }).click();
  await page.locator('.judgement .segments').first().getByRole('radio').nth(4).check();
  await page.getByLabel('Notes').fill('First thought.\n\nSecond thought.');
  await audit(page, 'desk with the verdict');
  report = await saved(page);
  check(
    report.verdict === 'sign' && report.ratings.technique === 4 && report.notes.includes('Second'),
    'verdict, mark and notes are kept',
  );
  await reload(page);
  check((await rows(page)) === 6, 'everything survives a reload');

  /* ---- The report and its files ---- */
  await page.locator('.desk__acts').getByRole('link').click();
  await page.waitForSelector('.paper');
  await page.waitForTimeout(250);
  const paper = await page.textContent('.paper');
  check(paper.includes('Test Player') && paper.includes('Second thought'), 'the report shows it');
  const download = async (name) => {
    const [file] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name }).click(),
    ]);
    return [file.suggestedFilename(), await file.path()];
  };
  const [jsonName, jsonPath] = await download('Save as a file');
  const [, csvPath] = await download('Events as CSV');
  const json = readFileSync(jsonPath, 'utf8');
  check(/^test-player-\d{4}-\d\d-\d\d\.json$/.test(jsonName), `name of the file: ${jsonName}`);
  check(JSON.parse(json).report.events.length === 6, 'the file holds the events');
  check(readFileSync(csvPath, 'utf8').trim().split('\r\n').length === 7, 'the CSV has a row each');

  await page.goto(`${site.url}/desk/`);
  await page.waitForTimeout(250);
  await menu(page, 'Delete the report');
  check(!(await page.textContent('.desk__which')).includes('Test Player'), 'a report is deleted');
  const pick = (buffer) =>
    page.locator('.desk input[type="file"]').setInputFiles({
      name: 'report.json',
      mimeType: 'application/json',
      buffer: Buffer.from(buffer),
    });
  await pick('{"app":"other"}');
  await page.waitForSelector('.toast[data-open]');
  check((await page.textContent('.toast')).includes('not a report'), 'a strange file is refused');
  await pick(json);
  await page.waitForTimeout(250);
  check((await saved(page)).player === 'Test Player', 'the saved file opens again');

  /* ---- Editing an example keeps its label and its other names ---- */
  await page.locator('.desk__which [role="combobox"]').click();
  await page.getByRole('option', { name: 'Example midfielder, no. 8' }).click();
  await page.getByRole('button', { name: 'Match and player' }).click();
  await page.getByLabel('Player', { exact: true }).fill('Renamed');
  await page.keyboard.press('Enter');
  report = await saved(page);
  check(report.example && report.team === 'Example Rovers', 'a renamed example stays an example');

  /* ---- Comparison ---- */
  await page.goto(`${site.url}/compare/`);
  await page.waitForTimeout(250);
  const names = () => page.locator('.faces h2').allTextContents();
  const [first, second] = await names();
  await page.getByRole('button', { name: 'Change places' }).click();
  check((await names()).join() === [second, first].join(), 'the two players change places');
  await page.locator('.actions [role="combobox"]').first().click();
  await page.getByRole('option', { name: 'Test Player' }).click();
  check(await page.isVisible('.note--warn'), 'a small sample is called small');
  await audit(page, 'comparison with a warning');
  await page.context().close();

  /* ---- The home page ---- */
  page = await open('/', desktop);
  await page.waitForTimeout(900);
  await page.mouse.click(900, 350);
  check((await page.textContent('.hero__who')).includes('Your touch'), 'a click adds a touch');
  await page.getByRole('slider', { name: 'To minute' }).focus();
  await page.keyboard.press('End');
  check((await page.textContent('.part')).includes('Minutes 0 to 90'), 'the part follows the ends');
  await page.getByRole('button', { name: 'Tools' }).click();
  check(await page.isVisible('.wide__tools'), 'the wide menu opens');
  await audit(page, 'home with the wide menu');
  await page.keyboard.press('Escape');
  check(!(await page.isVisible('.wide__tools')), 'Escape closes it');
  await page.getByRole('button', { name: 'Use the dark theme' }).click();
  await reload(page);
  check(
    (await page.evaluate(() => document.documentElement.dataset.theme)) === 'dark',
    'the theme is remembered',
  );
  await page.locator('.header .nav__language').click();
  await page.waitForLoadState();
  check(new URL(page.url()).pathname === '/pl/', 'the language switch keeps the page');
  await page.context().close();

  /* ---- A phone: taps, scrolling over the pitch, the menu ---- */
  page = await open('/pl/stanowisko/', phone);
  await page.locator('.desk__example').getByRole('button', { name: 'Nowy raport' }).tap();
  await page.getByRole('button', { name: 'Gotowe' }).tap();
  await page
    .locator('.field-of-play__ground:visible')
    .evaluate((node) => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.touchscreen.tap(...(await at(page, 60, 30)));
  check((await saved(page)).events.length === 0, 'the first tap only starts a pass');
  await page.touchscreen.tap(...(await at(page, 75, 40)));
  report = await saved(page);
  check(
    report.events.length === 1 &&
      near(report.events[0].spot, [60, 30]) &&
      near(report.events[0].to, [75, 40]),
    'two taps are one pass on the standing pitch',
  );
  const touch = await page.context().newCDPSession(page);
  const [sx, sy] = await at(page, 50, 34);
  const before = await page.evaluate(() => window.scrollY);
  await touch.send('Input.synthesizeScrollGesture', { x: sx, y: sy, yDistance: -200, speed: 1200 });
  await page.waitForTimeout(200);
  check((await page.evaluate(() => window.scrollY)) > before + 100, 'a finger still scrolls there');
  check((await saved(page)).events.length === 1, 'scrolling records nothing');
  await audit(page, 'desk on a phone');
  await page.getByRole('button', { name: 'Menu' }).tap();
  await page.waitForTimeout(300);
  check((await page.locator('.menu a[href^="/pl/"]').count()) >= 9, 'the menu holds every page');
  await audit(page, 'phone menu');
  await page.context().close();
  console.log(`features: ${count} checks`);
}
