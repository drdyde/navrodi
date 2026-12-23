/* =========================================================
   ХОХМЫ: звучат редко, в конце эфира и на длинной серии. Каждый раз другая, подряд не повторяются.
   Убрать надоевшую = убрать её имя из списка ниже.
   Вау, дудка, тромбон и сверчки рождаются в коде. Остальное живые записи, файлы zv-*.mp3, все с freesound.org,
   лицензия CC0 (можно всем и всё): ura 221567 и ovacii 221568 AlaskaRobotics, haha 33658 sagetyrtle,
   petuh 149189 videog, hrap 233312 trentbh, baran 121951 odilonmarcenaro, unitaz 74977 CBeeching.
   ========================================================= */
var ХОХМЫ = {
  выиграл:  ["вау", "фанфара", "ура", "овации", "петух"],
  проиграл: ["тромбон", "сверчки", "хаха", "храп", "баран", "унитаз"],
  записи:   { ура: "zv-ura.mp3", овации: "zv-ovacii.mp3", хаха: "zv-haha.mp3", петух: "zv-petuh.mp3", храп: "zv-hrap.mp3", баран: "zv-baran.mp3", унитаз: "zv-unitaz.mp3" },
  громкость: 1                       // тише = 0.6, громче = 1.3
};
var хохма = (function () {
  var У = [320, 750, 2300], А = [760, 1220, 2550], О = [480, 880, 2450], ход = { выиграл: "", проиграл: "" }, плёнка = {}, просили = false;
  function р(a, b) { return a + Math.random() * (b - a); }
  function кривая(п, t, точки, k) { точки.forEach(function (x, i) { if (i) п.linearRampToValueAtTime(x[1] * (k || 1), t + x[0]); else п.setValueAtTime(x[1] * (k || 1), t + x[0]); }); }
  function куда(c, out, пан) { if (!пан || !c.createStereoPanner) return out; var p = c.createStereoPanner(); p.pan.value = пан; p.connect(out); return p; }
  // один человек тянет гласные: о.тон = высота, о.рот = гласные по времени, о.сила = громкость по времени
  function голос(c, out, t, о) {
    var конец = о.сила[о.сила.length - 1][0], o = c.createOscillator(), g = c.createGain(), в = c.createOscillator(), вг = c.createGain();
    o.type = "sawtooth"; кривая(o.frequency, t, о.тон, о.k); в.frequency.value = р(4.5, 6.5); вг.gain.value = о.тон[0][1] * (о.k || 1) * 0.015; в.connect(вг); вг.connect(o.frequency);
    кривая(g.gain, t, о.сила);
    [1, 0.55, 0.18].forEach(function (сила, i) {
      var f = c.createBiquadFilter(), fg = c.createGain(); f.type = "bandpass"; f.Q.value = [6, 9, 11][i]; fg.gain.value = сила;
      кривая(f.frequency, t, о.рот.map(function (x) { return [x[0], x[1][i]]; }), о.голова || 1); o.connect(f); f.connect(fg); fg.connect(g);
    });
    g.connect(куда(c, out, о.пан)); [o, в].forEach(function (x) { x.start(t); x.stop(t + конец + 0.02); });
  }
  var все = {
    // тромбон лузера: уа, уа, уа, уааа
    тромбон: function (c, out, t) { [[0, 294, 0.26], [0.32, 277, 0.26], [0.64, 262, 0.26], [0.96, 247, 0.95]].forEach(function (н, i) { var o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), x = t + н[0], д = н[2]; o.type = "sawtooth"; o.frequency.setValueAtTime(н[1] * 0.97, x); o.frequency.linearRampToValueAtTime(н[1], x + 0.05); if (i === 3) { for (var k = 1; k < 9; k++) o.frequency.linearRampToValueAtTime(н[1] * (k % 2 ? 1.025 : 0.965) * (1 - k * 0.006), x + 0.12 + k * 0.095); } f.type = "lowpass"; f.Q.value = 5; кривая(f.frequency, x, [[0, 380], [д * 0.45, 1500], [д, 420]]); кривая(g.gain, x, [[0, 0.0001], [0.03, 0.13], [д * 0.7, 0.11], [д, 0.0001]]); o.connect(f); f.connect(g); g.connect(out); o.start(x); o.stop(x + д + 0.02); }); },
    // неловкая тишина в зале
    сверчки: function (c, out, t) { [0, 0.55, 1.1].forEach(function (з, n) { for (var i = 0; i < 4; i++) { var o = c.createOscillator(), g = c.createGain(), x = t + з + i * 0.055; o.frequency.value = 4300 + n * 40; кривая(g.gain, x, [[0, 0.0001], [0.012, 0.09], [0.04, 0.0001]]); o.connect(g); g.connect(куда(c, out, n % 2 ? 0.5 : -0.5)); o.start(x); o.stop(x + 0.05); } }); },
    // наши роботы пищат хором: «Вау!»
    вау: function (c, out, t) { for (var i = 0; i < 6; i++) { var з = р(0, 0.09), к = [1, 1.26, 1.5, 1.01, 1.27, 1.98][i]; голос(c, out, t + з, { k: к * р(0.98, 1.02), голова: 1.4, пан: р(-0.6, 0.6), тон: [[0, 330], [0.22, 470], [0.42, 450], [0.78, 300]], рот: [[0, У], [0.2, А], [0.45, А], [0.75, У]], сила: [[0, 0.0001], [0.06, 0.07], [0.24, 0.13], [0.5, 0.1], [0.78, 0.0001]] }); } },
    // дудка-жужжалка: та-да-да-даам!
    фанфара: function (c, out, t) { [[0, 392, 0.1], [0.13, 392, 0.1], [0.26, 392, 0.1], [0.39, 523, 0.22], [0.65, 466, 0.14], [0.82, 523, 0.65]].forEach(function (н) { [1, 1.26].forEach(function (к, i) { голос(c, out, t + н[0], { k: к, голова: 1.25, пан: i ? 0.3 : -0.3, тон: [[0, н[1] * 0.96], [0.04, н[1]], [н[2], н[1]]], рот: [[0, О], [н[2], А]], сила: [[0, 0.0001], [0.02, 0.17], [н[2] * 0.75, 0.13], [н[2], 0.0001]] }); }); }); }
  };
  // чтобы ни одна не орала: все выровнены и заметно тише пипа
  var ВЕС = { тромбон: 2.1, сверчки: 2.6, вау: 2.7, фанфара: 2.6 };
  // записи тянем после первого нажатия, по одной. Не приехала: просто не звучит
  function грузить(c) {
    if (просили || !window.fetch) return; просили = true;
    Object.keys(ХОХМЫ.записи).reduce(function (после, имя) {
      return после.then(function () { return fetch(ХОХМЫ.записи[имя]); }).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
        .then(function (б) { return new Promise(function (да, нет) { c.decodeAudioData(б, да, нет); }); }).then(function (з) { плёнка[имя] = з; }).catch(function () {});
    }, Promise.resolve());
  }
  function готова(имя) { return !!(все[имя] || плёнка[имя]); }
  function играть(имя, c, out, тише) {
    if (!готова(имя)) return false;
    var g = c.createGain(); g.gain.value = ХОХМЫ.громкость * (ВЕС[имя] || 1) * (тише || 1); g.connect(out);
    if (все[имя]) все[имя](c, g, c.currentTime + 0.03); else { var s = c.createBufferSource(); s.buffer = плёнка[имя]; s.connect(g); s.start(); }
    return true;
  }
  return { грузить: грузить, готова: готова, играть: играть,
    любая: function (случай, c, out) { var а = ХОХМЫ[случай].filter(готова), н = а.filter(function (x) { return x !== ход[случай]; }), и = (н.length ? н : а)[Math.floor(Math.random() * (н.length || а.length))]; if (!и) return false; ход[случай] = и; return играть(и, c, out); } };
})();
