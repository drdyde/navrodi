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
  // на главную ведёт аватарка слева. С 30.12.2026 «эфИИр» и «Нахули… ганили» слиты в «Эфиры»
  { id: "vypuski",      имя: "Эфиры 🎙️",           путь: "vypuski.html" },
  { id: "zvuk",         имя: "Обработка звука 🎚️", путь: "zvuk.html" },
  { id: "music",        имя: "Мьюзичка 🎧",         путь: "music.html" },
  { id: "t34",          имя: 'Т-34 <img class="zn" src="t34/znachok-menu.webp" alt="" width="24" height="24">',             путь: "t34.html" },
  { id: "igra",         имя: "Игра 🧩",             путь: "igra/" },
  { id: "kto",          имя: "Об нас…👀",           путь: "kto.html" },
  { id: "blagodarnosti",имя: "Бляя… годарности 🐖", путь: "blagodarnosti.html" }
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

// Мьюзика (music.html, так раздел зовётся с 30.12.2026). Играет всё по кругу сверху вниз, порядок в списке = порядок в эфире. Новый релиз = новая запись СВЕРХУ. Звук и картинки лежат в папке muzyka/
// С 29.12.2026 (решение Дока) песни лежат ЦЕЛИКОМ, mp3 192. Мат только под свистком.
// страница = своя страница песни, эту ссылку и раздаём. Новая песня: скопировать bugi.html и поменять название, описание, картинку и data-pesnya
// длина в секундах. ролик можно не писать, тогда слева встанет большая обложка. стихи = куплеты, строчки через |
// магазины: вышел релиз, вписать сюда { имя: "Spotify", ссылка: "https://…" }, кнопки встанут вместо «скоро»
var МУЗЫКА = [
  // праздник: true = песня стоит наверху под шапкой «Под Новый год», а с 16 января сама съезжает вниз списка
  { id: "parad", праздник: true, страница: "parad.html", артист: "Navrodi Music", название: "Ла-ла-ла парад", обложка: "muzyka/parad-oblozhka.webp",
    образец: { трек: "Ла-ла-ла парад", версия: "под Новый год 🎄", особо: "" },
    про: "Новогодняя музыка для настроения: бубенцы, пианино, а хор тянет «ла-ла-ла». Слов нет, подпевать может любой. Под ёлку, под оливье и под утро первого января.",
    версии: [ { имя: "", заметка: "", цвет: "#2f8f5b", звук: "muzyka/parad.mp3", длина: 169 } ],
    стихи: [], магазины: [] },
  { id: "prazdnichnaya", праздник: true, страница: "", артист: "Navrodi Music", название: "Праздничная новогодняя", обложка: "muzyka/riviera-oblozhka.webp",
    версии: [ { имя: "", заметка: "Celebration Street", цвет: "#e8892f", звук: "muzyka/prazdnichnaya.mp3", длина: 167 } ], стихи: [], магазины: [] },
  { id: "rock-sosedka", праздник: true, страница: "rock-sosedka.html", артист: "Navrodi Music", название: "Рок-н-ролл с соседкой", обложка: "muzyka/rock-sosedka-oblozhka.webp",
    образец: { трек: "Рок-н-ролл с соседкой", версия: "под Новый год 🎄", особо: "" },
    про: "Новогодний рок-н-ролл, чтобы плясать у ёлки: пианино, хлопки и бубенцы. Пришёл мужик домой, а игрушки уже отжигают на столе. Поётся по-английски, пляшется по-нашему.",
    версии: [ { имя: "", заметка: "", цвет: "#d23a22", звук: "muzyka/rock-sosedka.mp3", длина: 166 } ],
    стихи: ["Long day's over, I kick the door|Lights on, baby, hit the floor|Little army on the table top|Wind 'em up and they never stop", "Come on, dance with me (dance with me!)|Come on, move with me (move with me!)",
      "Toy town boogie, spinning round|Plastic heroes shake the ground|Hey hey, don't you stop|Dance all night on the table top", "Red car rolling, duckies in line|Mirror ball and everything's fine|Grown man grooving with a teddy bear|Boogie wonder, nobody cares",
      "Come on, dance with me (dance with me!)|Come on, move with me (move with me!)", "Toy town boogie, spinning round|Plastic heroes shake the ground|Hey hey, don't you stop|Dance all night on the table top",
      "Na na na, na na na, everybody now|Na na na, na na na, show me how|Clap your hands (clap your hands!)|Stomp your feet (stomp your feet!)", "Toy town boogie, spinning round|Plastic heroes shake the ground|Hey hey, don't you stop|Dance all night on the table top"],
    магазины: [] },
  { id: "riviera", праздник: true, страница: "", артист: "Navrodi Music", название: "Зимнее настроение", обложка: "muzyka/riviera-oblozhka.webp",
    версии: [ { имя: "", заметка: "Riviera Cinema", цвет: "#e8892f", звук: "muzyka/riviera.mp3", длина: 112 } ], стихи: [], магазины: [] },
  { id: "parizh", праздник: true, страница: "", артист: "Navrodi Music", название: "Зимнее настроение 2", обложка: "muzyka/riviera-oblozhka.webp",
    версии: [ { имя: "", заметка: "Paris Matinee", цвет: "#c4573a", звук: "muzyka/parizh.mp3", длина: 128 } ], стихи: [], магазины: [] },
  { id: "bugi", страница: "bugi.html", артист: "Navrodi Music", название: "Буги-вуги раз, три, два", обложка: "muzyka/bugi-oblozhka.webp",
    образец: { трек: "Буги-вуги", версия: "раз, три, два 🕺", особо: "" },
    версии: [
      { имя: "", заметка: "", цвет: "#c4573a", звук: "muzyka/bugi.mp3", длина: 138 }
    ],
    стихи: ["Я домой пришёл, темно,|А на кухне казино!|Заяц, робот, два слона|Без меня и без вина", "Эй, а как же я? (как же я!)|Я же ваш, друзья! (ваш, друзья!)",
      "Буги-вуги, у-у-у,|Я с игрушками тусюу!|Эй, эй, до утра,|Спать сегодня не пора!", "С мишкой в танце, раз, три, два,|Закружилась головааа|А соседка у окна|Третий час глядит однааа",
      "Эй, эй, эй, иди сюда! (да, сюда!)|Дверь открыта, да! (да-да-да!)", "Буги-вуги, у-у-у,|Я соседку в дом зову!|Эй, эй, до утра,|Заходи, уже пора!",
      "На-на-на, на-на-на, вот она вошла!|На-на-на, на-на-на, и пошла!|Два хлопка (два хлопка!)|Два шажка (два шажка!)", "Буги-вуги, йо-йо-йо,|Мы с соседкою поём!|Эй, эй, до утра,|Эй, игрушки, спать пора!"],
    магазины: [] },
  { id: "zakusochnaya", страница: "", артист: "Navrodi Music", название: "Буги в закусочной", обложка: "muzyka/riviera-oblozhka.webp",
    версии: [ { имя: "", заметка: "Diner Boogie", цвет: "#5a9e7f", звук: "muzyka/zakusochnaya.mp3", длина: 112 } ], стихи: [], магазины: [] },
  { id: "tvist", страница: "", артист: "Navrodi Music", название: "Твист со звоном", обложка: "muzyka/riviera-oblozhka.webp",
    версии: [ { имя: "", заметка: "Twang and Twist", цвет: "#6f93c4", звук: "muzyka/tvist.mp3", длина: 72 } ], стихи: [], магазины: [] },
  { id: "serf", страница: "", артист: "Navrodi Music", название: "Солнечный сёрф", обложка: "muzyka/riviera-oblozhka.webp",
    версии: [ { имя: "", заметка: "Sunny Surf Guitar", цвет: "#f2b01e", звук: "muzyka/serf.mp3", длина: 133 } ], стихи: [], магазины: [] },
  { id: "suliko", страница: "", артист: "Navrodi Music", название: "Сулико (ремикс)", обложка: "muzyka/suliko-oblozhka.webp",
    версии: [ { имя: "", заметка: "Слиш, вай-вай", цвет: "#f2b01e", звук: "muzyka/suliko.mp3", длина: 49 } ], стихи: [], магазины: [] },
  { id: "bit", страница: "", артист: "Navrodi Music", название: "Бит … его знает", обложка: "muzyka/night-oblozhka.webp",
    версии: [ { имя: "", заметка: "Who the Hell Knows", цвет: "#c4573a", звук: "muzyka/bit.mp3", длина: 180 } ], стихи: [], магазины: [] },
  { id: "pobereg", страница: "", артист: "Navrodi Music", название: "Прогулка по побережью", обложка: "muzyka/night-oblozhka.webp",
    версии: [ { имя: "", заметка: "West Coast Walk", цвет: "#5a9e7f", звук: "muzyka/pobereg.mp3", длина: 82 } ], стихи: [], магазины: [] },
  { id: "nuar", страница: "", артист: "Navrodi Music", название: "Неонуар", обложка: "muzyka/night-oblozhka.webp",
    версии: [ { имя: "", заметка: "Neo Noir", цвет: "#6f93c4", звук: "muzyka/nuar.mp3", длина: 123 } ], стихи: [], магазины: [] },
  // блок: "лира" = нижний проигрыватель «Лирэпчик». Без блока = верхний, весёлый (решил Док 30.12.2026)
  { id: "chik", блок: "лира", страница: "chik.html", артист: "Сергей Навроди", название: "Чик-чикаа", пояснение: "Одна песня, четыре варианта. Нежные до 0:47 одинаковые, дальше поют по-разному.", обложка: "muzyka/chik-oblozhka.webp", ролик: "muzyka/chik-rolik.mp4", кадр: "muzyka/chik-kadr.webp",
    // образец = что стоит в белой плашке на главной. Вышло другое, вписать другое (особо = ломаными буквами, можно "")
    образец: { трек: "Чик-чикаа", версия: "четыре варианта 😎", особо: "" },
    версии: [
      { имя: "Нежная, с девчонками", заметка: "девчонки на подпевке", цвет: "#5a9e7f", звук: "muzyka/chik-nezhnaya-vsya.mp3", длина: 104 },
      { имя: "Нежная, мужской голос", заметка: "злой поёт сам", цвет: "#6f93c4", звук: "muzyka/chik-nezhnaya-sam.mp3", длина: 104 },
      { имя: "Хулиганская, запиканная", заметка: "мат под свистком", цвет: "#e8892f", звук: "muzyka/chik-huligan-vsya.mp3", длина: 108 },
      { имя: "Хулиганская, как есть", заметка: "с матом, детей от экрана", цвет: "#c4573a", звук: "muzyka/chik-huligan-mat.mp3", длина: 108 }
    ],
    стихи: ["Я спросил у Яндекса, где моя любимая|Яндекс же ответил мне Алискиной брехнёй", "Я спросил у Гугола, где моя любимая|Гугол не ответил мне, а отправил в бан",
      "Я спросил Тиктокеров, где моя любимая!?|Мне они ответили, нелепой болтовнёй", "Sad no glad|Чик, чик-чикаа...", "Этих комментаторов больше я не спрашивал|А послал их к матери, вы знаете к какой",
      "Я искал по пабликам, где моя любимая|Сети мне ответили, кто ты ля такой|Я настроил таргетинг, так чтобы найти тебя|Таргет проглотил бюджет... Я махнул рукой...|Злой-злоой...",
      "Вот какая жизнь пошла|Яндекс вместо Ясеня|Облака от Гугола|Лишь за всё плати", "Чик, чик-чикаа...", "А-Лиска мне ответила|И-Сири мне ответила|Ведь жили же прекрасно вы|Куда вас понесло?",
      "Йоу. Чик, чик-чикааа...", "Я спросил у Яндекса|Я спросил у Гугола|Я спросил Ютуберов...", "Sad no glad|Чик, чик-чикаа...|Sad no glad|Чик, чик-чикаа......"],
    магазины: [] },
  { id: "zontiki", блок: "лира", страница: "", артист: "Navrodi Music", название: "Зонтики счастья", обложка: "muzyka/zontiki-oblozhka.webp",
    версии: [ { имя: "", заметка: "", цвет: "#6f93c4", звук: "muzyka/zontiki.mp3", длина: 213 } ], стихи: [], магазины: [] }
];

var ПРАЗДНИК = new Date() < new Date(2027, 0, 16);   // как и ёлка в elka.js
if (!ПРАЗДНИК) МУЗЫКА = МУЗЫКА.filter(function (р) { return !р.праздник; }).concat(МУЗЫКА.filter(function (р) { return р.праздник; }));

// Было-стало: образцы нашей обработки, раздел «Обработка звука», zvuk.html. Оба куска одной длины и из одного места, кнопки переключают на ходу
var БЫЛО_СТАЛО = [
  { имя: "Рок-н-ролл с соседкой", что: "Смягчили тарелки, вместо синтетической дроби поставили живую гитару.", цвет: "#c4573a", было: "muzyka/bs-rock-bylo.mp3", стало: "muzyka/bs-rock-stalo.mp3" },
  { имя: "Бит … его знает", что: "Барабаны и мелодия теплее, компьютерные дроби заменили живыми ударами.", цвет: "#e8892f", было: "muzyka/bs-bit-bylo.mp3", стало: "muzyka/bs-bit-stalo.mp3" },
  { имя: "Зонтики счастья", что: "Голосу добавили лёгкое эхо. Тонкая работа, лучше в наушниках.", цвет: "#5a9e7f", было: "muzyka/bs-zontiki-bylo.mp3", стало: "muzyka/bs-zontiki-stalo.mp3" }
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
function трековСлово(n) { var a = n % 10, b = n % 100; if (a === 1 && b !== 11) return "трек"; if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "трека"; return "треков"; }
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
  return '<a class="zov" href="music.html"><img src="' + р.обложка + '" alt="" width="62" height="62"><span class="z-im"><b>Навроди Мьюзичка</b><small>Свежие треки здесь</small></span><i class="z-pusk" aria-hidden="true">▶</i>' +
    '<span class="z-trek"><span class="z-t">' + о.трек + '</span><span class="z-v">' + о.версия + '</span>' +
    (о.особо ? '<span class="z-o" role="img" aria-label="' + о.особо + '">' + о.особо.split("").map(function (б) { return '<i aria-hidden="true">' + б + '</i>'; }).join("") + '</span>' : '') + '</span></a>';
}
document.addEventListener("DOMContentLoaded", function () {
  var page = document.body.getAttribute("data-page");

  var шапка = document.getElementById("shapka");
  if (шапка) шапка.innerHTML =
    '<a class="home" href="./"><img src="avatar.jpg" alt="Навроди" width="52" height="52"></a>' +
    '<button class="menyu" type="button" aria-expanded="false" aria-controls="bok"><i aria-hidden="true"></i>Меню</button><div class="bok-fon"></div>' +
    '<nav id="bok" class="bok" aria-label="Разделы"><button class="bok-x" type="button">Закрыть ✕</button>' + РАЗДЕЛЫ.map(function (р) {
      return '<a href="' + р.путь + '"' + (р.id === page ? ' aria-current="page"' : '') + '>' + р.имя + (р.робот ? ' ' + робот("#eadfc8", 24) : '') + '</a>';
    }).join("") + '</nav>';
  if (шапка) (function () {   // меню сбоку: кнопка, крестик, нажатие мимо, Esc
    var кн = шапка.querySelector(".menyu"), бок = шапка.querySelector(".bok"), х = шапка.querySelector(".bok-x");
    function меню(да) { шапка.classList.toggle("otkryto", да); кн.setAttribute("aria-expanded", да); document.documentElement.style.overflow = да ? "hidden" : ""; (да ? х : кн).focus({ preventScroll: true }); }
    кн.onclick = function () { меню(true); };
    х.onclick = шапка.querySelector(".bok-fon").onclick = function () { меню(false); };
    document.addEventListener("keydown", function (e) {
      if (!шапка.classList.contains("otkryto")) return;
      if (e.key === "Escape") меню(false);
      if (e.key === "Tab") { var в = бок.querySelectorAll("a,button"), п = в[0], к = в[в.length - 1];
        if (e.shiftKey && document.activeElement === п) { e.preventDefault(); к.focus(); } else if (!e.shiftKey && document.activeElement === к) { e.preventDefault(); п.focus(); } }
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted && шапка.classList.contains("otkryto")) меню(false); });
  })();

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
    '<a class="plate t7" href="t34.html"><b><img src="t34/znachok.png" alt="" width="38" height="38">Плеер Т-34</b><span>музыка без рекламы</span><i class="tyk">качай!</i></a>' +
    ссылка(ССЫЛКИ.telegram, "<b>" + самолётик(34) + "Телеграм</b><span>полные выпуски</span><i class=\"tyk\">тык!</i>", "plate t1") +
    ссылка(ССЫЛКИ.bot, "<b>Чё за Навроди? " + робот("#eadfc8", 34, "думает") + "</b><span>что это? кто это? написать ✍️</span><i class=\"tyk\">клац!</i>", "plate t4") +
    (ССЫЛКИ.youtube ? ссылка(ССЫЛКИ.youtube, "<b>YouTube</b><span>пИИп-ец Подкаст, эфиры</span><i class=\"tyk\">жми!</i>", "plate t2") : "") +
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
      '<p class="sv-vse"><a href="vypuski.html">Все эфиры</a> · <a href="anekdoty.html">Анекдоты из эфира</a></p>' +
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
    var одна = document.body.getAttribute("data-pesnya"), песни = одна ? МУЗЫКА.filter(function (р) { return р.id === одна; }) : МУЗЫКА;
    var время = function (с) { return Math.floor(с / 60) + ":" + ("0" + с % 60).slice(-2); };
    // одна строчка = одна песня целиком. На общей странице просто список, на странице песни ещё обложка, ролик и слова
    var строка = function (р, в) {
      var имя = р.название + (в.имя ? ", " + в.имя : "");
      return '<button type="button" class="trek" style="--mood:' + в.цвет + '" data-zvuk="' + в.звук + '" aria-pressed="false" aria-label="Слушать: ' + имя + '"><i class="t-pusk" aria-hidden="true"></i>' +
        (одна ? '' : '<img src="' + р.обложка + '" width="56" height="56" alt="">') + '<span class="t-imya"><b>' + (одна ? (в.имя || "Слушать") : р.пояснение ? в.имя : имя) + '</b><small>' + [одна || р.пояснение ? "" : р.артист, в.заметка].filter(Boolean).join(" · ") + '</small></span><span class="t-vremya">' + время(в.длина) + '</span><span class="t-hod" aria-hidden="true"></span></button>';
    };
    var кинуть = function (р) { return '<button type="button" class="mini tg r-podel" data-adres="' + р.страница + '" data-imya="' + р.название + '">Кинуть другу</button>'; };
    var магазины = function (р) { return р.магазины.map(function (м) { return ссылка(м.ссылка, м.имя, "mini"); }).join(""); };
    var пульт = function (список, зов) {
      var всего = 0, штук = 0; список.forEach(function (р) { р.версии.forEach(function (в) { всего += в.длина; штук++; }); });
      return '<div class="pult"><button type="button" class="p-vse" aria-label="' + зов + '" data-zov="' + зов + '"><i class="t-pusk" aria-hidden="true"></i><span><b>' + зов + '</b><small>' + штук + ' ' + трековСлово(штук) + ', ' + Math.round(всего / 60) + ' минут. Нажал и слушай</small></span></button><button type="button" class="p-dalshe" aria-label="Следующий трек">⏭</button></div>';
    };
    var весёлые = МУЗЫКА.filter(function (р) { return р.блок !== "лира"; }), лира = МУЗЫКА.filter(function (р) { return р.блок === "лира"; });
    музыка.innerHTML = (одна ? '<p class="r-nazad"><a href="music.html">← Все песни</a></p>' : '<h1>Мьюзичка</h1>');
    var песня = function (р, н, песни) {
      var треки = р.версии.map(function (в) { return строка(р, в); }).join("");
      var раздел = !ПРАЗДНИК ? '' : н === 0 && р.праздник ? '<h2 class="r-razdel">Под Новый год 🎄</h2>' : н && !р.праздник && песни[н - 1].праздник ? '<h2 class="r-razdel">А это круглый год</h2>' : '';
      if (!одна) return раздел + '<section class="r-spisok' + (р.страница ? '' : ' r-prosto') + '" id="' + р.id + '">' + (р.пояснение ? '<p class="r-poyas"><b>' + р.название + '.</b> ' + р.пояснение + '</p>' : '') + треки + (!р.страница ? '</section>' : '<div class="knop-ryad"><a class="mini" href="' + р.страница + '">' + (р.ролик ? "Слова и ролик" : р.стихи.length ? "Слова" : "Открыть песню") + '</a>' + кинуть(р) + магазины(р) + '</div></section>');
      return '<section class="reliz" id="' + р.id + '"><div class="r-ryad">' +
        (р.ролик ? '<video class="r-rolik" src="' + р.ролик + '" poster="' + р.кадр + '" width="720" height="1280" controls playsinline preload="none" controlslist="nodownload noremoteplayback" disablepictureinpicture aria-label="Ролик «' + р.название + '»"></video>'
          : '<img class="r-rolik r-kart" src="' + р.обложка + '" width="1000" height="1000" alt="Обложка: ' + р.название + ', ' + р.артист + '">') +
        '<div class="r-telo"><h1 class="r-imya">' + р.название + '</h1><p class="r-art">' + р.артист + '</p>' + (р.пояснение ? '<p class="r-poyas">' + р.пояснение + '</p>' : '') + треки + '<div class="knop-ryad">' + кинуть(р) + магазины(р) + '</div>' +
        (р.про ? '<p class="r-pro">' + р.про + '</p>' : '') +
        (р.стихи.length ? '<h2 class="r-h">Слова</h2><div class="r-slova">' + р.стихи.map(function (к) { return '<p>' + к.split("|").join("<br>") + '</p>'; }).join("") + '</div>' : '') + '</div></div></section>';
    };
    музыка.innerHTML += (одна ? песни.map(песня).join("") :
      '<section class="r-blok" id="vesyoloe">' + пульт(весёлые, "Крутить всё весёлое") + весёлые.map(песня).join("") + '</section>' +
      '<section class="r-blok" id="lirepchik"><h2>Лирэпчик 🎤</h2><p class="r-fraza">Лирический рэпчик. Тут посерьёзнее.</p>' + пульт(лира, "Крутить лирэпчик") + лира.map(песня).join("") + '</section>') +
      '<p class="r-mozhno"><b>Можно брать в свои ролики.</b> Только подпиши: Навроди Мьюзик, navrodi.com. Перезаливать песню целиком под своим именем нельзя.</p>' +
      (одна ? '' : '<section class="bs-zakaz" id="bylo-stalo"><h3>Свою песню довести до ума?</h3><p>Сделаем. Послушай, как было и как стало.</p><div class="knop-ryad"><a class="mini tg" href="zvuk.html">Обработка звука</a></div></section>') +
      '<h3 class="g-h">Песню послушал? А мы тут ещё и трём</h3><div class="g-row sv-ryad">' + плитки() + '</div>' +
      '<div class="r-dalshe">' + ссылка(ССЫЛКИ.telegram, "<b>" + самолётик(34) + "Телеграм</b><span>новые песни и выпуски</span><i class=\"tyk\">тык!</i>", "plate t1") + '</div>';
    // играет что-то одно: либо отрывок, либо ролик
    var звук = new Audio(), сейчас = null, ролики = [].slice.call(музыка.querySelectorAll("video"));
    звук.preload = "none";
    var вид = function () {
      [].forEach.call(музыка.querySelectorAll(".trek"), function (к) { var да = к === сейчас && !звук.paused; к.classList.toggle("igraet", да); к.setAttribute("aria-pressed", да); });
      пульты.forEach(function (п) {
      var кнВсе = п.все, свой = !!сейчас && п.треки.indexOf(сейчас) >= 0, зов = кнВсе.getAttribute("data-zov");
      var идёт = свой && !звук.paused, имя = свой && сейчас.getAttribute("aria-label").replace("Слушать: ", "");
      кнВсе.classList.toggle("igraet", идёт); кнВсе.setAttribute("aria-label", идёт ? "Пауза" : зов);
      кнВсе.querySelector("b").textContent = имя || зов;
      if (имя) кнВсе.querySelector("small").textContent = (идёт ? "Играет" : "Пауза") + ", " + (п.треки.indexOf(сейчас) + 1) + " из " + п.треки.length + ", дальше само";
      else кнВсе.querySelector("small").textContent = п.подпись;
      });
    };
    var треки = [].slice.call(музыка.querySelectorAll(".trek")), мимо = 0;
    var пульты = [].map.call(музыка.querySelectorAll(".r-blok"), function (б) {
      var все = б.querySelector(".p-vse");
      return { все: все, дальше: б.querySelector(".p-dalshe"), треки: [].slice.call(б.querySelectorAll(".trek")), подпись: все.querySelector("small").textContent };
    });
    var круг = function () { for (var i = 0; i < пульты.length; i++) if (пульты[i].треки.indexOf(сейчас) >= 0) return пульты[i].треки; return треки; };
    var завести = function (к) {
      ролики.forEach(function (в) { в.pause(); });
      if (к !== сейчас) { if (сейчас) сейчас.style.removeProperty("--hod"); сейчас = к; звук.src = к.getAttribute("data-zvuk"); }
      var п = звук.play(); if (п && п.catch) п.catch(вид);
      // экран блокировки телефона: название, обложка, вперёд и назад
      if ("mediaSession" in navigator && window.MediaMetadata) {
        var о = к.querySelector("img") || музыка.querySelector(".r-kart");
        navigator.mediaSession.metadata = new MediaMetadata({ title: к.getAttribute("aria-label").replace("Слушать: ", ""), artist: "Навроди Мьюзик", artwork: о ? [{ src: о.src }] : [] });
      }
    };
    // шаг по списку. На общей странице по кругу внутри своего блока, на странице одной песни до последней версии и стоп
    var шаг = function (на) {
      var треки = круг(), н = треки.indexOf(сейчас) + на;
      if (одна && (н < 0 || н >= треки.length)) return false;
      завести(треки[(н + треки.length) % треки.length]); return true;
    };
    треки.forEach(function (к) {
      к.addEventListener("click", function () { мимо = 0; if (к === сейчас && !звук.paused) звук.pause(); else завести(к); });
    });
    пульты.forEach(function (п) {
      var свой = function () { return п.треки.indexOf(сейчас) >= 0; };
      п.все.addEventListener("click", function () { мимо = 0; if (свой() && !звук.paused) звук.pause(); else завести(свой() ? сейчас : п.треки[0]); });
      п.дальше.addEventListener("click", function () { мимо = 0; if (свой()) шаг(1); else завести(п.треки[0]); });
    });
    if ("mediaSession" in navigator && треки.length > 1) try {
      navigator.mediaSession.setActionHandler("nexttrack", function () { шаг(1); });
      navigator.mediaSession.setActionHandler("previoustrack", function () { шаг(-1); });
    } catch (e) {}
    звук.addEventListener("play", вид); звук.addEventListener("pause", вид);
    звук.addEventListener("playing", function () { мимо = 0; });
    // файл не открылся: едем дальше, но не больше круга
    звук.addEventListener("error", function () { if (сейчас && ++мимо < круг().length) шаг(1); else вид(); });
    звук.addEventListener("timeupdate", function () { if (сейчас && звук.duration) сейчас.style.setProperty("--hod", звук.currentTime / звук.duration); });
    звук.addEventListener("ended", function () { if (сейчас) сейчас.style.removeProperty("--hod"); if (!шаг(1)) вид(); });
    [].forEach.call(музыка.querySelectorAll(".r-podel"), function (к) {
      к.addEventListener("click", function () {
        var адрес = "https://navrodi.com/" + к.getAttribute("data-adres"), было = "Кинуть другу";
        var готово = function () { к.textContent = "Ссылка скопирована"; setTimeout(function () { к.textContent = было; }, 2200); };
        if (navigator.share) navigator.share({ title: к.getAttribute("data-imya") + ", Навроди Мьюзик", url: адрес }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(адрес).then(готово, function () { к.textContent = адрес; });
        else к.textContent = адрес;
      });
    });
    ролики.forEach(function (в) {
      в.addEventListener("play", function () { звук.pause(); ролики.forEach(function (д) { if (д !== в) д.pause(); }); });
      в.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    });
  }

  // «Обработка звука» (zvuk.html): слова для людей, не для профессионалов
  var обработка = document.getElementById("zvuk");
  if (обработка) {
    var дела = [
      ["🎚️", "Мастеринг", "Последняя доводка песни. Чтобы звучала ровно и громко где угодно: в наушниках, в машине, с телефона.", "#e8892f"],
      ["🧹", "Чистка", "Тарелки режут ухо, что-то звенит, конец глухой. Смягчаем и убираем лишнее.", "#5a9e7f"],
      ["🥁", "Живой звук", "Барабаны как из коробки? Меняем компьютерные куски на живые удары и гитару.", "#c4573a"],
      ["🎤", "Голос", "Поёшь как из шкафа? Добавим воздуха и лёгкое эхо.", "#6f93c4"]
    ];
    обработка.innerHTML = '<h1>Обработка звука</h1><p class="r-fraza">Песня вышла что надо, а звук подводит? Доведём до ума. Берём и треки из нейросетей, Suno и прочих.</p>' +
      '<div class="dela">' + дела.map(function (д) { return '<div class="delo" style="--mood:' + д[3] + '"><i aria-hidden="true">' + д[0] + '</i><h2>' + д[1] + '</h2><p>' + д[2] + '</p></div>'; }).join("") + '</div>' +
      '<section class="bs" id="bylo-stalo"><h2>Было-стало</h2><p class="r-fraza">Не верь на слово, послушай. Жми «Было», потом «Стало»: переключается на ходу.</p>' +
      БЫЛО_СТАЛО.map(function (п) {
        return '<div class="bs-para" style="--mood:' + п.цвет + '"><h3>' + п.имя + '</h3><p>' + п.что + '</p><div class="bs-kn">' +
          '<button type="button" data-bs="' + п.было + '" aria-pressed="false" aria-label="Было: ' + п.имя + '">Было</button><button type="button" data-bs="' + п.стало + '" aria-pressed="false" aria-label="Стало: ' + п.имя + '">Стало</button></div><span class="t-hod" aria-hidden="true"></span></div>';
      }).join("") + '</section>' +
      '<div class="bs-zakaz"><h3>Хочешь так же?</h3><p>Кидай трек в бот и напиши простыми словами, что не нравится.</p>' +
      '<p><b>Цена по запросу.</b> Послушаем трек и ответим.</p>' +
      '<p><b>Подтверди права на трек.</b> Свой, по лицензии (Pixabay, Suno и так далее, кинь ссылку на неё) или с разрешения автора. Без подтверждения в работу не берём. Мы обрабатываем звук, за права отвечает тот, кто прислал.</p>' +
      '<div class="knop-ryad">' + ссылка(ССЫЛКИ.bot, "Прислать трек", "mini tg") + '<a class="mini" href="music.html">Послушать наши песни</a></div></div>';
    // было-стало: играют оба куска сразу, один без звука, поэтому переключается без паузы
    var пары = [].map.call(обработка.querySelectorAll(".bs-para"), function (блок) {
      var кн = [].slice.call(блок.querySelectorAll("button")), два = null, какой = -1;
      var видПары = function () { кн.forEach(function (к, н) { var да = н === какой && !!два && !два[0].paused; к.classList.toggle("igraet", да); к.setAttribute("aria-pressed", да); }); };
      var стоп = function () { if (два) два.forEach(function (з) { з.pause(); }); видПары(); };
      кн.forEach(function (к, н) {
        к.addEventListener("click", function () {
          if (!два) {
            два = кн.map(function (б) { return new Audio(б.getAttribute("data-bs")); });
            два[0].addEventListener("timeupdate", function () { if (два[0].duration) блок.style.setProperty("--hod", два[0].currentTime / два[0].duration); });
            два[0].addEventListener("ended", function () { два[1].pause(); два.forEach(function (з) { з.currentTime = 0; }); блок.style.removeProperty("--hod"); видПары(); });
          }
          var играет = !два[0].paused;
          if (играет && какой === н) { стоп(); return; }
          какой = н; тихоПары(стоп);
          два[0].muted = н !== 0; два[1].muted = н !== 1;
          if (Math.abs(два[0].currentTime - два[1].currentTime) > .06) два[н].currentTime = два[1 - н].currentTime;
          if (!играет) два.forEach(function (з) { var п = з.play(); if (п && п.then) п.then(видПары, видПары); });
          видПары();
        });
      });
      return стоп;
    });
    function тихоПары(кроме) { пары.forEach(function (с) { if (с !== кроме) с(); }); }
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
