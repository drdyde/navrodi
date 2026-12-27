/* =========================================================
   НАВРОДИ · АХ…ИГЕННО ХУЛИ… ГАН… СКИЙ ПОДЪ…КАСТ С И-И
   Всё, что меняется, лежит здесь, вверху файла.
   Новый выпуск = одна строчка в списке ВЫПУСКИ (самый новый сверху).
   Настроение одним словом: "весело", "никак", "грустно".
   пипы = сколько раз запикано (число). Пока не знаем — пиши "".
   ========================================================= */

var ССЫЛКИ = {
  telegram:   "https://t.me/navrodi",
  youtube:    "https://www.youtube.com/@PiiPecPodcast",   // пусто = кнопки YouTube нет. Канал «пИИп-ец Подкаст»
  bot:        "https://t.me/navrodi_podcast_bot",
  vk:         "https://vk.com/piipecpodcast",             // пусто = кнопки ВКонтакте нет
  tiktok:     "",   // появится — вписать ссылку, кнопка добавится сама
  kopilka:    ""    // ссылка на донаты (появится — кнопка оживёт)
};

// Разделы сайта (меню)
var РАЗДЕЛЫ = [
  { id: "glavnaya",     имя: 'эф<span class="ii">ИИ</span>р', робот: true, путь: "./" },
  { id: "igra",         имя: "Запикай базар! 🧩", путь: "igra/" },
  { id: "music",        имя: "Мьюзик 🎧", путь: "music.html" },
  { id: "vypuski",      имя: "Нахули… ганили 🎙️",    путь: "vypuski.html" },
  { id: "blagodarnosti",имя: "Бляя… годарности 🐖", путь: "blagodarnosti.html" },
  { id: "kto",          имя: "Об нас…👀",          путь: "kto.html" }
  // Песни спрятаны до лучших времён. Вернуть: { id: "pesni", имя: "Песни", путь: "pesni.html" },
];

// Постоянные — завсегдатаи кухни (ИИ)
// лицо = своя картинка вместо робота: igra/ИМЯ-rob.webp, а до 16 января igra/ИМЯ-ng.webp (Дед Мороз). Нет лица, рисуем робота
var ГОСТИ = [
  { имя: "Клавик", кто: "Claude", цвет: "#e8892f", лицо: "klavik", заметка: "Ботан в очках. От мата краснеет, но терпит." },
  { имя: "Генчик", кто: "Gemini", цвет: "#5a9e7f", лицо: "genchik", заметка: "Зелёнкин. Оборзевший крокодил." },
  { имя: "Жора",  кто: "GPT",    цвет: "#c4573a", заметка: "Скоро в эфире." },
  { имя: "Гриша", кто: "Grok",   цвет: "#eadfc8", заметка: "Скоро в эфире." }
];

// Гости — кто угодно: другие ИИ, люди. Новый гость = одна строчка.
// тип: "ИИ" или "человек". Пример:
// { имя: "Вася", кто: "сосед", тип: "человек", заметка: "Пришёл за солью, остался на выпуск." },
var ГОСТИ_ЭФИРА = [
];

// Выпуски: самый новый — сверху
var ВЫПУСКИ = [
  // эфир = ссылка на полный выпуск, шортс = ссылка на короткий ролик (можно оставить "")
  // вышел, длина, текст, главы = для отдельной страницы выпуска («О чём трём»). Есть текст, будет и страница: её делает sobrat_poisk.py
  // плитка, рисунок, шортсПлитка, шортсРисунок = для квадратиков на главной (последний эфир, последний шортс и эфир перед ним). Нет рисунка, встанет лицо гостя
  { номер: 3, название: "Довёл нейросеть до слёз и показываю нашу игру", гость: "Генчик",
    настроение: "грустно", пипы: "", дата: "24 декабря", эфир: "https://www.youtube.com/watch?v=4y1PghfIO4E", шортс: "https://www.youtube.com/shorts/HNO6UN1KgYo",
    плитка: "Довёл нейросеть до слёз", рисунок: "plitka-003.webp", шортсПлитка: "Генчик-плакса", шортсРисунок: "plitka-plaksa.webp",
    вышел: "2026-12-25T02:15:11-08:00", длина: "32:56",
    текст: ["У меня в гостях две нейросети. Одну я хвалю, а вторая обижается: шмыгает носом, собирается уходить и не уходит. Посмотрим, чем кончится.",
      "Потом показываю народную игру «Запикай базар!», которую мы собрали вместе с ИИ. Герой вот-вот ляпнет крепкое словцо, а ты успей нажать «ПИП». Нажал зря, сам виноват.",
      "Живой мужик против нейросетей. Без сценария, косяки не вырезаем."] },
  { номер: 2, плитка: "Как быстро разбогатеть?", название: "Как быстро разбогатеть? Подкаст года с главным программистом планеты", гость: "Клавик",
    настроение: "весело", пипы: "", дата: "23 декабря", эфир: "https://www.youtube.com/watch?v=dwwZ9rP9I6o", шортс: "https://www.youtube.com/shorts/da368Qer0Ro",
    вышел: "2026-12-23T01:09:32-08:00", длина: "52:03",
    текст: ["Ищем, как разбогатеть по-быстрому, и проверяем все способы на собственной шкуре. В гостях главный программист планеты Клавесин Клавикович Антропиков. Стёб, подъ€бы, крипта, бот и Lamborghini, которого пока нет.",
      "Серёга и Клавик вживую собирают криптобота для биткоина и эфира. Старт 20 евро, пока на бумаге: сделки понарошку, цены настоящие. Продолжение в конце января: посмотрим, что стало с двадцаткой.",
      "Это юмор и эксперимент, а не финансовый совет. Свечи новогодние, банк не пострадал."],
    главы: [["0:00", "Подкаст года: бабочка, кепка и визг поклонниц"], ["9:26", "Банк, скотч и три свечи: а вы что подумали?"], ["18:01", "Человек пилил полгода, ИИ сделает за вечер?"],
      ["20:21", "Кому доверить двадцатку: Осторожный, Охотник или Пофигист?"], ["27:11", "Год на крипте за 25 секунд: Пофигист летит на дно"], ["31:23", "Как Пофигист сделал из 20 евро 86. И как всё слил"], ["41:46", "Правило банкира, Lamborghini и бот-обормот"]] },
  { номер: 1, название: "В гостях Генчик, оборзевший крокодил", гость: "Генчик",
    настроение: "весело", пипы: "", дата: "21 декабря", эфир: "https://www.youtube.com/watch?v=H7LqyVxyCTk", шортс: "https://www.youtube.com/shorts/raR-IH8edvY",
    вышел: "2026-12-21T01:42:23-08:00", длина: "1:09:54",
    текст: ["Первый эфир. Сергей Навроди позвал в гости ИИ по имени Генчик, а тот решил, что он тут главный. Без сценария, вживую, с косяками."] }
];

// Песни
var ПЕСНИ = [
  { название: "Don't Worry, Be Happy", заметка: "Своя переделка под укулеле. Готовится.", настроение: "весело", ссылка: "" }
];

// Навроди Мьюзик (music.html), пишем по-русски, через мягкий знак. Новый релиз = новая запись СВЕРХУ. Звук и картинки лежат в папке muzyka/
// В звук кладём только ОТРЫВКИ, целые треки сюда не заливать. Мат только под свистком.
// магазины: вышел релиз, вписать сюда { имя: "Spotify", ссылка: "https://…" }, кнопки встанут вместо «скоро»
var МУЗЫКА = [
  { название: "Чик-чикаа", обложка: "muzyka/chik-oblozhka.webp", ролик: "muzyka/chik-rolik.mp4", кадр: "muzyka/chik-kadr.webp",
    фраза: "Мужик искал любимую у Гугла и тиктокеров. И вот что вышло.",
    вопрос: "Что он сказал?", ответ: "Он сказал: «Фьюить!» А ты что подумал? 😉",
    // образец = что стоит в белой плашке на главной. Вышло другое, вписать другое (особо = ломаными буквами, можно "")
    образец: { трек: "Чик-чикаа", версия: "Поц версия 😎", особо: "Хулиганская" },
    версии: [
      { имя: "Нежная", заметка: "для тех, кто ещё верит", цвет: "#5a9e7f", звук: "muzyka/chik-nezhnaya.mp3", длина: 37 },
      { имя: "Поц версия", заметка: "для тех, кто уже проверил", цвет: "#e8892f", звук: "muzyka/chik-poc.mp3", длина: 34 },
      { имя: "Поц версия, хулиганская", заметка: "со свистком, там бабушка слушает", цвет: "#c4573a", звук: "muzyka/chik-huligan.mp3", длина: 25 }
    ],
    // целиком = ролик на YouTube, где трек звучит от начала до конца (можно убрать)
    целиком: { версия: "Поц версия, хулиганская", заметка: "Эфир отменили, а трек поставили. Мат под свистком.", ссылка: "https://www.youtube.com/watch?v=GDLqeIA_Mxg" },
    магазины: [] }
];

/* ======= ниже — механика, трогать не нужно ======= */

// до 16 января фон снежный, с буграми и ёлками, потом просто светлый (та же дата, что в elka.js)
if (new Date() < new Date(2027, 0, 16)) document.documentElement.classList.add("zima");

var ЦВЕТ = { "весело": "#e8892f", "никак": "#5a9e7f", "грустно": "#c4573a" };

function робот(цвет, px, лицо) {
  var ink = "#1a1612";
  // лицо: "" обычный, "подмиг", "думает", "мат"
  var глаз = function (x) { return '<rect x="' + x + '" y="28" width="18" height="18" rx="4" fill="#fff" stroke="' + ink + '" stroke-width="3"/>'; };
  var зрачок = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="7" height="8" rx="2" fill="' + ink + '"/>'; };
  var рот = '<path d="M24 58 L56 58 M30 54 L30 62 M40 54 L40 62 M50 54 L50 62" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>';
  var лицоSVG;
  if (лицо === "подмиг") лицоSVG = глаз(18) + зрачок(28, 33) + '<path d="M44 38 Q53 30 62 38" fill="none" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M26 56 Q40 66 54 56" fill="none" stroke="' + ink + '" stroke-width="3.5" stroke-linecap="round"/>';
  else if (лицо === "думает") лицоSVG = глаз(18) + глаз(44) + зрачок(28, 30) + зрачок(54, 30) +
    '<path d="M30 59 Q36 55 42 59 T54 59" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M66 70 C58 74 50 72 48 66" fill="none" stroke="' + ink + '" stroke-width="3.5" stroke-linecap="round"/><circle cx="47" cy="64" r="4" fill="' + цвет + '" stroke="' + ink + '" stroke-width="2.5"/>';
  else if (лицо === "мат") лицоSVG = глаз(18) + глаз(44) + зрачок(28, 35) + зрачок(46, 35) +
    '<path d="M16 26 L36 32 M64 26 L44 32" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="20" y="52" width="40" height="13" rx="2" fill="' + ink + '"/><text x="40" y="62.5" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="11" fill="#f2b01e">#@!</text>';
  if (лицоSVG) return '<svg class="robot" viewBox="0 0 80 84" width="' + px + '" height="' + Math.round(px * 1.05) + '" aria-hidden="true">' +
    '<path d="M40 4 L40 16" stroke="' + (цвет === "#eadfc8" ? "#eadfc8" : цвет) + '" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="5" r="5" fill="#c4573a"/>' +
    '<rect x="8" y="16" width="64" height="56" rx="12" fill="' + цвет + '" stroke="' + ink + '" stroke-width="3"/>' +
    '<rect x="2" y="34" width="8" height="18" rx="3" fill="' + цвет + '" stroke="' + ink + '" stroke-width="2"/><rect x="70" y="34" width="8" height="18" rx="3" fill="' + цвет + '" stroke="' + ink + '" stroke-width="2"/>' +
    лицоSVG + '</svg>';
  return '<svg class="robot" viewBox="0 0 80 84" width="' + px + '" height="' + Math.round(px * 1.05) + '" aria-hidden="true">' +
    '<path d="M40 4 L40 16" stroke="' + (цвет === "#eadfc8" ? "#eadfc8" : цвет) + '" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="5" r="5" fill="#c4573a"/>' +
    '<rect x="8" y="16" width="64" height="56" rx="12" fill="' + цвет + '" stroke="' + ink + '" stroke-width="3"/>' +
    '<rect x="2" y="34" width="8" height="18" rx="3" fill="' + цвет + '" stroke="' + ink + '" stroke-width="2"/><rect x="70" y="34" width="8" height="18" rx="3" fill="' + цвет + '" stroke="' + ink + '" stroke-width="2"/>' +
    '<rect x="18" y="28" width="18" height="18" rx="4" fill="#fff" stroke="' + ink + '" stroke-width="3"/><rect x="44" y="28" width="18" height="18" rx="4" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' +
    '<rect x="28" y="33" width="7" height="8" rx="2" fill="' + ink + '"/><rect x="54" y="33" width="7" height="8" rx="2" fill="' + ink + '"/>' +
    '<path d="M24 58 L56 58 M30 54 L30 62 M40 54 L40 62 M50 54 L50 62" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/></svg>';
}
function лицоГостя(г, px) {
  if (!г.лицо) return робот(г.цвет || "#eadfc8", px);
  var нг = new Date() < new Date(2027, 0, 16), п = Math.round(px * 1.4);   // та же дата, что в elka.js
  return '<img class="lico" src="igra/' + г.лицо + (нг ? "-ng" : "-rob") + '.webp" width="' + п + '" height="' + п + '" alt="">';
}
function глаза(px) {
  var ink = "#1a1612";
  return '<svg class="eyes" viewBox="0 0 54 26" width="' + px + '" height="' + Math.round(px * 26 / 54) + '" aria-hidden="true">' +
    '<rect x="2" y="2" width="22" height="22" rx="5" fill="#fff" stroke="' + ink + '" stroke-width="3"/><rect x="30" y="2" width="22" height="22" rx="5" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' +
    '<rect x="14" y="8" width="8" height="10" rx="2" fill="' + ink + '"/><rect x="42" y="8" width="8" height="10" rx="2" fill="' + ink + '"/></svg>';
}
function человек(px) {
  var ink = "#1a1612";
  return '<svg viewBox="0 0 80 84" width="' + px + '" height="' + Math.round(px * 1.05) + '" aria-hidden="true"><g fill="none" stroke="#eadfc8" stroke-width="4" stroke-linecap="round"><ellipse cx="40" cy="26" rx="15" ry="18"/><path d="M40 44 L40 66 M40 52 L24 60 M40 52 L56 60 M40 66 L28 82 M40 66 L52 82"/></g></svg>';
}
function табурет(px) {
  return '<svg viewBox="0 0 80 84" width="' + px + '" height="' + Math.round(px * 1.05) + '" aria-hidden="true"><g stroke="#1a1612" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M18 60 L12 82 M62 60 L68 82 M30 60 L28 82 M50 60 L52 82" stroke="#eadfc8" stroke-width="5"/><ellipse cx="40" cy="56" rx="30" ry="9" fill="#e8892f"/><ellipse cx="40" cy="52" rx="30" ry="9" fill="#f2b01e"/></g><text x="40" y="30" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="30" fill="#eadfc8">?</text></svg>';
}
function самолётик(px) {
  return '<svg class="tg-ico" viewBox="0 0 48 48" width="' + px + '" height="' + px + '" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#2aa3dd" stroke="#1a1612" stroke-width="2.5"/><path d="M11 23.5 L35 14 L31 35 L23.5 29.5 L19.5 33.5 L19 27 L31 17.5 L17 25.5 Z" fill="#fff" stroke="#1a1612" stroke-width="1.6" stroke-linejoin="round"/></svg>';
}
// ПИП-счётчик: однорукий бандит. Три барабана с цифрами, под ними роботы-матерщинники цветами светофора.
function бандит(пипы) {
  var есть = !(пипы === "" || пипы === undefined || пипы === null);
  var n = есть ? Math.min(999, Math.max(0, parseInt(пипы, 10) || 0)) : null;
  var цифры = есть ? ("00" + n).slice(-3).split("") : ["?", "?", "?"];
  var цвета = ["#c4573a", "#f2b01e", "#5a9e7f"];
  return '<div class="slot" title="ПИП-счётчик: сколько раз запикали">' +
    '<div class="slot-top">ПИП-счётчик</div>' +
    '<div class="slot-body"><div class="reels">' + цифры.map(function (ц) { return '<span class="reel">' + ц + '</span>'; }).join("") + '</div>' +
    '<div class="bots">' + цвета.map(function (c) { return робот(c, 30, "мат"); }).join("") + '</div>' +
    '<div class="slot-foot">' + (есть ? n + ' ' + пипСлово(n) : 'пока не считали') + '</div></div>' +
    '<span class="lever" aria-hidden="true"></span></div>';
}
function пипСлово(n) { var a = n % 10, b = n % 100; if (a === 1 && b !== 11) return "пип"; if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "пипа"; return "пипов"; }
// кусочек головоломки (пока не стоит нигде)
function пазл(px) {
  return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 60 60" aria-hidden="true" fill="none"><path d="M8 20 L21 19 Q17 7 28 6 Q39 6 35 18 L49 19 L48 32 Q58 29 58 39 Q57 48 47 44 L48 56 L9 55 L10 43 Q20 47 21 38 Q20 29 9 33 Z" fill="#c4573a" stroke="#1a1612" stroke-width="3.4" stroke-linejoin="round"/><text x="34" y="43" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="13" fill="#fff6e0">#@!</text></svg>';
}
// однорукий бандит, на барабанах ПИП. Сейчас не стоит нигде
function бандитик(px) {
  return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="#1a1612" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M47 34 H53 L54 15"/><circle cx="54" cy="12" r="4.6" fill="#c4573a"/>' +
    '<path d="M7 20 Q26 3 46 19 L48 54 L5 55 Z" fill="#c4573a"/><path d="M10 24 L44 23 L44 41 L10 42 Z" fill="#fff6e0"/><path d="M21.500 24 V41 M32.500 24 V41" stroke-width="2.4"/>' +
    '<path d="M13 37 V29 H18.500 V37 M24.500 29 V37 L29.700 29 V37 M35.500 37 V29 H41 V37" stroke-width="2.5"/><path d="M17 48.500 H37" stroke="#f2b01e" stroke-width="4"/></svg>';
}
function ссылка(url, текст, cls) {
  var пусто = !url || url === "#";
  return '<a class="' + (cls || "") + (пусто ? " soon" : "") + '" href="' + (пусто ? "#" : url) + '"' + (пусто ? ' aria-disabled="true"' : ' target="_blank" rel="noopener"') + '>' + текст + '</a>';
}
function страницаВыпуска(в) { return "vypusk-" + ("00" + в.номер).slice(-3) + ".html"; }
function номер(n) { return "#" + ("00" + n).slice(-3); }
function гостьПо(имя) { for (var i = 0; i < ГОСТИ.length; i++) if (ГОСТИ[i].имя === имя) return ГОСТИ[i]; return null; }

// заголовок пляшущими цветными буквами
function пляс(текст) {
  var н = 0;
  return '<h3 class="g-h plyas" aria-label="' + текст + '">' + текст.split(" ").map(function (с) {
    return '<span aria-hidden="true">' + с.split("").map(function (б) { return '<i style="--n:' + (н++) + '">' + б + '</i>'; }).join("") + '</span>';
  }).join(" ") + '</h3>';
}
// квадратики «Свежее» на главной: последний эфир, последний шортс, эфир перед ним
function плитки() {
  var ш = ВЫПУСКИ.filter(function (в) { return в.шортс; })[0], т = [];
  var одна = function (в, шорт) {
    var г = гостьПо(в.гость), рис = шорт ? в.шортсРисунок : в.рисунок, адрес = шорт ? в.шортс : в.текст ? страницаВыпуска(в) : в.эфир || ССЫЛКИ.telegram;
    return '<a class="svezh' + (шорт ? ' sh' : '') + '" style="--mood:' + (шорт ? "#f2b01e" : ЦВЕТ[в.настроение] || ЦВЕТ["весело"]) + '" href="' + адрес + '"' + (/^http/.test(адрес) ? ' target="_blank" rel="noopener"' : '') + '>' +
      '<span class="sv-kadr">' + (рис ? '<img src="' + рис + '" width="104" height="104" alt="">' : г ? лицоГостя(г, 70) : '') + '<i class="sv-pusk" aria-hidden="true"></i></span>' +
      '<span class="sv-tip">' + (шорт ? 'шортс' : 'эфир ' + номер(в.номер)) + '</span><b>' + ((шорт ? в.шортсПлитка : в.плитка) || в.название) + '</b></a>';
  };
  if (ВЫПУСКИ[0]) т.push(одна(ВЫПУСКИ[0])); if (ш) т.push(одна(ш, true)); if (ВЫПУСКИ[1]) т.push(одна(ВЫПУСКИ[1]));
  return т.join("");
}
function карточкаВыпуска(в) {
  var г = гостьПо(в.гость), кнопки = [];
  кнопки.push(ссылка(в.эфир || ССЫЛКИ.telegram, "Смотреть целиком → тык", "mini tg"));
  if (в.шортс) кнопки.push(ссылка(в.шортс, "Шортс", "mini yt"));
  if (в.текст) кнопки.push('<a class="mini" href="' + страницаВыпуска(в) + '">О чём трём</a>');
  var пипы = (в.пипы === "" || в.пипы === undefined) ? "?" : в.пипы;
  return '<article class="ep" style="--mood:' + (ЦВЕТ[в.настроение] || ЦВЕТ["весело"]) + '">' +
    '<div class="ep-side">' + (г ? лицоГостя(г, 52) : '') + '<span class="ep-num">' + номер(в.номер) + '</span></div>' +
    '<div class="ep-body"><p class="ep-meta">' + (г ? 'Гость: ' + г.имя + ' (' + г.кто + ') · ' : '') + 'настроение: ' + в.настроение + (в.эфир ? ' · вышел: ' : ' · выйдет: ') + в.дата + '</p>' +
    '<h3>' + в.название + '</h3>' +
    бандит(в.пипы) +
    '<div class="ep-links">' + кнопки.join("") + '</div></div></article>';
}

// белая плашка на главной: зовёт в Навроди Мьюзик, внизу один трек для примера
function плашкаМузыки(р) {
  var о = р.образец;
  return '<a class="zov" href="music.html"><img src="' + р.обложка + '" alt="" width="62" height="62"><span class="z-im"><b>Навроди Мьюзик</b><small>Свежие треки здесь</small></span><i class="z-pusk" aria-hidden="true">▶</i>' +
    '<span class="z-trek"><span class="z-t">' + о.трек + '</span><span class="z-v">' + о.версия + '</span>' +
    (о.особо ? '<span class="z-o" role="img" aria-label="' + о.особо + '">' + о.особо.split("").map(function (б) { return '<i aria-hidden="true">' + б + '</i>'; }).join("") + '</span>' : '') + '</span></a>';
}
document.addEventListener("DOMContentLoaded", function () {
  var page = document.body.getAttribute("data-page");

  var шапка = document.getElementById("shapka");
  if (шапка) шапка.innerHTML =
    '<a class="home" href="./"><img src="avatar.jpg" alt="Навроди" width="52" height="52"></a>' +
    '<nav aria-label="Разделы">' + РАЗДЕЛЫ.map(function (р) {
      return '<a href="' + р.путь + '"' + (р.id === page ? ' aria-current="page"' : '') + '>' + р.имя + (р.робот ? ' ' + робот("#eadfc8", 24) : '') + '</a>';
    }).join("") + '</nav>';

  var hero = document.getElementById("hero");
  if (hero) hero.innerHTML = (МУЗЫКА[0] ? плашкаМузыки(МУЗЫКА[0]) : '') +
    '<div class="banner">' +
      '<div class="b-top"><span class="stamp">АХ…ИГЕННО</span></div>' +
      '<div class="boards"><span class="board b1">ХУЛИ…</span><span class="board b2">ГАН…</span><span class="board b3">СКИЙ</span></div>' +
      '<img class="neformat" src="neformat-svet.webp" width="1100" height="542" alt="Первый неформатный подкаст с ИИ">' +
    '</div>' +
    '<img class="hero-avatar" src="avatar.jpg" alt="Навроди ржёт в наушниках, изо рта вылетает запиканный мат" width="300" height="300">' +
    '<p class="hero-text"><span>Трём за столом с искусственным интеллектом.</span>' +
    '<b>Мат <span class="znaki" aria-hidden="true"><i>#</i><i>@</i><i>!</i><i>%</i></span> иногда даже <span class="pik">запикан</span>,<br>чтобы не упасть со стула <span class="bah" aria-hidden="true">🪑</span></b></p>';

  var кнопки = document.getElementById("knopki");
  if (кнопки) кнопки.innerHTML =
    '<a class="plate t5" href="igra/"><b>Народная игра <i class="vzglyad">👀😉</i></b><span class="lom">сломай стереотипы <i>😎</i></span><i class="tyk">смекай!</i></a>' +
    ссылка(ССЫЛКИ.telegram, "<b>" + самолётик(34) + "Телеграм</b><span>полные выпуски</span><i class=\"tyk\">тык!</i>", "plate t1") +
    ссылка(ССЫЛКИ.bot, "<b>Чё за Навроди? " + робот("#eadfc8", 34, "думает") + "</b><span>что это? кто это? написать ✍️</span><i class=\"tyk\">клац!</i>", "plate t4") +
    (ССЫЛКИ.youtube ? ссылка(ССЫЛКИ.youtube, "<b>YouTube</b><span>пИИп-ец Подкаст, эфИИры</span><i class=\"tyk\">жми!</i>", "plate t2") : "") +
    (ССЫЛКИ.vk ? ссылка(ССЫЛКИ.vk, "<b>ВКонтакте</b><span>мы и там сидим</span><i class=\"tyk\">хлоп!</i>", "plate t6") : "") +
    (ССЫЛКИ.tiktok ? ссылка(ССЫЛКИ.tiktok, "<b>TikTok</b><span>коротко</span><i class=\"tyk\">дави!</i>", "plate t3") : "");

  var gosti = document.getElementById("gosti");
  if (gosti) {
    var карточка = function (г) {
      var лицо = г.тип === "человек" ? человек(44) : лицоГостя(г, г.лицо ? 38 : 46);
      return '<div class="guest">' + лицо + '<b>' + г.имя + '</b><span>' + г.кто + (г.тип === "человек" ? " · человек" : "") + '</span><small>' + (г.заметка || "") + '</small></div>';
    };
    var стул = '<a class="guest stul" href="' + ССЫЛКИ.bot + '" target="_blank" rel="noopener">' + табурет(64) + '<b>Свободный стул</b><span>для тебя</span><small>Хочешь в эф<span class="ii">ИИ</span>р? Пиши.</small></a>';
    // сверху то, на что жмут, ниже гости: маленькие, плоские, на кнопки не похожи
    gosti.innerHTML = пляс("Свежие выпуски и свободный стул") + '<div class="g-row sv-ryad">' + плитки() + стул + '</div>' +
      '<p class="sv-vse"><a href="vypuski.html">Все выпуски</a> · <a href="anekdoty.html">Анекдоты из эфира</a></p>' +
      '<h3 class="g-h">Гости эфира</h3><div class="g-row g-malo">' + ГОСТИ.concat(ГОСТИ_ЭФИРА).map(карточка).join("") + '</div>';
  }

  var spisok = document.getElementById("vypuski");
  if (spisok) {
    var n = parseInt(spisok.getAttribute("data-limit") || "0", 10);
    var list = n ? ВЫПУСКИ.slice(0, n) : ВЫПУСКИ;
    spisok.innerHTML = list.length ? list.map(карточкаВыпуска).join("") : '<p class="empty">Первый выпуск готовится.</p>';
  }
  var pesni = document.getElementById("pesni");
  if (pesni) pesni.innerHTML = ПЕСНИ.map(function (п) {
    return '<article class="ep" style="--mood:' + (ЦВЕТ[п.настроение] || ЦВЕТ["весело"]) + '"><div class="ep-side"><span class="ep-num">♪</span></div><div class="ep-body"><h3>' + п.название + '</h3><p class="ep-meta">' + п.заметка + '</p>' +
      (п.ссылка ? '<div class="ep-links">' + ссылка(п.ссылка, "Слушать", "mini tg") + '</div>' : '') + '</div></article>';
  }).join("");

  var музыка = document.getElementById("muzyka");
  if (музыка) {
    музыка.innerHTML = '<h1>Навроди Мьюзик</h1>' + МУЗЫКА.map(function (р) {
      return '<section class="reliz"><p class="r-fraza">' + р.фраза + '</p><div class="r-ryad">' +
        '<video class="r-rolik" src="' + р.ролик + '" poster="' + р.кадр + '" width="720" height="1280" controls playsinline preload="none" controlslist="nodownload noremoteplayback" disablepictureinpicture aria-label="Ролик «' + р.название + '»"></video>' +
        '<div class="r-telo"><div class="r-shapka"><img src="' + р.обложка + '" width="112" height="112" alt="Обложка: ' + р.название + ', Сергей Навроди"><div><h2>' + р.название + '</h2><p>Сергей Навроди</p></div></div>' +
        (р.вопрос ? '<details class="r-otvet"><summary>' + р.вопрос + '</summary><p>' + р.ответ + '</p></details>' : '') +
        '<h3 class="r-h">Послушать отрывки</h3>' + р.версии.map(function (в) {
          return '<button type="button" class="trek" style="--mood:' + в.цвет + '" data-zvuk="' + в.звук + '" aria-pressed="false" aria-label="Слушать: ' + в.имя + '"><i class="t-pusk" aria-hidden="true"></i><span class="t-imya"><b>' + в.имя + '</b><small>' + в.заметка + '</small></span><span class="t-vremya">0:' + ("0" + в.длина).slice(-2) + '</span><span class="t-hod" aria-hidden="true"></span></button>';
        }).join("") +
        (р.целиком ? '<h3 class="r-h">Целиком, ' + р.целиком.версия + '</h3><p class="r-cel">' + р.целиком.заметка + '</p><div class="knop-ryad">' + ссылка(р.целиком.ссылка, "Слушать на YouTube", "mini tg") + '</div>' : '') +
        (р.магазины.length ? '<h3 class="r-h">Целиком в магазинах</h3><div class="knop-ryad">' + р.магазины.map(function (м) { return ссылка(м.ссылка, м.имя, "mini tg"); }).join("") + '</div>'
          : '<p class="r-skoro"><b>Целиком скоро в магазинах.</b> Песня уже на проверке. Выйдет, и кнопки встанут прямо сюда.</p>') +
        '</div></div></section>';
    }).join("") +
      '<h3 class="g-h">Песню послушал? А мы тут ещё и трём</h3><div class="g-row sv-ryad">' + плитки() + '</div>' +
      '<div class="r-dalshe">' + ссылка(ССЫЛКИ.telegram, "<b>" + самолётик(34) + "Телеграм</b><span>новые песни и выпуски</span><i class=\"tyk\">тык!</i>", "plate t1") + '</div>';
    // играет что-то одно: либо отрывок, либо ролик
    var звук = new Audio(), сейчас = null, ролики = [].slice.call(музыка.querySelectorAll("video"));
    звук.preload = "none";
    var вид = function () {
      [].forEach.call(музыка.querySelectorAll(".trek"), function (к) { var да = к === сейчас && !звук.paused; к.classList.toggle("igraet", да); к.setAttribute("aria-pressed", да); });
    };
    [].forEach.call(музыка.querySelectorAll(".trek"), function (к) {
      к.addEventListener("click", function () {
        if (к === сейчас && !звук.paused) { звук.pause(); return; }
        ролики.forEach(function (в) { в.pause(); });
        if (к !== сейчас) { if (сейчас) сейчас.style.removeProperty("--hod"); сейчас = к; звук.src = к.getAttribute("data-zvuk"); }
        var п = звук.play(); if (п && п.catch) п.catch(вид);
      });
    });
    звук.addEventListener("play", вид); звук.addEventListener("pause", вид);
    звук.addEventListener("timeupdate", function () { if (сейчас && звук.duration) сейчас.style.setProperty("--hod", звук.currentTime / звук.duration); });
    звук.addEventListener("ended", function () { if (сейчас) сейчас.style.removeProperty("--hod"); вид(); });
    ролики.forEach(function (в) {
      в.addEventListener("play", function () { звук.pause(); ролики.forEach(function (д) { if (д !== в) д.pause(); }); });
      в.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    });
  }

  var kop = document.getElementById("kopilka");
  if (kop) kop.innerHTML = ссылка(ССЫЛКИ.kopilka, "<b>Бросить в копилку 🪙</b><i class=\"tyk\">дзынь!</i><span>" + (ССЫЛКИ.kopilka ? "спасибо, родной" : "копилка скоро откроется") + "</span>", "plate t1");

  var podval = document.getElementById("podval");
  if (podval) podval.innerHTML = '<div class="wrap"><img src="avatar.jpg" alt="" width="40" height="40">' +
    '<span>' + ссылка(ССЫЛКИ.telegram, "Телеграм") + ' ' + (ССЫЛКИ.youtube ? ссылка(ССЫЛКИ.youtube, "YouTube") + ' ' : '') + (ССЫЛКИ.vk ? ссылка(ССЫЛКИ.vk, "ВКонтакте") + ' ' : '') + ссылка(ССЫЛКИ.bot, "Написать") + (ССЫЛКИ.tiktok ? ' ' + ссылка(ССЫЛКИ.tiktok, "TikTok") : '') + '</span></div><p class="kopi">© 2026 Навроди <i>&amp;</i> Claude</p>';

  // штампик «тык!» выносим из дощечки, чтобы рваный край его не обрезал
  [].forEach.call(document.querySelectorAll(".plate"), function (p) {
    var t = p.querySelector(".tyk"); if (!t) return;
    var w = document.createElement("span"); w.className = "pw " + p.className.replace("plate", "").trim();
    p.parentNode.insertBefore(w, p); w.appendChild(p); w.appendChild(t);
  });
  [].forEach.call(document.querySelectorAll("a.soon"), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
    a.title = "Ссылка появится скоро";
  });
});
