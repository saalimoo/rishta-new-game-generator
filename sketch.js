// ============================================================
// RISHTA: AUNTIES KNOW BEST
// p5.js Sketch — Narrative + Dealer Mode App
// Copyright © Sana, 2026
// ============================================================

// ============================================================
// ASSETS — swap filenames when you have your PNGs ready
// Upload to p5.js web editor files panel. Keep under 500kb.
// ============================================================
const IMAGE_MENU_BG  = null; // e.g. 'menu_bg.png'
const IMAGE_INNER_BG = null; // e.g. 'inner_bg.png'
const IMAGE_BTN      = null; // e.g. 'button.png' — used for all buttons
const VIDEO_URL      = 'YOUR_VIDEO_URL_HERE'; // paste your tutorial URL here

// ============================================================
// COLORS
// ============================================================
const C_MENU_BG  = '#742639';
const C_INNER_BG = '#2A1212';
const C_HEADING  = '#F5D98B';
const C_ACCENT   = '#E8A87C';
const C_BODY     = '#FFF0DC';
const C_DIM      = '#AA8877';
const C_DIVIDER  = '#6B3A2A';
const C_BTN_PRI  = '#8B2E2E';
const C_BTN_SEL  = '#4A1A1A';
const C_BTN_TXT  = '#FFF8F0';
const C_BTN_GOLD = '#C4933F';

// ============================================================
// SIZES & LAYOUT
// ============================================================
const SZ_TITLE = 65;
const SZ_H1    = 35;
const SZ_H2    = 20;
const SZ_BODY  = 16;
const SZ_SMALL = 13;
const PAD      = 20;
const BTN_H    = 52;
const BTN_R    = 10;
const LH_BODY  = 20;
//let fontRegular;


// ============================================================
// GAME DATA — from document 35 (new numbering)
// ============================================================
const SUITORS = ['Zayn','Mohammed','Daniyal','Hamza','Raheem','Mustafa','Abbas','Ali'];

const TRAITS_7   = ['Family Reputation','Same Religion','Citizenship',
                    'Easy Mother-in-Law','Settled Down','Arguably Hot','Good Job'];
const TRAITS_8   = [...TRAITS_7,'Educated'];
const TRAITS_910 = [...TRAITS_8,'Traditional','Sense of Humor'];

// Gossip reverse lookup: 'Suitor:Trait' -> card number
const GOSSIP_LOOKUP = {
  'Zayn:Arguably Hot':1,       'Daniyal:Educated':2,         'Abbas:Sense of Humor':3,
  'Ali:Easy Mother-in-Law':4,  'Mohammed:Family Reputation':5,'Hamza:Traditional':6,
  'Daniyal:Citizenship':7,     'Hamza:Educated':8,            'Raheem:Arguably Hot':9,
  'Ali:Traditional':10,        'Hamza:Sense of Humor':11,     'Abbas:Family Reputation':12,
  'Zayn:Educated':13,          'Mustafa:Educated':14,         'Mohammed:Easy Mother-in-Law':15,
  'Abbas:Good Job':16,         'Raheem:Citizenship':17,       'Ali:Educated':18,
  'Daniyal:Easy Mother-in-Law':19,'Daniyal:Arguably Hot':20, 'Mohammed:Arguably Hot':21,
  'Raheem:Family Reputation':22,'Zayn:Citizenship':23,        'Ali:Family Reputation':24,
  'Abbas:Traditional':25,      'Hamza:Same Religion':26,      'Mustafa:Citizenship':27,
  'Zayn:Easy Mother-in-Law':28,'Daniyal:Family Reputation':29,'Mustafa:Easy Mother-in-Law':30,
  'Abbas:Same Religion':31,    'Mohammed:Good Job':32,        'Raheem:Easy Mother-in-Law':33,
  'Hamza:Citizenship':34,      'Mohammed:Settled Down':35,    'Daniyal:Traditional':36,
  'Abbas:Arguably Hot':37,     'Ali:Settled Down':38,         'Zayn:Settled Down':39,
  'Mohammed:Sense of Humor':40,'Daniyal:Sense of Humor':41,  'Hamza:Good Job':42,
  'Zayn:Family Reputation':43, 'Ali:Good Job':44,             'Raheem:Educated':45,
  'Zayn:Good Job':46,          'Hamza:Settled Down':47,       'Daniyal:Good Job':48,
  'Mustafa:Settled Down':49,   'Abbas:Easy Mother-in-Law':50, 'Mustafa:Family Reputation':51,
  'Mohammed:Same Religion':52, 'Ali:Same Religion':53,        'Raheem:Traditional':54,
  'Abbas:Citizenship':55,      'Zayn:Traditional':56,         'Raheem:Settled Down':57,
  'Raheem:Good Job':58,        'Abbas:Settled Down':59,       'Ali:Citizenship':60,
  'Hamza:Arguably Hot':61,     'Mustafa:Traditional':62,      'Hamza:Easy Mother-in-Law':63,
  'Mohammed:Educated':64,      'Mustafa:Sense of Humor':65,   'Raheem:Sense of Humor':66,
  'Mohammed:Citizenship':67,   'Daniyal:Settled Down':68,     'Mustafa:Same Religion':69,
  'Zayn:Sense of Humor':70,    'Ali:Arguably Hot':71,         'Raheem:Same Religion':72,
  'Mustafa:Arguably Hot':73,   'Mohammed:Traditional':74,     'Zayn:Same Religion':75,
  'Daniyal:Same Religion':76,  'Ali:Sense of Humor':77,       'Abbas:Educated':78,
  'Hamza:Family Reputation':79,'Mustafa:Good Job':80
};

// Result card pools by category
const RESULT_POOLS = {
  perfect: ['R2','R5','R11','R16'],
  gray:    ['R3','R6','R8','R10','R12','R15','R17','R18'],
  no:      ['R1','R4','R7','R9','R13','R14']
};

// Display using Bad / Okay / Great / Dream
const RESULT_DISPLAY = {
  R1:'Okay / Okay / Bad',      R2:'Great / Great / Dream',
  R3:'Great / Okay / Okay',    R4:'Bad / Bad / Bad',
  R5:'Great / Dream / Dream',  R6:'Great / Okay / Great',
  R7:'Okay / Okay / Bad',      R8:'Great / Okay / Great',
  R9:'Okay / Bad / Bad',       R10:'Okay / Great / Okay',
  R11:'Great / Dream / Dream', R12:'Okay / Okay / Great',
  R13:'Bad / Bad / Bad',       R14:'Okay / Bad / Bad',
  R15:'Okay / Okay / Great',   R16:'Great / Great / Dream',
  R17:'Great / Okay / Okay',   R18:'Okay / Great / Okay'
};

// Agenda lookups
const NO_DATES_AG = {
  Hamza:'A4',Mohammed:'A6',Ali:'A7',Mustafa:'A11',
  Raheem:'A12',Zayn:'A16',Abbas:'A19',Daniyal:'A20'
};
const THREE_DATES_AG = {
  Abbas:'A2',Daniyal:'A3',Ali:'A5',Hamza:'A8',
  Zayn:'A9',Mohammed:'A10',Raheem:'A14',Mustafa:'A15'
};
const TRAIT_AG = {
  'Citizenship':'A21',       'Good Job':'A22',
  'Arguably Hot':'A23',      'Same Religion':'A24',
  'Easy Mother-in-Law':'A25','Settled Down':'A26',
  'Educated':'A27',          'Family Reputation':'A28',
  'Sense of Humor':'A29',    'Traditional':'A30'
};
const AG_TITLES = {
  A1:"Use up all of Sara's Sabr", A2:'Exactly 3 dates with Abbas',
  A3:'Exactly 3 dates with Daniyal', A4:'No dates with Hamza',
  A5:'Exactly 3 dates with Ali',  A6:'No dates with Mohammed',
  A7:'No dates with Ali',         A8:'Exactly 3 dates with Hamza',
  A9:'Exactly 3 dates with Zayn', A10:'Exactly 3 dates with Mohammed',
  A11:'No dates with Mustafa',    A12:'No dates with Raheem',
  A13:'One date with all 8 suitors', A14:'Exactly 3 dates with Raheem',
  A15:'Exactly 3 dates with Mustafa',A16:'No dates with Zayn',
  A17:'At least 3 Okay dates',    A18:'Seedha Saadha Romantic',
  A19:'No dates with Abbas',      A20:'No dates with Daniyal',
  A21:'Sara marries a man with Citizenship',
  A22:'Sara marries a man with Good Job',
  A23:'Sara marries a man with Arguably Hot',
  A24:'Sara marries a man with Same Religion',
  A25:'Sara marries a man with Easy Mother-in-Law',
  A26:'Sara marries a man with Settled Down',
  A27:'Sara marries a man with Educated',
  A28:'Sara marries a man with Family Reputation',
  A29:'Sara marries a man with Sense of Humor',
  A30:'Sara marries a man with Traditional'
};

// ============================================================
// NARRATIVE PAGES
// {AGENDA_PULL_LIST} {PRIORITY_LIST} {RESULT_ASSIGNMENTS}
// {GOSSIP_LIST} {SABR_LIMIT} are injected dynamically.
// isLastSetup:true marks the page that gets 'Chalo, Let's Go'
// ============================================================
const NARRATIVE_PAGES = [
  {
    title: "Welcome to Rishta",
    paragraphs: [
      "Sara just finished grad school and is home for the summer until she starts her job. Which means if her family doesn't get her engaged to a good man now, they may never.",
      "Sara has three non-negotiable priorities for her husband. She thinks the most important thing is finding her perfect match.",
      "You are not Sara. You know better.",
      "You are the aunties, the khalaas, the bhabis, and the cousins who have gathered to ensure Sara marries the perfect match for the family.",
      "Over four rounds, Sara will go on arranged dates that you chaperone. You will share what you know about these eligible suitors to steer this process toward the outcome that serves your particular agenda. If your agenda succeeds, you win.",
      "At the end of the game, Sara gets engaged. Whether she is engaged to the right someone depends entirely on you.",
    ]
  },
  {
    title: "Become an Auntie",
    paragraphs: [
      "Choose your Auntie character and see how you are related to each other.",
      "Dad's Side: Dadi (paternal grandma), Chachi (Dadi's daughter), Faiji (married into the family)",
      "Mom's Side: Nani (maternal grandma), Ammi (mom), Khala (mom's sister), Mami (married into the family)",
      "Either: Cousin (choose your mom), Bhabhi (choose your mother-in-law), Auntie (you're not related, just nosy)",
      "Dadi must be played. All other characters are optional.",
    ]
  },
  {
    title: "Guide Sara",
    paragraphs: [
      "YOU know what makes a perfect match — not just best for Sara, but for the family.",
      "Pull these agenda cards face down and let each player choose one without looking:\n{AGENDA_PULL_LIST}",
      "Your Agenda Card is your motivation and win condition. You can look at it, but it MUST stay secret from everyone else.",
      "Agendas can be process-based: no dates with a certain suitor, exactly 3 dates with a certain suitor, at least 3 okay dates, use up Sara's patience, or one date with all 8 suitors.",
    ]
  },
  {
    title: "Remember Your Youth",
    paragraphs: [
      "Sara has three priorities for a husband. She thinks these traits make a perfect match.",
      "She entrusts her Dadi with this information. Dadi will reveal one priority of her choice at the start of Round 1. The other two stay secret until after the engagement.",
      "Dadi — in secret, draw these three priority cards and place them face down:\n{PRIORITY_LIST}",
    ]
  },
  {
    title: "Point Fingers",
    paragraphs: [
      "Though everyone has an agenda, it is unseemly to reveal your agenda. If you suspect someone is pushing their own agenda over Sara's wishes, accuse them.",
      "To accuse: name the Auntie and their specific agenda.",
      "If correct — they must give you their gossip cards. They cannot be chaperone or vote in the final engagement. They can still win.",
      "If incorrect — you must give them your gossip cards and the same penalty applies to you. Sara's Sabr Tracker also goes down by 1.",
    ]
  },
  {
    title: "Understand Modern Arranged Dating",
    paragraphs: [
      "Set Suitor Tokens on the board.",
      "Sara will go on dates chaperoned by her aunties across four rounds: three dates, three dates, two dates, and two dates. After her final date round, she will have her Engagement.",
      "All aunties will decide who she marries. There must be a majority vote. If there is a continued tie, the Round 3 Chaperone casts the deciding vote.",
    ]
  },
  {
    title: "Meet the Suitors",
    paragraphs: [
      "Place these result cards face down under each suitor's card, without looking at them:\n{RESULT_ASSIGNMENTS}",
      "There are eight eligible men in the community. Sara can date each man up to three times.",
      "Sara will share with her aunties how she felt about each date:\nBad Date: 0-1 of her priorities met\nOkay Date: 1-2 of her priorities met (uncertain)\nGreat Date: 2-3 of her priorities met (uncertain)\nDream Date: All 3 of her priorities met",
    ]
  },
  {
    title: "Test Sara's Patience",
    paragraphs: [
      "Set the Sabr Tracker Token.",
      "You are testing Sara's sabr (patience) through this process. She only has so much to spare.",
      "Her sabr drops when:\n  A Bad date on 1st date: -1\n  A Bad date on 2nd date: -2\n  A Bad date on 3rd date: -3\n  A false Agenda Accusation: -1",
      "When it hits zero ({SABR_LIMIT}), the person who triggered it shuffles the Suitor Tokens and randomly removes one. That suitor is eliminated. The tracker resets and can go off again.",
    ]
  },
  {
    title: "Gather Your Gossip",
    paragraphs: [
      "Deal these gossip cards between all Aunties, face down:\n{GOSSIP_LIST}",
      "YOU get to choose who Sara dates and why. Other aunties have given you helpful gossip about the suitors' red flags. Each card tells you what a suitor does NOT have.",
      "Keep your gossip secret for now. You will share it at the end of each date round and to petition to be chaperone.",
    ]
  },
  {
    title: "Chalo, Let's Go",
    isLastSetup: true,
    paragraphs: [
      "Dadi chaperones the first round. Reveal one of Sara's priorities. Then choose three men for her first three dates.",
      "All aunties can talk, share opinions, hint, and conjecture. You can be honest or misleading about your gossip cards to further your agenda. Dadi makes the final call for this round.",
      "A 5-minute timer per round is optional.",
      "After Dadi has made her choice — reveal the top row of each chosen suitor's result card. This is what Sara told you about the date.",
      "For any suitor who went on a date, publicly share one gossip card by reading it aloud. If you have no relevant cards, say so. Gossip is confirmed true once played.",
      "To petition to be the next chaperone, play at least one additional gossip card. The previous chaperone chooses the next. The same auntie can chaperone multiple times, but never two turns in a row.",
    ]
  },
];

// ============================================================
// CREDITS TEXT — edit freely. # = H1, ## = H2, blank = spacer
// ============================================================
const CREDITS_TEXT = `# RISHTA: AUNTIES KNOW BEST

## Game Design & Writing
Sana Alimohamed 

## Art Direction & Graphic Design
Divya Tak

## Playtesters
Devan Wardrop-Saxton
Ashish Noble
Maitreyi Nandhaumar
Alissa Kushner
Fatma Alhashimi
Prisha Jain
Beca Arens
B Wu
Nujum Islam
Janae Sylvester Oliver
Audrey Oh
Chris Toh
Eshaan Deshmukh
Astro Lee
Liyan Ibrahim
Caroline Sekar
Sahal Ali
Ashna Mali
Ray Wang
Yafira Martinez
Alanna Okun
Sylvia Ramirez
Shloka Mohanty
Ian Cox
Ryan Webber
Olivia Lee
Cathy Doss
Ranjani Ramakrishnan
Helen Lin
Siddhi Mandora
Sofia Pace
Phil Caridi
Alan
Patrick Warren
Noah Pivnik
Nikolai Kozak
Jasmine Nackash
Anika Bajpai
Justin Johnson
Ryan Rotella
Akhil Jalan
Vaishnavi
Sanjana
Sakina Alimohamed
Anjum Alimohamed
Zoeb Alimohamed
Sakib Alimohamed
Ibrahim Alimohamed
David Rios
Ali Santana
Sharon de la Cruz
Christina Tran
Sharleen Smith
Ellen Nickels
Nasif Rincon
Noah D’Orazio
Callie Page
Dean Issacharoff
Tanika Williams
Adrian Mandeville

## Inspiration
Mafia, Werewolf, Marrying Mr. Darcy, Clue, Mastermind

## Special Thanks
Risa Puno (of Unresolved Rage Game)
Rita Orlov
Peter Droste
Yannick Trapman-O’Brien
Jessica Creane
Erika Svanoe (of Marrying Mr. Darcy)
Shing Yin Kor (of a mending)
Mashi Zaman
Christina Kaputsos
David Bassuk
Neeti


Copyright \u00A9 Sana, 2026`;

// ============================================================
// APP STATE
// ============================================================
// screens: 'menu' | 'narrative' | 'dealer' | 'wins' | 'secrets' | 'credits'
let screen        = 'menu';
let playerCount   = 0;
let gameMode      = '';    // 'easy' | 'full'
let appMode       = '';    // 'narrative' | 'dealer'
let matrix        = null;
let narrativePage = 0;
let scrollY       = 0;
let maxScrollY    = 0;
let dragStartY    = 0;
let dragStartScroll = 0;
let buttons       = [];

let imgMenuBg, imgInnerBg, imgBtn;

// ============================================================
// p5.js LIFECYCLE
// ============================================================
function preload() {
  if (IMAGE_MENU_BG)  imgMenuBg  = loadImage("header.png");
  if (IMAGE_INNER_BG) imgInnerBg = loadImage(IMAGE_INNER_BG);
  if (IMAGE_BTN)      imgBtn     = loadImage(IMAGE_BTN);
  //fontRegular = loadFont('assets/Regular.ttf');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('Courier New');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  scrollY = 0;
}

function draw() {
  buttons = [];
  if      (screen === 'menu')      drawMenu();
  else if (screen === 'narrative') drawNarrative();
  else if (screen === 'dealer')    drawDealer();
  else if (screen === 'wins')      drawScrollScreen('Who Wins?',        buildWinsLines(),    'dealer');
  //else if (screen === 'secrets')   drawScrollScreen('Reveal All Secrets',buildSecretsLines(),'dealer');
  else if (screen === 'credits')   drawScrollScreen('Credits',          buildCreditsLines(), 'menu');
}

// ============================================================
// INPUT
// ============================================================
function mousePressed() { handleTap(mouseX, mouseY); }

function touchStarted() {
  if (touches.length > 0) {
    dragStartY      = touches[0].y;
    dragStartScroll = scrollY;
    handleTap(touches[0].x, touches[0].y);
  }
  return false;
}

function touchMoved() {
  if (touches.length > 0 && screen !== 'menu') {
    scrollY = constrain(dragStartScroll - (touches[0].y - dragStartY), 0, max(0, maxScrollY));
  }
  return false;
}

function mouseWheel(e) {
  if (screen !== 'menu') scrollY = constrain(scrollY + e.delta * 0.5, 0, max(0, maxScrollY));
  return false;
}

function handleTap(x, y) {
  for (let b of buttons) {
    if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { b.fn(); return; }
  }
}

// ============================================================
// DRAWING UTILITIES
// ============================================================
function drawBg(isMenu) {
  let img = isMenu ? imgMenuBg : imgInnerBg;
  if (img) { image(img, 0, 0, width, height); return; }
  background(color(isMenu ? C_MENU_BG : C_INNER_BG));
  noFill(); stroke(100, 40, 40, 30); strokeWeight(1);
  for (let i = 0; i < width;  i += 30) line(i, 0, i, height);
  for (let j = 0; j < height; j += 30) line(0, j, width, j);
}

function drawPanel(x, y, w, h) {
  fill(10, 0, 0, 210); noStroke(); rect(x, y, w, h, 12);
  stroke(color(C_DIVIDER)); strokeWeight(0.5); noFill(); rect(x, y, w, h, 12);
}

function drawBtn(x, y, w, h, label, fn, selected) {
  buttons.push({x, y, w, h, fn});
  if (imgBtn) {
    image(imgBtn, x, y, w, h);
  } else {
    fill(selected ? color(C_BTN_SEL) : color(C_BTN_PRI));
    noStroke(); rect(x, y, w, h, BTN_R);
    stroke(color(C_BTN_GOLD)); strokeWeight(1); noFill(); rect(x, y, w, h, BTN_R);
  }
  fill(C_BTN_TXT); noStroke();
  textAlign(CENTER, CENTER); textSize(SZ_BODY); textStyle(BOLD);
  text(label, x + w/2, y + h/2); textStyle(NORMAL);
}

function drawScrollBar(panelY, panelH) {
  if (maxScrollY <= 0) return;
  let prog = scrollY / maxScrollY;
  let ih   = max(20, map(panelH, 0, panelH + maxScrollY, panelH, 10));
  let iy   = panelY + prog * (panelH - ih);
  fill(C_BTN_GOLD); noStroke(); rect(width - PAD - 4, iy, 4, ih, 2);
}

// ============================================================
// MENU SCREEN
// ============================================================
function drawMenu() {
  drawBg(true);
  let cx = width/2;
  let panelX = PAD, panelW = width - PAD*2;

  // Title
  fill(C_HEADING); noStroke(); textAlign(CENTER, CENTER);
  textSize(SZ_TITLE); textStyle(BOLD); text('RISHTA', cx, height * 0.17); textStyle(NORMAL);
  textSize(SZ_H2); fill(C_BODY);
  text('Aunties Know Best', cx, height * 0.17 + 42);

  // Main panel
  let pY = height * 0.30;
  let pH = height * 0.70;
  drawPanel(panelX, pY, panelW, pH);

  let ix = panelX + PAD, iw = panelW - PAD*2;
  let cy = pY + PAD;

  // 1 — Player count
  fill(C_ACCENT); textSize(SZ_H2); textStyle(BOLD); textAlign(LEFT, TOP);
  text('How many players?', ix, cy); textStyle(NORMAL);
  cy += SZ_H2 + 10;

  let counts = [4,5,6,7,8,9,10];
  let cbw = (iw - 6*8) / 7;
  for (let i = 0; i < counts.length; i++) {
    let pc = counts[i];
    drawBtn(ix + i*(cbw+8), cy, cbw, 36, str(pc),
      () => { playerCount = pc; matrix = null; },
      playerCount === pc);
  }
  cy += 36 + 18;

  // 2 — Mode
  fill(C_ACCENT); textSize(SZ_H2); textStyle(BOLD); textAlign(LEFT, TOP);
  text('Which mode?', ix, cy); textStyle(NORMAL);
  cy += SZ_H2 + 10;

  let mbw = (iw - 12) / 2;
  drawBtn(ix,          cy, mbw, 36, 'Easy Auntie', () => { gameMode='easy'; matrix=null; }, gameMode==='easy');
  drawBtn(ix+mbw+12,   cy, mbw, 36, 'Old Auntie',  () => { gameMode='full'; matrix=null; }, gameMode==='full');
  cy += 36 + 18;

  // 3 — App mode
  fill(C_ACCENT); textSize(SZ_H2); textStyle(BOLD); textAlign(LEFT, TOP);
  text('How do you want to play?', ix, cy); textStyle(NORMAL);
  cy += SZ_H2 + 10;

  drawBtn(ix,        cy, mbw, 36, 'Narrative Mode', () => { appMode='narrative'; matrix=null; }, appMode==='narrative');
  drawBtn(ix+mbw+12, cy, mbw, 36, "Dealer's Mode",  () => { appMode='dealer';    matrix=null; }, appMode==='dealer');
  cy += 36 + 18;

  // Start button — only active when all three chosen
  let canStart = playerCount > 0 && gameMode !== '' && appMode !== '';
  fill(canStart ? color(C_BTN_PRI) : color(C_BTN_SEL));
  noStroke(); rect(ix, cy, iw, BTN_H, BTN_R);
  stroke(color(C_BTN_GOLD)); strokeWeight(1); noFill(); rect(ix, cy, iw, BTN_H, BTN_R);
  fill(canStart ? C_BTN_TXT : C_DIM); noStroke();
  textAlign(CENTER, CENTER); textSize(SZ_BODY); textStyle(BOLD);
  text("Let's Go", ix + iw/2, cy + BTN_H/2); textStyle(NORMAL);
  if (canStart) {
    buttons.push({x:ix, y:cy, w:iw, h:BTN_H, fn: () => {
      matrix = generateMatrix(playerCount, gameMode);
      narrativePage = 0; scrollY = 0;
      screen = appMode === 'narrative' ? 'narrative' : 'dealer';
    }});
  }
  cy += BTN_H + 14;

  // Small buttons
  let sbw = (iw - 12) / 2;
  drawBtn(ix,        cy, sbw, 36, 'Credits',         () => { goTo('credits'); });
  drawBtn(ix+sbw+12, cy, sbw, 36, 'Video Tutorial',  () => { window.open(VIDEO_URL, '_blank'); });

  // Footer
  fill(C_DIM); textSize(SZ_SMALL); textAlign(CENTER, BOTTOM);
  text('Copyright \u00A9 Sana, 2026', cx, height - 10);
}

// ============================================================
// NARRATIVE SCREEN
// ============================================================
function drawNarrative() {
  drawBg(false);
  if (!matrix) { goTo('menu'); return; }

  let pages   = NARRATIVE_PAGES;
  let page    = pages[narrativePage];
  let isLast  = page.isLastSetup === true;
  let isFirst = narrativePage === 0;

  let panelX = PAD, panelW = width - PAD*2;
  let panelY = 12,  panelH = height - BTN_H - 50;
  drawPanel(panelX, panelY, panelW, panelH);

  let tx = panelX + PAD, tw = panelW - PAD*2;
  let lines  = buildNarrativeLines(page);
  let totalH = 0;
  for (let ln of lines) totalH += lineH(ln, tw);
  maxScrollY = max(0, totalH - panelH + PAD*2);

  let cy = panelY + PAD - scrollY;
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(panelX, panelY, panelW, panelH);
  drawingContext.clip();
  for (let ln of lines) { drawLn(ln, tx, tw, cy); cy += lineH(ln, tw); }
  drawingContext.restore();
  drawScrollBar(panelY, panelH);

  // Page indicator
  fill(C_DIM); textSize(SZ_SMALL); textAlign(CENTER, TOP); noStroke();
  text((narrativePage+1) + ' / ' + pages.length, width/2, height - BTN_H - 34);

  // Bottom buttons
  let bw = panelW;
  let nextLabel = isLast ? "START A NEW GAME" : 'Boulo, Say More';

  if (!isFirst) {
    bw = (panelW - 10) / 2;
    drawBtn(panelX,      height-BTN_H-16, bw, BTN_H, 'Back', () => { narrativePage--; scrollY=0; });
    drawBtn(panelX+bw+10,height-BTN_H-16, bw, BTN_H, nextLabel, () => {
      if (!isLast) { narrativePage++; scrollY=0; }
      else goTo('menu');
    });
  } else {
    drawBtn(panelX, height-BTN_H-16, bw, BTN_H, nextLabel, () => {
      if (!isLast) { narrativePage++; scrollY=0; }
      else goTo('menu');
    });
  }
}

function buildNarrativeLines(page) {
  let out = [];
  out.push(L('h1', page.title, C_HEADING));
  out.push(L('divider'));
  out.push(L('spacer'));
  for (let para of page.paragraphs) {
    let injected = injectMatrix(para);
    let parts = injected.split('\n');
    for (let part of parts) {
      if (part.trim() === '') { out.push(L('spacer')); continue; }
      out.push(L('body', part, C_BODY));
    }
    out.push(L('spacer'));
  }
  return out;
}

function injectMatrix(text) {
  if (!matrix) return text;
  let m = matrix;
if (text.includes('{AGENDA_PULL_LIST}')) {
  let list = m.agendaPull
    .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))
    .join('\n');

  text = text.replace('{AGENDA_PULL_LIST}', list);
}
  if (text.includes('{PRIORITY_LIST}')) {
    text = text.replace('{PRIORITY_LIST}', m.priorities.join(', '));
  }
  if (text.includes('{RESULT_ASSIGNMENTS}')) {
    let list = SUITORS.map(s =>
      s + ': Card ' + m.resultAssignments[s]).join('\n');
    text = text.replace('{RESULT_ASSIGNMENTS}', list);
  }
  if (text.includes('{GOSSIP_LIST}')) {
    text = text.replace('{GOSSIP_LIST}', m.gossipCards.join(', '));
  }
  if (text.includes('{SABR_LIMIT}')) {
    let lim = playerCount <= 6 ? '3 for 4-6 players' : '4 for 7+ players';
    text = text.replace('{SABR_LIMIT}', lim);
  }
  return text;
}

// ============================================================
// DEALER SCREEN
// ============================================================
function drawDealer() {
  drawBg(false);
  if (!matrix) { goTo('menu'); return; }

  let panelX = PAD, panelW = width - PAD*2;
  let contentY = 12;
  let contentH = height - BTN_H*2 - 60;
  drawPanel(panelX, contentY, panelW, contentH);

  let tx = panelX + PAD, tw = panelW - PAD*2;
  let lines  = buildDealerLines();
  let totalH = 0;
  for (let ln of lines) totalH += lineH(ln, tw);
  maxScrollY = max(0, totalH - contentH + PAD*2);

  let cy = contentY + PAD - scrollY;
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(panelX, contentY, panelW, contentH);
  drawingContext.clip();
  for (let ln of lines) { drawLn(ln, tx, tw, cy); cy += lineH(ln, tw); }
  drawingContext.restore();
  drawScrollBar(contentY, contentH);

  // Bottom buttons
  let btnY  = height - BTN_H*2 - 36;
  let btnY2 = height - BTN_H - 16;
  let halfW = (panelW - 10) / 2;

  drawBtn(panelX, btnY, panelW, BTN_H, 'Regenerate',
    () => { matrix = generateMatrix(playerCount, gameMode); scrollY = 0; });

  if (gameMode === 'full') {
    drawBtn(panelX,          btnY2, halfW, BTN_H, 'Who Wins?',       () => { goTo('wins'); });
    drawBtn(panelX+halfW+10, btnY2, halfW, BTN_H, 'Reveal Secrets',  () => { goTo('secrets'); });
  } else {
    drawBtn(panelX, btnY2, panelW, BTN_H, 'Return to Menu', () => { goTo('menu'); });
  }
}

function buildDealerLines() {
  let m = matrix, out = [];

  out.push(L('h1', "Dealer's Setup", C_HEADING));
  out.push(L('divider'));
  out.push(L('spacer'));

  // Priorities — public, Dadi sees all three
  out.push(L('h2', 'Sara\'s Priorities — Dadi sees all three', C_ACCENT));
  out.push(L('body', m.priorities.join('  |  ')));
  out.push(L('spacer'));

  // Gossip — numbers only
  out.push(L('h2', 'Gossip Cards — deal face down', C_ACCENT));
  out.push(L('body', 'Pull: ' + m.gossipCards.join(', ')));
  out.push(L('body',
    'Total: ' + m.gossipCards.length + ' cards  |  ' +
    floor(m.gossipCards.length / playerCount) + '-' +
    ceil(m.gossipCards.length  / playerCount) + ' per player'));
  out.push(L('spacer'));

  // Result cards — numbers only, anonymous
  out.push(L('h2', 'Result Cards — place face down under each suitor', C_ACCENT));
  for (let s of SUITORS) {
    out.push(L('body', s + ':  Card ' + m.resultAssignments[s]));
  }
  out.push(L('spacer'));

  // Agenda cards — numbers only, anonymous
  out.push(L('h2', 'Agenda Cards — players each choose one', C_ACCENT));
  out.push(L('body', 'Pull cards: ' + m.agendaPull.join(', ')));
  out.push(L('spacer'));

  // Sabr limit
  out.push(L('h2', 'Sabr Tracker Limit', C_ACCENT));
  out.push(L('body', (playerCount <= 6 ? '3' : '4') + ' for ' + playerCount + ' players'));

  return out;
}

// ============================================================
// WHO WINS LINES
// ============================================================
function buildWinsLines() {
  if (!matrix) return [];
  let m = matrix, out = [];

  out.push(L('h1', 'Who Wins?', C_HEADING));
  out.push(L('divider'));
  out.push(L('body', 'Outcome agendas — checked after the engagement round vote.'));
  out.push(L('spacer'));

  for (let s of SUITORS) {
    let wins = m.scoreboard[s];
    out.push(L('h2', 'If Sara marries ' + s, C_ACCENT));
    if (!wins || wins.length === 0) {
      out.push(L('body', 'No outcome agendas win', '#AA8888'));
    } else {
      for (let w of wins) out.push(L('body', '  ' + w));
    }
    out.push(L('spacer'));
  }

  out.push(L('divider'));
  out.push(L('h2', 'Depends — Process Agendas', C_ACCENT));
  out.push(L('body', 'Settled before the engagement round vote:'));
  for (let d of m.dependsAgendas) out.push(L('body', '  ' + d));

  return out;
}

// ============================================================
// REVEAL ALL SECRETS LINES
// ============================================================
function buildSecretsLines() {
  if (!matrix) return [];
  let m = matrix, out = [];

  out.push(L('h1', 'All Secrets Revealed', C_HEADING));
  out.push(L('divider'));
  out.push(L('h2', "Sara's Priorities", C_ACCENT));
  out.push(L('body', m.priorities.join('  |  ')));
  out.push(L('spacer'));

  for (let s of SUITORS) {
    let sd  = m.suitorData[s];
    let col = sd.category==='perfect' ? '#E8C84A'
            : sd.category==='gray'    ? '#C8C8C8'
            :                           '#C06060';
    out.push(L('h2', s + ' — ' + sd.category.toUpperCase(), col));
    out.push(L('body', 'YES:  ' + sd.yes.join(', ')));
    out.push(L('body', 'NO:   ' + sd.no.join(', '), '#C09090'));
    out.push(L('spacer'));
  }
  return out;
}

// ============================================================
// CREDITS LINES
// ============================================================
function buildCreditsLines() {
  let out = [];
  for (let raw of CREDITS_TEXT.split('\n')) {
    if      (raw.startsWith('# '))  out.push(L('h1',  raw.slice(2),  C_HEADING));
    else if (raw.startsWith('## ')) out.push(L('h2',  raw.slice(3),  C_ACCENT));
    else if (raw.trim() === '')     out.push(L('spacer'));
    else                            out.push(L('body', raw,          C_BODY));
  }
  return out;
}

// ============================================================
// GENERIC SCROLLABLE SCREEN
// backTo: 'menu' | 'dealer'
// ============================================================
function drawScrollScreen(title, lines, backTo) {
  drawBg(false);
  let panelX = PAD, panelW = width - PAD*2;
  let panelY = 12,  panelH = height - BTN_H - 48;
  drawPanel(panelX, panelY, panelW, panelH);

  let tx = panelX + PAD, tw = panelW - PAD*2;
  let totalH = 0;
  for (let ln of lines) totalH += lineH(ln, tw);
  maxScrollY = max(0, totalH - panelH + PAD*2);

  let cy = panelY + PAD - scrollY;
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(panelX, panelY, panelW, panelH);
  drawingContext.clip();
  for (let ln of lines) { drawLn(ln, tx, tw, cy); cy += lineH(ln, tw); }
  drawingContext.restore();
  drawScrollBar(panelY, panelH);

  let label = backTo === 'dealer' ? 'Back to Setup' : 'Return to Menu';
  drawBtn(panelX, height-BTN_H-16, panelW, BTN_H, label, () => { goTo(backTo); });
}

// ============================================================
// LINE SYSTEM
// ============================================================
function L(type, text, col) {
  return {type, text: text || '', color: col || C_BODY};
}

function lineH(ln, tw) {
  if (ln.type === 'spacer')  return LH_BODY * 0.6;
  if (ln.type === 'divider') return 14;
  if (ln.type === 'h1')      return SZ_H1 + 10;
  if (ln.type === 'h2')      return SZ_H2 + 8;
  textSize(SZ_BODY);
  return wrapText(ln.text, tw).length * LH_BODY;
}

function drawLn(ln, tx, tw, y) {
  if (ln.type === 'spacer') return;
  if (ln.type === 'divider') {
    stroke(C_DIVIDER); strokeWeight(0.5);
    line(tx, y+6, tx+tw, y+6); noStroke(); return;
  }
  noStroke(); textAlign(LEFT, TOP); fill(ln.color || C_BODY);
  if (ln.type === 'h1') {
    textSize(SZ_H1); textStyle(BOLD); text(ln.text, tx, y); textStyle(NORMAL); return;
  }
  if (ln.type === 'h2') {
    textSize(SZ_H2); textStyle(BOLD); text(ln.text, tx, y); textStyle(NORMAL); return;
  }
  textSize(SZ_BODY); textStyle(NORMAL);
  let wrapped = wrapText(ln.text, tw);
  for (let i = 0; i < wrapped.length; i++) text(wrapped[i], tx, y + i*LH_BODY);
}

function wrapText(str, maxW) {
  textSize(SZ_BODY);
  let words = str.split(' '), lines = [], cur = '';
  for (let w of words) {
    let test = cur ? cur + ' ' + w : w;
    if (textWidth(test) > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

// ============================================================
// NAVIGATION
// ============================================================
function goTo(s) { screen = s; scrollY = 0; }

// ============================================================
// MATRIX GENERATION
// ============================================================
function generateMatrix(pc, mode) {
  let tp = pc <= 6 ? [...TRAITS_7] : pc <= 8 ? [...TRAITS_8] : [...TRAITS_910];

  for (let attempt = 0; attempt < 500; attempt++) {
    // Option A/B/C
    let opts = ['A','B','C'];
    let opt  = opts[floor(random(3))];
    let cnt  = opt==='A' ? {p:2,g:3,n:3} : opt==='B' ? {p:3,g:2,n:3} : {p:3,g:3,n:2};

    // Assign categories
    let shuffled = shuffle([...SUITORS]);
    let cats = {};
    let idx = 0;
    for (let i=0; i<cnt.p; i++) cats[shuffled[idx++]] = 'perfect';
    for (let i=0; i<cnt.g; i++) cats[shuffled[idx++]] = 'gray';
    for (let i=0; i<cnt.n; i++) cats[shuffled[idx++]] = 'no';

    // Pick priorities
    let shuffTp = shuffle([...tp]);
    let prios   = shuffTp.slice(0, 3);
    let nonP    = shuffTp.slice(3);

    // Assign YES traits
    let sd = {}, usedSets = new Set(), valid = true;

    for (let s of SUITORS) {
      let cat = cats[s], yes = [];
      if (cat === 'perfect') {
        yes = [...prios, shuffle([...nonP])[0]];
      } else if (cat === 'gray') {
        yes = [...shuffle([...prios]).slice(0,2), ...shuffle([...nonP]).slice(0,2)];
      } else {
        let useOne = random() < 0.5 && nonP.length >= 3;
        if (useOne) {
          yes = [shuffle([...prios])[0], ...shuffle([...nonP]).slice(0,3)];
        } else {
          if (nonP.length < 4) { valid = false; break; }
          yes = shuffle([...nonP]).slice(0, 4);
        }
      }
      let key = [...yes].sort().join('|');
      if (usedSets.has(key)) { valid = false; break; }
      usedSets.add(key);
      sd[s] = {category: cat, yes, no: tp.filter(t => !yes.includes(t))};
    }
    if (!valid) continue;

    // Assign result cards
    let pools = {
      perfect: shuffle([...RESULT_POOLS.perfect]),
      gray:    shuffle([...RESULT_POOLS.gray]),
      no:      shuffle([...RESULT_POOLS.no])
    };
    let ra = {}, rv = true;
    for (let s of SUITORS) {
      let c = sd[s].category;
      if (!pools[c].length) { rv = false; break; }
      ra[s] = pools[c].pop();
    }
    if (!rv) continue;

    // Gossip cards
    let gossipCards = [];
    for (let s of SUITORS) {
      for (let t of sd[s].no) {
        let n = GOSSIP_LOOKUP[s + ':' + t];
        if (n) gossipCards.push(n);
      }
    }
    gossipCards.sort((a,b) => a-b);

    // Agenda pull and scoreboard
    let agendaPull = buildAgendaPull(pc, mode, sd, prios);
    let {scoreboard, dependsAgendas} = buildWinScoreboard(sd, agendaPull);

    return {priorities: prios, suitorData: sd, resultAssignments: ra,
            gossipCards, agendaPull, scoreboard, dependsAgendas};
  }
  return null;
}

function buildAgendaPull(pc, mode, sd, prios) {
  let ap   = ['A17', 'A18', 'A1'];  // always: at least 3 okay, seedha saadha, sabr
  let used = new Set(ap);

  if (pc >= 7) { ap.push('A13'); used.add('A13'); }  // one date all 8, 7+ only

  let perfects = SUITORS.filter(s => sd[s].category === 'perfect');
  let grays    = SUITORS.filter(s => sd[s].category === 'gray');
  let nos      = SUITORS.filter(s => sd[s].category === 'no');

  // Old Auntie: add trait agenda for each perfect's 4th non-priority trait
  if (mode === 'full') {
    for (let p of perfects) {
      let fourth = sd[p].yes.find(t => !prios.includes(t));
      if (fourth) {
        let at = TRAIT_AG[fourth];
        if (at && !used.has(at)) { ap.push(at); used.add(at); }
      }
    }
  }

  // First No dates agenda — gray or no suitor
  for (let s of shuffle([...grays, ...nos])) {
    let ag = NO_DATES_AG[s];
    if (ag && !used.has(ag)) { ap.push(ag); used.add(ag); break; }
  }

  // First Exactly 3 dates — gray or perfect suitor
  for (let s of shuffle([...grays, ...perfects])) {
    let ag = THREE_DATES_AG[s];
    if (ag && !used.has(ag)) { ap.push(ag); used.add(ag); break; }
  }

  // Fill to target size
  let target = pc<=6 ? 7 : pc<=8 ? 9 : pc<=9 ? 11 : 12;
  let ni = shuffle([...grays, ...nos]);
  let ti = shuffle([...grays, ...perfects]);
  let nii = 0, tii = 0, addN = true;

  while (ap.length < target && (nii < ni.length || tii < ti.length)) {
    if (addN) {
      while (nii < ni.length) {
        let ag = NO_DATES_AG[ni[nii++]];
        if (ag && !used.has(ag)) { ap.push(ag); used.add(ag); break; }
      }
    } else {
      while (tii < ti.length) {
        let ag = THREE_DATES_AG[ti[tii++]];
        if (ag && !used.has(ag)) { ap.push(ag); used.add(ag); break; }
      }
    }
    addN = !addN;
  }

  return ap;
}

function buildWinScoreboard(sd, ap) {
  let depSet = new Set(), dependsAgendas = [];
  for (let a of ap) {
    let t = AG_TITLES[a] || '';
    if (t.startsWith('Exactly')    || t.startsWith('No dates') ||
        t.startsWith('At least')   || t.startsWith('One date') ||
        t.startsWith('Use up')     || t === 'Seedha Saadha Romantic') {
      if (!depSet.has(a)) { depSet.add(a); dependsAgendas.push(a + ':  ' + t); }
    }
  }
  let scoreboard = {};
  for (let s of SUITORS) {
    let wins = [];
    for (let a of ap) {
      if (depSet.has(a)) continue;
      let t = AG_TITLES[a] || '';
      for (let trait of sd[s].yes) {
        if (t === 'Sara marries a man with ' + trait) { wins.push(a + ':  ' + t); break; }
      }
    }
    scoreboard[s] = wins;
  }
  return {scoreboard, dependsAgendas};
}
