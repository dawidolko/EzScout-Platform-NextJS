/*
 * Interface texts in English. The Polish file is typed against this one, so a missing
 * translation stops the build.
 */
const count = (value: number, one: string, many: string) => `${value} ${value === 1 ? one : many}`;

export const en = {
  skip: 'Skip to main content',
  demo: {
    label: 'Demonstration project',
    text: 'The desk is real. The players in the examples are made up, and nobody sells scouting here.',
    link: 'What that means',
  },
  nav: {
    main: 'Main',
    home: 'EzScout, home page',
    tools: 'Tools',
    guides: 'Guides',
    read: 'Reading',
    settings: 'Settings',
    menu: 'Menu',
    close: 'Close',
    crumbs: 'Breadcrumbs',
    language: 'Polski',
    themeDark: 'Use the dark theme',
    themeLight: 'Use the light theme',
    accessibility: 'Accessibility settings',
    cta: 'Open the desk',
    ctaShort: 'Desk',
    notes: {
      desk: 'Record a match on the pitch',
      report: 'Figures, maps and a verdict',
      compare: 'Two reports side by side',
      template: 'One page to print',
    },
  },
  support: {
    label: 'Support',
    lead: 'Like it? Support development',
    gh: 'monthly or one-time',
    bc: 'one-time tip in PLN',
    newTab: '(opens in a new tab)',
    install: 'Install app',
    hint: 'On iPhone or iPad, tap Share, then Add to Home Screen.',
  },
  footer: {
    about:
      'A scouting desk that turns what happens on the pitch into a report. A demonstration project by Dawid Olko.',
    privacy: 'Reports stay in this browser. Nothing is sent anywhere.',
    health:
      'Nothing here is medical advice. When something hurts, a player should stop and see a doctor.',
    code: 'Source code',
    author: 'Built by',
    licence: 'MIT licence',
  },
  common: {
    questions: 'Questions',
    sources: 'Sources',
    related: 'Read next',
    updated: 'Updated',
    scroll: 'Table, scrolls sideways',
    notFound: 'Page not found',
    notFoundText: 'The address may be mistyped, or the page may have moved.',
    backHome: 'Back to the home page',
    example: 'Example',
    exampleNote: 'This player, the teams and the match are made up.',
    minute: 'min',
    none: 'none',
  },

  types: { pass: 'Pass', shot: 'Shot', duel: 'Duel', touch: 'Touch' },
  many: { pass: 'Passes', shot: 'Shots', duel: 'Duels', touch: 'Touches' },
  good: { pass: 'Completed', shot: 'On target', duel: 'Won', touch: '' },
  bad: { pass: 'Failed', shot: 'Off target', duel: 'Lost', touch: '' },
  goal: 'Goal',
  thirds: ['own third', 'middle third', 'final third'],
  sides: ['left', 'centre', 'right'],
  metres: (value: string) => `${value} m`,

  examples: {
    'winger-7': {
      player: 'Example winger, no. 7',
      position: 'Right winger',
      notes:
        'Runs at the full-back again and again and wins more duels than he loses. The best actions start near the touchline and end at the edge of the box.\n\nAfter the hour he tires and the last pass gets worse. I would like to see him against a full-back who does not give him space.',
    },
    'winger-11': {
      player: 'Example winger, no. 11',
      position: 'Left winger',
      notes:
        'Prefers to pass early and keeps the ball moving. Receives deeper than a winger usually does, so he rarely gets into the box.\n\nLoses most duels when he has to turn. Came off after 78 minutes.',
    },
    'midfielder-8': {
      player: 'Example midfielder, no. 8',
      position: 'Central midfielder',
      notes:
        'Always available. Takes the ball from the defenders and gives it on within two touches.\n\nSeldom plays the risky pass. Strong in the air, and calm when the match was not.',
    },
    team: 'Example Rovers',
    match: 'Example Rovers v Sample Town',
  },

  metrics: {
    passes: 'Passes',
    passShare: 'Passes completed',
    progressive: 'Progressive passes',
    finalThird: 'Passes into the final third',
    intoBox: 'Passes into the box',
    passLength: 'Average completed pass',
    shots: 'Shots',
    onTarget: 'Shots on target',
    goals: 'Goals',
    shotDistance: 'Average shot distance',
    duels: 'Duels won',
    duelShare: 'Share of duels won',
    actions: 'Actions on the ball',
    boxTouches: 'Actions in the box',
  },
  skills: {
    technique: 'Technique',
    decisions: 'Decisions',
    movement: 'Movement',
    strength: 'Strength',
    attitude: 'Attitude',
  },
  marks: [
    '',
    'well below the level',
    'below the level',
    'at the level',
    'above the level',
    'well above the level',
  ],
  verdicts: { sign: 'Recommend', watch: 'Watch again', leave: 'Leave', '': 'No verdict yet' },
  verdictTexts: {
    sign: 'Good enough now. Worth the next step.',
    watch: 'Interesting, but one match does not answer the question.',
    leave: 'Not for this team, or not at this time.',
    '': '',
  },

  hero: {
    title: 'A scouting report, straight from the pitch',
    lead: 'Mark every pass, shot, duel and touch where it happened. The heat map and the figures draw themselves, and the report prints on one page.',
    open: 'Record a match',
    see: 'See a finished report',
    picture:
      'A football pitch in perspective. Passes of an example winger fly across it as white curves, shots as yellow ones.',
    play: 'Play',
    pause: 'Pause',
    again: 'Play from the start',
    clock: 'Match clock',
    tap: 'Click the pitch to add a touch of your own.',
    added: (time: string) => `Your touch is in at ${time}.`,
  },
  home: {
    rangeTitle: 'Any fifteen minutes tell a different story',
    rangeText:
      'Pull the ends of the match and the map and the figures follow. This is the same example winger: compare the first half hour with the last.',
    from: 'From minute',
    to: 'To minute',
    reportTitle: 'What you hand over at the end',
    reportText:
      'One page: who, when, what happened and what you think of it. Your judgement stays apart from the figures, so the reader knows which is which.',
    reportLink: 'Open the example report',
    compareTitle: 'Two wingers, one position',
    compareText:
      'Counts are taken per 90 minutes, because one of them came off early. The bars show who did more of it, not who is better.',
    compareLink: 'Compare them in full',
    desksTitle: 'Three ways to record',
    desks: [
      ['With a mouse', 'Drag from where the ball left to where it went. One stroke is one pass.'],
      ['With a finger', 'Tap the start, tap the end. The pitch stands upright on a phone.'],
      [
        'With the keyboard',
        'Arrows move the cross, Enter marks the spot, 1 to 4 choose the event.',
      ],
    ],
    guidesTitle: 'Learn to watch',
    honestTitle: 'What this is, and what it is not',
    honest: [
      [
        'A demonstration',
        'EzScout is a portfolio project. There is no agency, no client and no price list.',
      ],
      [
        'Yours',
        'Reports live in your browser. Save one as a file to keep it or to give it to somebody.',
      ],
      [
        'Counted by a person',
        'The figures are as good as the eye that recorded them. Nothing is tracked by a camera.',
      ],
    ],
  },

  desk: {
    title: 'Football scouting desk',
    lead: 'Choose an event, mark it on the pitch, watch the report grow.',
    report: 'Report',
    fresh: 'New report',
    freshDone: 'A blank report is on the desk.',
    details: 'Match and player',
    unnamed: 'Unnamed player',
    more: 'More',
    open: 'Open the report',
    importFile: 'Open a file',
    imported: 'The report from the file is on the desk.',
    importFailed: 'This file is not a report saved by EzScout.',
    remove: 'Delete the report',
    removed: 'The report is deleted.',
    clear: 'Clear the events',
    cleared: 'All events are gone.',
    restore: 'Bring the examples back',
    restored: 'The examples are back.',
    exampleBar: 'You are looking at an example. Change it freely, or start your own report.',
    notKept: 'The browser refuses to store more. Save the report as a file.',

    tool: 'What happened',
    outcome: 'How it ended',
    pitch: 'Pitch. The player attacks to the right.',
    pitchTall: 'Pitch. The player attacks upwards.',
    helpMouse:
      'Click to mark an event. For a pass, drag from start to end or click twice. With the pitch focused, arrows move the cross, Shift makes longer steps, Enter marks, 1 to 4 choose the event and X changes how it ended.',
    helpShort: 'Click to mark an event. Drag to mark a pass from start to end.',
    helpTouch: 'Tap to mark an event. For a pass, tap the start and then the end.',
    passEnd: 'Now mark where the pass ended.',
    cancel: 'Cancel the pass',
    attack: 'Attack',
    undo: 'Undo',
    redo: 'Redo',

    view: 'On the pitch',
    views: { events: 'Events', heat: 'Heat map' },
    show: 'Show',
    all: 'All',

    clock: 'Match clock',
    start: 'Start the clock',
    stop: 'Stop the clock',
    back: 'Back ten seconds',
    forward: 'Forward ten seconds',
    clockSet: 'Move the clock',

    timeline: 'Timeline',
    from: 'From',
    to: 'To',
    whole: 'Whole match',
    partOnly: (from: number, to: number) => `Minutes ${from} to ${to}`,

    side: 'Report so far',
    tabs: { events: 'Events', figures: 'Figures', verdict: 'Verdict' },
    empty: 'No events yet. Mark the first one on the pitch.',
    emptyPart: 'No events in this part of the match.',
    selected: 'Chosen event',
    time: 'Time, minutes and seconds',
    timeFault: 'Write the time as 63:10.',
    delete: 'Delete the event',
    deleted: 'The event is deleted.',
    added: (what: string, time: string, zone: string) => `${what}, ${time}, ${zone}.`,
    spot: (x: number, y: number, zone: string) =>
      `${zone}, ${x} m up the pitch, ${y} m from the left`,
    full: 'A report holds 1500 events at most.',

    player: 'Player',
    shirt: 'Number',
    position: 'Position',
    team: 'Team',
    match: 'Match',
    date: 'Date',
    pickDate: 'Choose a date',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    minutes: 'Minutes played',
    minutesHint: 'Figures per 90 minutes are counted from this.',
    minutesFault: 'Write a number from 1 to 130.',
    save: 'Done',
    ratings: 'Your marks',
    ratingsText:
      'One to five, against the level the player should reach. Leave out what you did not see.',
    noMark: 'Not seen',
    notes: 'Notes',
    notesHint: 'What you saw first, what you think of it second.',
    verdict: 'Verdict',
  },

  report: {
    title: 'Football player scouting report',
    lead: 'The figures count what was recorded on the desk. The marks and the verdict are the scout’s own.',
    choose: 'Report',
    edit: 'Edit at the desk',
    print: 'Print',
    json: 'Save as a file',
    csv: 'Events as CSV',
    saved: 'The file is saved.',
    played: (minutes: number) => `${count(minutes, 'minute', 'minutes')} played`,
    events: (value: number) => `${count(value, 'event', 'events')} recorded`,
    pitch: 'Events',
    heat: 'Heat map',
    heatNote:
      'The stronger the colour, the more often. Each player is measured against his own busiest place, so the map shows where and not how much.',
    centre: 'Average position',
    figures: 'Figures',
    figure: 'Figure',
    match: 'Match',
    per90: 'Per 90',
    short: 'Fewer than 60 minutes: figures per 90 minutes jump around, so read them with care.',
    through: 'Through the match',
    throughText: 'Events in parts of 15 minutes.',
    ratings: 'Marks',
    noRatings: 'No marks given.',
    notes: 'Notes',
    noNotes: 'No notes.',
    empty: 'This report has no events yet.',
    emptyLink: 'Record the first one at the desk',
    legend: 'Dashed or hollow means failed, lost or off target.',
    made: 'Made with EzScout, ezscout.dawidolko.pl',
  },

  compare: {
    title: 'Compare two football players',
    lead: 'Counts are per 90 minutes. A longer bar means more of it, which is not always better.',
    first: 'First player',
    second: 'Second player',
    swap: 'Change places',
    same: 'This is the same report twice. Choose another one to compare.',
    small: (who: string) =>
      `${who}: fewer than 60 minutes or 30 events. That is too little to compare honestly.`,
    figures: 'Figures',
    heat: 'Where they played',
    ratings: 'Marks',
    noMark: 'not seen',
    print: 'Print the comparison',
  },

  template: {
    print: 'Print the template',
    fill: 'Fill it in on the desk',
    sheet: 'Scouting report',
    tally: 'Tally',
    good: 'Good',
    bad: 'Bad',
    marks: 'Marks, 1 to 5',
    seen: 'What I saw',
    think: 'What I think',
    scout: 'Scout',
    weather: 'Pitch and weather',
    foot: 'Foot',
  },
};

type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : T extends readonly unknown[]
      ? T
      : { [K in keyof T]: Widen<T[K]> };
export type Dictionary = Widen<typeof en>;
