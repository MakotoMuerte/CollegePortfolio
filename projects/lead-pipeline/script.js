/* ===== ANIMA — Лид-конвейер (демо-витрина). Все данные фейковые. ===== */

// --- hero video: fade in once it can play ---
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
  const showVid = () => heroVideo.classList.add('ready');
  if (heroVideo.readyState >= 3) showVid();
  heroVideo.addEventListener('canplay', showVid, { once: true });
  heroVideo.play && heroVideo.play().catch(() => {});

  // pause the hero video when it scrolls out of view — frees the decoder,
  // prevents GPU pressure / tab crash while the pipeline animates below.
  const heroEl = document.querySelector('.hero');
  if (heroEl && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) heroVideo.play && heroVideo.play().catch(() => {});
        else heroVideo.pause && heroVideo.pause();
      });
    }, { threshold: 0.05 }).observe(heroEl);
  }
}

// --- nav scroll state ---
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });

// --- reveal on scroll ---
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// --- demo data pools ---
const NAMES = ['Игорь В.','Мария К.','Дмитрий С.','Анна Л.','Павел Р.','Ольга Н.','Сергей М.','Елена Т.','Роман Ф.','Кристина Б.','Артём Д.','Юлия З.','Никита П.','Вероника Ш.','Максим О.'];
const SRC = ['сайт','Telegram','Авито','звонок','WhatsApp','форма квиза'];
const MGRS = ['Анне','Виктору','Полине','Олегу'];
const GRADS = [
  'linear-gradient(135deg,#38e1ff,#3852c9)',
  'linear-gradient(135deg,#ff3d9a,#8b2ad6)',
  'linear-gradient(135deg,#9f7bff,#3852c9)',
  'linear-gradient(135deg,#38ffab,#1f9d6b)',
  'linear-gradient(135deg,#ffb046,#e5347d)'
];
const pick = a => a[Math.floor(Math.random() * a.length)];

// weighted lead temperature
function temp() {
  const r = Math.random();
  if (r < 0.42) return { k: 'hot', t: 'Тёплый' };
  if (r < 0.78) return { k: 'warm', t: 'В работе' };
  return { k: 'cold', t: 'Холодный' };
}

// --- counters ---
const counts = [0, 0, 0, 0];
const metrics = { processed: 0, hot: 0, deals: 0, hours: 0 };
const cEl = i => document.getElementById('c' + i);
const setCount = i => cEl(i).textContent = counts[i];

function bump(id, val) {
  const el = document.getElementById(id);
  el.textContent = val;
  // cheap flash via class (no per-tick transform layer promotion)
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}

// --- static node pools ---
// Cards and log rows are created ONCE. Each tick only updates textContent /
// class on existing nodes — no createElement/remove churn (that repeatedly
// spawning+removing nodes in an on-screen animated section crashes weaker GPUs).
let leadNo = 1040;
const MAX_PER_STAGE = 3;
const stagePool = [[], [], [], []];
const stageData = [[], [], [], []];

function makeCardSlot() {
  const el = document.createElement('div');
  el.className = 'lead-card';
  el.innerHTML = '<div class="avatar"></div>' +
    '<div class="lead-meta"><div class="lead-name"></div><span class="lead-src"></span></div>' +
    '<span class="tag"></span>';
  el.style.display = 'none';
  return el;
}
for (let i = 0; i < 4; i++) {
  const box = document.getElementById('s' + i);
  for (let k = 0; k < MAX_PER_STAGE; k++) {
    const slot = makeCardSlot();
    box.appendChild(slot);
    stagePool[i].push(slot);
  }
}
function renderStage(i) {
  for (let k = 0; k < MAX_PER_STAGE; k++) {
    const slot = stagePool[i][k];
    const d = stageData[i][k];
    if (!d) { slot.style.display = 'none'; continue; }
    const av = slot.children[0];
    const nm = slot.children[1].children[0];
    const sub = slot.children[1].children[1];
    const tag = slot.children[2];
    av.textContent = d.initial; av.style.background = d.grad;
    nm.textContent = d.name; sub.textContent = d.right;
    tag.className = 'tag ' + d.tagClass; tag.textContent = d.tagText;
    slot.style.display = '';
  }
  const top = stagePool[i][0];
  top.classList.remove('in'); void top.offsetWidth; top.classList.add('in');
}
function addToStage(lead, i) {
  let right, tagClass = lead.temp.k, tagText = lead.temp.t;
  if (i === 0) right = lead.src;
  else if (i === 2) right = '→ ' + lead.mgr;
  else if (i === 3) { right = '#' + lead.id; tagClass = 'won'; tagText = 'Заведён'; }
  else right = '#' + lead.id;
  stageData[i].unshift({ initial: lead.name[0], grad: lead.grad, name: lead.name, right, tagClass, tagText });
  if (stageData[i].length > MAX_PER_STAGE) stageData[i].pop();
  renderStage(i);
  counts[i]++; setCount(i);
}

// --- log feed (fixed pool of rows) ---
const logEl = document.getElementById('log');
const LOG_MAX = 6;
const logPool = [];
const logData = [];
for (let k = 0; k < LOG_MAX; k++) {
  const li = document.createElement('li');
  li.innerHTML = '<span class="ic"></span><span class="tx"></span><span class="t"></span>';
  li.style.display = 'none';
  logEl.appendChild(li);
  logPool.push(li);
}
function nowStr() {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}
function renderLog() {
  for (let k = 0; k < LOG_MAX; k++) {
    const li = logPool[k];
    const d = logData[k];
    if (!d) { li.style.display = 'none'; continue; }
    const ic = li.children[0], tx = li.children[1], t = li.children[2];
    ic.className = 'ic ' + d.kind; ic.textContent = d.icon;
    tx.textContent = d.text; t.textContent = d.time;
    li.style.display = '';
  }
  const top = logPool[0];
  top.classList.remove('in'); void top.offsetWidth; top.classList.add('in');
}
function log(kind, html) {
  const icon = kind === 'ai' ? '✦' : kind === 'route' ? '➜' : '✓';
  logData.unshift({ kind, icon, text: String(html).replace(/<\/?b>/g, ''), time: nowStr() });
  if (logData.length > LOG_MAX) logData.pop();
  renderLog();
}

// --- pipeline tick: a new lead every ~2.4s, advancing through stages ---
function spawnLead() {
  const lead = {
    id: ++leadNo,
    name: pick(NAMES),
    src: pick(SRC),
    mgr: pick(MGRS),
    grad: pick(GRADS),
    temp: temp()
  };

  // stage 0 — new
  addToStage(lead, 0);
  log('ai', `Новая заявка <b>#${lead.id}</b> — ${lead.src}`);
  metrics.processed++; bump('m0', metrics.processed);
  metrics.hours = (metrics.processed * 0.12).toFixed(1);
  document.getElementById('m3').textContent = metrics.hours;

  // stage 1 — AI qualify
  setTimeout(() => {
    addToStage(lead, 1);
    log('ai', `AI оценил <b>#${lead.id}</b> — ${lead.temp.t.toLowerCase()}, приоритет ${lead.temp.k === 'hot' ? 'высокий' : 'средний'}`);
    if (lead.temp.k === 'hot') { metrics.hot++; bump('m1', metrics.hot); }
  }, 900);

  // stage 2 — assign manager
  setTimeout(() => {
    addToStage(lead, 2);
    log('route', `Лид <b>#${lead.id}</b> направлен <b>${lead.mgr}</b>`);
  }, 1900);

  // stage 3 — CRM (skip clearly cold ones to feel realistic)
  setTimeout(() => {
    if (lead.temp.k === 'cold' && Math.random() < 0.5) {
      log('route', `Заявка <b>#${lead.id}</b> помечена как холодная — в отложенные`);
      return;
    }
    addToStage(lead, 3);
    log('crm', `Карточка <b>#${lead.id}</b> создана в CRM, задача поставлена`);
    metrics.deals++; bump('m2', metrics.deals);
  }, 2900);
}

// seed a few instantly so it's not empty, then run interval
let started = false;
function startPipeline() {
  if (started) return; started = true;
  // pre-fill counters with a plausible "since morning" baseline
  counts[0] = 128; counts[1] = 124; counts[2] = 119; counts[3] = 96;
  counts.forEach((_, i) => setCount(i));
  metrics.processed = 128; metrics.hot = 71; metrics.deals = 96; metrics.hours = 15.4;
  document.getElementById('m0').textContent = 128;
  document.getElementById('m1').textContent = 71;
  document.getElementById('m2').textContent = 96;
  document.getElementById('m3').textContent = '15.4';

  for (let k = 0; k < 3; k++) setTimeout(spawnLead, k * 800);
}

// The pipeline only ticks while the flow section is actually on screen AND the
// tab is visible. Running it off-screen wastes cycles and piles up compositor
// layers — on weaker GPUs that eventually crashes the tab. Gate it hard.
let tickTimer = null;
function pipelineRunning() { return tickTimer !== null; }
function runPipeline() {
  if (pipelineRunning()) return;
  startPipeline();
  tickTimer = setInterval(spawnLead, 3400);
}
function haltPipeline() {
  if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const flowSection = document.getElementById('flow');
if (reduceMotion) {
  // no live animation — just show a plausible static filled state
  startPipeline();
  for (let k = 0; k < 3; k++) spawnLead();
} else if (flowSection) {
  let flowVisible = false;
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      flowVisible = e.isIntersecting;
      if (flowVisible && !document.hidden) runPipeline(); else haltPipeline();
    });
  }, { threshold: 0.2 }).observe(flowSection);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) haltPipeline();
    else if (flowVisible) runPipeline();
  });
}

// --- hero stat count-up ---
document.querySelectorAll('.hero-stats .n span').forEach(el => {
  const target = el.textContent;
  if (isNaN(parseFloat(target))) return;
});
