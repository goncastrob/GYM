/* Comidas con dibujos propios en SVG (sin fotos externas). */
(function () {
  "use strict";
  var C = {
    plate: "#ffffff", rim: "#dfe3ea", shadow: "rgba(0,0,0,.08)",
    rice: "#fbf8ef", grain: "#e5ddc8", chicken: "#e2a65b", chickenD: "#b8733a",
    green: "#5aa34a", greenD: "#3d7a33", carrot: "#f08a2c", egg: "#ffd23f", eggW: "#ffffff",
    bread: "#e9b872", crust: "#b77a3a", ham: "#f2a0a8", cheese: "#ffd75e", tomato: "#e5493a",
    meat: "#8a4b2f", meatD: "#5e301c", potato: "#f2c55c", potatoD: "#d39a33",
    pasta: "#f3cf6a", sauce: "#c8412d", fish: "#f6efe4", fishD: "#e2d2bb", lemon: "#ffe25a",
    banana: "#ffd94a", bananaD: "#c99a1f", nut: "#b7793f", nutD: "#8c5527", yog: "#ffffff",
    granola: "#c98d45", glass: "rgba(200,225,245,.55)", milk: "#fffdf6", smoothie: "#efdcb1",
    straw: "#ff6b6b", avocado: "#8fbf4a", avocadoD: "#5f8f2c", wrap: "#f1d39a", wrapD: "#d6aa62",
    apple: "#e2453c", leaf: "#4f9a3a", jar: "#c98a3f", lid: "#3d6fd1", mug: "#3d6fd1"
  };
  function plate(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="' + rx + '" ry="' + ry + '" fill="' + C.shadow + '"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + C.plate + '" stroke="' + C.rim + '" stroke-width="2"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx * 0.72) + '" ry="' + (ry * 0.72) + '" fill="none" stroke="' + C.rim + '" stroke-width="1.2"/>';
  }
  function steam(x, y) {
    var out = "";
    [-10, 0, 10].forEach(function (dx, i) {
      out += '<path class="steam s' + i + '" d="M' + (x + dx) + ' ' + y + ' q-4 -6 0 -12 q4 -6 0 -12" fill="none" stroke="#b9c2cf" stroke-width="2.4" stroke-linecap="round"/>';
    });
    return out;
  }
  function rice(cx, cy, w, h) {
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w + '" ry="' + h + '" fill="' + C.rice + '" stroke="' + C.grain + '" stroke-width="1.2"/>';
    for (var i = 0; i < 14; i++) {
      var a = i * 2.4, r = (i % 4 + 1) / 5;
      s += '<ellipse cx="' + (cx + Math.cos(a) * w * r * 0.8).toFixed(1) + '" cy="' + (cy + Math.sin(a) * h * r * 0.7).toFixed(1) + '" rx="2.2" ry="1" fill="' + C.grain + '" transform="rotate(' + (i * 37) + ' ' + (cx + Math.cos(a) * w * r * 0.8).toFixed(1) + ' ' + (cy + Math.sin(a) * h * r * 0.7).toFixed(1) + ')"/>';
    }
    return s;
  }
  function broccoli(x, y) {
    return '<rect x="' + (x - 2) + '" y="' + y + '" width="4" height="8" rx="2" fill="#9cc87a"/>' +
      '<circle cx="' + (x - 4) + '" cy="' + y + '" r="5" fill="' + C.green + '"/><circle cx="' + (x + 4) + '" cy="' + y + '" r="5" fill="' + C.green + '"/><circle cx="' + x + '" cy="' + (y - 4) + '" r="5.5" fill="' + C.greenD + '"/>';
  }
  function carrot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + C.carrot + '"/><circle cx="' + x + '" cy="' + y + '" r="1.6" fill="#f7b46a"/>'; }
  function bananaSlice(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#fff3b8" stroke="' + C.banana + '" stroke-width="1.5"/><circle cx="' + x + '" cy="' + y + '" r="1.2" fill="' + C.bananaD + '"/>'; }
  function nut(x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="5" ry="3.4" fill="' + C.nut + '" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/><path d="M' + (x - 3) + ' ' + y + ' h6" stroke="' + C.nutD + '" stroke-width="1" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>'; }
  function banana(x, y, rot) {
    return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 22) + ' ' + y + ' q22 18 44 0 q-22 8 -44 0 z" fill="' + C.banana + '" stroke="' + C.bananaD + '" stroke-width="1.5"/><path d="M' + (x + 21) + ' ' + (y - 1) + ' l4 -3" stroke="#6b5216" stroke-width="3" stroke-linecap="round"/></g>';
  }
  function apple(x, y, col) {
    return '<circle cx="' + (x - 4) + '" cy="' + y + '" r="9" fill="' + (col || C.apple) + '"/><circle cx="' + (x + 4) + '" cy="' + y + '" r="9" fill="' + (col || C.apple) + '"/>' +
      '<path d="M' + x + ' ' + (y - 8) + ' l1 -6" stroke="#6b4a2b" stroke-width="2" stroke-linecap="round"/><path d="M' + (x + 1) + ' ' + (y - 12) + ' q6 -4 9 0 q-5 3 -9 0z" fill="' + C.leaf + '"/>' +
      '<ellipse cx="' + (x - 7) + '" cy="' + (y - 3) + '" rx="2.5" ry="4" fill="rgba(255,255,255,.35)"/>';
  }
  function orange(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#f39a2b"/><circle cx="' + (x - 3) + '" cy="' + (y - 3) + '" r="2.5" fill="rgba(255,255,255,.35)"/><path d="M' + x + ' ' + (y - 10) + ' q3 -4 7 -2" stroke="' + C.leaf + '" stroke-width="2" fill="none"/>'; }
  function bowl(cx, cy, w, fill) {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 26) + '" rx="' + (w * 0.8) + '" ry="5" fill="' + C.shadow + '"/>' +
      '<path d="M' + (cx - w) + ' ' + cy + ' q0 28 ' + w + ' 28 q' + w + ' 0 ' + w + ' -28 z" fill="#5f8fe0"/>' +
      '<path d="M' + (cx - w) + ' ' + cy + ' q0 28 ' + w + ' 28 q' + w + ' 0 ' + w + ' -28 z" fill="none" stroke="#3d6fd1" stroke-width="1.5"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w + '" ry="9" fill="' + fill + '" stroke="#3d6fd1" stroke-width="1.5"/>';
  }
  function glass(x, y, w, h, liquid) {
    return '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + h + 2) + '" rx="' + (w * 0.6) + '" ry="3" fill="' + C.shadow + '"/>' +
      '<path d="M' + x + ' ' + y + ' L' + (x + 4) + ' ' + (y + h) + ' L' + (x + w - 4) + ' ' + (y + h) + ' L' + (x + w) + ' ' + y + ' z" fill="' + C.glass + '" stroke="#9fb6cc" stroke-width="1.5"/>' +
      '<path d="M' + (x + 1.6) + ' ' + (y + 10) + ' L' + (x + 4.6) + ' ' + (y + h - 2) + ' L' + (x + w - 4.6) + ' ' + (y + h - 2) + ' L' + (x + w - 1.6) + ' ' + (y + 10) + ' z" fill="' + liquid + '"/>' +
      '<path d="M' + (x + 5) + ' ' + (y + 14) + ' l2 ' + (h - 22) + '" stroke="rgba(255,255,255,.7)" stroke-width="2.5" stroke-linecap="round"/>';
  }
  function toast(x, y, s, topping) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-18 -10 q0 -12 10 -12 q8 -6 16 0 q10 0 10 12 v22 h-36 z" fill="' + C.crust + '"/>' +
      '<path d="M-15 -9 q0 -9 8 -9 q7 -5 14 0 q8 0 8 9 v19 h-30 z" fill="' + C.bread + '"/>' + (topping || "") + '</g>';
  }
  function svg(bg, body) {
    return '<svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="120" height="120" fill="' + bg + '"/>' + body + '</svg>';
  }

  var D = {};
  D.licuado = svg("#fff4d6",
    glass(40, 24, 40, 78, C.smoothie) +
    '<path d="M68 8 L58 60" stroke="' + C.straw + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M68 8 l8 -2" stroke="' + C.straw + '" stroke-width="5" stroke-linecap="round"/>' +
    '<g class="bob">' + bananaSlice(44, 26) + '</g>' +
    '<circle cx="52" cy="50" r="2" fill="#fff" opacity=".7"/><circle cx="64" cy="70" r="1.6" fill="#fff" opacity=".7"/><circle cx="56" cy="84" r="1.4" fill="#fff" opacity=".7"/>' +
    banana(92, 104, -10));
  D.huevos = svg("#fff1d9",
    plate(56, 74, 46, 30) +
    '<path d="M34 72 q4 -12 14 -8 q6 -10 16 -2 q12 -2 10 10 q4 10 -8 12 q-6 8 -16 2 q-14 4 -16 -6 q-8 -2 0 -8z" fill="' + C.egg + '"/>' +
    '<circle cx="46" cy="72" r="3" fill="#ffe680"/><circle cx="60" cy="68" r="2.5" fill="#ffe680"/><circle cx="62" cy="80" r="2" fill="#ffe680"/>' +
    '<circle cx="52" cy="78" r="1.2" fill="' + C.leaf + '"/><circle cx="58" cy="74" r="1" fill="' + C.leaf + '"/>' +
    toast(84, 58, 0.62) + toast(90, 70, 0.62) +
    '<rect x="88" y="16" width="20" height="22" rx="4" fill="' + C.mug + '"/><path d="M108 21 q7 0 7 6 q0 6 -7 6" stroke="' + C.mug + '" stroke-width="3" fill="none"/><ellipse cx="98" cy="17" rx="9" ry="2.5" fill="#c79a6b"/>' +
    steam(98, 12));
  D.yogur = svg("#eaf2ff",
    bowl(60, 62, 38, C.yog) +
    '<path d="M30 60 q14 -8 30 -2" stroke="#eef1f6" stroke-width="3" fill="none"/>' +
    [[44, 58], [52, 62], [70, 58], [62, 56], [76, 62], [48, 64]].map(function (p, i) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="5" height="4" rx="1.5" fill="' + C.granola + '" transform="rotate(' + (i * 30) + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join("") +
    bananaSlice(62, 60) + bananaSlice(72, 58) + bananaSlice(54, 57) +
    banana(30, 104, 8));
  D.pollo = svg("#e9f6ea",
    plate(60, 66, 50, 34) +
    rice(40, 64, 20, 13) +
    '<path d="M60 52 q20 -10 34 2 q8 10 -2 20 q-14 8 -30 2 q-12 -8 -2 -24z" fill="' + C.chicken + '"/>' +
    '<path d="M66 54 l-4 18 M74 52 l-4 20 M82 53 l-4 19 M90 57 l-3 14" stroke="' + C.chickenD + '" stroke-width="2.4" stroke-linecap="round"/>' +
    broccoli(52, 82) + broccoli(66, 86) + carrot(78, 84) + carrot(86, 80) +
    steam(74, 40));
  D.milanesa = svg("#fff3e0",
    plate(60, 66, 50, 34) +
    '<path d="M24 66 q-2 -14 14 -16 q12 -6 22 2 q10 4 8 14 q2 12 -12 14 q-14 6 -24 -2 q-10 -2 -8 -12z" fill="#d99a3e"/>' +
    '<path d="M40 58 q10 -6 22 4 q8 4 6 14 q0 10 -12 12 q-12 4 -20 -4 q-8 -6 -4 -14 q2 -10 8 -12z" fill="#e8b04f" stroke="#c4822c" stroke-width="1.2"/>' +
    [[46, 66], [54, 72], [44, 76], [58, 64], [50, 80]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.3" fill="#b8742a"/>'; }).join("") +
    '<path d="M74 70 q2 -14 14 -14 q12 0 14 14 q-2 8 -14 8 q-12 0 -14 -8z" fill="#fbe9a8"/><path d="M80 64 q8 -6 16 0" stroke="#f0d27a" stroke-width="2" fill="none"/>' +
    '<path d="M72 50 l14 -6 a8 8 0 0 1 -6 12 z" fill="' + C.lemon + '" stroke="#e8c636" stroke-width="1"/>' +
    steam(56, 40));
  D.fideos = svg("#fdecea",
    plate(60, 68, 50, 34) +
    '<ellipse cx="60" cy="68" rx="32" ry="20" fill="' + C.pasta + '"/>' +
    '<path d="M34 66 q8 -10 16 0 t16 0 t16 0 M36 74 q8 -8 16 0 t16 0 t16 0 M42 60 q8 -8 16 0 t16 0" stroke="#e4b43f" stroke-width="2" fill="none"/>' +
    '<path d="M46 62 q6 -12 18 -8 q12 2 12 12 q2 10 -12 12 q-14 2 -18 -6 q-6 -4 0 -10z" fill="' + C.sauce + '"/>' +
    '<circle cx="54" cy="64" r="3" fill="#9b2c1d"/><circle cx="66" cy="70" r="2.6" fill="#9b2c1d"/><circle cx="62" cy="60" r="2.2" fill="#9b2c1d"/>' +
    [[52, 60], [58, 68], [68, 62], [62, 74], [56, 72], [70, 68]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="3" height="1.6" fill="#fff6cf"/>'; }).join("") +
    '<path d="M64 56 q4 -6 10 -4 q-2 6 -10 4z" fill="' + C.leaf + '"/>' +
    steam(60, 40));
  D.sandwich = svg("#fff5e6",
    '<ellipse cx="50" cy="96" rx="34" ry="5" fill="' + C.shadow + '"/>' +
    '<path d="M18 88 L50 40 L82 88 z" fill="' + C.crust + '"/>' +
    '<path d="M22 86 L50 44 L78 86 z" fill="#f3d9a6"/>' +
    '<path d="M20 80 L50 36 L84 82 L80 86 L50 42 L22 84 z" fill="' + C.cheese + '"/>' +
    '<path d="M24 74 Q50 30 82 76 L80 80 Q50 38 26 78 z" fill="' + C.ham + '"/>' +
    '<path d="M28 70 q20 -40 50 2" stroke="' + C.green + '" stroke-width="3" fill="none"/>' +
    '<path d="M16 64 L48 16 L80 64 z" fill="' + C.crust + '"/><path d="M20 62 L48 20 L76 62 z" fill="' + C.bread + '"/>' +
    apple(96, 82));
  D.palta = svg("#eef6e4",
    '<ellipse cx="58" cy="96" rx="40" ry="5" fill="' + C.shadow + '"/>' +
    toast(58, 70, 1.7,
      '<path d="M-14 -6 q2 -8 10 -7 q8 -4 12 2 q8 2 6 10 q0 8 -8 9 q-10 4 -18 -2 q-6 -6 -2 -12z" fill="' + C.avocado + '"/>' +
      '<circle cx="-6" cy="-4" r="1.2" fill="' + C.avocadoD + '"/><circle cx="6" cy="2" r="1" fill="' + C.avocadoD + '"/>') +
    '<g class="bob"><path d="M44 52 q-2 -12 12 -14 q14 -2 18 8 q4 10 -8 14 q-14 4 -22 -8z" fill="' + C.eggW + '" stroke="#e8e8e8" stroke-width="1"/><circle cx="59" cy="48" r="6.5" fill="#ffb21e"/><circle cx="57" cy="46" r="2" fill="#ffd77a"/></g>' +
    '<circle cx="40" cy="62" r="1" fill="#333"/><circle cx="76" cy="64" r="1" fill="#333"/><circle cx="50" cy="70" r="1" fill="#e5493a"/>');
  D.yogurnuts = svg("#f3ecff",
    bowl(54, 60, 36, C.yog) +
    nut(44, 58, 20) + nut(54, 56, -30) + nut(64, 60, 60) + nut(48, 63, 90) + nut(60, 64, 10) +
    '<circle cx="70" cy="56" r="3" fill="#7b4a2a"/><circle cx="38" cy="60" r="2.6" fill="#7b4a2a"/>' +
    orange(96, 92));
  D.carne = svg("#fbebe4",
    plate(60, 66, 50, 34) +
    '<path d="M28 62 q2 -16 20 -16 q20 -4 28 8 q8 12 -4 20 q-14 10 -32 4 q-14 -4 -12 -16z" fill="' + C.meat + '"/>' +
    '<path d="M36 54 l20 20 M44 50 l22 22 M54 48 l18 18" stroke="' + C.meatD + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M38 56 q8 -6 14 0" stroke="#c98d6b" stroke-width="2" fill="none"/>' +
    [[84, 60, 20], [92, 72, -20], [78, 78, 40]].map(function (p) { return '<g transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"><path d="M' + (p[0] - 9) + ' ' + p[1] + ' q9 -10 18 0 q-9 6 -18 0z" fill="' + C.potato + '" stroke="' + C.potatoD + '" stroke-width="1.4"/></g>'; }).join("") +
    '<path d="M44 82 q6 -8 12 0 q-6 4 -12 0z" fill="' + C.green + '"/><path d="M54 86 q6 -8 12 0 q-6 4 -12 0z" fill="#7cc163"/><circle cx="66" cy="86" r="4" fill="' + C.tomato + '"/>' +
    steam(52, 38));
  D.pescado = svg("#e6f4fb",
    plate(60, 66, 50, 34) +
    rice(84, 70, 16, 12) +
    '<path d="M26 64 q14 -14 40 -8 q8 2 8 8 q0 6 -8 8 q-26 6 -40 -8z" fill="' + C.fish + '" stroke="' + C.fishD + '" stroke-width="1.5"/>' +
    '<path d="M38 58 q4 6 0 12 M48 56 q4 7 0 14 M58 57 q4 6 0 12" stroke="' + C.fishD + '" stroke-width="1.5" fill="none"/>' +
    '<path d="M56 50 l14 -4 a7 7 0 0 1 -3 11 z" fill="' + C.lemon + '" stroke="#e8c636" stroke-width="1"/>' +
    broccoli(46, 84) + carrot(58, 86) +
    '<path d="M30 60 q2 -4 6 -2" stroke="' + C.leaf + '" stroke-width="2" fill="none"/>' +
    steam(50, 38));
  D.wrap = svg("#fff3da",
    '<ellipse cx="60" cy="96" rx="44" ry="5" fill="' + C.shadow + '"/>' +
    [[38, 66, -12], [80, 66, 12]].map(function (p) {
      return '<g transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')">' +
        '<rect x="' + (p[0] - 18) + '" y="' + (p[1] - 26) + '" width="36" height="52" rx="10" fill="' + C.wrap + '" stroke="' + C.wrapD + '" stroke-width="1.5"/>' +
        '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 24) + '" rx="16" ry="8" fill="#fbeccc" stroke="' + C.wrapD + '" stroke-width="1.5"/>' +
        '<circle cx="' + (p[0] - 6) + '" cy="' + (p[1] - 24) + '" r="3.4" fill="' + C.chicken + '"/><circle cx="' + (p[0] + 4) + '" cy="' + (p[1] - 26) + '" r="3" fill="' + C.avocado + '"/>' +
        '<circle cx="' + (p[0] + 1) + '" cy="' + (p[1] - 21) + '" r="2.6" fill="' + C.cheese + '"/><circle cx="' + (p[0] + 8) + '" cy="' + (p[1] - 22) + '" r="2.4" fill="' + C.tomato + '"/>' +
        '<path d="M' + (p[0] - 12) + ' ' + (p[1] - 10) + ' q12 6 24 0" stroke="' + C.wrapD + '" stroke-width="1.2" fill="none"/>' +
        '<path d="M' + (p[0] - 12) + ' ' + (p[1] + 6) + ' q12 6 24 0" stroke="' + C.wrapD + '" stroke-width="1.2" fill="none"/></g>';
    }).join(""));
  D.frutos = svg("#f6eddf",
    '<ellipse cx="44" cy="84" rx="30" ry="6" fill="' + C.shadow + '"/>' +
    [[30, 78, 10], [40, 80, -20], [50, 78, 40], [60, 80, 0], [36, 72, 70], [46, 70, -40], [56, 72, 20], [44, 64, 0], [52, 66, 80]].map(function (p) { return nut(p[0], p[1], p[2]); }).join("") +
    '<circle cx="28" cy="72" r="3" fill="#7b4a2a"/><circle cx="62" cy="70" r="3" fill="#7b4a2a"/><circle cx="34" cy="66" r="2.6" fill="#d9b98a"/>' +
    '<g class="bob">' + banana(82, 42, -30) + '</g>');
  D.lechemani = svg("#eef3fb",
    glass(20, 30, 34, 66, C.milk) +
    '<path d="M22 40 q15 6 30 0" stroke="#f0ead8" stroke-width="2" fill="none"/>' +
    '<ellipse cx="82" cy="98" rx="22" ry="4" fill="' + C.shadow + '"/>' +
    '<rect x="62" y="48" width="40" height="48" rx="8" fill="' + C.jar + '"/>' +
    '<rect x="60" y="38" width="44" height="12" rx="4" fill="' + C.lid + '"/>' +
    '<rect x="66" y="60" width="32" height="20" rx="3" fill="#fff4dc"/>' +
    '<ellipse cx="78" cy="70" rx="5" ry="3.4" fill="' + C.nut + '"/><ellipse cx="88" cy="70" rx="5" ry="3.4" fill="' + C.nut + '"/>' +
    '<g class="bob"><path d="M48 24 q16 -8 22 4 l-4 4 q-6 -8 -16 -2z" fill="#9aa4b1"/><path d="M50 22 q8 -2 12 4 q-6 6 -12 -4z" fill="#b5793d"/></g>');

  window.COMIDAS = {
    meals: [
      { title: "Desayunos", range: "~650–700 kcal", options: [
        { name: "Licuado", draw: D.licuado, kcal: 700, prot: 45, desc: "300 ml de leche entera, banana, 50 g de avena, 1 cda de mantequilla de maní y 1 scoop de whey" },
        { name: "Huevos", draw: D.huevos, kcal: 650, prot: 35, desc: "3 huevos revueltos, 2 tostadas integrales, 1 fruta y café con leche" },
        { name: "Yogur", draw: D.yogur, kcal: 640, prot: 38, desc: "200 g de yogur entero, 60 g de granola, banana y 1 scoop de whey" } ] },
      { title: "Almuerzos", range: "~750–850 kcal", options: [
        { name: "Pollo con arroz", draw: D.pollo, kcal: 750, prot: 55, desc: "150 g de pechuga cocida, 250 g de arroz cocido, verduras y 1 cda de aceite de oliva" },
        { name: "Milanesas", draw: D.milanesa, kcal: 810, prot: 47, desc: "2 milanesas de carne al horno, 250 g de puré de papa y ensalada con aceite" },
        { name: "Fideos con boloñesa", draw: D.fideos, kcal: 780, prot: 50, desc: "120 g de fideos secos, salsa con 150 g de carne picada y queso rallado" } ] },
      { title: "Meriendas", range: "~450–500 kcal", options: [
        { name: "Sándwich", draw: D.sandwich, kcal: 445, prot: 25, desc: "2 rebanadas de pan, 60 g de jamón cocido, 2 fetas de queso y 1 fruta" },
        { name: "Tostadas con palta", draw: D.palta, kcal: 425, prot: 22, desc: "2 tostadas, ½ palta y 2 huevos" },
        { name: "Yogur con frutos secos", draw: D.yogurnuts, kcal: 510, prot: 38, desc: "Yogur, 1 scoop de whey, 30 g de frutos secos y 1 fruta" } ] },
      { title: "Cenas", range: "~750–850 kcal", options: [
        { name: "Carne con papas", draw: D.carne, kcal: 790, prot: 54, desc: "180 g de carne cocida (nalga, bife o cuadril), 300 g de papas al horno y ensalada con aceite" },
        { name: "Pescado con arroz", draw: D.pescado, kcal: 825, prot: 45, desc: "200 g de merluza o salmón, 250 g de arroz cocido, verduras con aceite y 1 pan" },
        { name: "Wraps", draw: D.wrap, kcal: 810, prot: 64, desc: "2 tortillas de trigo grandes, 150 g de pollo, 40 g de queso y ½ palta" } ] },
      { title: "Colación extra", range: "~300 kcal, para los días que no llegás", options: [
        { name: "Frutos secos y banana", draw: D.frutos, kcal: 280, prot: 6, desc: "Un puñado de frutos secos (30 g) y una banana" },
        { name: "Leche con maní", draw: D.lechemani, kcal: 330, prot: 14, desc: "Un vaso de leche con 2 cucharadas de mantequilla de maní" } ] }
    ],
    credits: ["Dibujos de las comidas: hechos para esta página."]
  };
})();
