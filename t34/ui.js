const $ = i => document.getElementById(i), au = $('au'); let H = 60;
let T = [], byId = new Map(), view = [], sel = 0, cur = null, queue = [], qi = -1, fails = 0, busy = false;
let S = { dirs: [], dark: false, big: false, pls: [], view: 'all', vol: 80, shuf: false, rep: 0, eq: { on: false, g: Array(10).fill(0) }, last: null };
const fmt = s => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
const songs = n => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'песня' : [2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100) ? 'песни' : 'песен');
let st; const save = () => { clearTimeout(st); st = setTimeout(() => dok.save(S), 250); };
let tt; const toast = (m, undo) => { const [x, b] = $('toast').children, off = () => $('toast').classList.remove('show'); x.textContent = m; b.hidden = !undo; b.onclick = () => { off(); undo(); }; $('toast').classList.add('show'); clearTimeout(tt); tt = setTimeout(off, undo ? 7000 : 3000); };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
let GIFT = []; const cmp = new Intl.Collator('ru', { numeric: true }).compare, byName = (a, b) => cmp(a.artist || 'яяя', b.artist || 'яяя') || cmp(a.album, b.album) || a.no - b.no || cmp(a.title, b.title);
const setT = l => { T = l.sort(byName); byId = new Map([...GIFT, ...l].map(t => [t.id, t])); };
// значки: та же сетка 48 на 48, что и на телефоне
const star = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 7.6 : 17, a = Math.PI * i / 5; return (24 + r * Math.sin(a)).toFixed(1) + ' ' + (25.5 - r * Math.cos(a)).toFixed(1); }).join('L');
const ci = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const G = { share: ci(34, 13, 4) + ci(14, 24, 4) + ci(34, 35, 4) + 'M17.5 22L30.5 15M17.5 26L30.5 33', menu: 'M12 15H36M12 24H36M12 33H36', mix: 'M10 16H16L29 32H37M10 32H16L20 27M25 21L29 16H37M33 12L37 16L33 20M33 28L37 32L33 36',
  loop: 'M11 24V21Q11 15 17 15H37M33 11L37 15L33 19M37 24V27Q37 33 31 33H11M15 29L11 33L15 37', bin: 'M12 15H36M20 15V11H28V15M15 15L17 36H31L33 15', back: 'M28 13L17 24L28 35', go: 'M20 13L31 24L20 35', out: 'M15 33L33 15M19 15H33V29', star: 'M' + star + 'Z',
  note: ci(16, 33, 4.5) + ci(32, 30, 4.5) + 'M20.5 33V15L36.5 12V30', pen: 'M13 35L15 27L30 12L36 18L21 33ZM26 16L32 22', levels: 'M12 20V28M18 14V34M24 18V30M30 11V37M36 20V28', talk: 'M12 13H36V30H23L16 36V30H12ZM18 21.5H30', dice: 'M12 12H36V36H12Z' + ci(18.5, 18.5, 1) + ci(24, 24, 1) + ci(29.5, 29.5, 1),
  heart: 'M24 36L13 24.5Q8.5 18 14 13.5Q20 10.5 24 17.5Q28 10.5 34 13.5Q39.5 18 35 24.5Z', noads: ci(24, 24, 13) + 'M15 15L33 33', who: ci(24, 17, 6) + 'M12 36Q13 27 24 27Q35 27 36 36', moon: 'M28 11Q12 13 13 26Q16 38 29 36Q35 34 36 29Q21 31 28 11Z', size: 'M11 35L20 13L29 35M14 28H26M31 35L35 25L39 35', mic: 'M20 11H28V26H20ZM14 23Q15 32 24 32Q33 32 34 23M24 32V37', again: 'M35 24Q34 35 24 35Q13 34 13 24Q14 13 24 13Q30 13 34 18M35 11L34.5 18.5L27 18' };
G.loop1 = G.loop + 'M22 22L24.5 20.5V28';
const svg = (d, cls = 'g', vb = '0 0 48 48') => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('class', cls); e.setAttribute('viewBox', vb); e.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); e.append(p); return e; };
const face = (id, g, label) => { $(id).replaceChildren(svg(G[g])); if (label) { $(id).setAttribute('aria-label', label); $(id).title = label; } };
const pl = () => S.pls.find(p => p.id === S.view); let pick = null, page = null; const Q = () => S.view === 'queue';

function nav() {
  $('nav').replaceChildren(...[{ id: 'all', name: 'Музыка', ids: T }, ...S.pls].map((p, i) => {
    const b = trak(el('button'), !i); b.append(el('span', '', p.name), el('span', '', p.ids.length));
    b.setAttribute('aria-current', p.id === S.view); b.title = p.name; b.onclick = () => { go2(p.id); }; return b;
  }));
}
function go2(v) { S.view = v; pick = null; page = null; $('q').value = ''; save(); refresh(true); follow(true); }
function refresh(top) {
  if (S.view !== 'all' && !Q() && !pl()) S.view = 'all'; $('page').hidden = !page; for (const i of ['list', 'listhead']) $(i).hidden = !!page; document.querySelector('header').hidden = !!page; if (page) { $('eq').hidden = true; $('empty').hidden = true; nav(); return; }
  const p = pl(), q = $('q').value.trim().toLowerCase();
  view = pick ? T : Q() ? queue.map(i => byId.get(i)).filter(Boolean) : p ? p.ids.map(i => byId.get(i)).filter(Boolean) : T;
  if (q) view = view.filter(t => (t.title + ' ' + t.artist + ' ' + t.album).toLowerCase().includes(q));
  $('vname').textContent = pick ? 'Нажимай на песни' : Q() ? 'Сейчас играет' : p ? p.name : 'Музыка'; $('count').textContent = pick ? 'Выбрано: ' + pick.ids.length : songs(view.length); $('delpl').hidden = $('add').hidden = !p || !!pick; $('done').hidden = !pick; $('erase').hidden = !Q() || !byId.get(cur)?.file; $('mixbtn').hidden = !!p || Q() || !!pick || !T.length;
  $('space').style.height = view.length * H + 'px'; sel = Math.max(0, Math.min(top ? 0 : sel, view.length - 1)); if (top) $('list').scrollTop = 0;
  $('empty').hidden = !!view.length;
  $('emptybtn').hidden = !!T.length || busy;
  $('emptytext').textContent = T.length ? (q ? 'Ничего не нашлось. Попробуй другое слово.' : 'Пусто. Нажми «+ Добавить».') : busy ? 'Ищу музыку…' : dok.web ? (asleep ? 'Твоя музыка на месте. Браузер просит подтвердить, что это ты.' : 'Перетащи сюда мышкой папку или песни') : 'В «Музыке» и «Загрузках» пусто. Покажи, где лежат песни.'; $('emptynote').hidden = !dok.web || !!T.length || busy; $('emptybtn').textContent = !dok.web ? 'Добавить папку' : asleep ? 'Вернуть мою музыку' : dok.canRemember ? 'Выбрать папку и запомнить' : 'Выбрать папку';
  nav(); draw();
}
function draw() {
  const L = $('list'), a = Math.max(0, Math.floor(L.scrollTop / H) - 4), b = Math.min(view.length, a + Math.ceil(L.clientHeight / H) + 9), r = [];
  for (let i = a; i < b; i++) {
    const t = view[i], d = el('div', 'row' + (pick ? (pick.ids.includes(t.id) ? ' in' : '') : (Q() ? i === qi : t.id === cur) ? ' on' : '') + (i === sel ? ' cur' : '')); d.style.top = i * H + 'px';
    d.setAttribute('role', 'option'); d.setAttribute('aria-selected', t.id === cur);
    const x = el('div'); x.append(el('b', '', (t.id === cur && !pick ? '★ ' : '') + t.title), el('span', '', t.artist));
    const m = el('button', '', pick ? (pick.ids.includes(t.id) ? '✓' : '+') : pl() ? '−' : '+'); m.tabIndex = -1; m.title = pl() ? 'Убрать из плейлиста' : 'Добавить в плейлист';
    m.onclick = e => { e.stopPropagation(); pick ? tick(t.id) : pl() ? drop(t.id) : menu(t.id, e); };
    d.oncontextmenu = e => { e.preventDefault(); if (pick) return; pop([['Добавить в плейлист', () => menu(t.id, e)], ...(t.file ? [['Удалить песню', () => erase(t.id, e)]] : [])], e); };
    d.append(x, el('span', '', t.album), el('span', 'd', t.dur ? fmt(t.dur) : ''), m);
    d.onclick = () => { sel = i; if (pick) tick(t.id); else if (Q()) { if (i === qi) toggle(); else { qi = i; fails = 0; go(); } } else if (t.id === cur) toggle(); else start(i); }; r.push(d);
  }
  $('space').replaceChildren(...r);
}
const tick = id => { const a = pick.ids, k = a.indexOf(id); k < 0 ? a.push(id) : a.splice(k, 1); save(); nav(); $('count').textContent = 'Выбрано: ' + a.length; draw(); };
function drop(id) { const p = pl(), old = p.ids.slice(); p.ids = p.ids.filter(x => x !== id); save(); refresh(); toast('Убрал из плейлиста', () => { p.ids = old; save(); refresh(); }); }
function menu(id, e) {
  const M = $('menu'), put = p => { if (p.ids.includes(id)) return toast('Уже есть'); p.ids.push(id); save(); nav(); toast('Добавлено: ' + p.name); };
  const n = el('button', '', '+ Новый плейлист'); n.onclick = () => { M.hidden = true; make(put); };
  M.replaceChildren(...S.pls.map(p => { const b = el('button', '', p.name); b.onclick = () => { M.hidden = true; put(p); }; return b; }), n);
  M.hidden = false; M.style.left = Math.min(e.clientX - 220, innerWidth - 250) + 'px'; M.style.top = Math.min(e.clientY, innerHeight - M.offsetHeight - 110) + 'px';
}
document.addEventListener('click', e => { if (!$('menu').contains(e.target)) $('menu').hidden = true; });

const mix = (a, first) => { a = a.filter(x => x !== first); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return first ? [first, ...a] : a; };
// удаление файла: сначала вопрос, потом в корзину Windows
function erase(id, e) {
  const t = byId.get(id); if (!t?.file) return; const same = T.find(o => o.id !== id && o.title.toLowerCase() === t.title.toLowerCase() && o.artist.toLowerCase() === t.artist.toLowerCase() && Math.abs(o.dur - t.dur) < 1.5);
  pop([['Удалить в корзину', async () => {
    const was = !au.paused, hit = id === cur; if (hit) { au.removeAttribute('src'); au.load(); }
    if (!await dok.trash(id)) { if (hit) go(was); return toast('Не удалилось: файл занят'); }
    const at = queue.indexOf(id); queue = queue.filter(x => x !== id); base = base.filter(x => x !== id); if (at >= 0 && at < qi) qi--; if (qi >= queue.length) qi = 0;
    for (const p of S.pls) p.ids = p.ids.filter(x => x !== id); setT(T.filter(x => x.id !== id)); save();
    if (hit) { if (queue.length) go(was); else { cur = null; qi = -1; $('nt').textContent = 'Нажми на песню'; $('na').textContent = ''; $('cov').style.backgroundImage = ''; if (Q()) S.view = 'all'; } }
    refresh(); toast('В корзине: ' + t.title); }], ['Оставить', () => {}]], e);
  const M = $('menu'), q = el('p', '', `Удалить файл «${t.file}»?`); if (same) q.append(el('small', '', 'Такая же останется: ' + same.file)); M.prepend(q); M.style.top = Math.max(8, Math.min(e.clientY + 10, innerHeight - M.offsetHeight - 110)) + 'px';
}
let touched = 0; for (const e of ['wheel', 'pointerdown']) $('list').addEventListener(e, () => touched = Date.now());
// играющая песня всегда на виду вместе с соседями; если человек листает сам, не мешаем
function follow(force) {
  if (pick || page || !force && Date.now() - touched < 8000) return; const i = Q() ? qi : view.findIndex(t => t.id === cur), L = $('list'); if (i < 0) return;
  if ((i - 1) * H < L.scrollTop && i > 0 || i === 0 && L.scrollTop || (i + 2) * H > L.scrollTop + L.clientHeight) L.scrollTop = Math.max(0, i * H - Math.min(L.clientHeight / 3, 2 * H)); draw();
}
let base = [];
function start(i) { const id = view[i].id; base = view.map(t => t.id); queue = S.shuf ? mix(base, id) : base.slice(); qi = queue.indexOf(id); fails = 0; go(); }
function show(t) {
  cur = t.id; $('nt').textContent = t.title; $('na').textContent = [t.artist, t.album].filter(Boolean).join(', '); $('t1').textContent = fmt(t.dur);
  document.title = (t.artist ? t.artist + ' – ' : '') + t.title; window.chrome?.webview?.postMessage(document.title + '  ·  Т-34'); $('cov').style.backgroundImage = '';
  const pic = src => { if (!src || cur !== t.id) return; const im = new Image(); im.onload = () => { if (cur === t.id) $('cov').style.backgroundImage = `url("${src}")`; }; im.src = src; };
  dok.cover ? dok.cover(t.id).then(pic) : pic('cover/' + t.id);
  navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.album }); if (Q()) refresh(); else draw(); follow();
}
function go(play = true) {
  const t = byId.get(queue[qi]); if (!t) return step(1);
  const on = u => { au.src = u; if (play) { ctx?.resume(); au.play().catch(() => {}); } };
  show(t); S.last = t.id; save(); dok.url ? dok.url(t.id).then(u => { if (cur === t.id) on(u); }, () => { if (cur === t.id) bad(); }) : on('audio/' + t.id);
}
function step(d, auto) {
  if (!queue.length) return;
  if (auto && S.rep === 2) { au.currentTime = 0; au.play(); return; }
  if (d < 0 && au.currentTime > 3) { au.currentTime = 0; return; }
  qi += d;
  if (qi < 0) qi = queue.length - 1;
  if (qi >= queue.length) { if (auto && !S.rep) { qi = queue.length - 1; return; } if (S.shuf) queue = mix(base); qi = 0; }
  if (queue.some(i => byId.has(i))) go();
}
function toggle() { micBy = null; if (!au.src) { if (view.length) start(sel); return; } if (au.paused) { ctx?.resume(); au.play().catch(() => {}); } else au.pause(); }
au.onended = () => step(1, true); au.onplaying = () => fails = 0;
const bad = () => { toast('Не играет: ' + (byId.get(cur)?.title || 'файл')); if (++fails < Math.min(queue.length, 5)) setTimeout(() => step(1), 600); };
au.onerror = () => { if (au.getAttribute('src')) bad(); };
au.onplay = au.onpause = () => { $('pp').setAttribute('d', au.paused ? 'M8 5v14l11-7z' : 'M6 4h4v16H6zM14 4h4v16h-4z'); $('play').setAttribute('aria-label', au.paused ? 'Играть' : 'Пауза'); navigator.mediaSession.playbackState = au.paused ? 'paused' : 'playing'; };
let drag = false; const len = () => isFinite(au.duration) ? au.duration : byId.get(cur)?.dur || 0;
au.ontimeupdate = () => { if (drag || document.hidden) return; $('t0').textContent = fmt(au.currentTime); $('t1').textContent = fmt(len()); $('seek').value = len() ? au.currentTime / len() * 1000 : 0; };
$('seek').oninput = e => { drag = true; $('t0').textContent = fmt(e.target.value / 1000 * len()); };
$('seek').onchange = e => { drag = false; if (len()) au.currentTime = e.target.value / 1000 * len(); };
$('play').onclick = toggle; $('next').onclick = () => step(1); $('prev').onclick = () => step(-1);
for (const [k, f] of [['play', toggle], ['pause', toggle], ['nexttrack', () => step(1)], ['previoustrack', () => step(-1)]]) navigator.mediaSession.setActionHandler(k, f);
const modes = () => { $('mixbtn').setAttribute('aria-pressed', S.shuf); $('mixbtn').replaceChildren(svg(G.mix), el('span', '', S.shuf ? 'Вперемешку' : 'Перемешать')); trak($('mixbtn'), false, false, 170); $('shuf').setAttribute('aria-pressed', S.shuf); face('shuf', 'mix', S.shuf ? 'Перемешивание включено' : 'Перемешать'); $('rep').setAttribute('aria-pressed', S.rep > 0); face('rep', S.rep === 2 ? 'loop1' : 'loop', ['Повтор выключен', 'Повтор всех', 'Повтор одной'][S.rep]); };
$('shuf').onclick = () => { S.shuf = !S.shuf; if (queue.length) { const c = queue[qi]; queue = S.shuf ? mix(base, c) : base.slice(); qi = queue.indexOf(c); } modes(); save(); if (Q()) { refresh(); follow(true); } };
$('rep').onclick = () => { S.rep = (S.rep + 1) % 3; modes(); save(); };
// включено: кнопка цвета хаки, песни идут вперемешку. Нажал ещё раз: дальше по порядку. Сам список на экране не меняется
$('mixbtn').onclick = () => { if (!view.length) return; if (S.shuf) { $('shuf').click(); return; } S.shuf = true; modes(); start(Math.floor(Math.random() * view.length)); follow(true); };
// кто-то включил микрофон: музыка замолкает, отпустил: возвращается. Проверяем, только пока играет
let micWas = null, micBy = null;
setInterval(async () => {
  if (dok.web || S.mic === false || au.paused && !micBy) { micWas = micBy = null; return; }
  const now = await dok.mic(); if (micBy) { if (!au.paused) micBy = null; else if (!micBy.some(k => now.includes(k))) { micBy = null; ctx?.resume(); au.play().catch(() => {}); } }
  else if (micWas && !au.paused) { const n = now.filter(k => !micWas.includes(k)); if (n.length) { micBy = n; au.pause(); } }
  micWas = now;
}, 1500);
$('now').onclick = () => { if (queue.length) go2('queue'); };
$('volume').oninput = e => { S.vol = +e.target.value; au.volume = (S.vol / 100) ** 2; save(); };

// Звуковой тракт создаётся только когда эквалайзер включили: без него меньше нагрузка
const HZ = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const PR = { 'Обычный': Array(10).fill(0), 'Бас': [7,6,5,3,0,0,0,0,0,0], 'Рок': [5,4,2,0,-2,-1,1,3,4,4], 'Электроника': [6,5,2,0,-2,0,1,2,4,5], 'Голос': [-4,-3,-1,1,3,4,4,2,0,-1], 'Ночь': [-8,-7,-5,-2,0,1,1,0,-1,-2] };
let ctx, src, pre, fl;
function eq() {
  if (!ctx && !S.eq.on) return;
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'playback' }); src = ctx.createMediaElementSource(au); pre = ctx.createGain();
    fl = HZ.map((f, i) => { const b = ctx.createBiquadFilter(); b.type = i === 0 ? 'lowshelf' : i === 9 ? 'highshelf' : 'peaking'; b.frequency.value = f; b.Q.value = 1.4; return b; });
    fl.reduce((a, b) => (a.connect(b), b), pre).connect(ctx.destination);
  }
  src.disconnect(); src.connect(S.eq.on ? pre : ctx.destination);
  pre.gain.value = 10 ** (-Math.max(0, ...S.eq.g) / 20); fl.forEach((b, i) => b.gain.value = S.eq.g[i]); if (!au.paused) ctx.resume();
}
function eqUi() {
  const now = S.eq.on ? Object.keys(PR).find(k => PR[k].join() === S.eq.g.join()) : 'Обычный';
  $('presets').replaceChildren(...Object.keys(PR).map(k => { const b = el('button', '', k); b.setAttribute('aria-pressed', k === now); b.onclick = () => { S.eq = { on: k !== 'Обычный', g: PR[k].slice() }; eqUi(); eq(); save(); }; return b; }));
  $('bands').replaceChildren(...HZ.map((f, i) => { const sg = v => (v > 0 ? '+' : '') + v, l = el('label'), v = el('span', '', sg(S.eq.g[i])), r = el('input'); Object.assign(r, { type: 'range', min: -12, max: 12, step: 1 }); r.value = S.eq.g[i]; r.setAttribute('aria-label', f + ' Гц');
    r.oninput = () => { S.eq.g[i] = +r.value; v.textContent = sg(+r.value); S.eq.on = true; [...$('presets').children].forEach(b => b.setAttribute('aria-pressed', false)); eq(); save(); }; l.append(v, r, el('span', '', f < 1000 ? f : f / 1000 + 'к')); return l; }));
}
$('fine').onclick = () => { $('bands').hidden = !$('bands').hidden; $('fine').setAttribute('aria-expanded', !$('bands').hidden); draw(); };
$('eqbtn').onclick = () => { if (page) { page = null; $('eq').hidden = true; refresh(); } $('eq').hidden = !$('eq').hidden; $('eqbtn').setAttribute('aria-expanded', !$('eq').hidden); draw(); };

let lastScan = 0;
async function scan(say) {
  if (busy) return; busy = true; lastScan = Date.now(); if (!T.length) refresh();
  try { const r = await dok.scan(S.dirs); if (r?.error) { if (say) toast('Папки с музыкой недоступны'); } else if (r) { const n = T.length; setT(r.tracks); if (say || n !== T.length) toast('Всего: ' + songs(T.length)); } }
  catch { toast('Не получилось прочитать папки'); } finally { busy = false; refresh(); }
}
const pickDir = async () => { const d = await dok.pick(); if (!d) return; if (!S.dirs.includes(d)) S.dirs.push(d); save(); scan(true); };
let asleep = false;
$('emptybtn').onclick = async () => { if (asleep) { if (await dok.wake()) { asleep = await dok.asleep(); scan(true); } return; } pickDir(); };
if (dok.web) {
  addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('drop'); }); addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('drop'); });
  addEventListener('drop', async e => { e.preventDefault(); document.body.classList.remove('drop'); const n = await dok.drop(e.dataTransfer); if (!n) return toast('Песен тут не нашлось'); go2('all'); scan(true); });
} else for (const k of ['dragover', 'drop']) addEventListener(k, e => e.preventDefault());
addEventListener('focus', () => { if ((S.dirs.length || dok.web && T.length) && Date.now() - lastScan > 15000) scan(); });
dok.onProgress((a, b) => { if (busy && !T.length) $('count').textContent = `читаю ${a} из ${b}`; });
let after; const make = f => { after = f; $('newpl').hidden = false; $('newbtn').hidden = true; $('plname').focus(); };
const unmake = () => { $('newpl').hidden = true; $('newbtn').hidden = false; $('plname').value = ''; after = null; };
$('newbtn').onclick = () => make(); $('plname').onkeydown = e => { if (e.key === 'Escape') unmake(); };
$('newpl').onsubmit = e => { e.preventDefault(); const p = { id: crypto.randomUUID(), name: $('plname').value.trim() || 'Плейлист ' + (S.pls.length + 1), ids: [] }, f = after; S.pls.push(p); unmake(); save(); f ? f(p) : (S.view = p.id, refresh(true)); };
$('delpl').onclick = () => { const old = S.pls, v = S.view; S.pls = S.pls.filter(p => p.id !== v); go2('all'); toast('Плейлист удалён, песни на месте', () => { S.pls = old; go2(v); }); };
$('done').onclick = () => { pick = null; $('q').value = ''; refresh(true); };
function pop(items, e) { const M = $('menu'); M.replaceChildren(...items.map(([t, f]) => { const b = el('button', '', t); b.onclick = ev => { ev.stopPropagation(); M.hidden = true; f(ev); }; return b; })); M.hidden = false; M.style.left = Math.max(8, Math.min(e.clientX - 200, innerWidth - M.offsetWidth - 10)) + 'px'; M.style.top = Math.min(e.clientY + 10, innerHeight - M.offsetHeight - 110) + 'px'; }
$('add').onclick = e => { e.stopPropagation(); pop([['Песни', () => { pick = pl(); refresh(true); }], ['Папку целиком', ev => {
  const m = new Map(); for (const t of T) m.has(t.dir) ? m.get(t.dir).push(t.id) : m.set(t.dir, [t.id]); if (!m.size) return toast('Папок с музыкой нет');
  pop([...m].map(([d, ids]) => [d.split(/[\\/]/).slice(-2).join(' › ') + '  ·  ' + songs(ids.length), () => { const p = pl(), n = ids.filter(i => !p.ids.includes(i)); p.ids.push(...n); save(); refresh(); toast(n.length ? 'Добавлено: ' + songs(n.length) : 'Всё уже есть'); }]), ev); }]], e); };
// --- меню из звеньев: текст спрятан, нажал, прочитал, вернулся
const link = (first, last, W = 480) => { let l = 1, r = W - 1, t = 8, m = 63, e = 12, q = 3, w = r - l, x = (w < 145 ? [.29, .71] : [.16, .30, .70, .84]).map(k => l + w * k), a = `M${l} ${t + e}Q${l} ${t} ${l + e} ${t}`;
  if (!first) for (let i = 0; i < x.length; i += 2) a += `L${x[i]} ${t}Q${x[i] + q} ${t} ${x[i] + q} ${t - q}Q${x[i] + q} ${t - 7} ${x[i] + 3 * q} ${t - 7}L${x[i + 1] - 3 * q} ${t - 7}Q${x[i + 1] - q} ${t - 7} ${x[i + 1] - q} ${t - q}Q${x[i + 1] - q} ${t} ${x[i + 1]} ${t}`;
  a += `L${r - e} ${t}Q${r} ${t} ${r} ${t + e}L${r} ${m - e}Q${r} ${m} ${r - e} ${m}`;
  if (!last) for (let i = x.length - 1; i > 0; i -= 2) { const y = m - 5; a += `L${x[i] + 2} ${m}Q${x[i]} ${m} ${x[i]} ${m - 2}Q${x[i]} ${y} ${x[i] - q} ${y}L${x[i - 1] + q} ${y}Q${x[i - 1]} ${y} ${x[i - 1]} ${m - 2}Q${x[i - 1]} ${m} ${x[i - 1] - 2} ${m}`; }
  return a + `L${l + e} ${m}Q${l} ${m} ${l} ${m - e}Z`; };
// кнопка в виде звена гусеницы, как в меню; first и last: есть ли зубцы сверху и пазы снизу
function trak(b, first = false, last = false, W = 190) { b.classList.add('trak'); if (b.firstChild?.nodeType === 3) { const t = el('span', '', b.textContent); b.replaceChildren(t); } const s = svg(link(first, last, W), 'bg', `0 0 ${W} 64`); s.setAttribute('preserveAspectRatio', 'none'); b.querySelector('.bg')?.remove(); b.prepend(s); return b; }
// ведущее колесо гусеницы
const gear = (c, R, n = 10) => 'M' + Array.from({ length: n * 4 }, (_, k) => { const a = 2 * Math.PI * (Math.floor(k / 4) + [-.34, -.2, .2, .34][k % 4]) / n, d = R * [.82, 1, 1, .82][k % 4]; return (c + d * Math.sin(a)).toFixed(2) + ' ' + (c - d * Math.cos(a)).toFixed(2); }).join('L') + 'Z';
const N = 'https://navrodi.com/', U = '?utm_source=t34', BOT = 'https://t.me/navrodi_podcast_bot';
const chain = a => { const c = el('div', 'chain'); a.forEach(([g, t, f, note, on], i) => { const b = el('button', 'link'), out = typeof f === 'string' && f.startsWith('http'), bg = svg(link(!i, i === a.length - 1), 'bg', '0 0 480 64'); bg.setAttribute('preserveAspectRatio', 'none'); b.append(bg, svg(G[g]), el('span', '', t)); if (typeof f === 'string') b.append(svg(G[out ? 'out' : 'go'])); if (note) { b.classList.add('two'); b.append(el('i', 'sw', note)); b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', on); } b.onclick = () => out ? dok.open(f) : typeof f === 'string' ? menuPage(f) : f(); c.append(b); }); return c; };
const share = () => dok.link().then(() => toast('Ссылка скопирована, вставь её другу'), () => toast('Не скопировалось'));
function menuPage(k) {
  page = k; const P = { menu: ['Меню', [['note', 'Мьюзичка', N + 'music.html' + U], ['pen', 'Кастомный Т-34 под тебя', 'custom'], ['levels', 'Обработка звука', N + 'zvuk.html' + U], ['talk', 'Подкаст', N + 'vypuski.html' + U], ['dice', 'Игра', N + 'igra/' + U]], [['heart', 'Сказать спасибо', 'thanks'], ['noads', 'Без рекламы навсегда', 'free'], ['who', 'Чё за Навроди?', 'who']], [['menu', 'Настройки', 'set']]],
    custom: ['Кастомный Т-34', 'Сделаем такой же плеер лично под тебя: твои цвета, кнопки, значок. Или другое приложение в этом стиле.', 'Это платно. Цену скажем после разговора.', [['talk', 'Написать нам', BOT]]],
    thanks: ['Сказать спасибо', 'Понравилось, отблагодари, как тебе ближе. Нет, так просто слушай.', [['share', 'Поделиться плеером', share], ['heart', 'Подкинуть дровишек', N + 'blagodarnosti.html' + U], ['talk', 'Сказать пару слов', BOT]]],
    free: ['Без рекламы навсегда', 'Рекламы здесь нет и не будет никогда. Подписок тоже.', 'С 1 января 2027 по 1 января 2028 скачивание бесплатное. Качай и передавай другим.', dok.web ? 'Слежки нет: твои песни остаются на компьютере, плеер их никуда не отправляет.' : 'Слежки нет: плеер сам в интернет не ходит. Сайт видит только, что кто-то пришёл из Т-34.'],
    who: ['Чё за Навроди?', 'Сергей Навроди: музыка, подкаст с ИИ и народная игра.', 'Т-34 он сделал вместе с Клавиком, это ИИ Claude. Версия 0.14, пробная.', [['star', 'navrodi.com', N + U]]],
    set: ['Настройки', [['moon', S.dark ? 'Светлый фон' : 'Тёмный фон', () => { S.dark = !S.dark; look(); save(); menuPage('set'); }], ['size', S.big ? 'Обычные буквы' : 'Буквы крупнее', () => { S.big = !S.big; look(); save(); menuPage('set'); }], ['note', dok.web && dok.canRemember ? 'Запомнить папку с музыкой' : 'Добавить папку с музыкой', () => pickDir()], ...(dok.web ? [...(setup ? [['star', 'Значок на рабочий стол', () => { setup.prompt(); setup = null; }]] : []), ...(dok.remembered() ? [['bin', 'Забыть папки', () => dok.forget().then(() => { toast('Забыл. Сами песни на месте'); menuPage('set'); })]] : [])] : [['mic', 'Выключать музыку, когда говоришь в микрофон', () => { S.mic = S.mic === false; save(); menuPage('set'); }, S.mic !== false ? 'ВКЛ' : 'ВЫКЛ', S.mic !== false]]), ['again', 'Поискать музыку заново', () => scan(true)], ...(dok.web ? [] : [['levels', $('meter').hidden ? 'Показать нагрузку' : 'Скрыть нагрузку', () => { load(); menuPage('set'); }]])]] }[k];
  const h = el('h2', '', P[0]), b = el('button', 'ic'); b.append(svg(G.back)); b.setAttribute('aria-label', 'Назад'); b.onclick = back; const t = el('div'); t.style.cssText = 'display:flex;align-items:center;gap:6px;padding:14px 0 4px'; t.append(b, h);
  $('page').replaceChildren(t, ...P.slice(1).map(x => typeof x === 'string' ? el('p', '', x) : chain(x))); refresh(); $('page').scrollTop = 0;
}
const back = () => { if (page && page !== 'menu') menuPage('menu'); else { page = null; refresh(); } };
$('menubtn').onclick = () => page ? (page = null, refresh()) : menuPage('menu'); $('share').onclick = share; face('share', 'share'); $('share').prepend(svg(gear(24, 24), 'bg')); trak($('newbtn'), false, true); trak($('add'), false, false, 140); trak($('done'), false, false, 130); $('menubtn').replaceChildren(svg(link(false, false), 'bg', '0 0 480 64'), svg(G.menu), el('span', '', 'Меню')); $('menubtn').firstChild.setAttribute('preserveAspectRatio', 'none'); face('delpl', 'bin'); face('erase', 'bin'); $('erase').onclick = e => { e.stopPropagation(); erase(cur, e); };
function look() { document.documentElement.className = (S.dark ? 'dark ' : '') + (S.big ? 'big' : ''); H = S.big ? 72 : 60; }
let setup = null; if (dok.web) { addEventListener('beforeinstallprompt', e => { e.preventDefault(); setup = e; }); navigator.serviceWorker?.register('sw.js').catch(() => {}); }
let mt; const load = () => { const on = $('meter').hidden; $('meter').hidden = !on; clearInterval(mt); if (on) { meter(); mt = setInterval(meter, 2000); } };
$('q').oninput = () => refresh(true); $('list').onscroll = draw; addEventListener('resize', draw);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('menu').hidden) $('menu').hidden = true; else if (page) back(); else if (pick) $('done').click(); }
  if (page || pick) return;
  if (/INPUT|SELECT|BUTTON/.test(e.target.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); toggle(); } else if (e.key === 'Enter' && view.length) start(sel);
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(view.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); const L = $('list'), y = sel * H; if (y < L.scrollTop) L.scrollTop = y; if (y + H > L.scrollTop + L.clientHeight) L.scrollTop = y + H - L.clientHeight; draw(); }
});
const meter = async () => { if (document.hidden) return; const m = await dok.load(); $('cpu').textContent = (m.cpu < 10 ? m.cpu.toFixed(1) : Math.round(m.cpu)) .toString().replace('.', ',') + '%'; $('mem').textContent = 'Память: ' + Math.round(m.mem) + ' МБ'; };
(async () => {
  const d = await dok.init(); S = { ...S, ...d.state }; GIFT = d.gift; if (S.view === 'queue') S.view = 'all'; if (!S.gift) { S.gift = 1; S.pls.unshift({ id: crypto.randomUUID(), name: 'Мьюзичка', ids: GIFT.map(t => t.id) }); save(); } if (S.dir) { S.dirs = [S.dir]; delete S.dir; } S.dirs = [...new Set([...d.dirs, ...S.dirs])]; setT(d.tracks); look();
  $('volume').value = S.vol; au.volume = (S.vol / 100) ** 2; modes(); eqUi(); eq(); refresh(true);
  if (byId.has(S.last)) { const i = view.findIndex(t => t.id === S.last); base = (i < 0 ? T : view).map(t => t.id); queue = S.shuf ? mix(base, S.last) : base.slice(); qi = queue.indexOf(S.last); go(false); if (i >= 0) { sel = i; $('list').scrollTop = Math.max(0, i - 3) * H; draw(); } }
  if (dok.web) { asleep = await dok.asleep(); if (!T.length) { const own = S.pls.find(p => p.ids.some(i => i.startsWith('own-'))); if (own && !asleep) { S.view = own.id; } refresh(true); } }
  scan();
})();
