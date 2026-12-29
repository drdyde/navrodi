/* =========================================================
   ВЕРСИЯ ДЛЯ ВК. Всё, чем она отличается от сайта, лежит здесь.
   Сами фразы, анекдоты и механика общие с /igra/.
   Порядок: здороваемся с ВК, достаём счёт игрока, чистим фразы, запускаем игру.
   ========================================================= */
var ВК = (function () {
  /* ---------- что в версию для ВК не берём: слишком в лоб про постель ---------- */
  var БЕЗ_ФРАЗ = ["Чтоб |", "И рыбку съесть", "мама любит", "Тамарки нет", "то майка длинная", "В чужих руках", "а у слона", "Он без мыла", "Волков бояться", "Нас | е-бу", "Чё стоим? Кого", "Мы | е-ба", "танцору", "сно-ху-я", "э-по-ху-я", "вс-ё-бы"];
  var БЕЗ_АНЕКДОТОВ = ["nyuans", "gusary"];
  // учебная фраза про хрен: на сайте это «Чтоб…», тут своя
  var ВТОРАЯ = "Помер Максим";

  var п = new URLSearchParams(location.search), номер = (п.get("vk_app_id") || "").replace(/\D/g, ""), где = п.get("vk_platform") || "";
  var внутри = !!номер && !!window.vkBridge, моб = /^mobile_(android|iphone|ipad)/.test(где);
  var ящик = {}, облако = {}, ждёт = null;
  function послать(что, данные) { return внутри ? vkBridge.send(что, данные || {}) : Promise.reject(new Error("не в ВК")); }

  /* ---------- память: в браузере и копия в ВК, чтобы счёт был один на телефоне и на компе ---------- */
  var КЛЮЧИ = ["karera", "zvuk", "urok5"];
  function помню(k, v) {
    if (v === undefined) {
      if (ящик[k] === undefined) { try { ящик[k] = localStorage.getItem("zapikai_vk_" + k); } catch (e) { ящик[k] = null; } }
      return ящик[k];
    }
    ящик[k] = String(v); try { localStorage.setItem("zapikai_vk_" + k, v); } catch (e) {}
    if (внутри && КЛЮЧИ.indexOf(k) >= 0) { clearTimeout(ждёт); ждёт = setTimeout(вОблако, 1200); }
    return null;
  }
  function вОблако() {
    КЛЮЧИ.forEach(function (k) {
      var v = k === "karera" ? ужать(ящик[k]) : ящик[k]; if (!v || облако[k] === v || new Blob([v]).size > 4000) return;   // ВК хранит до 4096 байт
      облако[k] = v; послать("VKWebAppStorageSet", { key: k, value: v }).catch(function () { облако[k] = null; });
    });
  }
  // свои фразы длинные: в копию кладём только последние пять, на телефоне лежат все
  function ужать(s) { try { var к = JSON.parse(s); к.свои = (к.свои || []).slice(-5); return JSON.stringify(к); } catch (e) { return s; } }
  function всего(s) { try { return JSON.parse(s).всего || 0; } catch (e) { return -1; } }
  function изОблака() {
    return послать("VKWebAppStorageGet", { keys: КЛЮЧИ }).then(function (о) {
      (о.keys || []).forEach(function (x) {
        облако[x.key] = x.value; if (!x.value) return;
        if (x.key === "karera" ? всего(x.value) > всего(помню("karera")) : !помню(x.key)) { ящик[x.key] = x.value; try { localStorage.setItem("zapikai_vk_" + x.key, x.value); } catch (e) {} }
      });
    });
  }

  /* ---------- 29.12: поддержка ВК ответила, что брань нельзя (п. 2.5.5). Слово не показываем совсем: первая буква, потом #@! ---------- */
  var КОРЕНЬ = /(х-?у|п-?и-?з|б-?л-?я|[её]-?б|м-?у-?д)(?!.*(х-?у|п-?и-?з|б-?л-?я|[её]-?б|м-?у-?д))/;
  function слоги(a) {
    if (!a.length) return [];
    var o = [], конец = a[a.length - 1], м = КОРЕНЬ.exec(конец), где = м ? м.index : 0;
    a.forEach(function (s, n) {
      s = n === a.length - 1 ? конец.slice(0, где) + "#@!" : s.slice(0, где + 1);
      if (o[o.length - 1] !== s) o.push(s);
    });
    return o;
  }
  // приличное слово по дороге не должно замирать на «ху…» или «бля…»: такой шаг пропускаем
  function чисто(a) { return a.filter(function (s, n) { return n === a.length - 1 || !/(х-?у|б-?л-?я|п-?и-?з|[её]-?б)$/.test(s); }); }
  // слово со звёздочкой прячем целиком, игра нарисует вместо него значки
  function маска(т) { return (т || "").replace(/[а-яё]*\*[а-яё]*/gi, "*"); }
  function хэш(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return (h % 1679616).toString(36); }

  /* ---------- разное ---------- */
  function умеет(что, да) { if (!внутри || !vkBridge.supportsAsync) return да(false); vkBridge.supportsAsync(что).then(да, function () { да(false); }); }
  function похвастаться(т, готово, нет) {
    var адрес = "https://vk.com/app" + номер;
    послать("VKWebAppShowWallPostBox", { message: т, attachments: адрес }).then(function () { готово("Похвастался!"); }, function (e) {
      if (e && e.error_data && e.error_data.error_code === 4) return;                  // сам передумал
      послать("VKWebAppCopyText", { text: т + (номер ? "\n" + адрес : "") }).then(function () { готово("Скопировано!"); }, function () {
        try { navigator.clipboard.writeText(т).then(function () { готово("Скопировано!"); }, нет); } catch (x) { нет(); }
      });
    });
  }

  function чистка() {
    [НАРОД, ПЕРЕКУР, МИХАЛЫЧ].forEach(function (б) { for (var i = б.length - 1; i >= 0; i--) if (БЕЗ_ФРАЗ.some(function (x) { return б[i].indexOf(x) >= 0; })) б.splice(i, 1); });
    // грубое (жопа, говно, мудак…) тоже брань: ловушки снимаем, фраза остаётся с приличным концом. Херню меняем на хрень
    function мягче(s) {
      if (s.indexOf("|") < 0) return s;
      s = s.split("|").filter(function (к) { return !/>\s*!/.test(к); }).join("|");
      return s.replace(/х\.е(?=\s*>)/g, "х.ре").replace(/Херня/g, "Хрень").replace(/херню/g, "хрень");
    }
    [НАРОД, ПЕРЕКУР, МИХАЛЫЧ].forEach(function (б) { for (var i = б.length - 1; i >= 0; i--) { б[i] = мягче(б[i]); if (б[i].indexOf(">") < 0) б.splice(i, 1); } });
    АНЕКДОТЫ.concat(СТРОЙКА).forEach(function (а) { а.строки = а.строки.map(мягче); });
    var м = НАРОД.findIndex(function (s) { return s.indexOf(ВТОРАЯ) === 0; }); НАРОД.splice(1, 0, НАРОД.splice(м, 1)[0]);
    for (var i = АНЕКДОТЫ.length - 1; i >= 0; i--) if (БЕЗ_АНЕКДОТОВ.indexOf(АНЕКДОТЫ[i].id) >= 0) АНЕКДОТЫ.splice(i, 1);
  }
  var пошло = false;
  function запуск() {
    if (пошло) return; пошло = true; чистка();
    var s = document.createElement("script"), v = /\?v=\d+/.exec((document.querySelector('script[src*="vk.js"]') || {}).src || "");
    s.src = "igra.js" + (v ? v[0] : ""); document.body.appendChild(s);
  }
  // на телефоне ВК рисует свои кнопки «…» и «×» поверх игры справа вверху: опускаемся ниже
  function отступ(верх) { document.documentElement.style.setProperty("--vk", (моб ? 48 + (верх || 0) : 0) + "px"); }

  // на компе ВК даёт рамку выше экрана, и кнопка ПИП уезжает вниз. Просим рамку ровно в видимую часть: минус шапка ВК и поля
  var былРост = 0;
  function рост(видно) {
    if (где !== "desktop_web" || !видно) return;
    var h = Math.max(500, Math.min(760, Math.round(видно - 66))); if (Math.abs(h - былРост) < 5) return; былРост = h;
    послать("VKWebAppResizeWindow", { width: Math.max(630, Math.min(1000, window.innerWidth)), height: h }).catch(function () {});
  }

  // ВК не послушался или послушался не до конца: смотрим, сколько рамки видно на самом деле, и ужимаем игру целиком, чтобы кнопка ПИП была на экране
  function влезть() {
    if (где !== "desktop_web" || !window.IntersectionObserver) return;
    var мерка = document.createElement("div"), шаги = []; for (var i = 0; i <= 200; i++) шаги.push(i / 200);
    мерка.style.cssText = "position:fixed;inset:0;z-index:-9;pointer-events:none"; мерка.setAttribute("aria-hidden", "true"); document.body.appendChild(мерка);
    new IntersectionObserver(function (с) {
      var р = с[с.length - 1], видно = р.intersectionRect.height, всего = р.boundingClientRect.height; if (видно < 200 || !всего) return;
      if (!былРост && видно < всего - 8) рост(видно + 66);                       // высоту окна ВК не сказал: просим по факту
      document.getElementById("igra").style.zoom = видно < всего - 2 ? Math.max(0.6, видно / всего) : "";
    }, { threshold: шаги }).observe(мерка);
  }

  var я = { помню: помню, слоги: слоги, чисто: чисто, маска: маска, хэш: хэш, умеет: умеет, послать: послать, похвастаться: похвастаться, спит: null, проснулся: null };
  document.addEventListener("DOMContentLoaded", function () {
    отступ(0); влезть();
    if (!внутри) return запуск();
    vkBridge.subscribe(function (e) {
      var д = e.detail || {}, и = д.data && д.data.insets;
      if ((д.type === "VKWebAppUpdateInsets" || д.type === "VKWebAppUpdateConfig") && и) отступ(и.top);
      if (д.type === "VKWebAppUpdateConfig" && д.data) рост(д.data.viewport_height);
      if (д.type === "VKWebAppViewHide" && я.спит) я.спит();
      if (д.type === "VKWebAppViewRestore" && я.проснулся) я.проснулся();
    });
    послать("VKWebAppInit").catch(function () {});
    изОблака().then(запуск, запуск); setTimeout(запуск, 2500);     // ВК молчит: играем без него
  });
  return я;
})();
