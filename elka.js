/* НОВЫЙ ГОД: снег, гирлянда, шапочки, Дед Мороз и Снегурочка. Один файл на сайт и на игру.
   После ДО всё снимается само, откатывать ничего не надо. */
(function () {
  var ДО = new Date(2027, 0, 16);                    // 16 января уже чисто
  if (new Date() >= ДО) return;
  var ч = "#1a1612", б = "#fff8ea", игра = !!document.getElementById("igra");
  var об = ' stroke="' + ч + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  function svg(в, что, кл) { return '<svg class="' + (кл || "") + '" viewBox="0 0 ' + в + '" aria-hidden="true" fill="none">' + что + '</svg>'; }

  // шапка: криво нахлобучена, помпон свисает
  var шапкаТ = '<path d="M14 58 Q22 14 56 8 Q88 6 97 36 Q84 26 74 30 Q86 44 87 56 Z" fill="#d23a22"' + об + '/>' +
    '<path d="M9 57 Q50 44 91 55 Q99 64 91 72 Q50 62 11 74 Q2 66 9 57 Z" fill="' + б + '"' + об + '/><circle cx="97" cy="42" r="9.500" fill="' + б + '"' + об + '/>';
  var шапка = '<g transform="translate(1 -21) rotate(-7 40 20) scale(.8 .62)">' + шапкаТ + '</g>';

  // шапка дембеля для аватарки: на затылке, набекрень, чуб торчит наружу. Координаты как у avatar.jpg, 800x800
  var дембель = '<g stroke="' + ч + '" stroke-width="13" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M118 236 Q104 118 150 58 Q196 4 262 28 Q330 56 352 112 Q220 130 118 236 Z" fill="#d23a22"/>' +
    '<path d="M150 58 Q112 24 58 62 Q14 98 2 168 L44 178 Q58 122 108 116 Q122 82 150 58 Z" fill="#d23a22"/>' +
    '<path d="M150 58 Q132 88 134 126 M196 42 Q176 74 184 112 M262 40 Q246 58 250 84" fill="none" stroke-width="9"/>' +
    '<path d="M22 162 Q46 146 62 168 Q84 178 74 202 Q76 228 50 230 Q30 244 14 226 Q-12 220 -6 196 Q-10 170 22 162 Z" fill="' + б + '"/>' +
    '<path d="M88 252 Q80 226 104 212 Q112 178 146 170 Q160 138 198 136 Q220 108 258 112 Q288 88 322 98 Q356 84 372 108 Q386 134 358 146 Q338 166 306 158 Q284 178 252 174 Q230 200 198 202 Q184 232 154 238 Q140 268 112 268 Q92 270 88 252 Z" fill="' + б + '"/>' +
    '<path d="M306 150 Q318 112 362 78 M330 150 Q356 110 408 92 M290 156 Q292 122 316 86" fill="none" stroke-width="10"/></g>';

  // советские беговые лыжи под мышкой и бамбуковые палки, только на большой аватарке
  function лыжа(x, y, у) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + у + ')"><path d="M-19 0 L-19 -500 Q-19 -548 -52 -580 Q-66 -596 -50 -604 Q-34 -610 -20 -592 Q19 -548 19 -500 L19 0 Q0 12 -19 0 Z" fill="#d79a4e" stroke="' + ч + '" stroke-width="11" stroke-linejoin="round"/>' +
      '<path d="M0 -14 V-505 Q-2 -545 -32 -580" stroke="#9c6428" stroke-width="6" stroke-linecap="round"/><path d="M-19 -455 H19 M-19 -432 H19" stroke="#c4402a" stroke-width="12"/>' +
      '<path d="M-24 -262 H24 V-222 H-24 Z" fill="#8d9499" stroke="' + ч + '" stroke-width="8" stroke-linejoin="round"/></g>';
  }
  function палка(x, y, у) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + у + ')" stroke-linecap="round"><path d="M-70 0 H392" stroke="' + ч + '" stroke-width="20"/><path d="M-66 0 H372" stroke="#e8c777" stroke-width="9"/><path d="M40 -4 V4 M130 -4 V4 M220 -4 V4" stroke="#9c6428" stroke-width="6"/>' +
      '<path d="M-72 0 H-22" stroke="#7a3b22" stroke-width="17"/><path d="M-60 6 Q-84 48 -46 54 Q-20 52 -36 8" stroke="' + ч + '" stroke-width="8"/>' +
      '<ellipse cx="338" cy="0" rx="15" ry="42" stroke="' + ч + '" stroke-width="13"/><path d="M338 -40 V40 M325 0 H351" stroke="' + ч + '" stroke-width="7"/></g>';
  }
  var кулак = function (x, y) { return '<path d="M' + (x - 26) + ' ' + (y - 12) + ' q8 -20 28 -16 q26 0 26 22 q2 28 -26 28 q-32 0 -28 -34 Z M' + (x - 6) + ' ' + (y + 2) + ' h28 M' + (x - 6) + ' ' + (y + 13) + ' h24" fill="#f6dfb4" stroke="' + ч + '" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>'; };
  var лыжи = лыжа(262, 818, -27) + лыжа(300, 800, -34) + кулак(228, 716) + палка(452, 714, -14) + палка(446, 722, -4) + кулак(448, 716);

  var ёлка = '<path d="M27 52 V60 H36 V52" fill="#7a4a2a"' + об + '/><path d="M31 6 L17 23 L24 22 L11 38 L20 37 L5 54 Q31 49 58 53 L43 37 L52 37 L39 22 L46 22 Z" fill="#3f8a5f"' + об + '/>' +
    '<path d="M31 1 L33.500 6 L39 6.500 L35 10 L36.500 15 L31 12.500 L26 15 L27.500 10 L23 6.500 L29 6 Z" fill="#d23a22" stroke="' + ч + '" stroke-width="1.8"/>' +
    '<g font-family="Rubik,sans-serif" font-weight="800" text-anchor="middle"><text x="31" y="29" font-size="11" fill="#f2b01e">#</text><text x="23" y="46" font-size="13" fill="#ffd9c9">@</text><text x="42" y="47" font-size="14" fill="#f2b01e">!</text></g>';

  var дед = '<path d="M80 26 V146" stroke="#8fc4e8" stroke-width="5"/><path d="M80 12 V34 M70 17 L90 29 M90 17 L70 29" stroke="#dff1ff" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M30 66 Q14 104 10 138 Q40 146 72 137 Q66 100 56 66 Z" fill="#d23a22"' + об + '/><path d="M9 132 Q40 141 73 131 L75 143 Q40 151 7 144 Z" fill="' + б + '"' + об + '/>' +
    '<path d="M57 80 L76 88" stroke="' + ч + '" stroke-width="17" stroke-linecap="round"/><path d="M57 80 L74 87" stroke="#d23a22" stroke-width="11" stroke-linecap="round"/><circle cx="79" cy="89" r="7" fill="#3f8a5f"' + об + '/>' +
    '<path d="M27 82 L12 100" stroke="' + ч + '" stroke-width="17" stroke-linecap="round"/><path d="M27 82 L13 99" stroke="#d23a22" stroke-width="11" stroke-linecap="round"/><circle cx="10" cy="104" r="7" fill="#3f8a5f"' + об + '/>' +
    '<ellipse cx="43" cy="44" rx="21" ry="22" fill="#eadfc8"' + об + '/><path d="M20 46 Q24 54 33 52 Q43 48 53 52 Q62 54 66 45 Q70 76 55 92 Q46 104 41 104 Q24 92 20 46 Z" fill="' + б + '"' + об + '/>' +
    '<path d="M35 61 Q43 67 51 60" stroke="' + ч + '" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="49" r="5" fill="#e07a5f" stroke="' + ч + '" stroke-width="2.500"/>' +
    '<circle cx="35" cy="40" r="3" fill="' + ч + '"/><circle cx="52" cy="40" r="3" fill="' + ч + '"/><path d="M28 34 L38 32 M48 32 L59 35" stroke="' + ч + '" stroke-width="4" stroke-linecap="round"/>' +
    '<g transform="translate(9 -18) scale(.7)">' + шапкаТ + '</g>';

  var внучка = '<path d="M32 66 Q16 104 12 138 Q42 146 70 137 Q66 100 54 66 Z" fill="#5f9fd0"' + об + '/><path d="M11 132 Q42 141 71 131 L73 143 Q42 151 9 144 Z" fill="' + б + '"' + об + '/>' +
    '<path d="M43 74 V134" stroke="' + б + '" stroke-width="8"/><path d="M57 80 L74 96 M29 80 L10 90" stroke="' + ч + '" stroke-width="16" stroke-linecap="round"/><path d="M57 80 L73 95 M29 80 L11 89.500" stroke="#5f9fd0" stroke-width="10" stroke-linecap="round"/>' +
    '<circle cx="77" cy="99" r="6.500" fill="' + б + '"' + об + '/><circle cx="7" cy="92" r="6.500" fill="' + б + '"' + об + '/>' +
    '<ellipse cx="43" cy="45" rx="20" ry="21" fill="#eadfc8"' + об + '/><path d="M20 42 Q15 14 43 3 Q71 14 66 42 Q56 26 43 26 Q30 26 20 42 Z" fill="#8fc4e8"' + об + '/>' +
    '<path d="M43 9 V21 M37 12 L49 18 M49 12 L37 18" stroke="' + б + '" stroke-width="2.600" stroke-linecap="round"/><path d="M61 57 Q70 66 63 74 Q58 82 65 90 Q69 98 62 106" stroke="' + ч + '" stroke-width="13" stroke-linecap="round"/><path d="M61 57 Q70 66 63 74 Q58 82 65 90 Q69 98 62 105" stroke="#f2b01e" stroke-width="7.500" stroke-linecap="round" stroke-dasharray="7 5"/>' +
    '<path d="M56 107 L68 113 M68 106 L56 114" stroke="#d23a22" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="35" cy="45" r="3" fill="' + ч + '"/><circle cx="51" cy="45" r="3" fill="' + ч + '"/><path d="M30 38 Q34 34 38 37 M48 37 Q52 34 56 38" stroke="' + ч + '" stroke-width="2.500" stroke-linecap="round"/><path d="M38 55 Q43 60 48 55" stroke="#c4573a" stroke-width="3.500" stroke-linecap="round"/>' +
    '<circle cx="28" cy="52" r="3.500" fill="#e07a5f"/><circle cx="58" cy="52" r="3.500" fill="#e07a5f"/>';

  var снежок = '<g stroke="#fff8ea" stroke-width="2.600" stroke-linecap="round"><path d="M12 2 V22 M3.500 7 L20.500 17 M20.500 7 L3.500 17"/><path d="M9 4 L12 7 L15 4 M9 20 L12 17 L15 20" stroke-width="2"/></g>';
  var сугроб = '<svg class="ng-sneg-kr" viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 Q12 1 32 6 Q50 0 72 5 Q96 1 118 6 Q142 0 164 5 Q190 1 198 12 Q196 19 186 16 Q180 26 172 17 Q152 14 146 18 Q138 25 130 16 Q104 14 96 17 Q86 25 80 16 Q56 14 50 18 Q42 26 34 17 Q14 14 2 12 Z" fill="#fff8ea"/></svg>';

  function гирлянда(n) {
    var ц = ["#f2b01e", "#d23a22", "#5a9e7f", "#8fc4e8", "#e8892f"], h = "";
    for (var i = 0; i < n; i++) {
      var л = [[18, 19, 8], [58, 27, -3], [98, 20, -9]].map(function (p, k) { return '<g transform="translate(' + p[0] + " " + p[1] + ") rotate(" + p[2] + ')"><rect x="-3.500" y="-4" width="7" height="6" rx="1.500" fill="' + ч + '" stroke="#8a7d6a" stroke-width="1"/><path class="ng-l" style="animation-delay:' + (((i * 3 + k) % 5) * -0.42) + 's" d="M-5 2 Q-8 11 0 17 Q8 11 5 2 Z" fill="' + ц[(i * 3 + k) % 5] + '" stroke="' + ч + '" stroke-width="2"/></g>'; }).join("");
      h += '<svg viewBox="0 0 116 48" width="116" height="48" fill="none"><path d="M-1 4 Q58 ' + (i % 2 ? 42 : 36) + ' 117 4" stroke="#55703f" stroke-width="3.500"/>' + л + '</svg>';
    }
    var d = document.createElement("div"); d.className = "ng-girl"; d.setAttribute("aria-hidden", "true"); d.innerHTML = h; return d;
  }
  function снегопад(n) {
    var d = document.createElement("div"), h = ""; d.className = "ng-sneg"; d.setAttribute("aria-hidden", "true");
    for (var i = 0; i < n; i++) {
      var р = 9 + Math.random() * 15, т = 9 + Math.random() * 11, мат = i % 9 === 4;       // среди снежинок падают запиканные буквы
      h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;width:" + р.toFixed(0) + "px;animation-duration:" + т.toFixed(1) + "s;animation-delay:-" + (Math.random() * т).toFixed(1) + "s;--dx:" + (Math.random() * 90 - 45).toFixed(0) + "px;opacity:" + (0.35 + Math.random() * 0.5).toFixed(2) + '">' +
        (мат ? '<b>' + "#@!*"[(i / 9 | 0) % 4] + '</b>' : '<svg viewBox="0 0 24 24" fill="none">' + снежок + '</svg>') + '</i>';
    }
    d.innerHTML = h; return d;
  }
  function вставить(куда, html, место) { if (куда) куда.insertAdjacentHTML(место || "beforeend", html); }
  function обернуть(э, кл) { var w = document.createElement("span"); w.className = кл; э.parentNode.insertBefore(w, э); w.appendChild(э); return w; }

  var стиль = document.createElement("style");
  стиль.textContent =
    ".ng-sneg{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:4}" +
    ".ng-sneg i{position:absolute;top:-30px;display:block;animation:ng-let linear infinite;font-style:normal}.ng-sneg svg{display:block;width:100%}.ng-sneg b{font:800 19px/1 Rubik,sans-serif;color:#f2b01e}" +
    "@keyframes ng-let{to{transform:translate(var(--dx),calc(100vh + 60px)) rotate(300deg)}}" +
    ".ng-girl{position:absolute;left:0;top:0;width:100%;height:48px;overflow:hidden;white-space:nowrap;display:flex;pointer-events:none}.ng-girl svg{flex:none}" +
    ".ng-l{animation:ng-mig 2.1s infinite}@keyframes ng-mig{0%,45%,100%{opacity:1}60%,80%{opacity:.38}}" +
    ".ng-shapka{position:absolute;pointer-events:none;overflow:visible;z-index:2}.ng-chel{position:absolute;pointer-events:none;overflow:visible}" +
    ".ng-sneg-kr{position:absolute;left:1%;width:98%;height:17px;pointer-events:none;z-index:2;filter:drop-shadow(0 2px 0 rgba(0,0,0,.22))}" +
    "@keyframes ng-kach{0%,100%{transform:rotate(-2.500deg)}50%{transform:rotate(2.500deg)}}.ng-chel{transform-origin:50% 100%;animation:ng-kach 2.6s ease-in-out infinite}" +
    "svg.robot{overflow:visible}" + (игра ?
      ".ng-sneg{opacity:.55}.idet .ng-sneg{z-index:-1}.ng-pusk{position:relative;display:inline-block;flex:none;z-index:1;margin-top:24px}.ng-pusk #pusk{margin-top:0}.ng-pusk .ng-chel{width:58px;bottom:-6px}.ng-pusk .d{left:-33px}.ng-pusk .v{right:-33px;animation-delay:-1.3s}.ng-pusk .ng-sneg-kr{top:-5px;transform:rotate(-1.500deg)}" +
      "#knopka{position:relative}#knopka .ng-sneg-kr{top:-11px;height:24px}#efir .kto{position:relative}#efir .ng-shapka{width:clamp(56px,11dvh,78px);left:clamp(14px,2.6dvh,20px);top:clamp(-22px,-2.4dvh,-14px);transform:rotate(-9deg)}#zhizni{margin-top:7px}#zhizni svg{overflow:visible}" +
      ".ng-girl{opacity:.95}.ekran .na-sajt{z-index:2}@media(max-height:600px){.ng-pusk{margin-top:10px}.ng-pusk .ng-chel{width:44px}}" :
      "#shapka{padding-top:46px}#shapka .home{position:relative}#shapka .ng-shapka{width:52px;height:52px;left:0;top:0}" +
      ".ng-ava{position:relative;display:block;width:min(300px,70vw);margin:14px auto 0}.ng-ava .hero-avatar{margin:0}.ng-ava .ng-shapka{width:100%;height:100%;left:0;top:0}" +
      ".ng-god{position:absolute;left:50%;bottom:-34px;z-index:3;white-space:nowrap;font:700 2.1rem/1 'Amatic SC',cursive;color:#1a1612;background:#eadfc8;padding:8px 26px 5px;transform:translateX(-50%) rotate(-3deg);clip-path:polygon(1% 8%,30% 0,62% 5%,97% 0,99% 40%,100% 96%,60% 95%,25% 100%,1% 96%,2% 45%)}.ng-ava+.hero-text{margin-top:46px}" +
      ".board{overflow:visible}#knopki{margin-top:104px}.pw .ng-sneg-kr{top:-6px;transform:rotate(1.200deg)}.pw .ng-chel{width:62px;bottom:calc(100% - 13px);z-index:1}.pw.t5 .tyk{top:auto;bottom:-17px;right:-20px;z-index:3}.pw .e{bottom:calc(100% - 5px);width:74px;left:calc(48% - 37px);animation-delay:-.7s}.pw .d{left:9%}.pw .v{right:13%;animation-delay:-1.3s}") +
    "@media(prefers-reduced-motion:reduce){.ng-sneg{display:none}.ng-l,.ng-chel{animation:none}}";
  document.head.appendChild(стиль);

  window.ЁЛКА = { шапка: шапка, иконка: function (px) { return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 63 63" aria-hidden="true" fill="none">' + ёлка + '</svg>'; } };

  function нарядить() {
    document.body.appendChild(снегопад(игра ? 20 : window.innerWidth < 700 ? 24 : 40));
    var шап = svg("108 78", шапкаТ, "ng-shapka"), дм = svg("92 150", дед, "ng-chel d"), сн = svg("86 150", внучка, "ng-chel v");
    if (игра) {
      ["start", "programma", "konec"].forEach(function (id) { var e = document.getElementById(id); if (e) e.insertBefore(гирлянда(5), e.firstChild); });
      вставить(обернуть(document.getElementById("pusk"), "ng-pusk"), дм + сн + сугроб);
      вставить(document.getElementById("knopka"), сугроб); вставить(document.querySelector("#efir .kto"), шап);
      return;
    }
    document.body.style.position = "relative"; document.body.appendChild(гирлянда(Math.ceil(document.documentElement.clientWidth / 116) + 1));
    var дем = svg("800 800", дембель, "ng-shapka");
    вставить(document.querySelector("#shapka .home"), дем);
    var а = document.querySelector(".hero-avatar"); if (а) вставить(обернуть(а, "ng-ava"), svg("800 800", дембель + лыжи, "ng-shapka") + '<span class="ng-god">С Новым г…одом! 🎄</span>');
    var п = document.querySelector(".pw.t5"); if (п) вставить(п, дм + svg("63 63", ёлка, "ng-chel e") + сн + сугроб);
    [].forEach.call(document.querySelectorAll("svg.robot"), function (r) { вставить(r, шапка); });
  }
  document.addEventListener("DOMContentLoaded", function () { setTimeout(нарядить, 0); });
})();
