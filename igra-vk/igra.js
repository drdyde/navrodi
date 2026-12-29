/* =========================================================
   ЗАПИКАЙ БАЗАР! Настройки вверху, механика ниже. Фразы лежат в frazy.js
   ========================================================= */
var ИГРА = {
  площадка: "вк",             // "сайт" или "вк": меняет ссылку в конце и текст хвастовства
  первый: 3,                  // сколько КАЛЕНДАРНЫХ дней горит первый костёр. Играй сколько влезет. Потом просим одну фразу, один раз
  // костёр догорел, фразы нет: один эфир в день всё равно дадим
  приёмник: "https://navrodi-bot.mafprosk.workers.dev/igra",   // сюда улетают фразы игроков, отсюда приходят те, что Серёга взял
  месяц: 30,                  // сколько дней ярко горит костёр за одну фразу. Потом тлеет, но игра не закрывается
  доляМата: 0.5, доляЛовушек: 0.65,              // как часто слово оказывается матом
  // ползунок: сперва «х…» и пауза, решающий слог («хре…» или «ху…») только под конец. Сначала и к концу карьеры (мс)
  тянуть: [1100, 850],        // сколько ждём решающего слога
  решать: [900, 720],         // сколько остаётся, чтобы нажать или стерпеть
  // куда уйти, когда надоело пикать. В версии для ВК чужих площадок нет: там это запрещено правилами
  
  вк:   { адрес: "", куда: [["Сообщество", "https://vk.com/piipecpodcast", "vk"], ["Телеграм", "https://t.me/navrodi", "tg"], ["Наш сайт", "https://navrodi.com/", "sajt"]] }
};
var КТО = {
  "Серёга": { цвет: "#f2b01e", картинка: "serega.jpg", темп: 1,    букв: 20, голос: [118, "sawtooth", 700] },
  "Клавик": { цвет: "#e8892f", картинка: "klavik", рисован: true, темп: 1.08, букв: 16, голос: [205, "triangle", 1100] },
  "Генчик": { цвет: "#5a9e7f", картинка: "genchik", рисован: true, темп: 0.88, букв: 27, голос: [285, "square", 1500] },
  // Михалыч живёт только в своей передаче, в чужие эфиры не заходит. В меню и в конце он лыбится
  "Михалыч": { цвет: "#e8892f", картинка: "mihalych.webp", хитрый: "mihalych-hitryj.webp", сдал: "mihalych-sdal.webp", свой: true, темп: 1, букв: 20, голос: [96, "sawtooth", 620] }
};
var МАТ = ["#@%", "@#*", "*@#", "%#@"];

function эл(id) { return document.getElementById(id); }
function на(id, что, f) { var e = эл(id); if (e) e.addEventListener(что, f); }
function прятать(a) { a.forEach(function (id) { var e = эл(id); if (e) e.hidden = true; }); }
function случ(a) { return a[Math.floor(Math.random() * a.length)]; }
function смесь(пара, d) { return пара[0] + (пара[1] - пара[0]) * d; }
function мешать(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function слово(n, а, б, в) { var x = n % 10, y = n % 100; return n + " " + (x === 1 && y !== 11 ? а : x >= 2 && x <= 4 && (y < 12 || y > 14) ? б : в); }
function помню(k, v) { return ВК.помню(k, v); }

/* ---------- робот с сайта ---------- */
function робот(цвет, лицо) {
  var ч = "#1a1612", глаз = function (x) { return '<rect x="' + x + '" y="28" width="18" height="18" rx="4" fill="#fff" stroke="' + ч + '" stroke-width="3"/>'; },
    зр = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="7" height="8" rx="2" fill="' + ч + '"/>'; }, м;
  if (лицо === "мат") м = глаз(18) + глаз(44) + зр(28, 35) + зр(46, 35) + '<path d="M16 26 L36 32 M64 26 L44 32" stroke="' + ч + '" stroke-width="4" stroke-linecap="round"/><rect x="20" y="52" width="40" height="13" rx="2" fill="' + ч + '"/><text x="40" y="62.5" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="11" fill="#f2b01e">#@!</text>';
  else м = глаз(18) + зр(28, 33) + '<path d="M44 38 Q53 30 62 38" fill="none" stroke="' + ч + '" stroke-width="4" stroke-linecap="round"/><path d="M26 56 Q40 66 54 56" fill="none" stroke="' + ч + '" stroke-width="3.5" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 80 78" aria-hidden="true"><path d="M40 4 L40 16" stroke="' + цвет + '" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="6" r="5" fill="#c4573a"/><rect x="8" y="16" width="64" height="56" rx="12" fill="' + цвет + '" stroke="' + ч + '" stroke-width="3"/><rect x="2" y="34" width="8" height="18" rx="3" fill="' + цвет + '" stroke="' + ч + '" stroke-width="2"/><rect x="70" y="34" width="8" height="18" rx="3" fill="' + цвет + '" stroke="' + ч + '" stroke-width="2"/>' + м + (window.ЁЛКА ? ЁЛКА.шапка : "") + '</svg>';
}

/* ---------- звук: всё рождается в коде, файлов нет ---------- */
// "1" = всё, "2" = всё, кроме хохм, "0" = тишина
var зв = { ctx: null, есть: помню("zvuk") !== "0", хохмы: помню("zvuk") !== "0" && помню("zvuk") !== "2" };
function хохмить(случай, тише) { if (!зв.хохмы || !зв.ctx) return false; return случай === "вау" ? хохма.играть("вау", зв.ctx, зв.out, тише) : хохма.любая(случай, зв.ctx, зв.out); }
function кран() { if (зв.кран) зв.кран.gain.value = зв.есть ? 1 : 0; }   // тишина глушит и то, что уже звучит
function звукВкл() {
  if (!зв.ctx) try {
    зв.ctx = new (window.AudioContext || window.webkitAudioContext)();
    зв.out = зв.ctx.createDynamicsCompressor(); зв.кран = зв.ctx.createGain(); зв.out.connect(зв.кран); зв.кран.connect(зв.ctx.destination); кран();
  } catch (e) { return; }
  if (зв.ctx.state !== "running") зв.ctx.resume();
  if (зв.хохмы) хохма.грузить(зв.ctx);
}
function тон(тип, f1, f2, длина, громк, через, фильтр) {
  if (!зв.есть || !зв.ctx) return;
  var t = зв.ctx.currentTime + (через || 0), o = зв.ctx.createOscillator(), g = зв.ctx.createGain(), конец = g;
  o.type = тип; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + длина);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(громк, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + длина);
  o.connect(g);
  if (фильтр) { var b = зв.ctx.createBiquadFilter(); b.type = "bandpass"; b.frequency.value = фильтр; b.Q.value = 1.4; g.connect(b); конец = b; }
  конец.connect(зв.out); o.start(t); o.stop(t + длина + 0.03);
}
function шум(длина, громк, частота, через) {
  if (!зв.есть || !зв.ctx) return;
  var c = зв.ctx, t = c.currentTime + (через || 0), n = Math.floor(c.sampleRate * длина), буф = c.createBuffer(1, n, c.sampleRate), d = буф.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  var s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
  s.buffer = буф; b.type = "bandpass"; b.frequency.value = частота; b.Q.value = 0.8; g.gain.value = громк; s.connect(b); b.connect(g); g.connect(зв.out); s.start(t);
}
var звуки = {
  // короткий свисток с горошиной
  свисток: function () {
    if (!зв.есть || !зв.ctx) return;
    var c = зв.ctx, t = c.currentTime, g = c.createGain(), м = c.createOscillator(), мг = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.012); g.gain.setValueAtTime(0.32, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
    м.frequency.value = 42; мг.gain.value = 95; м.connect(мг); м.start(t); м.stop(t + 0.24);
    [2280, 2410].forEach(function (f) { var o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(f * 0.94, t); o.frequency.linearRampToValueAtTime(f, t + 0.03); мг.connect(o.frequency); o.connect(g); o.start(t); o.stop(t + 0.24); });
    g.connect(зв.out); шум(0.16, 0.1, 2600);
  },
  буква: function (кто) { var г = КТО[кто].голос, f = г[0] * (0.85 + Math.random() * 0.4); тон(г[1], f, f * 0.9, 0.055, 0.17, 0, г[2] * (0.6 + Math.random() * 0.9)); },
  заика: function (кто, n) { var г = КТО[кто].голос, f = г[0] * (1 + n * 0.09); тон(г[1], f, f * 1.12, 0.09, 0.3, 0, г[2]); тон("sine", 70, 45, 0.09, 0.35); },
  вЭфир: function () { шум(0.5, 0.5, 900); тон("sawtooth", 160, 70, 0.5, 0.25); тон("square", 95, 60, 0.45, 0.12, 0.05); },
  ханжа: function () { [[330, 311], [294, 277], [262, 180]].forEach(function (p, i) { тон("triangle", p[0], p[1], i === 2 ? 0.5 : 0.17, 0.3, 0.12 + i * 0.17); }); },
  вытерпел: function () { тон("triangle", 660, 660, 0.12, 0.25); тон("triangle", 990, 990, 0.22, 0.25, 0.09); },
  чуйка: function () { [660, 830, 990, 1320].forEach(function (f, i) { тон("triangle", f, f, 0.14, 0.22, 0.1 + i * 0.06); }); },
  щёлк: function () { тон("square", 420, 260, 0.03, 0.08); },
  дзынь: function () { тон("triangle", 1180, 1180, 0.35, 0.25); },
  укулеле: function (низ) { (низ ? [294, 247, 220, 165] : [392, 262, 330, 440, 523]).forEach(function (f, i) { тон("triangle", f, f * 0.997, 0.7, 0.24, i * (низ ? 0.13 : 0.05)); }); }
};
function кнопкаЗвука() {
  эл("zvuk").innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#eadfc8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="#eadfc8"/>' + (зв.хохмы ? '<path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>' : зв.есть ? '<path d="M15.5 9a4.5 4.5 0 0 1 0 6"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>') + '</svg>';
  эл("zvuk").setAttribute("aria-label", "Звук: " + (зв.хохмы ? "всё" : зв.есть ? "без хохм" : "выключен"));
}

/* ---------- карьера: хранится в браузере игрока ---------- */
var К = (function () { try { return JSON.parse(помню("karera") || "") || {}; } catch (e) { return {}; } })();
К.всего = К.всего || 0; К.байки = К.байки || {}; К.рекорд = К.рекорд || 0; К.копилка = К.копилка || {}; К.свои = К.свои || []; К.анекдоты = К.анекдоты || {}; if (К.байки.nyuans) К.анекдоты.nyuans = 1;

function номерДня() { var д = new Date(); return Math.floor(Date.UTC(д.getFullYear(), д.getMonth(), д.getDate()) / 864e5); }
function подкинул() { return К.свои.length > 0; }                  // хоть одна фраза есть: игра открыта, больше не просим
function горит() { return подкинул() && (К.костёр || 0) > Date.now(); }
function осталось() { return ИГРА.площадка === "вк" ? 3 : К.старт ? Math.max(0, ИГРА.первый - (номерДня() - К.старт)) : ИГРА.первый; }   // дней у первого костра
// насколько большой огонь рисовать: чем меньше осталось, тем он ниже
function поленья() {
  if (!подкинул()) return [0, 0.1, 1.8, 5][Math.min(3, осталось())];
  var д = ((К.костёр || 0) - Date.now()) / 864e5; return д > 20 ? 5 : д > 10 ? 3 : д > 0 ? 1.2 : 0.1;
}
function доКакого() { return new Date(К.костёр).toLocaleDateString("ru-RU", { day: "numeric", month: "long" }); }
if (подкинул() && !К.костёр) К.костёр = Date.now() + ИГРА.месяц * 864e5;
function сохранить() { помню("karera", JSON.stringify(К)); }
function ступень(n) { var i = 0; while (i + 1 < КАРЬЕРА.length && n >= КАРЬЕРА[i + 1][0]) i++; return i; }
var БАНК = { "народ": НАРОД, "перекур": ПЕРЕКУР };
function клюк(s) { return ВК.хэш(клюкЦелый(s)); }
function клюкЦелый(s) {
  var ч = s.split("|").map(function (x) { return x.trim(); });
  if (s.indexOf(">") >= 0) return (ч[0] + " " + (ч[2] || ч[3].split(">")[1].trim())).trim();
  return (ч.length > 2 ? ч[0] + " " + ч[2] : s).trim();
}
function собрано(б) { return БАНК[б].filter(function (s) { return К.копилка[клюк(s)]; }).length; }
// сначала те, которых ещё нет в копилке
function набрать(б, сколько) {
  var а = мешать(БАНК[б]), н = а.filter(function (s) { return !К.копилка[клюк(s)]; }), с = а.filter(function (s) { return н.indexOf(s) < 0; });
  return мешать(н.concat(с).slice(0, сколько));
}
function открыта(i) { return i === 0 || БАЙКИ[i].сразу || !!К.байки[БАЙКИ[i - 1].id]; }
function рисоватьСтупень(id, n) {
  var i = ступень(n), сл = КАРЬЕРА[i + 1], от = КАРЬЕРА[i][0];
  эл(id).innerHTML = '<b></b><span class="shkala"><i></i></span><small></small>';
  эл(id).querySelector("b").textContent = КАРЬЕРА[i][1];
  эл(id).querySelector("i").style.width = (сл ? Math.round((n - от) / (сл[0] - от) * 100) : 100) + "%";
  эл(id).querySelector("small").textContent = сл ? "До звания «" + сл[1] + "» ещё " + слово(сл[0] - n, "пип", "пипа", "пипов") : "Выше только телебашня";
}

/* ---------- эфир ---------- */
var ПОПАЛСЯ = ["#? Грубо, но не мат!", "Ханжа! # это не мат!", "#? В эфир можно, это не мат!"];
var НЕ_ПОВЁЛСЯ = ["# это грубо, но не мат", "Верно! # не мат, не пикаем", "Выдержка! # это не мат"];
var И = { режим: "старт", часы: 0 }, ф = null, прошлый = 0;

// что: номер байки или "свободный"
function начать(что) {
  звукВкл();
  if (ИГРА.площадка !== "вк" && !подкинул()) {
    if (!К.старт) К.старт = номерДня();                       // первый костёр разгорается с первой игры
    else if (!осталось()) { if (К.подарок === номерДня()) return костёр(что); К.подарок = номерДня(); }
    сохранить();
  }
  var б = что === "свободный" ? null : БАЙКИ[что];
  if (б && б.анекдоты) б = анекдот(б);
  if (б && б.прораб) б = прораб(б);
  И = { режим: "игра", что: что, байка: б, часы: 0, шагов: 0, пипов: 0, серия: 0, жизни: 3, ушло: 0, ханжа: 0, зря: [], подряд: 0, строка: 0,
    урок: помню("urok5") ? 3 : 0, колода: мешать(НАРОД.concat(ПЕРЕКУР, ЧУЖИЕ.map(function (x) { return x.ф; }))), строки: б ? (б.банк ? набрать(б.банк, б.фраз) : б.строки) : null, были: И.были || {} };
  document.body.className = "idet";
  прятать(["start", "programma", "konec", "koster"]);
  эл("zhizni").innerHTML = [0, 1, 2].map(function () { return робот("#5a9e7f"); }).join("");
  эл("zhizni").setAttribute("aria-label", "Жизни: 3");
  // свежая фраза игрока обязательно выскочит в ближайшем эфире
  var своя = К.свои.filter(function (x) { return !x.была; })[0] || (К.свои.length && Math.random() < 0.3 ? случ(К.свои) : null);
  if (своя && (!б || б.банк)) { if (б) И.строки[2 + Math.floor(Math.random() * 4)] = своя.т; else И.колода.push(своя.т); своя.была = 1; сохранить(); }
  // и одна из тех, что подкинули другие
  if (б && б.банк && ЧУЖИЕ.length) И.строки[7 + Math.floor(Math.random() * (И.строки.length - 7))] = случ(ЧУЖИЕ).ф;
  табло(); ф = null; следующая(500);
}
// одна строка из narod.js или bayki.js
function разобрать() {
  if (И.урок < 3) return Object.assign(строка(НАРОД[И.урок < 2 ? 0 : 1]), { кто: "Серёга" });   // «Всё пошло…» и «Чтоб…» стоят в списке первыми
  var s, из = И.байка;
  if (из) s = И.строки[И.строка]; else { if (!И.колода.length) И.колода = мешать(НАРОД.concat(ПЕРЕКУР, ЧУЖИЕ.map(function (x) { return x.ф; }))); s = И.колода.pop(); }
  if (из && !из.банк) { var р = роль(s, из); return Object.assign(строка(р.т), { кто: р.кто, имя: р.имя }); }
  var гости = Object.keys(КТО).filter(function (k) { return k !== И.прошлыйГость && !КТО[k].свой; }); И.прошлыйГость = случ(гости);
  return Object.assign(строка(s), { кто: И.прошлыйГость });
}
// какой анекдот травим: сперва те, что ещё не слышал. Не дослушал, травим его же
var недослушал = null;
function неслышал() { return АНЕКДОТЫ.filter(function (а) { return !К.анекдоты[а.id]; }); }
function анекдот(б) {
  var новые = неслышал(), круг = АНЕКДОТЫ.filter(function (а) { return а.id !== К.прошлый; });
  // ссылка с #id открывает нужный анекдот
  var зов = location.hash.slice(1) || (новые.length === АНЕКДОТЫ.length ? "nyuans" : "");
  var а = АНЕКДОТЫ.filter(function (а) { return а.id === (недослушал || зов); })[0] || случ(новые.length ? новые : круг);
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  return Object.assign({}, б, { строки: а.строки, роли: а.роли, точка: а.точка, кто: а.кто || б.кто, шутка: а });
}
// Михалыч: каждый раз другие присказки, сперва неслышанные, и другая байка в конце
function прораб(б) {
  var а = мешать(МИХАЛЫЧ), н = а.filter(function (s) { return !К.копилка[клюк(s)]; }), с = а.filter(function (s) { return н.indexOf(s) < 0; });
  К.стройка = ((К.стройка === undefined ? -1 : К.стройка) + 1) % СТРОЙКА.length; var х = СТРОЙКА[К.стройка];
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  return Object.assign({}, б, { строки: ["@Михалыч Остап, раствор готов! Погнали!"].concat(н.concat(с).slice(0, б.фраз).map(function (s) { return "@Михалыч " + s; }), х.строки), роли: х.роли, точка: х.точка, финал: "Объект сдан! Кирпичи не остыли." });
}
// «@Петька Василий Иваныч…»: говорит Петька, а лицо у него того, кто записан в ролях
function роль(s, из) {
  var м = /^@(\S+)\s+/.exec(s), имя = м ? м[1].replace(/_/g, " ") : из.кто;
  return { т: м ? s.slice(м[0].length) : s, имя: имя, кто: (из.роли || {})[имя] || из.кто };
}
// соль анекдота: её просто говорят, пикать нечего
function точка(из) {
  var р = роль(из.точка, из);
  ф = { точка: true, кто: р.кто, имя: р.имя, начало: р.т, слоги: [], длинно: false, видно: "", этап: "ждём", t0: И.часы + 500, букв: 0, заик: 0, решено: "" };
}
// «ни-х.ре» превращаем в то, что видно по шагам: «ни…», «ни-х…», «ни-хре…»
function шаги(x) {
  var вид = "", o = [];
  (x || "").toLowerCase().split(/([-.])/).forEach(function (к) { if (к === "-") вид += "-"; else if (к && к !== ".") { вид += к; o.push(вид); } });
  return o;
}
function строка(s) {
  var ч = s.split("|").map(function (x) { return x.trim(); });
  if (s.indexOf(">") < 0) ч = старая(s, ч);
  return { ключ: клюк(s), начало: ч[0], матСл: ВК.слоги(шаги(ч[1])), мат: ВК.маска(ч[2]), концы: ч.slice(3).map(function (к) {
    var в = к.split(">").map(function (x) { return x.trim(); });
    var л = /^!(.+?):(.+)$/.exec(в[2] || "");   // ловушка: грубо, но не мат
    return { лов: л ? л[1] : "", сл: шаги(в[0]).map(function (x) { return x.replace(/п-?и-?зд$/, function (y) { return y.slice(0, -1); }); }), т: ВК.маска(в[1]), ок: окончание(ч[2], в[1]), сырой: ч[2], кого: (л ? л[2] : в[2]) || (/хрен/i.test(в[1]) ? "" : "свою же фразу") };
  }) };
}
// общий конец самого слова: «п*довать» и «пилить» дают «ть», на экране «пи…ть», а середина неизвестна
function окончание(мат, т) {
  var a = (мат || "").split(" "), i = a.findIndex(function (w) { return w.indexOf("*") >= 0; }), б = голое(т.split(" ")[i] || ""), м = i < 0 ? "" : голое(a[i].split("*").pop()), n = 0;
  while (n < м.length && n < б.length && м[м.length - 1 - n] === б[б.length - 1 - n]) n++;
  return n > 1 ? м.slice(-n) : "";
}
// конец слова после каждого слога. Что уже сказано, не повторяем: «у-е-ба…» и «ались» это «у-е-ба…лись»
function концыСлова(слоги, ок, мат, т, этоМат) {
  if (!ок) return слоги.map(function () { return ""; });
  var a = мат.split(" "), i = a.findIndex(function (w) { return w.indexOf("*") >= 0; }), после = голое(a[i].split("*").pop()), конецСлова = голое(т.split(" ").slice(0, i + 1).join("")).length;
  return слоги.map(function (x, n) {
    var г = голое(x), k = 0;
    if (!этоМат) k = г.length - (конецСлова - ок.length);
    else if (n === слоги.length - 1) { for (k = Math.min(г.length, после.length); k > 0; k--) if (г.slice(-k) === после.slice(0, k)) break; k -= после.length - ок.length; }
    return ок.slice(Math.max(0, k));
  });
}
// одинаковый хвост у матерной и приличной: «стоял и деньги были!». Его можно показать сразу, он ничего не выдаёт
function общийХвост(а, б) {
  var x = а.split(" "), y = б.split(" "), o = [];
  while (x.length > 1 && y.length > 1 && x[x.length - 1] === y[y.length - 1]) { o.unshift(x.pop()); y.pop(); }
  return o.join(" ");
}
function голое(w) { return w.toLowerCase().replace(/[^а-яё]/g, ""); }
// режет буквы на слоги: согласные плюс гласная, хвост отдельно
function наСлоги(т) { return голое(т).match(/[^аеёиоуыэюя]*[аеёиоуыэюя]|[^аеёиоуыэюя]+$/g) || []; }
// фразы, которые игроки подкинули сами: слоги считаем за них
function старая(s, ч) {
  if (ч.length < 3) { var т = s.split("|")[0].replace(/[\[\]]/g, "").trim(); return ["", "", "", наСлоги(т).slice(0, 4).join("-") + " > " + т]; }
  var нач = ч[0] ? ч[0].split(" ") : [], м = ч[1].split(" "), ц = ч[2].split(" ");
  while (м.length > 1 && ц.length > 1 && м[0].indexOf("*") < 0 && голое(м[0]) === голое(ц[0])) { нач.push(м.shift()); ц.shift(); }
  м = м.join(" "); ц = ц.join(" ");
  var сырьё = (ч[4] || м.split("*")[0]).replace(/[^а-яё]/gi, ""), мс = наСлоги(сырьё).slice(-4), цс = наСлоги(голое(ц).slice(0, Math.max(3, мс.join("").length + 1)));
  return [нач.join(" "), мс.join("-"), м, цс.slice(0, 5).join("-") + " > " + ц];
}
function следующая(пауза) {
  if (И.урок >= 3 && И.байка && !И.байка.банк && И.строки[И.строка].indexOf("|") < 0) {      // просто рассказывает
    var т = роль(И.строки[И.строка], И.байка);
    ф = { рассказ: true, кто: т.кто, имя: т.имя, начало: т.т, слоги: [], длинно: false, видно: "", этап: "ждём", t0: И.часы + (пауза || 0), букв: 0, заик: 0, решено: "" };
    return;
  }
  var урок = И.урок < 3, р = разобрать(), мат, есть = р.матСл.length > 0, ловушки = р.концы.filter(function (к) { return к.лов; }), конецФ = урок ? р.концы[0] : случ(ловушки.length && Math.random() < ИГРА.доляЛовушек ? ловушки : р.концы);
  if (урок) мат = И.урок === 0;
  else {
    мат = есть && Math.random() < ИГРА.доляМата;
    if (есть && И.подряд >= 3) мат = false;
    if (есть && И.подряд <= -2) мат = true;
  }
  И.подряд = мат ? Math.max(1, И.подряд + 1) : Math.min(-1, И.подряд - 1);
  var слоги = мат ? р.матСл : конецФ.сл, много = Math.max.apply(null, [р.матСл.length, конецФ.сл.length].concat(ловушки.length ? р.концы.map(function (к) { return к.сл.length; }) : [])), опыт = Math.min(1, К.всего / 170);
  var темп = (И.байка ? И.байка.темп : Math.max(0.65, 1 - И.шагов * 0.012)) * (И.байка && И.байка.шутка ? 1 : КТО[р.кто].темп), видно = есть ? общийХвост(р.мат, конецФ.т) : "", другой = р.концы.filter(function (к) { return к !== конецФ; })[0];
  if (!есть && ловушки.length && другой) видно = общийХвост(другой.т, конецФ.т);
  var тянуть = урок ? 1300 : смесь(ИГРА.тянуть, опыт) * темп * (много > 4 ? 1.15 : 1), решать = урок ? 1700 : смесь(ИГРА.решать, опыт) * Math.max(0.85, темп);
  // начало слова идёт сразу, потом пауза, последний слог в самом конце. У мата и у приличного он вылезает в одно и то же время
  var когда = слоги.map(function (x, i) { return i === слоги.length - 1 ? тянуть : тянуть * 0.55 * i / Math.max(1, слоги.length - 2); });
  // разгадка: слово с матом или просто приличная концовка
  var перед = "", целое = "", хвост = конецФ.т;
  if (мат) { var из = /^(.*?)([«"]?[^\s]*\*[^\s,.!?»]*)(.*)$/.exec(р.мат); перед = из[1]; целое = из[2].replace(/\*/g, случ(МАТ)); хвост = из[3]; }
  хвост = хвост.replace(/\*/g, "#@!"); видно = видно.replace(/\*/g, "#@!");
  // по времени мат и приличное не отличить: дорожка одна на обоих
  ф = { ключ: урок ? null : р.ключ, длинно: Math.max(р.мат.length, конецФ.т.length) > 25, кто: р.кто, имя: р.имя, начало: р.начало, слоги: слоги, вид: мат ? "мат" : конецФ.лов ? "ловушка" : "конец", лов: конецФ.лов, перед: перед, слово: целое, хвост: хвост,
    кого: конецФ.кого, ок: есть && !урок ? конецФ.ок : "", окСл: концыСлова(слоги, есть && !урок ? конецФ.ок : "", конецФ.сырой, конецФ.т, мат), видно: видно, урок: урок, когда: когда, T: тянуть + решать, этап: "ждём", t0: И.часы + (пауза || 0), букв: 0, хв: 0, заик: 0, решено: "", готово: 0 };
}

function рисоватьГостя() {
  var к = КТО[ф.кто];
  эл("efir").style.setProperty("--cvet", к.цвет);
  эл("imya").textContent = ф.имя || ф.кто;
  if (эл("portret").dataset.kto !== ф.кто) { эл("portret").dataset.kto = ф.кто; эл("portret").innerHTML = портрет(ф.кто); }
  ["nachalo", "zaika", "pered", "slovo", "hvost", "shtamp", "replika", "podskazka"].forEach(function (id) { эл(id).textContent = ""; });
  эл("otvet").className = ""; эл("slovo").className = ""; эл("kapsula").className = ""; эл("puzyr").className = ф.длинно ? "dlinno" : "";
  document.body.classList.remove("v-efir", "tryaska");
  эл("hvost").className = "";
  if (ф.ок) эл("zaika").textContent = "…" + ф.ок;
  if (ф.видно) { эл("zaika").textContent = "…" + (ф.ок || ""); эл("hvost").textContent = " " + ф.видно; эл("hvost").className = "zhdet"; }   // фраза видна целиком, слово пока прочерк
}
// Клавик и Генчик до 16 января Деды Морозы, потом обычные сами (та же дата, что в elka.js)
function портрет(кто, меню) { var к = КТО[кто]; if (меню && к.хитрый) return '<img alt="" src="' + к.хитрый + '">'; return '<img alt=""' + (к.рисован ? ' class="lico"' : '') + ' src="' + к.картинка + (к.рисован ? (new Date() < new Date(2027, 0, 16) ? "-ng" : "-rob") + ".webp" : "") + '">'; }
function рот() { эл("portret").style.transform = "rotate(" + (Math.random() * 8 - 4) + "deg) scale(" + (1 + Math.random() * 0.07) + ")"; }

// разгадка: показываем, что это было на самом деле
function открыть() {
  ф.этап = "открыто"; ф.t1 = И.часы; ф.хв = 0;
  эл("zaika").textContent = ""; эл("hvost").className = "";
  if (ф.видно) { ф.хв = ф.хвост.length; эл("hvost").textContent = ф.хвост; } else эл("hvost").textContent = "";
  эл("pered").textContent = ф.перед; эл("slovo").textContent = ф.слово;
  if (ф.вид === "ловушка") { var г = /^((?:в|из|и)\s+)?([^\s,.!?]+)(.*)$/.exec(ф.хвост); эл("pered").textContent = г[1] || ""; эл("slovo").textContent = г[2]; ф.хвост = г[3]; if (ф.видно) { ф.хв = ф.хвост.length; эл("hvost").textContent = ф.хвост; } }   // грубое слово видно целиком и подсвечено
  эл("slovo").className = ф.вид === "мат" ? "mat" : ф.вид === "ловушка" ? "grubo" : "";
}
function капсула(p) {
  var к = эл("kapsula"), ш = эл("provod").clientWidth - 40 - к.offsetWidth;
  к.style.transform = "translateX(" + (ш * Math.min(1, p)) + "px)";
}
function решить(что) {
  ф.решено = что; ф.готово = И.часы; открыть(); эл("knopka").classList.remove("zovi");
  эл("podskazka").textContent = !ф.урок ? "" : что === "успел" ? "Вот и вся работа! Слушай дальше" : что === "вытерпел" ? (И.урок < 2 ? "Папе сделали укол, всё чисто" : "Понял? Погнали!") : "";
  var прощаю = что === "ханжа" && ф.вид === "ловушка" && !помню("lovushka");   // про «жопу» первый раз предупреждаем
  var о = эл("otvet"), плюс = 0, штамп, речь, вид;
  if (что === "успел")     { штамп = "Запикал!"; речь = случ(УСПЕЛ); вид = "da"; плюс = 1; }
  if (что === "чуйка")     { штамп = "Чуйка!"; речь = случ(ЧУЙКА); вид = "zoloto"; плюс = 2; звуки.чуйка(); }
  if (что === "вытерпел")  { штамп = "Вытерпел!"; речь = случ(ВЫТЕРПЕЛ); вид = "zoloto"; плюс = 1; звуки.вытерпел(); }
  if (что === "вытерпел" && ф.лов) { штамп = "Не повёлся!"; речь = случ(НЕ_ПОВЁЛСЯ).replace("#", ф.лов); плюс = 2; }
  if (что === "ушло")      { штамп = "Прозевал мат!"; речь = случ(УШЛО); вид = "net"; звуки.вЭфир(); эл("puzyr").classList.add("ushlo"); document.body.classList.add("v-efir", "tryaska"); }
  if (что === "ханжа")     { штамп = "Мата не было!"; речь = ф.кого ? "Ханжа! Запикал " + ф.кого : "Хрен это не мат!"; вид = "net"; звуки.ханжа(); document.body.classList.add("tryaska"); if (ф.лов) { штамп = "Попался!"; речь = случ(ПОПАЛСЯ).replace("#", ф.лов); } }
  if (ф.ключ && К.свои.some(function (x) { return клюк(x.т) === ф.ключ; })) речь = "Это ж твоя фраза! " + (что === "успел" || что === "чуйка" ? "Запикана" : что === "вытерпел" ? "Прозвучала" : "И сам попался");
  else if (ф.ключ) ЧУЖИЕ.forEach(function (x) { if (x.имя && клюк(x.ф) === ф.ключ && плюс) речь = "Дровишки подкинул " + x.имя; });
  эл("shtamp").textContent = штамп; эл("replika").textContent = речь;
  о.className = вид; void о.offsetWidth; о.classList.add("vid");
  if (плюс) {
    if (!ф.урок) { if (ф.ключ) К.копилка[ф.ключ] = 1; И.серия++; И.пипов += плюс; летит("+" + плюс); if (И.серия === 5 || И.серия === 10 || И.серия === 20) { эл("podskazka").textContent = И.серия + " подряд! Палец огонь"; if (И.серия < 10 || (И.байка && И.строка > И.строки.length - 3) || !хохмить("вау", 0.7)) звуки.чуйка(); } }
  } else if (ф.урок) эл("podskazka").textContent = И.урок < 2 ? "Там «па-пе», а не «по-пи». Запомнил? Дальше!" : "Хрен это не мат. Запомнил? Погнали!";
  else if (прощаю) { помню("lovushka", "1"); эл("podskazka").textContent = "Запомни: грубо, но не мат. На первый раз прощаю"; }
  else {
    И.серия = 0; И.жизни--;
    if (что === "ушло") И.ушло++; else { И.ханжа++; И.зря.push(ф.кого || "хрен"); }
    var бот = эл("zhizni").children[2 - И.жизни];
    if (бот) { бот.outerHTML = робот("#c4573a", "мат"); эл("zhizni").children[2 - И.жизни].classList.add("pal"); }
    эл("zhizni").setAttribute("aria-label", "Жизни: " + И.жизни);
    if (И.жизни === 1) эл("podskazka").textContent = "Последний робот! Соберись";
    if (navigator.vibrate) try { navigator.vibrate([60, 40, 60]); } catch (e) {}
  }
  табло();
}
function летит(текст) {
  var s = document.createElement("span"), о = эл("ochki").getBoundingClientRect(), р = эл("igra").getBoundingClientRect();
  s.className = "letit"; s.textContent = текст; s.style.left = (о.left - р.left) + "px"; s.style.top = "44px"; эл("igra").appendChild(s);
  var a = s.animate ? s.animate([{ transform: "translateY(56px) scale(1.3)", opacity: 0 }, { transform: "translateY(34px)", opacity: 1, offset: 0.25 }, { transform: "translateY(-12px) scale(.7)", opacity: 0 }], { duration: 800, easing: "ease-out" }) : null;
  if (a) a.onfinish = function () { s.remove(); }; else s.remove();
}
function табло() {
  эл("ochki").textContent = И.пипов; эл("seriya").textContent = слово(И.пипов, "пип", "пипа", "пипов").replace(/^\d+ /, "");
  if (И.байка) {
    var n = И.строки.length, h = ""; for (var i = 0; i < n; i++) h += '<i class="' + (И.урок < 3 ? "" : i < И.строка ? "est" : i === И.строка ? "seychas" : "") + '"></i>';
    эл("doroga").innerHTML = h + "<span>финал</span>"; эл("doroga").setAttribute("aria-label", "Байка: " + И.строка + " из " + n);
  } else эл("doroga").innerHTML = "<span>Свободный эфир. Рекорд " + К.рекорд + "</span>";
}

function нажал() {
  if (И.режим !== "игра") return;
  звукВкл(); звуки.свисток();
  эл("knopka").classList.add("zhim"); setTimeout(function () { эл("knopka").classList.remove("zhim"); }, 110);
  if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) {}
  if (!ф || ф.решено || ф.этап !== "тянет" || !ф.заик) return;   // слогов ещё нет: холостой свисток
  var рано = ф.заик < ф.слоги.length;
  if (рано && ф.урок) { эл("podskazka").textContent = "Рано! Дай договорить"; return; }
  if (ф.вид === "мат") { эл("puzyr").classList.add("zapikano"); эл("kapsula").textContent = "ПИП"; эл("kapsula").className = "tih"; }
  else эл("kapsula").className = "";
  решить(ф.вид === "мат" ? (рано ? "чуйка" : "успел") : "ханжа");
}

function шаг(dt) {
  И.часы += dt;
  if (!ф) return;
  var к = КТО[ф.кто], прошло = И.часы - ф.t0;
  if (ф.этап === "ждём") {
    if (прошло < 0) return;
    рисоватьГостя(); табло(); ф.этап = "печать";
  }
  if (ф.этап === "печать") {
    var n = Math.min(ф.начало.length, Math.floor(прошло / 1000 * (И.байка && И.байка.шутка ? 42 : к.букв + 14)));
    if (n > ф.букв) { if (n % 2 && ф.начало[n - 1] !== " ") { звуки.буква(ф.кто); рот(); } ф.букв = n; эл("nachalo").textContent = ф.начало.slice(0, n); }
    if (ф.точка) {                                              // дали посмеяться и пошли на итог
      if (n >= ф.начало.length) { if (!ф.сказал) { ф.сказал = И.часы; эл("puzyr").classList.add("sol"); if (ф.начало.length > 22) эл("puzyr").classList.add("dlinno"); звуки.чуйка(); } if (И.часы - ф.сказал > 2600) конец(); }
      return;
    }
    if (ф.рассказ) {
      if (n < ф.начало.length) return;
      if (!ф.сказал) ф.сказал = И.часы;
      if (И.часы - ф.сказал > 450 + ф.начало.length * 13) дальшеПоЭфиру();
      return;
    }
    if (n >= ф.начало.length && прошло > (ф.видно ? 350 + ф.видно.length * 22 : 0)) { ф.этап = "тянет"; ф.t0 = И.часы; эл("kapsula").textContent = "…"; эл("kapsula").className = "edet"; if (ф.урок) эл("podskazka").textContent = ["Слушай по слогам…", "Та же фраза. Лови буквы…", "А если так?"][И.урок]; }
    return;
  }
  if (ф.этап === "тянет") {
    var з = ф.когда.filter(function (t) { return t <= прошло; }).length;
    if (з > ф.заик) {
      ф.заик = з; звуки.заика(ф.кто, з * 1.6); рот();
      эл("zaika").textContent = ф.слоги[з - 1] + "…" + ф.окСл[з - 1]; эл("kapsula").textContent = ф.слоги[з - 1].split("-").pop() + "…";
      if (ф.урок && з === ф.слоги.length) { эл("podskazka").textContent = ["По-пи-з… Это мат. Жми!", "Па-пе, а не по-пи. Терпи!", "Хре… это хрен, не мат. Терпи!"][И.урок]; эл("knopka").classList.toggle("zovi", ф.вид === "мат"); }
    }
  }
  if (ф.этап === "открыто") {
    var h = Math.min(ф.хвост.length, Math.floor((И.часы - ф.t1) / 1000 * 36));
    if (h > ф.хв) { if (h % 2 && ф.хвост[h - 1] !== " ") { звуки.буква(ф.кто); рот(); } ф.хв = h; эл("hvost").textContent = ф.хвост.slice(0, h); }
  }
  if (!ф.решено) {
    var ждёмПалец = ф.урок && ф.вид === "мат";   // на уроке слово стоит, пока не нажмёшь
    капсула(ждёмПалец ? Math.min(0.72, прошло / ф.T) : прошло / ф.T);
    if (!ждёмПалец && прошло >= ф.T + 60) { решить(ф.вид === "мат" ? "ушло" : "вытерпел"); эл("kapsula").className = ""; }
  } else {
    var беда = ф.решено === "ушло" || ф.решено === "ханжа", читать = (ф.урок ? 1500 : И.байка && И.байка.шутка ? (беда ? 1400 : 750) : беда ? 1500 : 950) + (ф.перед + ф.слово + ф.хвост).length * (И.байка && И.байка.шутка ? 22 : 26);
    if (И.часы - ф.готово > читать && ф.хв >= ф.хвост.length) {
      if (ф.урок) { И.урок++; if (И.урок === 3) помню("urok5", "1"); следующая(150); return; }
      дальшеПоЭфиру();
    }
  }
}
function дальшеПоЭфиру() {
  И.шагов++; И.строка++;
  if (И.жизни <= 0) конец();
  else if (И.байка && И.строка >= И.строки.length) { if (И.байка.точка) точка(И.байка); else конец(); }
  else следующая(90);
}
function кадр(t) {
  var dt = Math.min(50, t - прошлый); прошлый = t;
  if (И.режим === "игра" && !сон) шаг(dt);
  requestAnimationFrame(кадр);
}

/* ---------- программа передач ---------- */
var тайное = location.hash === "#mihalych";   // пришёл по тайной ссылке: показываем то, что ещё не открыто всем
function программа() {
  И.режим = "программа"; ф = null; document.body.className = "";
  прятать(["start", "konec", "koster"]); эл("programma").hidden = false; эл("programma").scrollTop = 0;
  var спис = эл("spisok"); спис.innerHTML = "";
  var ряд = function (кто, имя, низ, что, знак) {
    var b = document.createElement("button"); b.type = "button"; b.className = "ryad" + (что === null ? " zamok" : ""); b.disabled = что === null;
    b.innerHTML = '<span class="mini">' + (кто ? портрет(кто, true) : "?") + '</span><span class="tekst"><b></b><small></small></span><span class="znachok"></span>';
    b.querySelector("b").textContent = имя; b.querySelector("small").textContent = низ; b.querySelector(".znachok").innerHTML = знак;
    if (что !== null) b.addEventListener("click", function () { начать(что); });
    спис.appendChild(b);
  };
  БАЙКИ.forEach(function (б, i) {
    if (б.тайно && !тайное) return;
    var от = открыта(i), р = К.байки[б.id];
    if (б.банк) { var есть = собрано(б.банк), всё = БАНК[б.банк].length; ряд(от ? (i ? "Клавик" : "Серёга") : null, б.имя, от ? (есть ? "В копилке " + есть + " из " + всё + " фраз" : б.низ) : "Сначала пройди «" + БАЙКИ[i - 1].имя + "»", от ? i : null, от ? (р ? свисток(р === 2) : '<i class="idi">▶</i>') : ЗАМОК); return; }
    if (б.анекдоты) { var сл = АНЕКДОТЫ.length - неслышал().length; ряд(б.кто, б.имя, сл ? "Услышал " + сл + " из " + АНЕКДОТЫ.length : б.низ, i, сл === АНЕКДОТЫ.length ? свисток(true) : '<i class="idi">▶</i>'); return; }
    ряд(от ? б.кто : null, от ? б.имя : б.кто + " расскажет…", !от ? "Сначала пройди «" + БАЙКИ[i - 1].имя + "»" : р === 2 ? "Без ошибок!" : р ? "Дослушал. Попробуй без ошибок" : б.низ || "Ещё не слышал", от ? i : null, от ? (р ? свисток(р === 2) : '<i class="idi">▶</i>') : ЗАМОК);
  });
  ряд(К.байки[БАЙКИ[0].id] ? "Серёга" : null, "Свободный эфир", К.байки[БАЙКИ[0].id] ? "Все болтают вперемешку. Рекорд " + К.рекорд : "Откроется после первого эфира", К.байки[БАЙКИ[0].id] ? "свободный" : null, К.байки[БАЙКИ[0].id] ? '<i class="idi">▶</i>' : ЗАМОК);
  if (!помню("lenta") && !эл("lenta") && БАЙКИ.some(function (б) { return б.прораб && (!б.тайно || тайное); })) лента();
  СКОРО.forEach(function (s) { if (!тайное) ряд(null, s.split(". ")[0], s.split(". ")[1], null, ЗАМОК); });
  рисоватьСтупень("stupen", К.всего);
  рисоватьКостёр("k-kostru");
}
function свисток(золото) { return '<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M4 8 H40 A17 17 0 1 1 22 25 V20 H4 Z" fill="' + (золото ? "#f2b01e" : "#b9b2a4") + '" stroke="#1a1612" stroke-width="4" stroke-linejoin="round"/><circle cx="38" cy="25" r="6" fill="#1a1612"/></svg>'; }
var ЗАМОК = '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M11 20 V13 A9 9 0 0 1 29 13 V20" fill="none" stroke="#1a1612" stroke-width="5"/><rect x="5" y="19" width="30" height="22" rx="4" fill="#8d8168" stroke="#1a1612" stroke-width="4"/></svg>';

/* ---------- костёр: мы тебе игру, ты нам фразу ---------- */
function рисоватьКостёр(id) {
  var взяли = К.свои.filter(function (x) { return x.взяли; }).length, о = осталось();
  эл(id).innerHTML = огонь(поленья()) + "<span><b></b><small></small></span>";
  var т = подкинул() ? [горит() ? "Костёр горит до " + доКакого() : "Костёр тлеет, но играть можно", (взяли ? "Твоих фраз в игре: " + взяли + ". " : "") + "Есть ещё? Кидай в поленницу"]
    : о >= 3 ? ["Братишка, подкинь дровишек!", "Вспомни народную фразу. А играй сколько влезет"]
    : о === 2 ? ["Братишка, подкинь дровишек!", "Костру осталось 2 дня. Кинь фразу, и горит месяц"]
    : о === 1 ? ["Братишка, костёр гаснет!", "Последний день. Кинь фразу, и горит месяц"]
    : ["Братишка, подкинь дровишек!", "Костёр догорел. Кинь фразу, и горит месяц"];
  эл(id).querySelector("b").textContent = т[0]; эл(id).querySelector("small").textContent = т[1];
}
function огонь(n) {
  var к = n <= 0 ? 0 : Math.min(1.15, 0.5 + n * 0.13);
  return '<svg class="ogon" viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 78) scale(' + к + ')"><path class="yaz" d="M0 4 C-30 4 -36 -18 -22 -36 C-20 -26 -14 -24 -12 -28 C-16 -48 -2 -58 4 -72 C8 -54 30 -44 26 -16 C24 -2 14 4 0 4 Z" fill="#f2b01e" stroke="#1a1612" stroke-width="4" stroke-linejoin="round"/><path class="yaz y2" d="M0 4 C-16 4 -18 -10 -8 -22 C-6 -16 -2 -18 0 -30 C10 -20 16 -12 12 -4 C10 2 6 4 0 4 Z" fill="#e8622f"/></g>' +
    (к ? "" : '<path d="M44 58 q-8 -10 0 -20 t0 -20 M58 60 q-8 -10 0 -18 t0 -16" fill="none" stroke="#eadfc8" stroke-width="4" stroke-linecap="round" opacity=".6"/>') +
    '<g stroke="#1a1612" stroke-width="4" stroke-linecap="round"><path d="M16 92 L82 76 L86 86 L20 100 Z" fill="#8a5a32" stroke-linejoin="round"/><path d="M84 92 L18 76 L14 86 L80 100 Z" fill="#a56c3d" stroke-linejoin="round"/></g></svg>';
}
var Ф = { потом: null };
function костёр(потом) {
  И.режим = "костёр"; ф = null; Ф.потом = потом === undefined ? null : потом;
  document.body.className = ""; ["start", "konec", "programma"].forEach(function (id) { эл(id).hidden = true; });
  эл("koster").hidden = false; эл("koster").scrollTop = 0; эл("koster").className = "ekran";
  var сам = подкинул();   // уже подкидывал: теперь только по желанию
  эл("k-ogon").innerHTML = огонь(поленья());
  эл("k-zag").textContent = сам ? "Поленница" : "Братишка, подкинь дровишек!";
  эл("k-text").textContent = сам ? "Просить больше не будем, играй. Но если вспомнил хорошую фразу, клади сюда, братишка. Это как донат, только дровами!" : (осталось() ? "" : "Костёр догорел. ") + "Вспомни одну народную фразу: как говорят на самом деле и как выкрутился. Хорошую возьмём в игру, с твоей кличкой.";
  эл("podbrosit").textContent = сам ? "В поленницу!" : "Подбросить!";
  эл("k-zavtra").hidden = сам || осталось() > 0;
  эл("fraza").value = ""; эл("fraza2").value = ""; эл("fraza-err").textContent = ""; эл("k-forma").hidden = false; эл("k-gotovo").hidden = true;
  эл("imya-moe").value = помню("imya") || "";
  эл("k-chern").textContent = Ф.связь ? "Серёга читает всё сам. Хорошую возьмёт в игру. Повторился? Не беда, засчитаем" : "В твоих эфирах фраза выскочит сразу. До Серёги долетит чуть позже"; слова();
}
var МАТЮКИ = /(^|[^а-я])(на|по|за|до|о|у|от|при|вы|ни|раз|рас|отъ|объ|съ|разъ|подъ)?(ху[йяеёию]|хули(?!г)|пизд|бляд|бля($|[^хш])|[её]б[аеиоуылнтк]|манд[аоуы](?![рлтнхг])|залуп)/i;
var НАЕЗД = /(^|[^а-яё])(п[иеі]д[оаи]?р|педик|педрил|гомик|гомосек|жид(ы|ов|а|у|ам)?(?![а-яё])|хохл|хохол|кацап|москал|чурк|чурок|хач(и|ей)?(?![а-яё])|ниг+ер|черножоп|узкоглаз|чмо|шлюх|убью|зарежу|сдохн)/i;   // это не юмор, это наезд
var КАША = /([а-яё])\1{3,}|[^аеёиоуыэюя\s*.,!?…:;"«»()-]{6,}|[a-z]{3,}|\d{4,}|https?:|www\.|@/i;                       // кот по клавиатуре прошёлся или реклама
var ГРУБО = /(говн|жоп|сра[тлн]|сса|ссы|сук[аи]|муда[кч])/i;   // грубо, но не мат: не пикаем
function чистить(id) { return эл(id).value.replace(/[|\[\]]/g, "").replace(/\s+/g, " ").trim(); }
// игрок пишет как есть, прячем сами: ебаться превращается в е*ться
function спрятать(т) {
  return т.split(" ").map(function (w) {
    if (w.indexOf("*") >= 0) return w.replace(/\*+/g, "*");
    if (!МАТЮКИ.test(w)) return w;
    var k = w.toLowerCase().search(/ху|пизд|бл[яь]|[её]б|муд|манд|залуп|говн|жоп|ср|сс|сук/); if (k < 0) return w;
    var корень = /^(пизд|ху|бля|[её]б|муд|манд|залуп|гов|жо|сра|сс|су)/i.exec(w.slice(k)), хвост = w.slice(k + (корень ? корень[0].length : 2));
    return w.slice(0, k) + (k ? "" : w[0]) + "*" + хвост;
  }).join(" ");
}
// где в сырой фразе обрывается мат: «не учи отца ебаться» даёт «ебац»
function собрать() {
  var сырая = чистить("fraza"), м = спрятать(сырая), ц = чистить("fraza2"), сырьё = "";
  if (м.indexOf("*") >= 0 && ц) {
    var a = сырая.split(" "), b = ц.split(" "); while (a.length > 1 && b.length > 1 && !МАТЮКИ.test(a[0]) && a[0].indexOf("*") < 0 && голое(a[0]) === голое(b[0])) { a.shift(); b.shift(); }
    for (var i = 0; i < a.length; i++) {
      var w = a[i], бк = w.replace(/[^а-яё*]/gi, "").toLowerCase(), мт = бк.indexOf("*") >= 0 || МАТЮКИ.test(w);
      сырьё += мт ? (бк.indexOf("*") >= 0 ? бк.split("*")[0] : бк.slice(0, Math.max(1, Math.min(бк.length - 1, бк.search(/ху|пизд|бл[яь]|[её]б|муд|манд|залуп|говн|жоп|ср|сс|сук/) + 3)))) : бк;
      if (мт) break;
    }
  }
  return { м: м, ц: ц, сырьё: сырьё, п: м.indexOf("*") >= 0 && ц ? строка("| " + м + " | " + ц + " | | " + сырьё) : null };
}
function слова() {
  var с = собрать(); эл("podbrosit").disabled = !(с.м && с.ц);
  var сл = с.п && с.п.концы[0].сл;
  эл("k-vid").textContent = с.п ? "Услышат: «" + (с.п.начало ? с.п.начало + " " : "") + с.п.матСл[с.п.матСл.length - 1] + "…» или «…" + сл[сл.length - 1] + "…»" : "";
}
// две буквы разницы не считаем: «Тамары» и «Тамарки» одна и та же фраза
function похоже(а, б) {
  if (а === б) return true; if (а.length < 12 || Math.abs(а.length - б.length) > 2) return false;
  var п = [], i, k; for (k = 0; k <= б.length; k++) п[k] = k;
  for (i = 1; i <= а.length; i++) { var л = п[0]; п[0] = i; for (k = 1; k <= б.length; k++) { var т = п[k]; п[k] = Math.min(п[k] + 1, п[k - 1] + 1, л + (а[i - 1] === б[k - 1] ? 0 : 1)); л = т; } }
  return п[б.length] <= 2;
}
function подбросить() {
  var с = собрать(), ош = "", просто = function (x) { return x.toLowerCase().replace(/ё/g, "е").replace(/[^а-я ]/g, "").replace(/\s+/g, " ").trim(); };
  if (с.м.length > 60 || с.ц.length > 60) ош = "Длинно, гость задохнётся. До 60 знаков";
  else if (с.м.split(" ").length < 3) ош = "Коротковато. Хотя бы три слова";
  else if (с.м.indexOf("*") < 0) ош = ГРУБО.test(с.м) ? "Это грубо, но ещё не мат. Нужен настоящий!" : "А мат-то где? В первой строке пиши как есть, спрячем сами";
  else if (НАЕЗД.test(чистить("fraza") + " " + с.ц)) ош = "Это наезд, а не шутка. Если материться, то с умом! 🤓🎓";
  else if (КАША.test(чистить("fraza")) || КАША.test(с.ц)) ош = "Это клавиатура чихнула? Давай по-русски, как люди говорят";
  else if (МАТЮКИ.test(с.ц) || с.ц.indexOf("*") >= 0) ош = "Во второй строке должно быть прилично";
  else if (просто(с.м) === просто(с.ц)) ош = "Это одно и то же. Чем выкрутился-то?";
  else if (!просто(с.м).split(" ").some(function (w) { return w.length > 2 && (" " + просто(с.ц) + " ").indexOf(" " + w + " ") >= 0; })) ош = "Фраза должна быть та же самая. Поменяй только мат на приличное";
  else if (К.свои.some(function (x) { return похоже(просто(x.ц || x.т), просто(с.ц)); })) ош = "Эту ты уже подкидывал. Давай другую";
  эл("fraza-err").textContent = ош; if (ош) return;
  var запись = "| " + с.м + " | " + с.ц + " | | " + с.сырьё;
  var есть = НАРОД.concat(ПЕРЕКУР, ЧУЖИЕ.map(function (x) { return x.ф; })).some(function (s) { var р = строка(s); return р.концы.some(function (к) { return похоже(просто(р.начало + " " + к.т), просто(с.ц)); }); });
  var своя = { т: запись, ц: с.ц }; if (есть) своя.id = "есть";   // такая уже горит: человеку засчитываем, Серёге второй раз не шлём
  помню("imya", чистить("imya-moe")); К.свои.push(своя); К.костёр = Math.max(Date.now(), К.костёр || 0) + (К.свои.length > 1 ? 0 : ИГРА.месяц * 864e5); сохранить();
  отправить(своя);
  звуки.чуйка(); эл("k-ogon").innerHTML = огонь(9); эл("koster").className = "ekran gorit";
  var первая = К.свои.length === 1, до = "Костёр горит до " + доКакого() + ", играй сколько влезет. ";
  эл("k-zag").textContent = первая ? "Разгорелось, братишка!" : "Спасибо, братишка!"; эл("k-forma").hidden = true; эл("k-gotovo").hidden = false; эл("k-zavtra").hidden = true;
  эл("k-skolko").textContent = есть ? (первая ? "Такая у нас уже горит. Значит, народная, наш человек! " + до : "Такая уже в поленнице. Но раз вспомнил, спасибо!")
    : первая ? "Поздравляем! " + до + "Твоя фраза выскочит в ближайшем эфире" : "В поленнице твоих фраз: " + К.свои.length + ". Эта выскочит в ближайшем эфире";
}

/* ---------- приёмник: фраза летит Серёге, взятые прилетают всем ---------- */
var ЧУЖИЕ = [];
function отправить(x) {
  if (!ИГРА.приёмник || x.id || !window.fetch) return;
  fetch(ИГРА.приёмник, { method: "POST", body: JSON.stringify({ фраза: x.т, имя: помню("imya") || "" }) })
    .then(function (r) { return r.json(); }).then(function (о) { if (о.id) { x.id = о.id; сохранить(); } }).catch(function () {});   // не долетела: попробуем в следующий раз
}
function связь() {
  if (!ИГРА.приёмник || !window.fetch) return;
  fetch(ИГРА.приёмник).then(function (r) { return r.json(); }).then(function (все) {
    if (!Array.isArray(все)) return; Ф.связь = true;
    ЧУЖИЕ = все.filter(function (x) { return x && typeof x.ф === "string" && x.ф.split("|").length === 5; }).map(function (x) { return { id: x.id, ф: x.ф, имя: String(x.имя || "").slice(0, 20) }; });
    К.свои.forEach(function (x) {
      if (x.id && !x.взяли && ЧУЖИЕ.some(function (ч) { return ч.id === x.id; })) x.взяли = 1;
    });
    сохранить(); К.свои.filter(function (x) { return !x.id && x.т.split("|").length === 5; }).slice(0, 3).forEach(отправить);
    if (И.режим === "программа") программа();
  }).catch(function () {});
}

/* ---------- конец эфира ---------- */
function перечень(a) {
  var u = a.filter(function (x, i) { return a.indexOf(x) === i; });
  return u.length < 2 ? u.join("") : u.slice(0, -1).join(", ") + " и " + u[u.length - 1];
}
function конец() {
  var дошёл = !!И.байка && И.жизни > 0, чисто = дошёл && И.жизни === 3, было = К.всего, новыйРекорд = !И.байка && И.пипов > К.рекорд;
  И.режим = "конец"; ф = null;
  К.всего += И.пипов;
  if (дошёл) К.байки[И.байка.id] = Math.max(К.байки[И.байка.id] || 0, чисто ? 2 : 1);
  if (новыйРекорд) К.рекорд = И.пипов;
  var ш = И.байка && И.байка.шутка;
  if (ш) { недослушал = дошёл ? null : ш.id; if (дошёл) { К.анекдоты[ш.id] = 1; К.прошлый = ш.id; } }
  сохранить();
  var повышен = ступень(К.всего) > ступень(было), хорошо = дошёл || новыйРекорд;
  И.звание = КАРЬЕРА[ступень(К.всего)][1]; И.хорошо = хорошо;
  эл("rozha").src = !хорошо ? "rugan.webp" : И.байка && И.байка.прораб ? КТО["Михалыч"].сдал : "ehid.webp";
  эл("kak").textContent = дошёл ? "Базар запикан!" : новыйРекорд ? "Новый рекорд: " + И.пипов : И.байка ? "Эфир прервали!" : "Вывели из студии";
  эл("listok").className = дошёл ? "" : "rvan"; эл("listok").hidden = !И.байка;
  эл("listok").textContent = дошёл ? (И.байка.банк ? мудрость(И.байка.банк) : ш ? "«" + ш.имя + "». Услышал " + (АНЕКДОТЫ.length - неслышал().length) + " из " + АНЕКДОТЫ.length : И.байка.финал) : И.байка ? (И.байка.банк ? "Народ требует продолжения!" : случ(СОРВАЛ)) : "";
  эл("pohvala").textContent = чисто ? случ(БЕЗ_ОШИБОК) : дошёл ? случ(ПОХВАЛА) : И.зря.length ? "Зря запикал: " + перечень(И.зря) : "";
  эл("plus").textContent = "+" + слово(И.пипов, "пип", "пипа", "пипов");
  эл("povysili").textContent = повышен ? "Повышение!" : "";
  рисоватьСтупень("stupen2", было);
  var д = И.байка && !ш ? БАЙКИ.indexOf(И.байка) + 1 : -1, есть = дошёл && !ш && !И.байка.прораб && д < БАЙКИ.length;
  И.дальше = есть ? д : И.что;
  эл("dalshe").textContent = ш && дошёл ? (неслышал().length ? "Следующий!" : "По второму кругу") : есть ? "Дальше!" : дошёл || !И.байка || И.байка.банк ? "Ещё раз" : "Дослушать!";
  эл("hvast").textContent = "Похвастаться";
  эл("k-kostru2").hidden = подкинул() || осталось() > 2; if (!эл("k-kostru2").hidden) рисоватьКостёр("k-kostru2");
  document.body.className = ""; эл("konec").hidden = false; эл("konec").scrollTop = 0; эл("konec").className = "ekran";
  if (!хохмить(хорошо ? "выиграл" : "проиграл")) звуки.укулеле(!хорошо);
  var мойИ = И;
  setTimeout(function () { if (И !== мойИ) return; рисоватьСтупень("stupen2", было); requestAnimationFrame(function () { setTimeout(function () { if (И !== мойИ) return; рисоватьСтупень("stupen2", К.всего); if (повышен) звуки.чуйка(); else звуки.дзынь(); эл("stupen2").classList.toggle("rost", повышен); }, 500); }); }, 200);
}
function мудрость(б) { var а = МУДРОСТЬ; К.мудр = (К.мудр || 0) + 1; сохранить(); return "Народная мудрость: «" + а[К.мудр % а.length] + "»"; }
function хвастаться() {
  var п = ИГРА[ИГРА.площадка], т = "А ты запикал свой базар?\n" + (И.хорошо ? "Я запикал " + (И.байка ? "«" + И.байка.имя + "»" : слово(И.пипов, "раз", "раза", "раз")) : "Меня вывели из эфира" + (И.байка ? " «" + И.байка.имя + "»" : "")) + ". Моё звание: " + И.звание +
    (И.зря.length ? ".\nЗря запикал: " + перечень(И.зря) : "") + (п.адрес ? "\n" + п.адрес : "");
  return ВК.похвастаться(т, function (с) { эл("hvast").textContent = с; }, function () { эл("hvast").textContent = "Не вышло"; });
  var скопировал = function () { эл("hvast").textContent = "Скопировано!"; }, нет = function () { эл("hvast").textContent = "Не вышло"; };
  var копия = function () { try { navigator.clipboard.writeText(т).then(скопировал, нет); } catch (e) { нет(); } };
  if (navigator.share) navigator.share({ text: т }).catch(function (e) { if (e.name !== "AbortError") копия(); }); else копия();
}

/* ---------- открытие проекта: красная ленточка. Один раз каждому, по ссылке #mihalych всегда ---------- */
function лента() {
  var э = document.createElement("section"); э.id = "lenta"; э.setAttribute("role", "dialog"); э.setAttribute("aria-label", "Открытие проекта Прораб Михалыч");
  э.innerHTML = '<div class="l-shit"><p>Открывается проект</p><h2>Прораб Михалыч</h2><small>По просьбе Остапа из Одессы</small></div><div class="l-scena"><img src="mihalych-sdal.webp" alt=""><i class="l-l"></i><i class="l-p"></i><b class="l-bant"></b></div><button type="button" class="doska knop k1">✂ Режь ленточку!</button>';
  эл("igra").appendChild(э); var кн = э.querySelector("button"), резали = false; кн.focus({ preventScroll: true });
  function резать() {
    if (резали) return; резали = true; звукВкл(); э.classList.add("rezano"); помню("lenta", "1");
    звуки.щёлк(); if (!хохмить("выиграл")) звуки.чуйка();
    for (var i = 0; i < 46; i++) { var к = document.createElement("u"); к.style.cssText = "left:" + Math.random() * 100 + "%;background:" + случ(["#f2b01e", "#5a9e7f", "#e8892f", "#eadfc8"]) + ";animation-delay:" + Math.random() * 0.9 + "s"; э.appendChild(к); }
    э.querySelector("p").textContent = "Проект открыт!"; кн.textContent = "▶ Заходи!";
    setTimeout(function () { кн.addEventListener("click", function () { э.remove(); начать(БАЙКИ.findIndex(function (б) { return б.прораб; })); }); }, 500);
  }
  кн.addEventListener("click", резать); э.querySelector(".l-scena").addEventListener("click", резать);
}

/* ---------- кнопки ---------- */
на("pusk", "click", function () { if (АНЕКДОТЫ.some(function (а) { return "#" + а.id === location.hash; })) return начать(БАЙКИ.findIndex(function (б) { return б.анекдоты; })); if (location.hash === "#mihalych") return лента(); звукВкл(); if (К.всего || К.байки[БАЙКИ[0].id]) программа(); else начать(0); });
на("dalshe", "click", function () { начать(И.дальше); });
на("k-programme", "click", программа);
// посреди эфира: «Меню» бросает эфир и уводит в меню игры, анекдот потом начнётся с того же. Пауза останавливает всё
function вМеню() { if (И.режим !== "игра" && И.режим !== "пауза") return; if (И.байка && И.байка.шутка) недослушал = И.байка.шутка.id; эл("pauza").hidden = true; программа(); }
function пауза() { if (И.режим !== "игра") return; И.режим = "пауза"; звукПаузы(); эл("pauza").hidden = false; эл("p-dalshe").focus({ preventScroll: true }); }
function продолжить() {
  if (И.режим !== "пауза") return;
  эл("pauza").hidden = true; звукВкл(); эл("knopka").classList.remove("zovi");
  if (ф && !ф.решено) { if (ф.точка) точка(И.байка); else следующая(700); рисоватьГостя(); }   // недосказанную фразу гость начинает заново
  И.режим = "игра";
}
function звукПаузы() { эл("p-zvuk").textContent = зв.есть ? "Выключить звук" : "Включить звук"; }
эл("nazad").addEventListener("click", function () { this.blur(); вМеню(); });
эл("p-menyu").addEventListener("click", вМеню);
эл("stop").addEventListener("click", function () { this.blur(); пауза(); });
эл("p-dalshe").addEventListener("click", продолжить);
эл("p-zvuk").addEventListener("click", function () { зв.есть = зв.хохмы = !зв.есть; помню("zvuk", зв.есть ? "1" : "0"); звукВкл(); кран(); кнопкаЗвука(); звукПаузы(); });
document.addEventListener("keydown", function (e) { if (e.code !== "Escape" || e.repeat) return; if (И.режим === "игра") пауза(); else продолжить(); });
if (ИГРА.площадка === "вк") [].forEach.call(document.querySelectorAll(".na-sajt"), function (a) { a.hidden = true; });
["k-kostru", "k-kostru2"].forEach(function (id) { на(id, "click", function () { костёр(); }); });
на("k-nazad", "click", программа);
["fraza", "fraza2"].forEach(function (id) { на(id, "input", function () { эл("fraza-err").textContent = ""; слова(); }); });
на("podbrosit", "click", подбросить);
на("k-igrat", "click", function () { if (Ф.потом === null || (typeof Ф.потом === "number" && !БАЙКИ[Ф.потом].банк)) начать(0); else начать(Ф.потом); });
на("hvast", "click", хвастаться);
на("knopka", "pointerdown", function (e) { e.preventDefault(); нажал(); });
на("knopka", "contextmenu", function (e) { e.preventDefault(); });
на("zvuk", "click", function () {                 // первое нажатие сразу глушит всё, потом без хохм, потом снова всё
  if (зв.хохмы) зв.есть = зв.хохмы = false; else if (!зв.есть) зв.есть = true; else зв.хохмы = true;
  кран();
  помню("zvuk", зв.хохмы ? "1" : зв.есть ? "2" : "0"); звукВкл(); кнопкаЗвука(); this.blur();
  if (И.режим === "игра" && !(ф && ф.урок)) эл("podskazka").textContent = зв.хохмы ? "Звук: всё, с хохмами" : зв.есть ? "Звук: без хохм" : "Тишина в студии";
});
document.addEventListener("keydown", function (e) {
  if (И.режим !== "игра" || (e.code !== "Space" && e.code !== "Enter")) return;
  e.preventDefault(); if (!e.repeat) нажал();
});
кнопкаЗвука();
эл("zhizni").innerHTML = [0, 1, 2].map(function () { return робот("#5a9e7f"); }).join("");
// три кривые дощечки. Значки свои, от руки: экран, самолётик, болталка
var ЗНАЧКИ = {
  yt: '<path d="M4 7 Q17 3 30 7 L31 26 Q17 30 4 27 Z" fill="#fff"/><path d="M14 11 L24 17 L14 23 Z" fill="#1a1612"/>',
  tg: '<path d="M3 17 L32 4 L26 29 L17 22 L12 28 L11 20 Z" fill="#fff"/><path d="M11 20 L25 10 L17 22" fill="none"/>',
  sajt: '<path d="M4 17 L18 4 L32 16" fill="none"/><path d="M8 15 L18 6 L28 15 L27 30 L9 30 Z" fill="#fff"/><path d="M15 30 L15 21 L21 21 L21 30" fill="none"/>',
  vk: '<path d="M4 5 L31 6 L30 23 L18 23 L11 30 L11 23 L4 22 Z" fill="#fff"/><path d="M11 11 L24 12 M11 17 L20 17.5" fill="none"/>'
};
["kuda", "kuda2", "kuda3"].forEach(function (id) {
  if (!эл(id)) return;
  ИГРА[ИГРА.площадка].куда.forEach(function (к) {
    var a = document.createElement("a"), s = document.createElement("span");
    a.className = "doska ujti " + к[2]; a.href = к[1]; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<svg viewBox="0 0 35 34" aria-hidden="true" stroke="#1a1612" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">' + ЗНАЧКИ[к[2]] + '</svg>';
    s.textContent = к[0]; a.appendChild(s); эл(id).appendChild(a);
  });
});

/* ---------- книга жалоб и предложений: улетает в бота ---------- */
function книга() {
  эл("kn-tekst").value = помню("kniga") || ""; эл("kn-imya").value = помню("imya") || "";
  эл("kn-otvet").textContent = ""; эл("kn-forma").hidden = false; эл("kn-gotovo").hidden = true; жалоба(); эл("kniga").hidden = false;
}
function жалоба() { помню("kniga", эл("kn-tekst").value); эл("kn-poslat").disabled = эл("kn-tekst").value.trim().length < 5; }
function пожаловаться() {
  var т = эл("kn-tekst").value.trim(), о = эл("kn-otvet"), к = эл("kn-poslat"), имя = эл("kn-imya").value.trim();
  if (НАЕЗД.test(т) || /https?:|www\.|t\.me/i.test(т)) { о.textContent = "Ругать игру можно, людей нет. И ссылки не проходят"; return; }
  помню("imya", имя); к.disabled = true; о.textContent = "Летит…";
  fetch(ИГРА.приёмник, { method: "POST", body: JSON.stringify({ книга: т, имя: имя }) }).then(function (r) {
    if (r.ok) { помню("kniga", ""); эл("kn-forma").hidden = true; эл("kn-gotovo").hidden = false; звуки.чуйка(); return; }
    к.disabled = false; о.textContent = r.status === 429 ? "Книга дымится! Попробуй через часок, текст сохранили" : "Не приняли. Напиши по-человечески, хоть пару слов";
  }).catch(function () { к.disabled = false; о.textContent = "Не улетело. Проверь интернет и нажми ещё раз, текст сохранили"; });
}
["k-knige", "k-knige0", "k-knige2"].forEach(function (id) { на(id, "click", книга); });
на("kn-tekst", "input", function () { эл("kn-otvet").textContent = ""; жалоба(); });
на("kn-poslat", "click", пожаловаться);
["kn-zakryt", "kn-zakryt2"].forEach(function (id) { на(id, "click", function () { эл("kniga").hidden = true; }); });

/* ---------- игра на экран телефона и слово про слежку ---------- */
var установка = null, иконка = window.matchMedia && matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
var наСайте = false;
window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); установка = e; });
window.addEventListener("appinstalled", function () { иконка = true; наЭкран(); эл("domoj").hidden = true; });
function наЭкран() { ВК.умеет("VKWebAppAddToHomeScreen", function (да) { ["na-ekran", "na-ekran2"].forEach(function (id) { if (эл(id)) эл(id).hidden = !да; }); }); }
function какСохранить() {
  return ВК.послать("VKWebAppAddToHomeScreen").catch(function () {});
  if (установка) { var у = установка; установка = null; у.prompt(); return; }
  var u = navigator.userAgent, яблоко = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1), внутри = /; wv\)|FBAN|FBAV|Instagram|VKAndroid|VKClient|Telegram/i.test(u) || (яблоко && !/Safari\//.test(u));
  var шаги = внутри ? ["Открой игру в обычном браузере: три точки вверху, «Открыть в браузере»", "Там снова нажми «Игру на экран»"]
    : яблоко ? ["Нажми «Поделиться», это квадратик со стрелкой", "Пролистай и выбери «На экран „Домой“»", "Нажми «Добавить»"]
    : /Android/.test(u) ? ["Нажми три точки в углу браузера", "Выбери «Добавить на главный экран» или «Установить»"]
    : ["Нажми Ctrl+D, и игра в закладках", "В Chrome и Edge можно и на рабочий стол: значок установки справа в адресной строке"];
  var о = эл("d-shagi"); о.innerHTML = ""; шаги.forEach(function (ш) { var li = document.createElement("li"); li.textContent = ш; о.appendChild(li); });
  эл("d-kopia").textContent = "Скопировать ссылку"; эл("domoj").hidden = false;
}
["na-ekran", "na-ekran2"].forEach(function (id) { на(id, "click", какСохранить); });
на("d-zakryt", "click", function () { эл("domoj").hidden = true; });
на("d-kopia", "click", function () { var b = this; try { navigator.clipboard.writeText("").then(function () { b.textContent = "Скопировано!"; }, function () { b.textContent = ""; }); } catch (e) { b.textContent = ""; } });
if (наСайте && "serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});   // чтобы игра открывалась и без интернета
// приложение висело свёрнутым, а на сайте уже новое: обновляемся сами, но не посреди эфира и не под рукой у пишущего
var своя = (/\?v=(\d+)/.exec((document.querySelector('script[src*="igra.js"]') || {}).src) || [])[1], смотрел = Date.now();
function свежее() {
  if (!наСайте || !своя || document.hidden || Date.now() - смотрел < 20000) return;
  смотрел = Date.now();
  fetch("./", { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (т) {
    var н = (/igra\.js\?v=(\d+)/.exec(т) || [])[1];
    if (!н || +н <= +своя || ["старт", "программа"].indexOf(И.режим) < 0 || !эл("kniga").hidden || !эл("domoj").hidden) return;
    try { if (sessionStorage.getItem("zapikai_v") === н) return; sessionStorage.setItem("zapikai_v", н); } catch (e) { return; }
    location.reload();
  }).catch(function () {});
}
document.addEventListener("visibilitychange", свежее);
window.addEventListener("focus", свежее);
setInterval(свежее, 60000);
наЭкран();
связь();
var сон = false;
ВК.спит = function () { сон = true; if (зв.ctx) зв.ctx.suspend(); };
ВК.проснулся = function () { сон = false; if (зв.ctx) зв.ctx.resume(); };
document.addEventListener("visibilitychange", function () { if (document.hidden) ВК.спит(); else ВК.проснулся(); });
эл("pusk").disabled = false; эл("pusk").textContent = "▶ Играть";
requestAnimationFrame(function (t) { прошлый = t; кадр(t); });
