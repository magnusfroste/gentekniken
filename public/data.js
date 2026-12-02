/* data.js – Gentekniken. Genteknik: metoder, möjligheter, risker och etik.
   Biologi åk 7–9 (Lgr22 BI.7-9.1.2).
   Källor: Skolverket (Lgr22, biologi 7–9), Nationellt resurscentrum för biologi och bioteknik
   (Bioresurs, "Genteknik"), Gentekniknämnden och läroböcker i biologi åk 7–9.
   Scenerna ritas i kod (SVG) – inga bildfiler, ingen CDN. */

(function () {
  'use strict';

  /* ---------- ritprimitiver ---------- */
  function bak(fill) { return '<rect x="0" y="0" width="1000" height="520" fill="' + (fill || '#EAF6F0') + '"/>'; }

  /* DNA-dubbelspiral */
  function dna(cx, cy, h, c1, c2, st) {
    st = st || 26;
    var w = 120, n = 72, a = '', b = '', s = '';
    for (var i = 0; i <= n; i++) {
      var t = i / n, y = cy - h / 2 + t * h;
      var x1 = cx + w * Math.sin(t * Math.PI * 2);
      var x2 = cx - w * Math.sin(t * Math.PI * 2);
      a += (i ? 'L' : 'M') + x1.toFixed(1) + ' ' + y.toFixed(1);
      b += (i ? 'L' : 'M') + x2.toFixed(1) + ' ' + y.toFixed(1);
    }
    s += '<path d="' + a + '" fill="none" stroke="' + c1 + '" stroke-width="' + st + '" stroke-linecap="round"/>';
    s += '<path d="' + b + '" fill="none" stroke="' + c2 + '" stroke-width="' + st + '" stroke-linecap="round"/>';
    for (var k = 0; k < 7; k++) {
      var t2 = (k + 0.5) / 7, y2 = cy - h / 2 + t2 * h, xx = w * Math.sin(t2 * Math.PI * 2);
      s += '<line x1="' + (cx - xx).toFixed(1) + '" y1="' + y2.toFixed(1) + '" x2="' + (cx + xx).toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#C9B27A" stroke-width="8" stroke-linecap="round"/>';
    }
    return s;
  }

  function person(x, y, s, c) {
    s = s || 1; c = c || '#5E86AC';
    return '<circle cx="' + x + '" cy="' + (y - 120 * s) + '" r="' + (26 * s) + '" fill="' + c + '"/>' +
      '<rect x="' + (x - 28 * s) + '" y="' + (y - 92 * s) + '" width="' + (56 * s) + '" height="' + (92 * s) + '" rx="' + (20 * s) + '" fill="' + c + '"/>';
  }

  function majs(x, y, s, cob) {
    s = s || 1;
    return '<rect x="' + (x - 6 * s) + '" y="' + (y - 210 * s) + '" width="' + (12 * s) + '" height="' + (210 * s) + '" fill="#4E8C4A"/>' +
      '<path d="M' + x + ' ' + (y - 150 * s) + ' q' + (-70 * s) + ' ' + (-24 * s) + ' ' + (-96 * s) + ' ' + (-86 * s) + '" fill="none" stroke="#5CA057" stroke-width="' + (20 * s) + '" stroke-linecap="round"/>' +
      '<path d="M' + x + ' ' + (y - 118 * s) + ' q' + (70 * s) + ' ' + (-24 * s) + ' ' + (96 * s) + ' ' + (-86 * s) + '" fill="none" stroke="#5CA057" stroke-width="' + (20 * s) + '" stroke-linecap="round"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - 96 * s) + '" rx="' + (17 * s) + '" ry="' + (44 * s) + '" fill="' + (cob || '#E8B94A') + '"/>' +
      /* kernels, the husk around the cob and the tassel on top */
      '<path d="M' + (x - 14 * s) + ' ' + (y - 118 * s) + ' h' + (28 * s) + ' M' + (x - 16 * s) + ' ' + (y - 104 * s) + ' h' + (32 * s) + ' M' + (x - 16 * s) + ' ' + (y - 90 * s) + ' h' + (32 * s) + ' M' + (x - 14 * s) + ' ' + (y - 76 * s) + ' h' + (28 * s) + ' M' + x + ' ' + (y - 136 * s) + ' v' + (80 * s) + '" stroke="#C9952E" stroke-width="' + (2.5 * s) + '"/>' +
      '<path d="M' + x + ' ' + (y - 48 * s) + ' q' + (-30 * s) + ' ' + (-30 * s) + ' ' + (-22 * s) + ' ' + (-84 * s) + ' q' + (6 * s) + ' ' + (40 * s) + ' ' + (22 * s) + ' ' + (84 * s) + ' z M' + x + ' ' + (y - 48 * s) + ' q' + (30 * s) + ' ' + (-30 * s) + ' ' + (22 * s) + ' ' + (-84 * s) + ' q' + (-6 * s) + ' ' + (40 * s) + ' ' + (-22 * s) + ' ' + (84 * s) + ' z" fill="#7FB86A"/>' +
      '<path d="M' + x + ' ' + (y - 210 * s) + ' l' + (-16 * s) + ' ' + (-30 * s) + ' M' + x + ' ' + (y - 210 * s) + ' v' + (-34 * s) + ' M' + x + ' ' + (y - 210 * s) + ' l' + (16 * s) + ' ' + (-30 * s) + '" stroke="#C9A24A" stroke-width="' + (5 * s) + '" stroke-linecap="round"/>';
  }

  function far(x, y, s, c) {
    s = s || 1; c = c || '#EFE6D6';
    var ull = '';
    for (var i = 0; i < 7; i++) {
      var a = Math.PI * (1.05 + i * 0.15);
      ull += '<circle cx="' + (x + Math.cos(a) * 66 * s) + '" cy="' + (y + Math.sin(a) * 44 * s) + '" r="' + (18 * s) + '" fill="' + c + '"/>';
    }
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (74 * s) + '" ry="' + (50 * s) + '" fill="' + c + '"/>' + ull +
      '<ellipse cx="' + (x + 74 * s) + '" cy="' + (y - 30 * s) + '" rx="' + (22 * s) + '" ry="' + (28 * s) + '" fill="#5C5048"/>' +
      '<ellipse cx="' + (x + 54 * s) + '" cy="' + (y - 50 * s) + '" rx="' + (14 * s) + '" ry="' + (7 * s) + '" fill="#5C5048" transform="rotate(-25 ' + (x + 54 * s) + ' ' + (y - 50 * s) + ')"/>' +
      '<circle cx="' + (x + 82 * s) + '" cy="' + (y - 38 * s) + '" r="' + (5 * s) + '" fill="#fff"/>' +
      '<rect x="' + (x - 48 * s) + '" y="' + (y + 42 * s) + '" width="' + (13 * s) + '" height="' + (34 * s) + '" fill="#3A322A"/>' +
      '<rect x="' + (x + 32 * s) + '" y="' + (y + 42 * s) + '" width="' + (13 * s) + '" height="' + (34 * s) + '" fill="#3A322A"/>';
  }

  function bakterie(x, y, r, c) {
    r = r || 120; c = c || '#7FB86A';
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 0.6) + '" fill="' + c + '" stroke="#4E8C4A" stroke-width="7"/>' +
      '<path d="M' + (x - r) + ' ' + y + ' q-46 -34 -84 0" fill="none" stroke="#4E8C4A" stroke-width="7"/>' +
      '<circle cx="' + (x - 30) + '" cy="' + (y - 12) + '" r="11" fill="#fff"/><circle cx="' + (x + 26) + '" cy="' + (y + 14) + '" r="11" fill="#fff"/>';
  }

  function sax(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<circle cx="-44" cy="70" r="32" fill="none" stroke="#8C8C8C" stroke-width="18"/>' +
      '<circle cx="44" cy="70" r="32" fill="none" stroke="#8C8C8C" stroke-width="18"/>' +
      '<line x1="-32" y1="46" x2="66" y2="-78" stroke="#B7BEC2" stroke-width="22" stroke-linecap="round"/>' +
      '<line x1="32" y1="46" x2="-66" y2="-78" stroke="#9AA3A8" stroke-width="22" stroke-linecap="round"/>' +
      '</g>';
  }

  function lupp(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="rgba(255,255,255,.4)" stroke="#5C5344" stroke-width="16"/>' +
      '<line x1="' + (x + r * 0.7) + '" y1="' + (y + r * 0.7) + '" x2="' + (x + r * 1.5) + '" y2="' + (y + r * 1.5) + '" stroke="#5C5344" stroke-width="20" stroke-linecap="round"/>';
  }

  function fraga(x, y, r, c) {
    c = c || '#B45309';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>' +
      '<text x="' + x + '" y="' + (y + r * 0.55) + '" text-anchor="middle" font-size="' + (r * 1.6) + '" font-weight="700" fill="#fff">?</text>';
  }

  function bubbla(x, y, w, h, c, glyf) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="' + c + '"/>' +
      '<polygon points="' + (x + w * 0.28) + ',' + (y + h) + ' ' + (x + w * 0.44) + ',' + (y + h) + ' ' + (x + w * 0.28) + ',' + (y + h + 34) + '" fill="' + c + '"/>' + (glyf || '');
  }

  function las(x, y, s, c) {
    s = s || 1; c = c || '#5C5344';
    return '<rect x="' + (x - 42 * s) + '" y="' + (y - 6 * s) + '" width="' + (84 * s) + '" height="' + (66 * s) + '" rx="' + (14 * s) + '" fill="' + c + '"/>' +
      '<path d="M' + (x - 26 * s) + ' ' + (y - 6 * s) + ' v' + (-26 * s) + ' a' + (26 * s) + ' ' + (26 * s) + ' 0 0 1 ' + (52 * s) + ' 0 v' + (26 * s) + '" fill="none" stroke="' + c + '" stroke-width="' + (15 * s) + '"/>' +
      '<circle cx="' + x + '" cy="' + (y + 26 * s) + '" r="' + (9 * s) + '" fill="#FBF7EF"/>';
  }

  function ris(x, y, s) {
    s = s || 1;
    var st = '';
    for (var i = -2; i <= 2; i++) {
      var dx = i * 30 * s;
      st += '<path d="M' + x + ' ' + y + ' q' + dx + ' ' + (-120 * s) + ' ' + (dx * 2.2) + ' ' + (-200 * s) + '" fill="none" stroke="#5CA057" stroke-width="' + (10 * s) + '" stroke-linecap="round"/>';
      st += '<ellipse cx="' + (x + dx * 2.2) + '" cy="' + (y - 200 * s) + '" rx="' + (10 * s) + '" ry="' + (22 * s) + '" fill="#E8B94A"/>';
    }
    return st;
  }

  function blomma(x, y, s, c) {
    s = s || 1;
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - 90 * s) + '" stroke="#4E8C4A" stroke-width="' + (8 * s) + '"/>' +
      '<circle cx="' + x + '" cy="' + (y - 104 * s) + '" r="' + (22 * s) + '" fill="' + (c || '#E58FB1') + '"/>' +
      '<circle cx="' + x + '" cy="' + (y - 104 * s) + '" r="' + (8 * s) + '" fill="#E8B94A"/>';
  }

  function insekt(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-12 10 l-8 16 M2 12 l0 18 M16 10 l8 16 M-12 -10 l-8 -14 M16 -10 l8 -14" stroke="#5C3A20" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="0" rx="28" ry="19" fill="#8A5A33"/><path d="M-4 -18 v36" stroke="#5C3A20" stroke-width="3"/>' +
      '<circle cx="-26" cy="-6" r="13" fill="#5C3A20"/>' +
      '<line x1="-32" y1="-16" x2="-48" y2="-32" stroke="#5C3A20" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="-22" y1="-18" x2="-30" y2="-38" stroke="#5C3A20" stroke-width="5" stroke-linecap="round"/></g>';
  }

  function kryss(x, y, s) {
    s = s || 1;
    return '<g stroke="#C9453D" stroke-width="' + (15 * s) + '" stroke-linecap="round">' +
      '<line x1="' + (x - 30 * s) + '" y1="' + (y - 30 * s) + '" x2="' + (x + 30 * s) + '" y2="' + (y + 30 * s) + '"/>' +
      '<line x1="' + (x + 30 * s) + '" y1="' + (y - 30 * s) + '" x2="' + (x - 30 * s) + '" y2="' + (y + 30 * s) + '"/></g>';
  }

  function piller(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(-30) scale(' + s + ')">' +
      '<rect x="-96" y="-36" width="96" height="72" rx="36" fill="#8FB4D9"/>' +
      '<rect x="0" y="-36" width="96" height="72" rx="36" fill="#FBF7EF" stroke="#8FB4D9" stroke-width="6"/></g>';
  }

  function injektion(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<rect x="-19" y="-96" width="38" height="156" rx="9" fill="#DCEFF5" stroke="#7FAFC4" stroke-width="6"/>' +
      '<rect x="-19" y="-14" width="38" height="74" rx="4" fill="#BFE0EC"/>' +
      '<rect x="-28" y="-112" width="56" height="20" rx="7" fill="#9AA3A8"/>' +
      '<line x1="0" y1="60" x2="0" y2="100" stroke="#9AA3A8" stroke-width="11"/></g>';
  }

  function dokument(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<rect x="-92" y="-124" width="184" height="248" rx="14" fill="#fff" stroke="#E3D9C7" stroke-width="6"/>' +
      '<line x1="-58" y1="-74" x2="58" y2="-74" stroke="#C9B27A" stroke-width="11" stroke-linecap="round"/>' +
      '<line x1="-58" y1="-32" x2="58" y2="-32" stroke="#C9B27A" stroke-width="11" stroke-linecap="round"/>' +
      '<line x1="-58" y1="10" x2="28" y2="10" stroke="#C9B27A" stroke-width="11" stroke-linecap="round"/></g>';
  }

  function barriar(x, y, w) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="24" fill="#C9453D"/>' +
      '<rect x="' + x + '" y="' + (y + 24) + '" width="' + w + '" height="24" fill="#FBF7EF"/>' +
      '<rect x="' + x + '" y="' + (y + 48) + '" width="' + w + '" height="24" fill="#C9453D"/>';
  }

  function text(x, y, t, storlek, farg) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (storlek || 26) + '" fill="' + (farg || '#5C5344') + '">' + t + '</text>';
  }

  /* ---------- scener ---------- */
  var SCENER = {
    /* Nivå 1 – vad gör metoden? */
    dna_prov: function () {
      var s = bak('#EAF6F0');
      s += dna(400, 270, 340, '#1F7A5A', '#7FB86A');
      s += lupp(790, 300, 96);
      return s;
    },
    gensax: function () {
      var s = bak('#EAF6F0');
      s += dna(500, 270, 330, '#1F7A5A', '#7FB86A');
      s += sax(500, 210, 1.3);
      return s;
    },
    gmo_majs: function () {
      var s = bak('#F3F7E8');
      s += majs(360, 470, 1.7);
      s += dna(800, 250, 200, '#1F7A5A', '#7FB86A', 20);
      s += text(800, 430, 'en gen insatt', 26, '#4E8C4A');
      return s;
    },
    klon: function () {
      var s = bak('#EAF6F0');
      s += far(330, 300, 1.0) + far(680, 300, 1.0);
      s += text(505, 460, 'samma arvsmassa', 26, '#5C5344');
      return s;
    },
    bakterie_insulin: function () {
      var s = bak('#EAF6F0');
      s += bakterie(360, 300, 150);
      s += injektion(760, 250, 1.5);
      s += text(360, 460, 'bakterie med genen', 26, '#4E8C4A');
      return s;
    },

    /* Nivå 2 – möjligheter och risker */
    medicin: function () {
      var s = bak('#EAF6F0');
      s += piller(360, 260, 1.4);
      s += dna(780, 260, 260, '#1F7A5A', '#7FB86A', 20);
      return s;
    },
    gyllene_ris: function () {
      var s = bak('#F7F3E8');
      s += ris(500, 470, 1.5);
      s += text(500, 120, 'gyllene ris', 28, '#B45309');
      return s;
    },
    spridning: function () {
      var s = bak('#F3F7E8');
      s += majs(230, 470, 1.4);
      s += blomma(760, 470, 1.2, '#E58FB1') + blomma(880, 480, 1.0, '#B48FD9');
      for (var i = 0; i < 9; i++) {
        var x = 380 + i * 40, y = 300 - (i % 3) * 34;
        s += '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#E8B94A"/>';
      }
      s += '<path d="M320 320 q200 -40 400 20" fill="none" stroke="#C9B27A" stroke-width="6" stroke-dasharray="10 10"/>';
      return s;
    },
    bt_majs: function () {
      var s = bak('#F3F7E8');
      s += majs(430, 470, 1.8);
      s += insekt(760, 300, 1.6);
      s += kryss(760, 300, 1.6);
      return s;
    },
    testoro: function () {
      var s = bak('#F7F1EC');
      s += dokument(340, 260, 1.0);
      s += fraga(690, 240, 92, '#B45309');
      return s;
    },

    /* Nivå 3 – etiska frågor */
    etik_foster: function () {
      var s = bak('#F7F1EC');
      s += person(360, 460, 1.4, '#5E86AC');
      s += '<ellipse cx="404" cy="392" rx="50" ry="54" fill="#5E86AC"/>';
      s += '<ellipse cx="410" cy="392" rx="34" ry="38" fill="#F3E2D3"/>';
      s += '<circle cx="402" cy="374" r="12" fill="#E2B497"/>';
      s += '<path d="M412 382 q22 12 6 34 q-16 8 -22 -6" fill="#E2B497"/>';
      s += fraga(720, 250, 96, '#B45309');
      return s;
    },
    etik_data: function () {
      var s = bak('#F7F1EC');
      s += '<rect x="120" y="150" width="380" height="230" rx="20" fill="#fff" stroke="#E3D9C7" stroke-width="6"/>';
      s += dna(310, 265, 170, '#1F7A5A', '#7FB86A', 18);
      s += las(760, 260, 1.6, '#5C5344');
      return s;
    },
    etik_graens: function () {
      var s = bak('#F7F1EC');
      s += dna(500, 260, 300, '#1F7A5A', '#7FB86A', 22);
      s += barriar(120, 200, 760);
      s += fraga(500, 430, 66, '#B45309');
      return s;
    },
    etik_debatt: function () {
      var s = bak('#F7F1EC');
      s += bubbla(120, 130, 340, 170, '#E6F6EA',
        '<path d="M210 210 q30 -60 60 -6 q34 -30 44 22 q30 -6 20 32 h-124 q-14 -30 0 -48z" fill="#5CA057"/>');
      s += bubbla(540, 130, 340, 170, '#FBEDEA',
        '<polygon points="710,170 770,250 650,250" fill="#C9453D"/><rect x="702" y="185" width="16" height="42" fill="#fff"/><circle cx="710" cy="238" r="9" fill="#fff"/>');
      return s;
    },
    etik_barn: function () {
      var s = bak('#F7F1EC');
      s += person(330, 470, 1.1, '#7FB86A');
      s += '<rect x="600" y="240" width="260" height="200" rx="18" fill="#C9B27A" stroke="#8A7A66" stroke-width="6"/>';
      s += las(730, 220, 1.3, '#5C5344');
      return s;
    }
  };

  /* ---------- uppgifter ---------- */
  var UPPGIFTER = [
    /* Nivå 1 – vad gör metoden? */
    { niva: 1, scen: 'dna_prov', fraga: 'Vad gör man med ett DNA-prov?',
      ratt: 'Jämför arvsanlag mellan personer', fel: ['Mäter blodtrycket', 'Botar en förkylning'],
      forkl: 'I ett DNA-prov läser man av arvsanlagen. Proverna kan sedan jämföras, till exempel i en brottsutredning eller ett faderskapstest.' },
    { niva: 1, scen: 'gensax', fraga: 'Vad gör en gensax, till exempel CRISPR?',
      ratt: 'Klipper DNA på en bestämd plats', fel: ['Klipper bort en hel cell', 'Sätter ihop två djur'],
      forkl: 'En gensax är ett enzym som klipper DNA på en bestämd plats, så att en gen kan ändras eller bytas ut.' },
    { niva: 1, scen: 'gmo_majs', fraga: 'Vad är en genmodifierad gröda?',
      ratt: 'En växt som fått en gen från en annan art', fel: ['En växt som fått mer vatten', 'En växt som korsats med sig själv'],
      forkl: 'En genmodifierad organism, GMO, har fått en gen insatt från en annan art. Majsen på bilden har till exempel fått skydd mot skadeinsekter.' },
    { niva: 1, scen: 'klon', fraga: 'Vad är en klon?',
      ratt: 'En kopia med samma arvsmassa', fel: ['En blandning av två arter', 'En cell utan kärna'],
      forkl: 'En klon har samma arvsmassa som den den kommer ifrån. Fåret Dolly var en klon.' },
    { niva: 1, scen: 'bakterie_insulin', fraga: 'Hur kan bakterier tillverka insulin?',
      ratt: 'De har fått genen för insulin', fel: ['De äter socker och blir insulin', 'De odlas inuti en växt'],
      forkl: 'Genen för humant insulin sätts in i bakterier. Bakterierna tillverkar sedan insulin, som används av personer med diabetes.' },

    /* Nivå 2 – möjligheter och risker */
    { niva: 2, scen: 'medicin', fraga: 'Vad är en möjlighet med genteknik i vården?',
      ratt: 'Behandla en sjukdom som beror på en gen', fel: ['Bota alla infektioner', 'Ersätta sömn och mat'],
      forkl: 'Genteknik kan användas för att behandla sjukdomar som beror på fel i en gen, till exempel vissa former av blödarsjuka.' },
    { niva: 2, scen: 'gyllene_ris', fraga: 'Varför har forskare gjort gyllene ris?',
      ratt: 'Så att riset bildar A-vitamin', fel: ['Så att riset tål salt', 'Så att riset växer utan vatten'],
      forkl: 'Gyllene ris har fått gener så att kornet bildar betakaroten, som kroppen gör A-vitamin av. Det kan motverka vitaminbrist.' },
    { niva: 2, scen: 'spridning', fraga: 'Vad är en risk med genmodifierade grödor?',
      ratt: 'Gener kan sprida sig till vilda växter', fel: ['Grödan blir alltid giftig', 'Marken försvinner helt'],
      forkl: 'En risk som forskare diskuterar är att gener från grödan kan sprida sig med pollen till vilda släktingar.' },
    { niva: 2, scen: 'bt_majs', fraga: 'Varför odlar man Bt-majs?',
      ratt: 'Den stöter bort skadeinsekter själv', fel: ['Den behöver inget vatten', 'Den blir dubbelt så stor'],
      forkl: 'Bt-majs har fått en gen som gör att växten själv stöter bort vissa skadeinsekter, så att mindre insektsmedel behövs.' },
    { niva: 2, scen: 'testoro', fraga: 'Vad är en risk med ett gentest?',
      ratt: 'Att resultatet missförstås och skapar oro', fel: ['Att testet ändrar ditt DNA', 'Att testet ger dig sjukdomen'],
      forkl: 'Ett gentest visar oftast en ökad risk, inte ett säkert utfall. Resultatet kan missförstås och skapa oro.' },

    /* Nivå 3 – etiska frågor */
    { niva: 3, scen: 'etik_foster', fraga: 'Ett gentest av ett foster visar en sjukdom. Vad är den svåra frågan?',
      ratt: 'Vad man ska göra med svaret', fel: ['Hur snabbt provet tas', 'Vem som betalar provet'],
      forkl: 'Den svåra frågan är inte själva provet, utan vad man gör med svaret – och vem som får bestämma.' },
    { niva: 3, scen: 'etik_data', fraga: 'Ett företag vill köpa ditt DNA-resultat. Vad är den etiska frågan?',
      ratt: 'Vem som får se dina arvsanlag', fel: ['Hur långt DNA:t är', 'Vilken färg provröret har'],
      forkl: 'Din arvsmassa är känslig information om dig. Frågan är vem som får se den och vad den får användas till.' },
    { niva: 3, scen: 'etik_graens', fraga: 'Forskare kan ändra en gen i ett foster. Vad diskuteras mest?',
      ratt: 'Var gränsen ska gå för ändringar som ärvs vidare', fel: ['Hur man mäter en gen', 'Vilket land forskaren bor i'],
      forkl: 'Många länder är eniga om att ändringar som förs vidare till kommande generationer bara får göras vid svåra sjukdomar, om alls.' },
    { niva: 3, scen: 'etik_debatt', fraga: 'Varför är GMO en omdebatterad fråga?',
      ratt: 'Nyttan vägs mot riskerna för miljön', fel: ['För att grödan smakar illa', 'För att grödan är svår att odla'],
      forkl: 'I debatten vägs nyttan – mer mat och mindre insektsmedel – mot riskerna för miljön och mot att fröna ägs av få företag.' },
    { niva: 3, scen: 'etik_barn', fraga: 'Varför är det känsligt att gentesta ett barn för en sjukdom som kommer senare?',
      ratt: 'Barnet kan inte själv säga ja', fel: ['Provet gör mycket ont', 'Provet kostar för mycket'],
      forkl: 'Barnet kan inte själv samtycka till ett prov om sin framtida hälsa. Många menar att sådana tester ska vänta tills barnet är vuxet.' }
  ];

  /* ---------- fraser appen säger ---------- */
  var FRASER = {
    niva: [
      'Nivå ett. Vad gör metoden? Titta på bilden och välj det som stämmer.',
      'Nivå två. Möjligheter och risker. Titta på bilden och välj det som stämmer.',
      'Nivå tre. Etiska frågor. Titta på bilden och välj det som stämmer.'
    ],
    fel1: 'Inte riktigt. Titta på bilden en gång till och försök igen.',
    fel2: 'Titta på kortet som pulserar. Där står svaret.',
    klarniva: 'Nivån är klar. Bra jobbat!',
    klar: 'Alla nivåer är klara. Vad mycket du kan om genteknik!',
    start: 'Gentekniken. Genteknik i biologi åk sju till nio. Titta på bilden och tryck på det som stämmer.'
  };

  function ritaScen(u) {
    var f = SCENER[u.scen];
    return f ? f() : bak('#EAF6F0');
  }

  /* Alla repliker appen säger, exakt som app.js säger dem. */
  function allaMeningar() {
    var ut = [], sedda = {};
    function l(f) { if (f && !sedda[f]) { sedda[f] = 1; ut.push({ text: f, röst: 'sv' }); } }
    l(FRASER.start);
    FRASER.niva.forEach(l);
    UPPGIFTER.forEach(function (u) { l(u.fraga); l(u.forkl); });
    l(FRASER.fel1); l(FRASER.fel2); l(FRASER.klarniva); l(FRASER.klar);
    return ut;
  }

  window.DL = {
    UPPGIFTER: UPPGIFTER, FRASER: FRASER, ritaScen: ritaScen,
    allaMeningar: allaMeningar, SCENER: SCENER,
    antalUppgifter: UPPGIFTER.length
  };
})();
