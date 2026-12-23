/* ===== Change these ===== */
const HER_NAME = "Puchai";
const YOUR_NAME = "Kuttus";          // shown under "Yours, always"
const LOCK_UNTIL_MIDNIGHT = false; // true: the curtains stay shut until 1 Jan 2027, 00:00 India time

const BOOKS = [
  ["Calm", "When my head gets loud, your voice turns the volume down. You don't even have to fix anything. You just have to be there."],
  ["Courage", "You believed in me before I gave you a single good reason to. Half the brave things I do begin with you being sure I can."],
  ["Home", "I used to think home was an address. Now it is wherever you are, usually stealing the comfortable side."],
  ["Laughter", "Nobody makes me laugh like you do. Not the polite laugh. The ugly, wheezing one that hurts a bit."],
  ["Patience", "You have met me tired, cranky and wrong, and you stayed gentle. I notice it every time, even when I forget to say so."],
  ["Honesty", "You tell me the truth kindly. I am a better man because you never let me get away with being a lesser one."],
  ["Magic", "Plain days turn special because you walked into them. Tea, traffic, nothing at all. With you, it counts as a plan."]
];
const WISHES = [
  ["Jan", "January: a gentle start. No pressure, warm blankets, and me saying good morning first."],
  ["Feb", "February: so much love that one day in the middle of it feels silly."],
  ["Mar", "March: colour everywhere. On your clothes, on your cheeks, in your whole mood."],
  ["Apr", "April: one big thing you have worked hard for, finally saying yes to you."],
  ["May", "May: mangoes, cold drinks, and zero guilt about doing absolutely nothing."],
  ["Jun", "June: the first rain, a hot snack, and my hand to hold while we get soaked."],
  ["Jul", "July: a long ride with no destination and your arms around me the whole way."],
  ["Aug", "August: good health for you and for everyone you love."],
  ["Sep", "September: a new book you can't put down. I will wait. I will also stare."],
  ["Oct", "October: Pujo together. New clothes, too much food, every pandal on the list, and your hand in mine."],
  ["Nov", "November: quiet pride. I hope you look back and see how far you have come. I already do."],
  ["Dec", "December: us in the same city, laughing at how long the distance once felt."]
];
const CAPTIONS = ["One kiss for you.<br>One kiss for me.", "Certified cute.<br>Signed, Kuttus.", "Exhibit A:<br>I am very lucky.", "Keep forever.<br>The photo and me.", "Kuttus + Puchai.<br>Brand new year."];
const HOLDS = ["There. No distance now. I am not letting go.", "Still holding, Puchai. See you soon. Sooner than soon.", "Every squeeze means I love you. That was a lot of squeezes.", "One day there will be no missing, only this."];
/* ======================== */

{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const rnd = (a, b) => a + Math.random() * (b - a);
const replay = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };

if (HER_NAME) $$("[data-her]").forEach(e => e.textContent = HER_NAME);
if (YOUR_NAME) $("[data-me]").textContent = YOUR_NAME, $("#from").textContent = ", " + YOUR_NAME;

/* ---- hearts and fireworks ---- */
const cv = $("#fx"), cx = cv.getContext("2d");
const COL = ["#d92e63", "#ffd53d", "#ff8fb0", "#ffffff", "#ff9b2f", "#9b5bd0"];
let P = [], running = false, last = 0;
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
size(); addEventListener("resize", size);
const heart = r => { cx.beginPath(); cx.moveTo(0, r); cx.bezierCurveTo(-r * 1.6, -r * .1, -r * .8, -r * 1.2, 0, -r * .4); cx.bezierCurveTo(r * .8, -r * 1.2, r * 1.6, -r * .1, 0, r); cx.fill(); };
function tick(t) {
  const dt = Math.min((t - last) / 16.7, 3); last = t;
  cx.clearRect(0, 0, innerWidth, innerHeight);
  const add = [];
  P = P.filter(p => {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.vx *= p.k ** dt; if (!p.up) p.vy *= p.k ** dt; p.life -= dt;
    if (p.up && (p.vy > -1.5 || p.life <= 0)) { spark(p.x, p.y, add); return false; }
    if (p.life <= 0) return false;
    cx.globalAlpha = Math.min(1, p.life / 25); cx.fillStyle = p.c;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r || 0);
    if (p.h) heart(p.s); else { cx.beginPath(); cx.arc(0, 0, p.s, 0, 7); cx.fill(); }
    cx.restore(); return true;
  }).concat(add);
  if (P.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
}
const go = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } };
function spark(x, y, out) {
  const c = COL[Math.random() * COL.length | 0], hs = Math.random() < .45, n = 60;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2; let vx, vy;
    if (hs) { vx = 16 * Math.sin(a) ** 3 * .42; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .42; }
    else { const v = rnd(2, 8); vx = Math.cos(a) * v; vy = Math.sin(a) * v; }
    out.push({ x, y, vx, vy, g: .05, k: .965, life: rnd(55, 85), s: rnd(2, 3.6), c: i % 5 ? c : "#fff" });
  }
}
function hearts(x, y, n = 14) {
  if (calm) return;
  for (let i = 0; i < n; i++) P.push({ x, y, vx: rnd(-5, 5), vy: rnd(-9, -2), g: .13, k: .985, life: rnd(50, 90), s: rnd(5, 12), c: COL[i % 3], h: 1, r: rnd(-.5, .5) });
  go();
}
function fireworks(n) {
  if (calm) return;
  for (let i = 0; i < n; i++) setTimeout(() => {
    const H = innerHeight;
    P.push({ up: 1, x: rnd(.12, .88) * innerWidth, y: H, vx: rnd(-.8, .8), vy: -Math.sqrt(2 * .16 * H * rnd(.55, .88)), g: .16, k: 1, life: 200, s: 3.5, c: "#ffd53d" }); go();
  }, i * 260);
}

/* ---- sound: bell and a small music box, all made in the browser ---- */
let ac, bus, timer, step = 0, when = 0;
const note = (f, t, v, len) => { [1, 2.76].forEach((m, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v / (i * 5 + 1), t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len / (i + 1)); o.connect(g).connect(bus); o.start(t); o.stop(t + len); }); };
function audio() { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createGain(); bus.gain.value = .55; bus.connect(ac.destination); } if (ac.state !== "running") ac.resume(); }
const jingle = () => { try { audio(); const t = ac.currentTime; [2093, 2637, 3136, 2349, 2794, 3520, 2637].forEach((f, i) => note(f, t + i * .075, .1, 1.1)); } catch (e) {} };
const hz = n => 440 * 2 ** ((n - 69) / 12);
const CH = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
const TUNE = [79, 0, 76, 0, 74, 76, 0, 72, 76, 0, 72, 0, 69, 72, 0, 0, 77, 0, 76, 0, 72, 69, 0, 72, 74, 0, 71, 74, 79, 0, 0, 0];
function music(on) {
  clearInterval(timer); timer = 0;
  if (on) try {
    audio(); when = ac.currentTime + .2;
    const run = () => { while (when < ac.currentTime + .6) { const c = CH[(step >> 3) % 4]; note(hz(c[[0, 2, 1, 3, 2, 1, 3, 2][step % 8]]), when, .07, 1.4); if (TUNE[step % 32] && (step >> 5) % 4 !== 3) note(hz(TUNE[step % 32]), when, .12, 1.8); step++; when += .27; } };
    run(); timer = setInterval(run, 200);
  } catch (e) { on = false; }
  const b = $("#music"); b.setAttribute("aria-pressed", !!on);
}
$("#music").onclick = () => music(!timer);
let resume = false;
document.addEventListener("visibilitychange", () => { if (document.hidden) { resume = !!timer; if (resume) music(false); } else if (resume) music(true); });

/* ---- opening ---- */
const NY = Date.UTC(2026, 11, 31, 18, 30); // 1 Jan 2027, 00:00 in India
function clock() {
  const s = Math.floor((NY - Date.now()) / 1000);
  if (s <= 0) { $("#clock").textContent = "2027 is here"; $("#early").textContent = ""; return clearInterval(ck); }
  const p = n => String(n).padStart(2, "0");
  $("#clock").textContent = `2027 in ${s >= 86400 ? Math.floor(s / 86400) + "d " : ""}${p(Math.floor(s / 3600) % 24)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
}
const ck = setInterval(clock, 1000); clock();
let opened = false;
function open() {
  if (opened) return;
  const g = $("#gate"), r = $("#ring svg").getBoundingClientRect();
  replay(g, "rung"); jingle(); hearts(r.left + r.width / 2, r.top + r.height * .8, 24);
  if (LOCK_UNTIL_MIDNIGHT && Date.now() < NY) { $("#early").textContent = "Not yet! Come back at midnight. It will be worth it."; return; }
  opened = true; clearInterval(ck);
  setTimeout(() => {
    scrollTo(0, 0); g.classList.add("opened"); $("main").inert = false; document.body.classList.remove("closed"); $("#music").hidden = false; music(true); fireworks(12);
    setTimeout(() => g.remove(), calm ? 0 : 2400);
  }, calm ? 0 : 800);
}
$("#ring").onclick = $("#ring2").onclick = open;

/* ---- the road ---- */
const trip = $(".trip"), lane = $(".lane"), bike = $(".bike"), stops = $$(".stop"), [tar, done, dash] = lane.children;
let total = 0, pts = [], W = 0, H = 0, by = 0, face = 1;
function road() {
  W = trip.clientWidth; H = trip.clientHeight; if (!W) return;
  const m = innerWidth <= 760, k = [[m ? 26 : W / 2, 0]];
  stops.forEach((s, i) => k.push([m ? (i % 2 ? 14 : 40) : W * (i % 2 ? .23 : .77), s.offsetTop + s.offsetHeight / 2]));
  k.push([m ? 27 : W / 2, H - 20]);
  let d = `M${k[0]}`;
  for (let i = 1; i < k.length; i++) { const [a, b] = k[i - 1], [x, y] = k[i], q = (y - b) / 2; d += `C${a},${b + q} ${x},${y - q} ${x},${y}`; }
  [tar, done, dash].forEach(p => p.setAttribute("d", d));
  total = tar.getTotalLength(); done.style.strokeDasharray = total;
  pts = Array.from({ length: 301 }, (_, i) => { const p = tar.getPointAtLength(total * i / 300); return [p.x, p.y]; });
}
function place(y) {
  let i = pts.findIndex(p => p[1] >= y); if (i < 1) i = y <= 0 ? 1 : 300;
  const [a, b] = pts[i - 1], [x, z] = pts[i], t = Math.max(0, Math.min(1, (y - b) / (z - b || 1))), dx = x - a;
  if (Math.abs(dx) > .6) face = dx > 0 ? 1 : -1;
  bike.style.transform = `translate(${a + dx * t}px,${b + (z - b) * t}px) scaleX(${face}) rotate(${Math.min(12, Math.abs(dx) * 2)}deg)`;
  done.style.strokeDashoffset = total * (1 - (i - 1 + t) / 300);
}
const want = () => Math.max(0, Math.min(H - 20, innerHeight * .58 - trip.getBoundingClientRect().top));
let rolling = false;
function ride() {
  const w = want(); by += calm ? w - by : (w - by) * .12;
  if (Math.abs(w - by) < .5) { by = w; rolling = false; }
  if (pts.length) place(by);
  stops.forEach(s => {
    const on = by > s.offsetTop - 40;
    if (on && !s.classList.contains("on") && opened) { const r = s.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) hearts(r.left + r.width / 2, r.top + 30, 8); }
    s.classList.toggle("on", on);
  });
  if (rolling) requestAnimationFrame(ride);
}
const roll = () => { if (!rolling) { rolling = true; requestAnimationFrame(ride); } };
const ro = new ResizeObserver(() => { road(); roll(); }); ro.observe(trip);
addEventListener("scroll", roll, { passive: true });

/* ---- Kolkata: a dhak beat made from noise and a falling tone ---- */
const thump = (t, f, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f / 2.6, t + .16); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(g).connect(bus); o.start(t); o.stop(t + .26); };
$("#pujo").onclick = () => {
  try { audio(); const t = ac.currentTime + .05; for (let r = 0; r < 3; r++) [0, 1.5, 2, 3, 4, 4.5, 5, 6, 7].forEach((b, i) => { const at = t + (r * 8 + b) * .16; thump(at, i % 3 ? 330 : 150, i % 3 ? .35 : .8); }); } catch (e) {}
  $$(".dhak").forEach(d => { replay(d, "beat"); setTimeout(() => d.classList.remove("beat"), 3900); });
  const r = $(".city").getBoundingClientRect(); [.25, .5, .75].forEach((x, i) => setTimeout(() => hearts(r.left + r.width * x, innerHeight * .5, 12), i * 500)); fireworks(5);
};

/* ---- photo booth ---- */
let cap = 0;
const strip = $(".strip"), print = () => { replay($(".flash"), "go"); replay(strip, "go"); };
$("#snap").onclick = e => { cap = (cap + 1) % CAPTIONS.length; $("#cap").innerHTML = CAPTIONS[cap]; print(); const r = $(".machine").getBoundingClientRect(); hearts(r.left + r.width / 2, Math.max(80, r.top + 60), 18); if (r.top < 0) $(".machine").scrollIntoView({ block: "start" }); };
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && opened) { print(); seen.disconnect(); } }), { threshold: .25 });
seen.observe($(".machine"));

/* ---- bookshelf ---- */
const TINT = [["#d92e63", "#fff"], ["#4b1522", "#ffd53d"], ["#fff", "#4b1522"], ["#6a2a9a", "#fff"], ["#ff8fb0", "#4b1522"], ["#174f82", "#fff"], ["#b3363a", "#fff"]], TALL = [88, 100, 80, 94, 84, 98, 90];
$("#books").innerHTML = BOOKS.map((b, i) => `<button style="--c:${TINT[i % 7][0]};--t:${TINT[i % 7][1]};--h:${TALL[i % 7]}">${b[0]}</button>`).join("");
const bb = [...$("#books").children];
const read = (i, tap) => { $("#bt").textContent = BOOKS[i][0]; $("#bn").textContent = BOOKS[i][1]; bb.forEach((b, j) => b.setAttribute("aria-pressed", i === j)); if (tap) replay($(".open"), "turn"); };
bb.forEach((b, i) => b.onclick = () => { read(i, 1); const r = b.getBoundingClientRect(); hearts(r.left + r.width / 2, r.top, 7); });
read(0);

/* ---- the sea ---- */
let wave = "M0 60"; for (let i = 0; i < 12; i++) wave += `q50 ${-46} 100 0t100 0`;
$$(".waves path").slice(0).forEach(p => { if (!p.getAttribute("d")) p.setAttribute("d", wave + "V160H0z"); });
const hold = $("#hold"), arc = $("#arc"); let h0 = 0, hn = 0;
const grip = t => {
  if (!h0) return;
  const p = Math.min(1, (t - h0) / 1600); arc.style.strokeDasharray = `${p * 100} 100`;
  if (p < 1) return requestAnimationFrame(grip);
  h0 = 0; $("#holdnote").textContent = HOLDS[hn++ % HOLDS.length];
  const r = hold.getBoundingClientRect(); hearts(r.left + r.width / 2, r.top + r.height / 2, 50); jingle(); if (navigator.vibrate) navigator.vibrate([60, 60, 120]);
};
const start = () => { if (!h0) { h0 = performance.now(); $("#holdnote").textContent = "Don't let go…"; requestAnimationFrame(grip); } };
const stop = () => { if (h0) { h0 = 0; $("#holdnote").textContent = "A little longer. Hold on to me."; arc.style.strokeDasharray = "0 100"; } };
hold.addEventListener("pointerdown", start); ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(e => hold.addEventListener(e, stop));
hold.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } }); hold.addEventListener("keyup", stop);
hold.addEventListener("contextmenu", e => e.preventDefault());

/* ---- lanterns ---- */
$(".stars").innerHTML = Array.from({ length: 60 }, () => `<i style="left:${rnd(0, 100)}%;top:${rnd(8, 98)}%;animation-delay:-${rnd(0, 3)}s"></i>`).join("");
$("#lanterns").innerHTML = WISHES.map((w, i) => `<button style="--d:-${i * .7 % 5}s"><svg viewBox="0 0 80 100" aria-hidden="true"><circle class="halo" cx="40" cy="48" r="56"/><path class="body" d="M16 18Q40 2 64 18L58 80Q40 88 22 80z"/><path class="fire" d="M40 44q16 18 8 30-8 8-16 0-8-12 8-30z"/><path d="M24 82q16 8 32 0" fill="none" stroke="#ffd53d" stroke-width="4"/></svg>${w[0]}</button>`).join("");
const lb = [...$("#lanterns").children]; let all = false;
const light = (i, tap) => {
  lb.forEach((b, j) => b.setAttribute("aria-pressed", i === j)); lb[i].classList.add("lit"); $("#wish").textContent = WISHES[i][1];
  if (!tap) return; replay($("#wish"), "turn"); const r = lb[i].getBoundingClientRect(); hearts(r.left + r.width / 2, r.top + 20, 6);
  if (!all && lb.every(b => b.classList.contains("lit"))) { all = true; fireworks(16); $("#wish").textContent += " That is all twelve. The sky is yours."; }
};
lb.forEach((b, i) => b.onclick = () => light(i, 1)); light(0);

$("#finale").onclick = () => { jingle(); fireworks(24); };
}
