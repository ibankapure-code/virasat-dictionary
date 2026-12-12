/* Schematic temple diagrams. Every element with data-term is a hotspot that links to a dictionary entry.
   The drawings are simplified teaching diagrams, not to scale and not of any one monument. */
(function () {
  'use strict';
  function g(term, cls, inner, label) {
    return '<g class="hot ' + (cls || '') + '" data-term="' + term + '" tabindex="0" role="button" aria-label="' + (label || term) + '">' + inner + '</g>';
  }
  function rect(x, y, w, h, cls, rx) { return '<rect class="shape ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function path(d, cls) { return '<path class="shape ' + (cls || '') + '" d="' + d + '"/>'; }
  function line(d) { return '<path class="dline" d="' + d + '"/>'; }
  function text(x, y, t, anchor) { return '<text class="dtext" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '">' + t + '</text>'; }

  // x of the left edge of the Nagara tower at height y (cubic Bezier sampled numerically)
  function towerEdge(y) {
    var P = [[140, 340], [150, 240], [220, 150], [300, 110]], lo = 0, hi = 1, t, pt;
    function at(t) { var u = 1 - t; return [u*u*u*P[0][0] + 3*u*u*t*P[1][0] + 3*u*t*t*P[2][0] + t*t*t*P[3][0], u*u*u*P[0][1] + 3*u*u*t*P[1][1] + 3*u*t*t*P[2][1] + t*t*t*P[3][1]]; }
    for (var i = 0; i < 30; i++) { t = (lo + hi) / 2; pt = at(t); if (pt[1] > y) lo = t; else hi = t; }
    return pt[0];
  }

  function nagara() {
    var s = '<svg viewBox="0 0 840 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic elevation of a Nagara temple">';
    s += '<line x1="0" y1="566" x2="840" y2="566" class="dline"/>';
    s += g('jagati', '', rect(20, 548, 800, 18, 'c'), 'Jagati, the platform');
    s += g('pitha', '', rect(40, 522, 760, 26, 'c'), 'Pitha, the sub-base');
    // mandapa (left): wall, phamsana roof, bell
    s += g('mandapa', '', rect(40, 410, 220, 112, 'a') + line('M70 440 V522 M110 440 V522 M150 440 V522 M190 440 V522 M230 440 V522'), 'Mandapa, the hall');
    s += g('phamsana', '', rect(50, 385, 200, 25, 'c') + rect(75, 362, 150, 23, 'c') + rect(100, 340, 100, 22, 'c') + rect(125, 322, 50, 18, 'c'), 'Phamsana roof of stepped eaves');
    s += g('ghanta', '', '<ellipse class="shape a" cx="150" cy="308" rx="16" ry="14"/>' + line('M138 308 H162 M142 300 H158'), 'Ghanta, the bell');
    // antarala
    s += g('antarala', '', rect(260, 430, 120, 92, 'b'), 'Antarala, the antechamber');
    // shrine group, shifted right
    s += '<g transform="translate(250,0)">';
    s += g('kumbha', '', rect(110, 500, 420, 22, 'c'), 'Kumbha');
    s += g('kalasha', '', rect(104, 482, 432, 18, 'c', 9), 'Kalasha moulding');
    s += g('kapotali', '', rect(98, 470, 444, 12, 'a', 5), 'Kapotali, the eave moulding');
    s += g('jangha', '', rect(130, 360, 380, 110, ''), 'Jangha, the wall');
    s += g('karna', '', rect(130, 360, 48, 110, 'b') + rect(462, 360, 48, 110, 'b'), 'Karna, the corner projections');
    s += g('bhadra', '', rect(268, 352, 104, 118, 'a'), 'Bhadra, the central projection');
    s += g('devakostha', '', path('M294 456 V404 Q320 374 346 404 V456 Z', 'd') + line('M320 400 V456'), 'Devakostha, a niche for an image');
    s += g('varandika', '', rect(116, 338, 408, 22, 'c') + line('M116 349 H524'), 'Varandika, the cornice zone');
    // tower
    s += g('shikhara', '', path('M140 340 C150 240 220 150 300 110 L340 110 C420 150 490 240 500 340 Z', ''), 'Shikhara, the tower');
    var levels = [300, 258, 218, 182, 148], bands = '';
    levels.forEach(function (y) { var xl = towerEdge(y); bands += '<ellipse class="shape a" cx="' + xl + '" cy="' + y + '" rx="14" ry="5"/><ellipse class="shape a" cx="' + (640 - xl) + '" cy="' + y + '" rx="14" ry="5"/>' + line('M' + xl + ' ' + y + ' H' + (640 - xl)); });
    s += '<g class="hot" data-term="bhumi" tabindex="0" role="button" aria-label="Bhumi, a level of the tower">' + (function () {
      var y1 = 218, y2 = 258, xl1 = towerEdge(y1), xl2 = towerEdge(y2);
      return '<path class="shape d" style="fill-opacity:.55" d="M' + xl2 + ' ' + y2 + ' L' + xl1 + ' ' + y1 + ' L' + (640 - xl1) + ' ' + y1 + ' L' + (640 - xl2) + ' ' + y2 + ' Z"/>';
    })() + '</g>';
    s += bands;
    s += g('lata', '', '<path class="shape d" d="M304 336 C302 260 306 190 308 120 H332 C334 190 338 260 336 336 Z"/>', 'Lata, the central spine');
    [296, 238, 186].forEach(function (y) { s += g('gavaksha', '', '<path class="shape c" d="M308 ' + (y + 18) + ' V' + (y + 6) + ' Q320 ' + (y - 12) + ' 332 ' + (y + 6) + ' V' + (y + 18) + ' Z"/>', 'Gavaksha, a horseshoe arch'); });
    s += g('amalaka', '', '<ellipse class="shape a" cx="320" cy="104" rx="40" ry="12"/>' + line('M290 104 V112 M305 100 V114 M320 98 V116 M335 100 V114 M350 104 V112'), 'Amalaka, the ribbed disc');
    s += g('kalasha', '', path('M312 94 Q300 84 308 74 L312 62 H328 L332 74 Q340 84 328 94 Z', 'a') + '<circle class="shape a" cx="320" cy="54" r="6"/>', 'Kalasha, the finial');
    s += '</g>';
    // labels
    s += text(150, 580, 'hall', 'middle') + text(320, 580, 'antechamber', 'middle') + text(630, 580, 'sanctum and tower', 'middle');
    return s + '</svg>';
  }

  function kuta(x, y, w, h) {
    return '<g>' + rect(x, y + h * 0.35, w, h * 0.65, 'a') + '<path class="shape a" d="M' + (x - 2) + ' ' + (y + h * 0.4) + ' Q' + (x + w / 2) + ' ' + (y - h * 0.25) + ' ' + (x + w + 2) + ' ' + (y + h * 0.4) + ' Z"/><circle class="shape c" cx="' + (x + w / 2) + '" cy="' + (y + 1) + '" r="3"/></g>';
  }
  function shala(x, y, w, h) {
    return '<g>' + rect(x, y + h * 0.45, w, h * 0.55, 'b') + '<path class="shape b" d="M' + x + ' ' + (y + h * 0.5) + ' Q' + (x + w / 2) + ' ' + (y - h * 0.15) + ' ' + (x + w) + ' ' + (y + h * 0.5) + ' Z"/></g>';
  }
  function panjara(x, y, w, h) {
    return '<g>' + rect(x, y + h * 0.4, w, h * 0.6, 'd') + '<path class="shape d" d="M' + (x - 1) + ' ' + (y + h * 0.45) + ' L' + (x + w / 2) + ' ' + y + ' L' + (x + w + 1) + ' ' + (y + h * 0.45) + ' Z"/><path class="dline" d="M' + (x + w * 0.3) + ' ' + (y + h * 0.95) + ' V' + (y + h * 0.65) + ' Q' + (x + w / 2) + ' ' + (y + h * 0.4) + ' ' + (x + w * 0.7) + ' ' + (y + h * 0.65) + ' V' + (y + h * 0.95) + '"/></g>';
  }
  function dravida() {
    var cx = 330, s = '<svg viewBox="0 0 840 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic elevation of a Dravida temple">';
    s += '<line x1="0" y1="552" x2="840" y2="552" class="dline"/>';
    s += '<rect class="hot ghost" data-term="vimana" x="130" y="40" width="400" height="512" fill="transparent" stroke="none" tabindex="0" role="button" aria-label="Vimana, the main shrine"/>';
    s += g('adhishthana', '', rect(130, 530, 400, 22, 'c') + rect(140, 512, 380, 18, 'c') + rect(150, 494, 360, 18, 'c'), 'Adhishthana, the moulded base');
    // tala 1
    s += g('tala', '', rect(170, 390, 320, 104, '') + line('M230 400 V494 M290 400 V494 M370 400 V494 M430 400 V494') , 'Tala, a tier');
    s += g('kapota', '', rect(150, 376, 360, 14, 'a', 7), 'Kapota, the eave moulding');
    s += '<rect class="hot" data-term="hara" x="156" y="326" width="348" height="52" fill="transparent" stroke="var(--accent)" stroke-dasharray="5 4" stroke-width="1.6" tabindex="0" role="button" aria-label="Hara, a band of pavilions"/>';
    s += g('kuta', '', kuta(164, 336, 44, 40) + kuta(452, 336, 44, 40), 'Kuta, a domed corner pavilion');
    s += g('shala', '', shala(278, 340, 104, 36), 'Shala, a barrel-roofed pavilion');
    s += g('panjara', '', panjara(222, 346, 40, 30) + panjara(398, 346, 40, 30), 'Panjara, a pavilion with a gavaksha gable');
    s += g('harantara', '', rect(208, 360, 14, 16, 'c') + rect(262, 360, 16, 16, 'c') + rect(382, 360, 16, 16, 'c') + rect(438, 360, 14, 16, 'c'), 'Harantara, the link between pavilions');
    // tala 2
    s += g('tala', '', rect(210, 296, 240, 40, '') + line('M260 300 V336 M330 300 V336 M400 300 V336'), 'Tala, a tier');
    s += g('kapota', '', rect(196, 284, 268, 12, 'a', 6), 'Kapota, the eave moulding');
    s += g('kuta', '', kuta(204, 250, 34, 32) + kuta(422, 250, 34, 32), 'Kuta');
    s += g('shala', '', shala(288, 254, 84, 28), 'Shala');
    s += g('panjara', '', panjara(244, 258, 30, 24) + panjara(386, 258, 30, 24), 'Panjara');
    // tala 3
    s += g('tala', '', rect(244, 216, 172, 32, '') + line('M290 220 V248 M330 220 V248 M370 220 V248'), 'Tala, a tier');
    s += g('kapota', '', rect(232, 206, 196, 11, 'a', 5), 'Kapota');
    s += g('kuta', '', kuta(236, 176, 28, 28) + kuta(396, 176, 28, 28), 'Kuta');
    s += g('shala', '', shala(298, 180, 64, 24), 'Shala');
    // crown
    s += '<path class="shape c" d="M276 176 L384 176 L376 146 L284 146 Z"/>';
    s += '<path class="shape a" d="M284 146 Q330 60 376 146 Z"/>' + line('M330 70 V146 M306 90 Q318 118 322 146 M354 90 Q342 118 338 146');
    s += g('kalasha', '', '<path class="shape a" d="M322 66 Q312 58 318 48 L322 38 H338 L342 48 Q348 58 338 66 Z"/><circle class="shape a" cx="330" cy="30" r="5"/>', 'Kalasha, the finial');
    // gopura
    s += '<g>';
    s += g('gopura', '', rect(620, 440, 190, 112, 'c') + rect(636, 384, 158, 56, 'c') + rect(652, 336, 126, 48, 'c') + rect(668, 296, 94, 40, 'c') + '<path class="shape b" d="M676 296 Q715 244 754 296 Z"/><circle class="shape a" cx="690" cy="254" r="4"/><circle class="shape a" cx="715" cy="246" r="4"/><circle class="shape a" cx="740" cy="254" r="4"/>' + rect(690, 480, 50, 72, 'a') + line('M640 452 H790 M656 396 H778 M672 346 H764'), 'Gopura, the gateway tower');
    s += '</g>';
    s += text(330, 582, 'vimana (main shrine)', 'middle') + text(715, 582, 'gopura (gateway)', 'middle');
    return s + '</svg>';
  }

  function plan() {
    var s = '<svg viewBox="0 0 840 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic floor plan of a temple">';
    s += g('prakara', '', '<rect class="shape" x="40" y="24" width="760" height="560" fill="none" stroke-width="7"/>', 'Prakara, the enclosure wall');
    s += g('jagati', '', rect(140, 70, 560, 460, 'c'), 'Jagati, the platform');
    s += g('pradakshina-patha', '', '<rect class="shape d" x="290" y="92" width="260" height="170" stroke-dasharray="7 5" style="fill-opacity:.55"/>', 'Pradakshina-patha, the ambulatory');
    s += g('garbhagriha', '', rect(360, 126, 120, 104, 'a') + '<circle class="shape c" cx="420" cy="178" r="11"/>', 'Garbhagriha, the sanctum');
    s += g('antarala', '', rect(386, 230, 68, 40, 'b'), 'Antarala, the antechamber');
    s += g('mandapa', '', rect(320, 270, 200, 112, 'c') + '<g class="dline">' + [350, 390, 430, 470, 500].map(function (x) { return '<circle cx="' + x + '" cy="300" r="4"/><circle cx="' + x + '" cy="350" r="4"/>'; }).join('') + '</g>', 'Mandapa, the hall');
    s += g('mukhamandapa', '', rect(360, 382, 120, 52, 'd'), 'Mukhamandapa, the porch');
    s += g('gopura', '', rect(374, 560, 92, 50, 'c') + line('M386 572 H454 M386 588 H454'), 'Gopura, the gateway');
    s += text(420, 182, 'sanctum') + text(420, 254, 'antarala') + text(420, 330, 'hall') + text(420, 413, 'porch') + text(420, 596, 'gate');
    s += text(300, 112, 'ambulatory', 'middle') + text(120, 300, 'platform', 'middle') + text(60, 18, 'enclosure wall', 'start');
    s += '<path class="dline" d="M420 560 V436" stroke-dasharray="4 4"/><text class="dtext" x="430" y="500" text-anchor="start">main axis</text>';
    return s + '</svg>';
  }

  window.TEMPLE = { nagara: nagara, dravida: dravida, plan: plan };
})();
