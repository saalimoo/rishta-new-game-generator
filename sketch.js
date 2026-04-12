// ============================================================
// RISHTA: AUNTIES KNOW BEST
// p5.js Sketch — Dealer Mode App
// Copyright © Sana, 2026
// ============================================================

const GAME_URL = 'https://herecomesthesana.itch.io/rishta';

// ============================================================
// COLORS
// ============================================================
const C_BG       = '#25628b'; // dark blue — main background
const C_HEADING  = '#d5eaf7'; // light blue — headings
const C_ACCENT   = '#e787b2'; // light pink — second accent
const C_BODY     = '#d5eaf7'; // light blue — body text
const C_DIM      = '#7aafc9'; // muted blue — inactive text
const C_DIVIDER  = '#e787b2'; // pink — dividers
const C_PANEL    = '#1a4a6b'; // darker blue — panel background
const C_BTN_PRI  = '#d5eaf7'; // light blue — primary button
const C_BTN_SEL  = '#1a4a6b'; // dark — selected/inactive button
const C_BTN_TXT  = '#25628b'; // dark blue — button text
const C_BTN_BRD  = '#94ecdd'; // light green — button border

// ============================================================
// SIZES & LAYOUT
// ============================================================
const SZ_TITLE = 52;
const SZ_H1    = 28;
const SZ_H2    = 18;
const SZ_BODY  = 15;
const SZ_SMALL = 12;
const PAD      = 20;
const BTN_H    = 48;
const BTN_R    = 8;
const LH_BODY  = 22;

// ============================================================
// GAME DATA
// ============================================================
const SUITORS = ['Zayn','Mohammed','Daniyal','Hamza','Raheem','Mustafa','Abbas','Ali'];

const TRAITS_7   = ['Family Reputation','Same Religion','Citizenship',
                    'Easy Mother-in-Law','Settled Down','Arguably Hot','Good Job'];
const TRAITS_8   = [...TRAITS_7,'Educated'];
const TRAITS_910 = [...TRAITS_8,'Traditional','Sense of Humor'];

const GOSSIP_LOOKUP = {
  'Zayn:Arguably Hot':1,        'Daniyal:Educated':2,          'Abbas:Sense of Humor':3,
  'Ali:Easy Mother-in-Law':4,   'Mohammed:Family Reputation':5, 'Hamza:Traditional':6,
  'Daniyal:Citizenship':7,      'Hamza:Educated':8,             'Raheem:Arguably Hot':9,
  'Ali:Traditional':10,         'Hamza:Sense of Humor':11,      'Abbas:Family Reputation':12,
  'Zayn:Educated':13,           'Mustafa:Educated':14,          'Mohammed:Easy Mother-in-Law':15,
  'Abbas:Good Job':16,          'Raheem:Citizenship':17,        'Ali:Educated':18,
  'Daniyal:Easy Mother-in-Law':19,'Daniyal:Arguably Hot':20,   'Mohammed:Arguably Hot':21,
  'Raheem:Family Reputation':22,'Zayn:Citizenship':23,          'Ali:Family Reputation':24,
  'Abbas:Traditional':25,       'Hamza:Same Religion':26,       'Mustafa:Citizenship':27,
  'Zayn:Easy Mother-in-Law':28,'Daniyal:Family Reputation':29, 'Mustafa:Easy Mother-in-Law':30,
  'Abbas:Same Religion':31,     'Mohammed:Good Job':32,         'Raheem:Easy Mother-in-Law':33,
  'Hamza:Citizenship':34,       'Mohammed:Settled Down':35,     'Daniyal:Traditional':36,
  'Abbas:Arguably Hot':37,      'Ali:Settled Down':38,          'Zayn:Settled Down':39,
  'Mohammed:Sense of Humor':40,'Daniyal:Sense of Humor':41,    'Hamza:Good Job':42,
  'Zayn:Family Reputation':43,  'Ali:Good Job':44,              'Raheem:Educated':45,
  'Zayn:Good Job':46,           'Hamza:Settled Down':47,        'Daniyal:Good Job':48,
  'Mustafa:Settled Down':49,    'Abbas:Easy Mother-in-Law':50,  'Mustafa:Family Reputation':51,
  'Mohammed:Same Religion':52,  'Ali:Same Religion':53,         'Raheem:Traditional':54,
  'Abbas:Citizenship':55,       'Zayn:Traditional':56,          'Raheem:Settled Down':57,
  'Raheem:Good Job':58,         'Abbas:Settled Down':59,        'Ali:Citizenship':60,
  'Hamza:Arguably Hot':61,      'Mustafa:Traditional':62,       'Hamza:Easy Mother-in-Law':63,
  'Mohammed:Educated':64,       'Mustafa:Sense of Humor':65,    'Raheem:Sense of Humor':66,
  'Mohammed:Citizenship':67,    'Daniyal:Settled Down':68,      'Mustafa:Same Religion':69,
  'Zayn:Sense of Humor':70,     'Ali:Arguably Hot':71,          'Raheem:Same Religion':72,
  'Mustafa:Arguably Hot':73,    'Mohammed:Traditional':74,      'Zayn:Same Religion':75,
  'Daniyal:Same Religion':76,   'Ali:Sense of Humor':77,        'Abbas:Educated':78,
  'Hamza:Family Reputation':79,'Mustafa:Good Job':80
};

const RESULT_POOLS = {
  perfect: ['R2','R5','R11','R16'],
  gray:    ['R3','R6','R8','R10','R12','R15','R17','R18'],
  no:      ['R1','R4','R7','R9','R13','R14']
};

const RESULT_DISPLAY = {
  R1:'Okay / Okay / Bad',       R2:'Great / Great / Dream',
  R3:'Great / Okay / Okay',     R4:'Bad / Bad / Bad',
  R5:'Great / Dream / Dream',   R6:'Great / Okay / Great',
  R7:'Okay / Okay / Bad',       R8:'Great / Okay / Great',
  R9:'Okay / Bad / Bad',        R10:'Okay / Great / Okay',
  R11:'Great / Dream / Dream',  R12:'Okay / Okay / Great',
  R13:'Bad / Bad / Bad',        R14:'Okay / Bad / Bad',
  R15:'Okay / Okay / Great',    R16:'Great / Great / Dream',
  R17:'Great / Okay / Okay',    R18:'Okay / Great / Okay'
};

const NO_DATES_AG = {
  Hamza:'A4', Mohammed:'A6', Ali:'A7',     Mustafa:'A11',
  Raheem:'A12',Zayn:'A16',  Abbas:'A19',  Daniyal:'A20'
};
const THREE_DATES_AG = {
  Abbas:'A2',  Daniyal:'A3', Ali:'A5',    Hamza:'A8',
  Zayn:'A9',   Mohammed:'A10',Raheem:'A14',Mustafa:'A15'
};
const TRAIT_AG = {
  'Citizenship':'A21',        'Good Job':'A22',
  'Arguably Hot':'A23',       'Same Religion':'A24',
  'Easy Mother-in-Law':'A25', 'Settled Down':'A26',
  'Educated':'A27',           'Family Reputation':'A28',
  'Sense of Humor':'A29',     'Traditional':'A30'
};
const AG_TITLES = {
  A1:"Use up all of Sara's Sabr",   A2:'Exactly 3 dates with Abbas',
  A3:'Exactly 3 dates with Daniyal',A4:'No dates with Hamza',
  A5:'Exactly 3 dates with Ali',    A6:'No dates with Mohammed',
  A7:'No dates with Ali',           A8:'Exactly 3 dates with Hamza',
  A9:'Exactly 3 dates with Zayn',   A10:'Exactly 3 dates with Mohammed',
  A11:'No dates with Mustafa',      A12:'No dates with Raheem',
  A13:'One date with all 8 suitors',A14:'Exactly 3 dates with Raheem',
  A15:'Exactly 3 dates with Mustafa',A16:'No dates with Zayn',
  A17:'At least 3 Okay dates',      A18:'Seedha Saadha Romantic',
  A19:'No dates with Abbas',        A20:'No dates with Daniyal',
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
// CREDITS TEXT — # = H1, ## = H2, blank line = spacer
// ============================================================
const CREDITS_TEXT = `# RISHTA: AUNTIES KNOW BEST

## Game Design & Writing
Sana Alimohamed

## Art Direction & Graphic Design
Divya Tak

## Playtesters
Devan Wardrop-Saxton, Ashish Noble, Maitreyi Nandhaumar, Alissa Kushner,
Fatma Alhashimi, Prisha Jain, Beca Arens, B Wu, Nujum Islam,
Janae Sylvester Oliver, Audrey Oh, Chris Toh, Eshaan Deshmukh,
Astro Lee, Liyan Ibrahim, Caroline Sekar, Sahal Ali, Ashna Mali,
Ray Wang, Yafira Martinez, Alanna Okun, Sylvia Ramirez,
Shloka Mohanty, Ian Cox, Ryan Webber, Olivia Lee, Cathy Doss,
Ranjani Ramakrishnan, Helen Lin, Siddhi Mandora, Sofia Pace,
Phil Caridi, Alan, Patrick Warren, Noah Pivnik, Nikolai Kozak,
Jasmine Nackash, Anika Bajpai, Justin Johnson, Ryan Rotella,
Akhil Jalan, Vaishnavi, Sanjana, Sakina Alimohamed,
Anjum Alimohamed, Zoeb Alimohamed, Sakib Alimohamed,
Ibrahim Alimohamed, David Rios, Ali Santana, Sharon de la Cruz,
Christina Tran, Sharleen Smith, Ellen Nickels, Nasif Rincon,
Noah D'Orazio, Callie Page, Dean Issacharoff,
Tanika Williams, Adrian Mandeville

## Inspiration
Mafia, Werewolf, Marrying Mr. Darcy, Clue, Mastermind

## Special Thanks
Risa Puno, Rita Orlov, Peter Droste, Yannick Trapman-O'Brien,
Jessica Creane, Erika Svanoe, Shing Yin Kor, Mashi Zaman,
Christina Kaputsos, David Bassuk, Neeti

Copyright \u00A9 Sana, 2026`;

// ============================================================
// APP STATE
// screens: 'menu' | 'dealer' | 'wins' | 'credits'
// ============================================================
let screen      = 'menu';
let playerCount = 0;
let gameMode    = '';
let matrix      = null;
let scrollY     = 0;
let maxScrollY  = 0;
let dragStartY  = 0;
let dragStartScroll = 0;
let buttons     = [];

// ============================================================
// p5.js LIFECYCLE
// ============================================================
function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('Arial');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  scrollY = 0;
}

function draw() {
  buttons = [];
  background(color(C_BG));
  if      (screen === 'menu')    drawMenu();
  else if (screen === 'dealer')  drawDealer();
  else if (screen === 'wins')    drawScrollScreen('Who Wins?',  buildWinsLines(),    'dealer');
  else if (screen === 'credits') drawScrollScreen('Credits',   buildCreditsLines(), 'menu');
}

// ============================================================
// INPUT
// ============================================================
function mousePressed()  { handleTap(mouseX, mouseY); }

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
function drawPanel(x, y, w, h) {
  fill(color(C_PANEL)); noStroke(); rect(x, y, w, h, 10);
  stroke(color(C_BTN_BRD)); strokeWeight(0.5); noFill(); rect(x, y, w, h, 10);
}

function drawBtn(x, y, w, h, label, fn, selected) {
  buttons.push({x, y, w, h, fn});
  fill(selected ? color(C_BTN_SEL) : color(C_BTN_PRI));
  noStroke(); rect(x, y, w, h, BTN_R);
  stroke(color(C_BTN_BRD)); strokeWeight(1); noFill(); rect(x, y, w, h, BTN_R);
  fill(selected ? color(C_DIM) : color(C_BTN_TXT));
  noStroke(); textAlign(CENTER, CENTER);
  textSize(SZ_SMALL); textStyle(BOLD);
  text(label, x + w/2, y + h/2);
  textStyle(NORMAL);
}

function drawScrollBar(panelY, panelH) {
  if (maxScrollY <= 0) return;
  let prog = scrollY / maxScrollY;
  let ih   = max(20, map(panelH, 0, panelH + maxScrollY, panelH, 10));
  let iy   = panelY + prog * (panelH - ih);
  fill(color(C_BTN_BRD)); noStroke(); rect(width - PAD - 4, iy, 4, ih, 2);
}

// ============================================================
// MENU SCREEN
// ============================================================
function drawMenu() {
  let cx = width / 2;
  let panelX = PAD, panelW = width - PAD * 2;

  // Title block
  fill(color(C_HEADING)); noStroke();
  textAlign(CENTER, CENTER); textSize(SZ_TITLE); textStyle(BOLD);
  text('RISHTA', cx, height * 0.13); textStyle(NORMAL);
  textSize(SZ_H2); fill(color(C_ACCENT));
  text('Aunties Know Best', cx, height * 0.13 + 52);

  // Main panel
  let pY = height * 0.27;
  let pH = height * 0.65;
  drawPanel(panelX, pY, panelW, pH);

  let ix = panelX + PAD, iw = panelW - PAD * 2;
  let cy = pY + PAD;

  // Player count
  fill(color(C_HEADING)); textSize(SZ_H2); textStyle(BOLD); textAlign(LEFT, TOP);
  text('How many players?', ix, cy); textStyle(NORMAL);
  cy += SZ_H2 + 10;

  let counts = [4,5,6,7,8,9,10];
  let cbw    = (iw - 6 * 8) / 7;
  for (let i = 0; i < counts.length; i++) {
    drawBtn(ix + i * (cbw + 8), cy, cbw, 36, str(counts[i]),
      () => { playerCount = counts[i]; matrix = null; },
      playerCount === counts[i]);
  }
  cy += 36 + 16;

  // Mode
  fill(color(C_HEADING)); textSize(SZ_H2); textStyle(BOLD); textAlign(LEFT, TOP);
  text('Which mode?', ix, cy); textStyle(NORMAL);
  cy += SZ_H2 + 10;

  let mbw = (iw - 12) / 2;
  drawBtn(ix,          cy, mbw, 36, 'Easy Auntie', () => { gameMode='easy'; matrix=null; }, gameMode==='easy');
  drawBtn(ix + mbw + 12, cy, mbw, 36, 'Old Auntie',  () => { gameMode='full'; matrix=null; }, gameMode==='full');
  cy += 36 + 16;

  // Let's Go
  let canStart = playerCount > 0 && gameMode !== '';
  fill(canStart ? color(C_BTN_PRI) : color(C_BTN_SEL));
  noStroke(); rect(ix, cy, iw, BTN_H, BTN_R);
  stroke(color(C_BTN_BRD)); strokeWeight(1); noFill(); rect(ix, cy, iw, BTN_H, BTN_R);
  fill(canStart ? color(C_BTN_TXT) : color(C_DIM)); noStroke();
  textAlign(CENTER, CENTER); textSize(SZ_BODY); textStyle(BOLD);
  text("Let's Go", ix + iw / 2, cy + BTN_H / 2); textStyle(NORMAL);
  if (canStart) {
    buttons.push({x:ix, y:cy, w:iw, h:BTN_H, fn: () => {
      matrix = generateMatrix(playerCount, gameMode);
      scrollY = 0; screen = 'dealer';
    }});
  }
  cy += BTN_H + 12;

  // Small buttons
  let sbw = (iw - 12) / 2;
  drawBtn(ix,          cy, sbw, 36, 'Credits', () => { goTo('credits'); });
drawBtn(ix + sbw + 12, cy, sbw, 36, 'Learn More', () => {
  let a = document.createElement('a');
  a.href = GAME_URL;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});
  // Footer
  fill(color(C_DIM)); textSize(SZ_SMALL); textAlign(CENTER, BOTTOM); noStroke();
  text('Copyright \u00A9 Sana, 2026', cx, height - 10);
}

// ============================================================
// DEALER SCREEN
// ============================================================
function drawDealer() {
  if (!matrix) { goTo('menu'); return; }

  let panelX  = PAD, panelW = width - PAD * 2;
  let btnAreaH = BTN_H + 32; // space reserved at bottom for buttons
  let contentY = 12;
  let contentH = height - contentY - btnAreaH - 16;
  drawPanel(panelX, contentY, panelW, contentH);

  let tx = panelX + PAD, tw = panelW - PAD * 2;
  let lines  = buildDealerLines();
  let totalH = 0;
  for (let ln of lines) totalH += lineH(ln, tw);
  maxScrollY = max(0, totalH - contentH + PAD * 2);

  let cy = contentY + PAD - scrollY;
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(panelX, contentY, panelW, contentH);
  drawingContext.clip();
  for (let ln of lines) { drawLn(ln, tx, tw, cy); cy += lineH(ln, tw); }
  drawingContext.restore();
  drawScrollBar(contentY, contentH);

  // Buttons sit above the very bottom
  let btnY  = height - btnAreaH + 4;
  let halfW = (panelW - 10) / 2;

  if (gameMode === 'full') {
    // Three buttons: Regenerate | Who Wins | Menu
    let thirdW = (panelW - 20) / 3;
    drawBtn(panelX,                 btnY, thirdW, BTN_H, 'Regenerate', () => { matrix = generateMatrix(playerCount, gameMode); scrollY = 0; });
    drawBtn(panelX + thirdW + 10,   btnY, thirdW, BTN_H, 'Who Wins?',  () => { goTo('wins'); });
    drawBtn(panelX + thirdW*2 + 20, btnY, thirdW, BTN_H, 'Menu',       () => { goTo('menu'); });
  } else {
    // Two buttons: Regenerate | Menu
    drawBtn(panelX,              btnY, halfW, BTN_H, 'Regenerate', () => { matrix = generateMatrix(playerCount, gameMode); scrollY = 0; });
    drawBtn(panelX + halfW + 10, btnY, halfW, BTN_H, 'Menu',       () => { goTo('menu'); });
  }
}

function buildDealerLines() {
  let m = matrix, out = [];

  out.push(L('h1', "Dealer's Setup", C_HEADING));
  out.push(L('divider'));
  out.push(L('spacer'));

  out.push(L('h2', "Sara's Priorities — Dadi sees all three", C_ACCENT));
  out.push(L('body', m.priorities.join('  |  ')));
  out.push(L('spacer'));

  out.push(L('h2', 'Gossip Cards — deal face down', C_ACCENT));
  out.push(L('body', 'Pull: ' + m.gossipCards.join(', ')));
  out.push(L('body',
    'Total: ' + m.gossipCards.length + ' cards  |  ' +
    floor(m.gossipCards.length / playerCount) + '-' +
    ceil(m.gossipCards.length  / playerCount) + ' per player'));
  out.push(L('spacer'));

  out.push(L('h2', 'Result Cards — place face down under each suitor', C_ACCENT));
  for (let s of SUITORS) {
    out.push(L('body', s + ':  Card ' + m.resultAssignments[s]));
  }
  out.push(L('spacer'));

  out.push(L('h2', 'Agenda Cards — players each choose one', C_ACCENT));
  let sortedAp = [...m.agendaPull].sort((a,b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
  out.push(L('body', 'Pull cards: ' + sortedAp.join(', ')));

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
      out.push(L('body', 'No outcome agendas win', C_DIM));
    } else {
      for (let w of wins) out.push(L('body', '  ' + w));
    }
    out.push(L('spacer'));
  }

  out.push(L('divider'));
  out.push(L('h2', 'Process Agendas — settled before the vote', C_ACCENT));
  for (let d of m.dependsAgendas) out.push(L('body', '  ' + d));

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
// ============================================================
function drawScrollScreen(title, lines, backTo) {
  let panelX  = PAD, panelW = width - PAD * 2;
  let btnAreaH = BTN_H + 32;
  let panelY  = 12;
  let panelH  = height - panelY - btnAreaH - 16;
  drawPanel(panelX, panelY, panelW, panelH);

  let tx = panelX + PAD, tw = panelW - PAD * 2;
  let totalH = 0;
  for (let ln of lines) totalH += lineH(ln, tw);
  maxScrollY = max(0, totalH - panelH + PAD * 2);

  let cy = panelY + PAD - scrollY;
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(panelX, panelY, panelW, panelH);
  drawingContext.clip();
  for (let ln of lines) { drawLn(ln, tx, tw, cy); cy += lineH(ln, tw); }
  drawingContext.restore();
  drawScrollBar(panelY, panelH);

  let btnY  = height - btnAreaH + 4;
  let label = backTo === 'dealer' ? 'Back to Setup' : 'Return to Menu';
  drawBtn(panelX, btnY, panelW, BTN_H, label, () => { goTo(backTo); });
}

// ============================================================
// LINE SYSTEM
// ============================================================
function L(type, text, col) {
  return {type, text: text || '', color: col || C_BODY};
}

function lineH(ln, tw) {
  if (ln.type === 'spacer')  return LH_BODY * 0.5;
  if (ln.type === 'divider') return 14;
  if (ln.type === 'h1')      return SZ_H1 + 12;
  if (ln.type === 'h2')      return SZ_H2 + 8;
  textSize(SZ_BODY);
  return wrapText(ln.text, tw).length * LH_BODY;
}

function drawLn(ln, tx, tw, y) {
  if (ln.type === 'spacer') return;
  if (ln.type === 'divider') {
    stroke(color(C_DIVIDER)); strokeWeight(0.5);
    line(tx, y + 6, tx + tw, y + 6); noStroke(); return;
  }
  noStroke(); textAlign(LEFT, TOP); fill(color(ln.color || C_BODY));
  if (ln.type === 'h1') {
    textSize(SZ_H1); textStyle(BOLD); text(ln.text, tx, y); textStyle(NORMAL); return;
  }
  if (ln.type === 'h2') {
    textSize(SZ_H2); textStyle(BOLD); text(ln.text, tx, y); textStyle(NORMAL); return;
  }
  textSize(SZ_BODY); textStyle(NORMAL);
  let wrapped = wrapText(ln.text, tw);
  for (let i = 0; i < wrapped.length; i++) text(wrapped[i], tx, y + i * LH_BODY);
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
    let opts = ['A','B','C'];
    let opt  = opts[floor(random(3))];
    let cnt  = opt==='A' ? {p:2,g:3,n:3} : opt==='B' ? {p:3,g:2,n:3} : {p:3,g:3,n:2};

    let shuffled = shuffle([...SUITORS]);
    let cats = {};
    let idx = 0;
    for (let i=0; i<cnt.p; i++) cats[shuffled[idx++]] = 'perfect';
    for (let i=0; i<cnt.g; i++) cats[shuffled[idx++]] = 'gray';
    for (let i=0; i<cnt.n; i++) cats[shuffled[idx++]] = 'no';

    let shuffTp = shuffle([...tp]);
    let prios   = shuffTp.slice(0, 3);
    let nonP    = shuffTp.slice(3);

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
      sd[s] = {category:cat, yes, no:tp.filter(t => !yes.includes(t))};
    }
    if (!valid) continue;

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

    let gossipCards = [];
    for (let s of SUITORS) {
      for (let t of sd[s].no) {
        let n = GOSSIP_LOOKUP[s + ':' + t];
        if (n) gossipCards.push(n);
      }
    }
    gossipCards.sort((a,b) => a-b);

    let agendaPull = buildAgendaPull(pc, mode, sd, prios);
    let {scoreboard, dependsAgendas} = buildWinScoreboard(sd, agendaPull);

    return {priorities:prios, suitorData:sd, resultAssignments:ra,
            gossipCards, agendaPull, scoreboard, dependsAgendas};
  }
  return null;
}

function buildAgendaPull(pc, mode, sd, prios) {
  let ap   = ['A17','A18','A1'];
  let used = new Set(ap);

  if (pc >= 7) { ap.push('A13'); used.add('A13'); }

  let perfects = SUITORS.filter(s => sd[s].category === 'perfect');
  let grays    = SUITORS.filter(s => sd[s].category === 'gray');
  let nos      = SUITORS.filter(s => sd[s].category === 'no');

  if (mode === 'full') {
    for (let p of perfects) {
      let fourth = sd[p].yes.find(t => !prios.includes(t));
      if (fourth) {
        let at = TRAIT_AG[fourth];
        if (at && !used.has(at)) { ap.push(at); used.add(at); }
      }
    }
  }

  for (let s of shuffle([...grays,...nos])) {
    let ag = NO_DATES_AG[s];
    if (ag && !used.has(ag)) { ap.push(ag); used.add(ag); break; }
  }

  for (let s of shuffle([...grays,...perfects])) {
    let ag = THREE_DATES_AG[s];
    if (ag && !used.has(ag)) { ap.push(ag); used.add(ag); break; }
  }

  let target = pc<=6 ? 7 : pc<=8 ? 9 : pc<=9 ? 11 : 12;
  let ni = shuffle([...grays,...nos]);
  let ti = shuffle([...grays,...perfects]);
  let nii=0, tii=0, addN=true;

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
    if (t.startsWith('Exactly')  || t.startsWith('No dates') ||
        t.startsWith('At least') || t.startsWith('One date') ||
        t.startsWith('Use up')   || t === 'Seedha Saadha Romantic') {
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
