/* Mr. Supply Chain® México · Noticias — diseño de temporada.
   Viste el portal según la festividad del día (hora de la Ciudad de México) y lo quita solo al terminar.
   Se carga SIN defer en el <head> para que no haya parpadeo.
   · Ver un tema antes de su fecha:  ?fiesta=navidad   (los ids son las claves de F, más abajo)   · Ver el diseño normal:  ?fiesta=no
   · Apagarlo por completo (luto, tragedia, noticia grave): APAGADO = true y subir ?v= en las páginas.
   El verde y el rojo de los datos (sube/baja) nunca cambian: los temas sólo tocan encabezado, saludo y pie. */
(function () {
  'use strict';
  var APAGADO = false;

  /* ---------- Fecha en Ciudad de México ---------- */
  function hoy() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', year: 'numeric', month: 'numeric', day: 'numeric' })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
      return { a: p.year, m: p.month, d: p.day };
    } catch (e) { var n = new Date(); return { a: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }; }
  }
  var DIA = 864e5;
  function utc(a, m, d) { return Date.UTC(a, m - 1, d); }
  function pascua(a) { /* domingo de Resurrección, calendario gregoriano */
    var g = a % 19, c = a / 100 | 0, h = (c - (c / 4 | 0) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30,
      i = h - (h / 28 | 0) * (1 - (29 / (h + 1) | 0) * ((21 - g) / 11 | 0)), j = (a + (a / 4 | 0) + i + 2 - c + (c / 4 | 0)) % 7,
      l = i - j, m = 3 + ((l + 40) / 44 | 0); return utc(a, m, l + 28 - 31 * (m / 4 | 0));
  }
  function enesimo(a, m, dia, n) { var f = new Date(utc(a, m, 1)).getUTCDay(); return utc(a, m, 1 + (dia - f + 7) % 7 + (n - 1) * 7); }
  function entre(h, m1, d1, m2, d2) { var x = h.m * 100 + h.d; return x >= m1 * 100 + d1 && x <= m2 * 100 + d2; }

  /* Fechas móviles (primer día). REVISAR Y AMPLIAR ANTES DE 2031. Las islámicas pueden variar un día según la luna.
     Janucá: la víspera, porque empieza al anochecer. Vesak cambia según el país: se usa la luna llena de mayo.
     Cotejadas el 24 dic 2026 (Observatorio de Hong Kong, chabad.org, Drik Panchang, officeholidays.com, entre otras). */
  var MOVIL = {
    lunar: ['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03'],
    fitr: ['2027-03-09', '2028-02-26', '2029-02-14', '2030-02-04'],
    adha: ['2027-05-16', '2028-05-05', '2029-04-24', '2030-04-13'],
    holi: ['2027-03-23', '2028-03-11', '2029-03-01', '2030-03-20'],
    vesak: ['2027-05-20', '2028-05-08', '2029-05-27', '2030-05-17'],
    rosh: ['2027-10-02', '2028-09-21', '2029-09-10', '2030-09-28'],
    diwali: ['2027-10-29', '2028-10-17', '2029-11-05', '2030-10-26'],
    januca: ['2026-12-04', '2027-12-24', '2028-12-12', '2029-12-01', '2030-12-20']
  };
  /* día dentro de la fiesta (0 = fecha de la tabla) o null si está fuera de [desde, hasta] */
  function movil(h, id, desde, hasta) { var x = utc(h.a, h.m, h.d); for (var i = 0; i < MOVIL[id].length; i++) { var q = (x - Date.parse(MOVIL[id][i] + 'T00:00:00Z')) / DIA; if (q >= desde && q <= hasta) return q; } return null; }
  function enMovil(id, desde, hasta) { return function (h) { return movil(h, id, desde, hasta) !== null; }; }

  /* ---------- Piezas de dibujo (ilustración propia) ---------- */
  function c(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o ? ' ' + o : '') + '/>'; }
  function p(d, f, o) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (o ? ' ' + o : '') + '/>'; }
  function r(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' ' + o : '') + '/>'; }
  function en(x, y, s, t) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + t + '</g>'; }
  function estrella(x, y, R, f, n, dentro) { var s = '', k = n || 5; for (var i = 0; i < k * 2; i++) { var q = i % 2 ? R * (dentro || .42) : R, t = Math.PI * i / k - Math.PI / 2; s += (i ? 'L' : 'M') + (x + q * Math.cos(t)).toFixed(1) + ' ' + (y + q * Math.sin(t)).toFixed(1); } return p(s + 'Z', f); }
  function flor(x, y, R, f, cen, n) { var s = '', k = n || 6; for (var i = 0; i < k; i++) { var t = 2 * Math.PI * i / k; s += c((x + R * .58 * Math.cos(t)).toFixed(1), (y + R * .58 * Math.sin(t)).toFixed(1), (R * .46).toFixed(1), f); } return s + c(x, y, (R * .36).toFixed(1), cen); }
  function corazon(x, y, s, f) { return en(x, y, s, p('M0 9C-14-1-9-11-3-9-1-8 0-6 0-5 0-6 1-8 3-9 9-11 14-1 0 9Z', f)); }
  function fuego(x, y, R, f, cl) { var s = ''; for (var i = 0; i < 12; i++) { var t = Math.PI * i / 6, a = i % 2 ? .75 : 1; s += 'M' + (x + R * .3 * Math.cos(t)).toFixed(1) + ' ' + (y + R * .3 * Math.sin(t)).toFixed(1) + 'L' + (x + R * a * Math.cos(t)).toFixed(1) + ' ' + (y + R * a * Math.sin(t)).toFixed(1); } return '<g class="fx-tw' + (cl || '') + '">' + p(s, 'none', 'stroke="' + f + '" stroke-width="2.2" stroke-linecap="round"') + '</g>'; }
  function pino(x, y, s) { return en(x, y, s, r(-3, -6, 6, 6, '#6b4226') + p('M0-46 13-26H7L18-6H-18L-7-26H-13Z', '#1c6b45') + c(-5, -14, 2.4, '#f2c14e') + c(6, -11, 2.4, '#d8343f') + c(1, -27, 2.4, '#fff') + estrella(0, -48, 7, '#f2c14e')); }
  function corona(x, y, f, j) { return en(x, y, 1, p('M-12 0-15-15-7-8 0-19 7-8 15-15 12 0Z', f) + c(0, -4, 2.2, j) + c(-7, -4, 1.6, '#fff') + c(7, -4, 1.6, '#fff')); }
  function calabaza(x, y, s) { return en(x, y, s, r(-2, -21, 4, 7, '#5a6b2f') + '<ellipse cx="-7" cy="-8" rx="8" ry="8.500" fill="#d9691e"/><ellipse cx="7" cy="-8" rx="8" ry="8.500" fill="#d9691e"/><ellipse cy="-8" rx="7" ry="9" fill="#ee8434"/>'); }
  function tulipan(x, y, f) { return p('M' + x + ' ' + y + 'V' + (y - 14), 'none', 'stroke="#3c8d5a" stroke-width="2.4"') + p('M' + (x - 7) + ' ' + (y - 27) + 'l4 4 3-6 3 6 4-4v8a7 7 0 0 1-14 0Z', f); }
  function vela(x, y) { return r(x - 3, y - 13, 6, 13, '#fff6e2') + p('M' + x + ' ' + (y - 24) + 'q6 7 0 10q-6-3 0-10Z', '#f7a823', 'class="fx-tw"'); }
  function casco(x, y, f) { return en(x, y, 1, p('M-13-2a13 12 0 0 1 26 0Z', f) + r(-17, -3, 34, 3.5, f, 'rx="1.700"') + r(-2.5, -16, 5, 12, '#fff', 'opacity=".55" rx="2"')); }
  function campana(x, y) { return en(x, y, 1, p('M-14 0c5-5 4-22 14-22s9 17 14 22Z', '#d9a441') + c(0, 2, 3, '#a87422') + r(-2, -26, 4, 5, '#a87422')); }
  function maguey(x, y) { return en(x, y, 1, p('M0 0-22-12-7-7-15-24-3-11 0-29 3-11 15-24 7-7 22-12Z', '#2f7d5b')); }

  function luna(x, y, s, f) { return en(x, y, s, p('M7-10A12 12 0 1 0 7 10 9.500 9.500 0 1 1 7-10Z', f)); }
  function farol(x, y, s, f, o) { return en(x, y, s, p('M0-14V-10M0 9V16', 'none', 'stroke="' + o + '" stroke-width="1.500"') + '<ellipse rx="10" ry="8.500" fill="' + f + '"/>' + p('M-4-8Q-7 0-4 8M4-8Q7 0 4 8', 'none', 'stroke="' + o + '" stroke-opacity=".7"') + r(-5, -10.5, 10, 3, o) + r(-5, 7.5, 10, 3, o)); }
  function fanus(x, y, f, o) { return en(x, y, 1, p('M-6-18 0-26 6-18Z', o) + r(-6, -18, 12, 14, f) + p('M-6-18V-4M0-18V-4M6-18V-4', 'none', 'stroke="' + o + '" stroke-width="1.500"') + c(0, -11, 2.6, '#fff3c0', 'class="fx-tw"') + r(-8, -4, 16, 4, o)); }
  function diya(x, y) { return en(x, y, 1, p('M0-22q6 8 0 12q-6-4 0-12Z', '#f7b733', 'class="fx-tw"') + p('M-14-9H14Q11 0 0 0T-14-9Z', '#b5532a') + p('M-14-9H14', 'none', 'stroke="#f2c14e" stroke-width="2"')); }
  function loto(x, y, s, f, g) { return en(x, y, s, p('M0 0C-24-1-22-12-20-14-12-12-4-8 0 0 4-8 12-12 20-14 22-12 24-1 0 0Z', g) + p('M0 0C-14-6-13-17-11-20-4-16-1-8 0 0 1-8 4-16 11-20 13-17 14-6 0 0Z', f) + p('M0 0C-8-8-6-18 0-25 6-18 8-8 0 0Z', g)); }
  function manzana(x, y) { return en(x, y, 1, p('M0-14C-12-20-15 0-5 0-2 0-2-1 0-1 2-1 2 0 5 0 15 0 12-20 0-14Z', '#c0303a') + p('M0-14q0-5 3-7', 'none', 'stroke="#6b4226" stroke-width="2"') + p('M2-17q7-5 9 0-5 3-9 0Z', '#4f9a5b')); }
  function miel(x, y) { return en(x, y, 1, r(-9, -17, 18, 17, '#e3a32c', 'rx="4"') + r(-10, -21, 20, 5, '#f7ecd0', 'rx="1.500"') + r(-9, -11, 18, 6, '#fff6e2')); }
  function brotes(x, y) { var t = ''; for (var i = -4; i < 5; i++) t += 'M' + i * 2.6 + '-5L' + i * 3.6 + '-' + (20 - Math.abs(i)); return en(x, y, 1, p(t, 'none', 'stroke="#4f9a5b" stroke-width="2" stroke-linecap="round"') + r(-13, -8, 26, 4, '#c0303a') + p('M-13-5H13L10 0H-10Z', '#f3f1ea')); }
  /* janucquiá: la vela central y una más cada noche, encendidas de derecha a izquierda */
  function janucquia(x, y, noches) {
    var o = '#c79a3a', t = r(-10, -4, 20, 4, o) + r(-1.2, -26, 2.4, 24, o), i, l = function (vx, vy, si) { return r(vx - 1.4, vy - 7, 2.8, 7, '#e8eefb', 'stroke="#8fa8d8" stroke-width=".5"') + (si ? p('M' + vx + ' ' + (vy - 14) + 'q3.500 4.500 0 6.500q-3.500-2 0-6.500Z', '#f7a823', 'class="fx-tw"') : ''); };
    for (i = 1; i < 5; i++) t += p('M' + -6.5 * i + '-23A' + 6.5 * i + ' ' + 4.6 * i + ' 0 0 0 ' + 6.5 * i + '-23', 'none', 'stroke="' + o + '" stroke-width="2"');
    for (i = 0; i < 8; i++) { var q = i < 4 ? 4 - i : 3 - i; t += l(q * 6.5, -23, i < noches); }
    return en(x, y, 1.12, t + l(0, -26, true));
  }
  var ZODIACO = [['de la Rata', 'the Rat', 'do Rato'], ['del Buey', 'the Ox', 'do Boi'], ['del Tigre', 'the Tiger', 'do Tigre'], ['del Conejo', 'the Rabbit', 'do Coelho'], ['del Dragón', 'the Dragon', 'do Dragão'], ['de la Serpiente', 'the Snake', 'da Serpente'], ['del Caballo', 'the Horse', 'do Cavalo'], ['de la Cabra', 'the Goat', 'da Cabra'], ['del Mono', 'the Monkey', 'do Macaco'], ['del Gallo', 'the Rooster', 'do Galo'], ['del Perro', 'the Dog', 'do Cão'], ['del Cerdo', 'the Pig', 'do Porco']];

  /* El barco de temporada: un portacontenedores que cambia de carga con cada festividad (320 × 124). */
  function barco(t) {
    var s = '', x, y, k = 0, alturas = t.alturas || [2, 3, 3, 3, 3, 2, 1];
    s += t.cielo || '';
    alturas.forEach(function (h, col) {
      for (var f = 0; f < h; f++) {
        x = 82 + col * 28; y = 74 - f * 15; var color = t.carga[(col * 2 + f * 3 + (col % 2)) % t.carga.length];
        if (t.columnas) color = t.columnas[col];
        s += r(x, y, 27, 14, color, 'rx="1.200"');
        if (t.regalo) s += r(x + 11.5, y, 4, 14, t.regalo[k % 2]) + (f === h - 1 ? p('M' + (x + 13.5) + ' ' + y + 'c-9-8-11 0 0 0c11 0 9-8 0 0Z', t.regalo[k % 2], 'stroke="' + t.regalo[k % 2] + '" stroke-width="1.500"') : '');
        else s += p('M' + (x + 6) + ' ' + (y + 3) + 'v8m5-8v8m5-8v8m5-8v8', 'none', 'stroke="#000" stroke-opacity=".16" stroke-width="1.400"');
        k++;
      }
    });
    s += t.encima || '';
    /* puente de mando */
    s += r(42, 48, 32, 40, '#fff', 'stroke="#cfd4dc"') + r(38, 41, 40, 9, '#f4f5f7', 'stroke="#cfd4dc" rx="1.500"') + r(43, 43.5, 30, 4, '#28405f') +
      [56, 66, 76].map(function (v) { return r(47, v, 5, 4, '#9fb3cc') + r(56, v, 5, 4, '#9fb3cc') + r(65, v, 5, 4, '#9fb3cc'); }).join('') + r(28, 56, 11, 32, t.v.main) + r(28, 61, 11, 5, t.v.oro);
    /* casco y mar */
    s += p('M14 88H306L288 112H28Z', t.v.casco || '#12233f') + p('M17 93H302L299 97H20Z', t.v.oro);
    s += p('M0 112q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0V124H0Z', t.v.mar || '#7fa6c9');
    return '<svg viewBox="0 0 320 124" aria-hidden="true" focusable="false">' + s + '</svg>';
  }

  /* Guirnaldas: una pieza de 240 × 44 que se repite a lo ancho. */
  function yCable(x) { var t = (x % 120) / 120; return 4 + 22 * t * (1 - t) * 2; }
  var GUIRNALDA = {
    faroles: function (k) { var s = p('M0 4Q60 26 120 4Q180 26 240 4', 'none', 'stroke="#8c2a22" stroke-width="1.500"'); for (var i = 0; i < 6; i++) { var x = 20 + i * 40; s += farol(x, yCable(x) + 13, .85, k[i % 2], k[2]); } return s; },
    lunas: function (k) { var s = ''; for (var i = 0; i < 8; i++) { var x = 15 + i * 30, l = [10, 20, 14, 24][i % 4]; s += p('M' + x + ' 0V' + (l - 2), 'none', 'stroke="' + k[2] + '" stroke-width="1"') + (i % 2 ? estrella(x, l + 5, 6.5, k[1]) : luna(x + 1, l + 7, .72, k[0])); } return s; },
    estrellas6: function (k) { var s = ''; for (var i = 0; i < 10; i++) { var x = 12 + i * 24, l = [10, 22, 14, 28, 16][i % 5]; s += p('M' + x + ' 0V' + l, 'none', 'stroke="#9fb0d0" stroke-width="1"') + estrella(x, l + 6, 7, k[i % k.length], 6, .577); } return s; },
    polvos: function (k) { var s = ''; for (var i = 0; i < 12; i++) { var x = 10 + i * 20; s += c(x, 2, [15, 22, 12, 26][i % 4], k[i % k.length], 'opacity=".75"') + c(x + 7, [26, 33, 21, 36][i % 4], 2.4, k[(i + 2) % k.length]); } return s; },
    luces: function (k) { var s = p('M0 4Q60 26 120 4Q180 26 240 4', 'none', 'stroke="#274d3a" stroke-width="2"'); for (var i = 0; i < 10; i++) { var x = 12 + i * 24, y = yCable(x), f = k[i % k.length]; s += c(x, y + 10, 9, f, 'opacity=".2"') + r(x - 2.5, y, 5, 5, '#274d3a') + '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="4.600" ry="6.500" fill="' + f + '"/>'; } return s; },
    papel: function (k) { var s = p('M0 3H240', 'none', 'stroke="#8a8f98" stroke-width="1.500"'); for (var i = 0; i < 6; i++) { var x = 2 + i * 40; s += p('M' + x + ' 3h36v26l-4.500 5-4.500-5-4.500 5-4.500-5-4.500 5-4.500-5-4.500 5-4.500-5ZM' + (x + 18) + ' 9l5 6-5 6-5-6ZM' + (x + 7) + ' 9a2.500 2.500 0 1 0 .1 0ZM' + (x + 29) + ' 9a2.500 2.500 0 1 0 .1 0ZM' + (x + 7) + ' 19a2.500 2.500 0 1 0 .1 0ZM' + (x + 29) + ' 19a2.500 2.500 0 1 0 .1 0Z', k[i % k.length], 'fill-rule="evenodd"'); } return s; },
    flores: function (k) { var s = p('M0 4Q60 26 120 4Q180 26 240 4', 'none', 'stroke="#3c8d5a" stroke-width="2.500"'); for (var i = 0; i < 8; i++) { var x = 15 + i * 30, y = yCable(x) + 6; s += '<ellipse cx="' + (x + 14) + '" cy="' + (yCable(x + 14) + 3) + '" rx="6" ry="2.800" fill="#5aa877"/>' + flor(x, y, 10, k[i % (k.length - 1)], k[k.length - 1], 7); } return s; },
    corazones: function (k) { var s = p('M0 4Q60 26 120 4Q180 26 240 4', 'none', 'stroke="#c98b99" stroke-width="1.500"'); for (var i = 0; i < 8; i++) { var x = 15 + i * 30; s += corazon(x, yCable(x) + 10, .95, k[i % k.length]); } return s; },
    estrellas: function (k) { var s = ''; for (var i = 0; i < 10; i++) { var x = 12 + i * 24, l = [10, 22, 14, 28, 16][i % 5]; s += p('M' + x + ' 0V' + l, 'none', 'stroke="#b9a15a" stroke-width="1"') + estrella(x, l + 5, 7, k[i % k.length]); } return s; },
    banderines: function (k) { var s = p('M0 3H240', 'none', 'stroke="#8a8f98" stroke-width="1.500"'); for (var i = 0; i < 8; i++) s += p('M' + (2 + i * 30) + ' 3h26l-13 25Z', k[i % k.length]); return s; },
    hojas: function (k) { var s = p('M0 4Q60 26 120 4Q180 26 240 4', 'none', 'stroke="#7a5230" stroke-width="2"'); for (var i = 0; i < 12; i++) { var x = 10 + i * 20, y = yCable(x); s += '<g transform="translate(' + x + ' ' + y.toFixed(1) + ') rotate(' + (i % 2 ? 24 : -20) + ')">' + p('M0 0C9 6 8 16 0 22-8 16-9 6 0 0Z', k[i % k.length]) + p('M0 1V20', 'none', 'stroke="#fff" stroke-opacity=".45"') + '</g>'; } return s; }
  };

  /* ---------- Temas ---------- */
  var MX = ['#0b7a4b', '#f3f1ea', '#c4213a'];
  function T(es, en, pt) { return { es: es, en: en, pt: pt }; }
  function no() { return false; }
  /* Si coinciden varias fiestas, gana la que está en su día principal (nucleo; si no se define, todos lo son) y,
     en empate, la que aparece primero en F. Las demás se mencionan en la franja: "También celebramos…". */
  var F = {
    anonuevo: { n: T('el Año Nuevo', 'New Year', 'o Ano-Novo'), nucleo: function (h) { return entre(h, 12, 31, 12, 31) || entre(h, 1, 1, 1, 1); }, cuando: function (h) { return entre(h, 12, 29, 12, 31) || entre(h, 1, 1, 1, 2); },
      v: { osc: '#101a3c', main: '#23357a', oro: '#e3b94f', tinta: '#f3f4fb', mar: '#6d83c4' }, g: 'estrellas', gk: ['#e3b94f', '#8fa3e0', '#cfd6ee'],
      carga: ['#23357a', '#3f56a8', '#8fa3e0', '#e3b94f'],
      cielo: function () { return fuego(120, 20, 18, '#e3b94f') + fuego(215, 17, 16, '#c4536f', '2') + fuego(278, 34, 17, '#5b74d1'); },
      encima: function (h) { var a = String(h.m === 12 ? h.a + 1 : h.a), s = ''; for (var i = 0; i < 4; i++) s += r(110 + i * 28, 44, 27, 44, '#101a3c', 'rx="1.500"') + '<text x="' + (123.5 + i * 28) + '" y="77" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="33" fill="#f0cc6a">' + a[i] + '</text>'; return s; },
      txt: function (h) { var a = h.m === 12 ? h.a + 1 : h.a; return h.m === 12
        ? [T('¡Feliz fin de año!', 'Here’s to the year ahead!', 'Boas festas de fim de ano!'), T('Gracias por leernos en ' + h.a + '. Nos vemos en ' + a + '.', 'Thank you for reading us in ' + h.a + '. See you in ' + a + '.', 'Obrigado por nos ler em ' + h.a + '. Até ' + a + '.')]
        : [T('¡Feliz ' + a + '!', 'Happy ' + a + '!', 'Feliz ' + a + '!'), T('Que sea un año de entregas a tiempo y buenas noticias.', 'May it be a year of on-time deliveries and good news.', 'Que seja um ano de entregas no prazo e boas notícias.')]; } },
    reyes: { n: T('el Día de Reyes', 'Three Kings’ Day', 'o Dia de Reis'), cuando: function (h) { return entre(h, 1, 5, 1, 6); },
      v: { osc: '#2b1a4d', main: '#5a3a9a', oro: '#e3b94f', tinta: '#f7f4fc', mar: '#8f7cc0' }, g: 'estrellas', gk: ['#e3b94f', '#5a3a9a', '#1f8a5b'],
      carga: ['#5a3a9a', '#1f8a5b', '#b3324a', '#d19a2e'], regalo: ['#f7e3a6', '#fff'],
      cielo: function () { return p('M262 26 200 8 258 18Z', '#e3b94f', 'opacity=".5"') + estrella(268, 24, 14, '#e3b94f', 8); },
      encima: function () { return corona(123, 37, '#e3b94f', '#b3324a') + corona(166, 37, '#e3b94f', '#1f8a5b') + corona(209, 37, '#e3b94f', '#5a3a9a'); },
      txt: [T('¡Feliz Día de Reyes!', 'Happy Three Kings’ Day!', 'Feliz Dia de Reis!'), T('La entrega nocturna más esperada del año.', 'The most awaited overnight delivery of the year.', 'A entrega noturna mais esperada do ano.')] },
    valentin: { cuando: function (h) { return entre(h, 2, 14, 2, 14); }, nucleo: no, sutil: ['#f8f3f2', '#5b2f3b'], n: T('el Día del Amor y la Amistad', 'Valentine’s Day', 'o Dia de São Valentim'),
      v: { osc: '#15171b', main: '#8f3f55', oro: '#c9a3ad', tinta: '#fcfaf9', mar: '#a9bccb' },
      carga: ['#28405f', '#5f7d99', '#a8b6c4', '#28405f', '#b8788a'],
      cielo: function () { return corazon(166, 30, .85, '#a85a6e'); },
      txt: [T('Feliz Día del Amor y la Amistad', 'Happy Valentine’s Day', 'Feliz Dia de São Valentim'), T('Detrás de cada flor hay una cadena de suministro.', 'Behind every flower there is a supply chain.', 'Por trás de cada flor há uma cadeia de suprimentos.')] },
    santa: { n: T('la Semana Santa', 'Holy Week', 'a Semana Santa'), nucleo: function (h) { return utc(h.a, h.m, h.d) >= pascua(h.a) - 3 * DIA; }, cuando: function (h) { var q = pascua(h.a), x = utc(h.a, h.m, h.d); return x >= q - 7 * DIA && x <= q; },
      v: { osc: '#3a2a55', main: '#75589f', oro: '#e2c77c', tinta: '#f9f6fc', mar: '#9fb6d6' }, g: 'flores', gk: ['#8f72bb', '#c3aede', '#f0d98c'],
      carga: ['#75589f', '#a78fc9', '#5e8f7b', '#e2c77c'],
      cielo: function () { return c(255, 30, 15, '#f3d98a') + c(255, 30, 22, '#f3d98a', 'opacity=".3"'); },
      encima: function () { return flor(123, 35, 11, '#c3aede', '#f0d98c') + flor(166, 35, 11, '#8f72bb', '#f0d98c') + flor(209, 35, 11, '#c3aede', '#f0d98c'); },
      txt: [T('Buena Semana Santa', 'Wishing you a good Holy Week', 'Boa Semana Santa'), T('Revisa los horarios de puertos, aduanas y transportistas antes del descanso.', 'Check port, customs and carrier schedules before the break.', 'Confira os horários de portos, alfândegas e transportadoras antes do descanso.')] },
    trabajo: { n: T('el Día del Trabajo', 'Labor Day', 'o Dia do Trabalho'), cuando: function (h) { return entre(h, 5, 1, 5, 1); },
      v: { osc: '#3b1717', main: '#a8322d', oro: '#f0b429', tinta: '#fcf7f4', mar: '#8aa7bd' }, g: 'banderines', gk: ['#a8322d', '#f0b429', '#28405f'],
      carga: ['#a8322d', '#28405f', '#f0b429', '#5f7d99'],
      encima: function () { return casco(123, 44, '#f0b429') + casco(166, 44, '#f3f1ea') + casco(209, 44, '#e0672c'); },
      txt: [T('Feliz Día del Trabajo', 'Happy Labor Day', 'Feliz Dia do Trabalho'), T('Gracias a quienes producen, cargan, manejan y entregan.', 'Thank you to those who make, load, drive and deliver.', 'Obrigado a quem produz, carrega, dirige e entrega.')] },
    madres: { n: T('el Día de las Madres', 'Mother’s Day', 'o Dia das Mães'), cuando: function (h) { return entre(h, 5, 9, 5, 10); },
      v: { osc: '#5a1f3d', main: '#b04a7a', oro: '#f4c6a8', tinta: '#fdf6f8', mar: '#a9c3d8' }, g: 'flores', gk: ['#d9668f', '#f0a5b8', '#f3b77d', '#fff3c9'],
      carga: ['#b04a7a', '#f0a5b8', '#5e9f82', '#f3b77d'],
      encima: function () { return tulipan(117, 44, '#d9668f') + tulipan(134, 44, '#f3b77d') + tulipan(158, 44, '#b04a7a') + tulipan(175, 44, '#f0a5b8') + tulipan(201, 44, '#d9668f') + tulipan(218, 44, '#f3b77d'); },
      txt: [T('¡Feliz Día de las Madres!', 'Happy Mother’s Day!', 'Feliz Dia das Mães!'), T('Para las que lo planean todo y siempre llegan a tiempo.', 'To those who plan it all and always arrive on time.', 'Para as que planejam tudo e sempre chegam na hora.')] },
    independencia: { n: T('la Independencia de México', 'Mexican Independence', 'a Independência do México'), cuando: function (h) { return entre(h, 9, 13, 9, 16); },
      v: { osc: '#073b26', main: '#0b7a4b', oro: '#d9a441', tinta: '#f5faf6', mar: '#7fb39a' }, g: 'papel', gk: ['#0b7a4b', '#e9e4d6', '#c4213a'], carga: MX,
      columnas: ['#0b7a4b', '#0b7a4b', '#f3f1ea', '#f3f1ea', '#c4213a', '#c4213a', '#c4213a'],
      cielo: function () { return fuego(112, 22, 17, '#0b7a4b') + fuego(222, 20, 17, '#c4213a', '2') + fuego(276, 40, 14, '#d9a441'); }, encima: function () { return campana(166, 42); },
      txt: [T('¡Viva México!', '¡Viva México!', '¡Viva México!'), T('Celebramos la Independencia con el país que mueve a Norteamérica.', 'Celebrating Independence with the country that keeps North America moving.', 'Celebramos a Independência com o país que move a América do Norte.')] },
    muertos: { n: T('el Día de Muertos', 'the Day of the Dead', 'o Dia dos Mortos'), cuando: function (h) { return entre(h, 10, 31, 11, 2); },
      v: { osc: '#2a1238', main: '#6d2a86', oro: '#f29a1f', tinta: '#fdf8f1', mar: '#8d6ba6' }, g: 'papel', gk: ['#f29a1f', '#6d2a86', '#d4337b', '#1f8f8a'],
      carga: ['#6d2a86', '#d4337b', '#1f8f8a', '#f29a1f'],
      encima: function () { return flor(117, 35, 10, '#f29a1f', '#c96a0b', 9) + vela(138, 44) + flor(160, 35, 10, '#f7b733', '#c96a0b', 9) + vela(181, 44) + flor(203, 35, 10, '#f29a1f', '#c96a0b', 9) + vela(224, 59); },
      txt: [T('Día de Muertos', 'Day of the Dead', 'Dia dos Mortos'), T('Flor de cempasúchil, pan y memoria: recordamos a quienes abrieron camino.', 'Marigolds, bread and memory: we remember those who paved the way.', 'Cempasúchil, pão e memória: lembramos quem abriu caminho.')] },
    revolucion: { n: T('el aniversario de la Revolución Mexicana', 'Mexican Revolution Day', 'o aniversário da Revolução Mexicana'), cuando: function (h) { return entre(h, 11, 20, 11, 20) || utc(h.a, h.m, h.d) === enesimo(h.a, 11, 1, 3); },
      v: { osc: '#3a2415', main: '#8a3b22', oro: '#d9a441', tinta: '#fbf7f0', mar: '#a9b7a6' }, g: 'papel', gk: ['#0b7a4b', '#e9e4d6', '#c4213a'],
      carga: ['#8a3b22', '#0b7a4b', '#d9a441', '#c4213a'], encima: function () { return maguey(123, 44) + maguey(166, 44) + maguey(209, 44); },
      txt: [T('Aniversario de la Revolución Mexicana', 'Mexican Revolution Day', 'Aniversário da Revolução Mexicana'), T('Una historia que también se movió sobre rieles.', 'A story that also moved by rail.', 'Uma história que também andou sobre trilhos.')] },
    gracias: { n: T('el Día de Acción de Gracias', 'Thanksgiving', 'o Dia de Ação de Graças'), cuando: function (h) { return utc(h.a, h.m, h.d) === enesimo(h.a, 11, 4, 4); },
      v: { osc: '#42230f', main: '#a5521c', oro: '#e6a93c', tinta: '#fcf7ef', mar: '#a8b9b4' }, g: 'hojas', gk: ['#c4571c', '#e0962c', '#8f3a1d', '#a98a2e'],
      carga: ['#a5521c', '#e0962c', '#7a8a3a', '#8f3a1d'], encima: function () { return calabaza(123, 43, 1) + calabaza(166, 43, 1.25) + calabaza(209, 43, 1); },
      txt: [T('Feliz Día de Acción de Gracias', 'Happy Thanksgiving', 'Feliz Dia de Ação de Graças'), T('Un saludo a nuestros lectores en Estados Unidos.', 'Greetings to our readers in the United States.', 'Saudações aos nossos leitores nos Estados Unidos.')] },
    guadalupe: { n: T('el Día de la Virgen de Guadalupe', 'the Day of Our Lady of Guadalupe', 'o Dia de Nossa Senhora de Guadalupe'), cuando: function (h) { return entre(h, 12, 12, 12, 12); },
      v: { osc: '#0d3b3f', main: '#1c7a78', oro: '#e3b94f', tinta: '#f4faf9', mar: '#7fb5b3' }, g: 'flores', gk: ['#c93553', '#e7738a', '#f0cf7a'],
      carga: ['#1c7a78', '#c93553', '#e3b94f', '#4fa19e'],
      cielo: function () { return estrella(140, 14, 5, '#e3b94f') + estrella(190, 9, 6, '#e3b94f') + estrella(244, 20, 5, '#e3b94f') + estrella(278, 44, 5, '#e3b94f'); },
      encima: function () { return flor(123, 35, 10, '#c93553', '#f0cf7a', 8) + flor(166, 35, 10, '#e7738a', '#f0cf7a', 8) + flor(209, 35, 10, '#c93553', '#f0cf7a', 8); },
      txt: [T('Día de la Virgen de Guadalupe', 'Day of Our Lady of Guadalupe', 'Dia de Nossa Senhora de Guadalupe'), T('Un saludo a quienes celebran en México y en toda la región.', 'Greetings to all who celebrate in Mexico and across the region.', 'Saudações a quem celebra no México e em toda a região.')] },
    navidad: { n: T('la Navidad', 'Christmas', 'o Natal'), nucleo: function (h) { return h.d === 24 || h.d === 25; }, cuando: function (h) { return entre(h, 12, 13, 12, 28); }, nieve: true,
      v: { osc: '#0d3b2a', main: '#b3202e', oro: '#e6b84a', tinta: '#fbf8f1', mar: '#86aec4' }, g: 'luces', gk: ['#d8343f', '#f2c14e', '#2f9e64', '#3d7fd0', '#f08a3c'],
      carga: ['#b3202e', '#1c6b45', '#d9a63a', '#2a5a8f'], regalo: ['#f7ecd0', '#f2c14e'], alturas: [2, 3, 2, 0, 2, 3, 2],
      encima: function () { return pino(179.5, 88, 1.55); },
      txt: function (h) { return h.d === 24
        ? [T('¡Feliz Nochebuena!', 'Merry Christmas Eve!', 'Feliz véspera de Natal!'), T('Gracias a quienes hoy siguen en ruta para completar la última entrega.', 'Thank you to those still on the road today, completing the last delivery.', 'Obrigado a quem ainda está na estrada hoje para concluir a última entrega.')]
        : h.d === 25
          ? [T('¡Feliz Navidad!', 'Merry Christmas!', 'Feliz Natal!'), T('Que hoy lo más importante ya esté en casa.', 'May what matters most already be home today.', 'Que hoje o mais importante já esteja em casa.')]
          : [T('¡Felices fiestas!', 'Happy holidays!', 'Boas festas!'), T('Gracias por leernos durante la temporada más intensa del año.', 'Thank you for reading us through the busiest season of the year.', 'Obrigado por nos ler na temporada mais intensa do ano.')]; } },
    ortodoxa: { n: T('la Navidad ortodoxa', 'Orthodox Christmas', 'o Natal ortodoxo'), cuando: function (h) { return entre(h, 1, 7, 1, 7); }, nieve: true,
      v: { osc: '#14294a', main: '#2a5a8f', oro: '#e6b84a', tinta: '#f5f9fc', mar: '#86aec4' }, g: 'luces', gk: ['#f2c14e', '#8fc1e6', '#ffffff', '#3d7fd0'],
      carga: ['#2a5a8f', '#1c6b45', '#d9a63a', '#7fa6c9'], regalo: ['#f7ecd0', '#f2c14e'], alturas: [2, 3, 2, 0, 2, 3, 2], encima: function () { return pino(179.5, 88, 1.55); },
      txt: [T('Feliz Navidad ortodoxa', 'Merry Orthodox Christmas', 'Feliz Natal ortodoxo'), T('Un saludo a quienes la celebran hoy en Europa del Este, Oriente Medio y África.', 'Greetings to those celebrating today in Eastern Europe, the Middle East and Africa.', 'Saudações a quem a celebra hoje na Europa Oriental, no Oriente Médio e na África.')] },
    lunar: { n: T('el Año Nuevo Lunar', 'Lunar New Year', 'o Ano-Novo Lunar'), cuando: enMovil('lunar', -1, 2),
      v: { osc: '#5a0f12', main: '#b3201f', oro: '#e6b84a', tinta: '#fdf7f0', mar: '#d39a86' }, g: 'faroles', gk: ['#c9302c', '#dd4a35', '#d9a441'],
      carga: ['#b3201f', '#d9a441', '#8c1a1a', '#e2603f'],
      cielo: function () { return fuego(262, 26, 17, '#d9a441'); }, encima: function () { return farol(123, 27, 1, '#c9302c', '#d9a441') + farol(166, 24, 1.15, '#dd4a35', '#d9a441') + farol(209, 27, 1, '#c9302c', '#d9a441'); },
      txt: function (h) { var z = ZODIACO[(h.a + (h.m > 3 ? 1 : 0) - 4) % 12]; return [T('¡Feliz Año Nuevo Lunar!', 'Happy Lunar New Year!', 'Feliz Ano-Novo Lunar!'), T('Comienza el Año ' + z[0] + '. Un saludo a nuestros lectores en Asia.', 'The Year of ' + z[1] + ' begins. Greetings to our readers in Asia.', 'Começa o Ano ' + z[2] + '. Saudações aos nossos leitores na Ásia.')]; } },
    fitr: { n: T('el Eid al-Fitr', 'Eid al-Fitr', 'o Eid al-Fitr'), cuando: enMovil('fitr', 0, 2),
      v: { osc: '#0b3a3a', main: '#13706a', oro: '#e0b755', tinta: '#f4faf8', mar: '#86b8b0' }, g: 'lunas', gk: ['#d9a93f', '#13706a', '#b9a15a'],
      carga: ['#13706a', '#e0b755', '#2f978c', '#0b4a4a'],
      cielo: function () { return luna(262, 26, 1.3, '#e0b755') + estrella(274, 24, 5, '#e0b755'); }, encima: function () { return fanus(123, 44, '#2f978c', '#c0922f') + fanus(166, 44, '#c25a4a', '#c0922f') + fanus(209, 44, '#4a6fb0', '#c0922f'); },
      txt: [T('Eid Mubarak', 'Eid Mubarak', 'Eid Mubarak'), T('Un saludo a quienes celebran el Eid al-Fitr, el fin del Ramadán.', 'Greetings to all who celebrate Eid al-Fitr, the end of Ramadan.', 'Saudações a quem celebra o Eid al-Fitr, o fim do Ramadã.')] },
    adha: { n: T('el Eid al-Adha', 'Eid al-Adha', 'o Eid al-Adha'), cuando: enMovil('adha', 0, 2),
      v: { osc: '#1a2f4f', main: '#2f5f8f', oro: '#e0b755', tinta: '#f5f8fb', mar: '#8fb0cc' }, g: 'lunas', gk: ['#d9a93f', '#2f5f8f', '#b9a15a'],
      carga: ['#2f5f8f', '#5b8a6a', '#e0b755', '#7fa3c4'],
      cielo: function () { return luna(262, 26, 1.3, '#e0b755') + estrella(274, 24, 5, '#e0b755'); }, encima: function () { return fanus(144, 44, '#5b8a6a', '#c0922f') + fanus(187, 44, '#4a6fb0', '#c0922f'); },
      txt: [T('Eid Mubarak', 'Eid Mubarak', 'Eid Mubarak'), T('Un saludo a quienes celebran el Eid al-Adha en todo el mundo.', 'Greetings to all who celebrate Eid al-Adha around the world.', 'Saudações a quem celebra o Eid al-Adha em todo o mundo.')] },
    holi: { n: T('Holi', 'Holi', 'o Holi'), cuando: enMovil('holi', -1, 0),
      v: { osc: '#3d1f5c', main: '#a8327e', oro: '#f2b632', tinta: '#fdf8fb', mar: '#7fb8c9' }, g: 'polvos', gk: ['#e24a8d', '#f2b632', '#2fa39a', '#7a4fc0', '#ee7a3b'],
      carga: ['#e24a8d', '#f2b632', '#2fa39a', '#7a4fc0', '#ee7a3b'],
      cielo: function () { return [[118, 30, 17, '#e24a8d'], [146, 20, 15, '#f2b632'], [172, 28, 18, '#2fa39a'], [202, 18, 15, '#7a4fc0'], [228, 32, 16, '#ee7a3b']].map(function (x) { return c(x[0], x[1], x[2], x[3], 'opacity=".5"') + c(x[0] + 14, x[1] - 12, 2.5, x[3]); }).join(''); },
      txt: [T('¡Feliz Holi!', 'Happy Holi!', 'Feliz Holi!'), T('La fiesta hindú de los colores da la bienvenida a la primavera.', 'The Hindu festival of colors welcomes the spring.', 'A festa hindu das cores dá as boas-vindas à primavera.')] },
    nowruz: { n: T('el Nowruz', 'Nowruz', 'o Nowruz'), cuando: function (h) { return entre(h, 3, 20, 3, 21); },
      v: { osc: '#1f4030', main: '#3c7d55', oro: '#e8c15a', tinta: '#f7fbf5', mar: '#8fbdb0' }, g: 'flores', gk: ['#7a6fc4', '#e58aa0', '#f0c75e', '#fff6d8'],
      carga: ['#3c7d55', '#7a6fc4', '#e8c15a', '#7fb08c'], encima: function () { return brotes(123, 44) + brotes(166, 44) + brotes(209, 44); },
      txt: [T('¡Feliz Nowruz!', 'Happy Nowruz!', 'Feliz Nowruz!'), T('Con la primavera comienza el año nuevo persa.', 'The Persian new year begins with the spring.', 'Com a primavera começa o ano-novo persa.')] },
    vesak: { n: T('el Vesak', 'Vesak', 'o Vesak'), cuando: enMovil('vesak', 0, 0),
      v: { osc: '#4a2a14', main: '#a8641c', oro: '#f0cd6a', tinta: '#fdfaf3', mar: '#9dbcc0' }, g: 'faroles', gk: ['#e8a33a', '#e58aa0', '#a8641c'],
      carga: ['#a8641c', '#e8a33a', '#7a9a86', '#d98a94'],
      cielo: function () { return c(262, 26, 14, '#f5e3ab') + c(262, 26, 20, '#f5e3ab', 'opacity=".35"'); }, encima: function () { return loto(166, 44, 1.35, '#e58aa0', '#f3b7c2'); },
      txt: [T('Feliz Vesak', 'Happy Vesak', 'Feliz Vesak'), T('Un saludo a quienes conmemoran la vida y las enseñanzas de Buda.', 'Greetings to those honoring the life and teachings of the Buddha.', 'Saudações a quem celebra a vida e os ensinamentos de Buda.')] },
    rosh: { n: T('Rosh Hashaná', 'Rosh Hashanah', 'Rosh Hashaná'), cuando: enMovil('rosh', -1, 1),
      v: { osc: '#1c2f55', main: '#35569a', oro: '#e3b34a', tinta: '#f8f9fd', mar: '#8fabd0' }, g: 'estrellas6', gk: ['#35569a', '#e3b34a', '#9fb7e0'],
      carga: ['#35569a', '#e3b34a', '#7d97c9', '#b8434a'], encima: function () { return manzana(123, 44) + miel(166, 44) + manzana(209, 44); },
      txt: [T('Shaná Tová', 'Shanah Tovah', 'Shaná Tová'), T('Un año bueno y dulce para quienes celebran Rosh Hashaná, el año nuevo judío.', 'A good and sweet year to all who celebrate Rosh Hashanah, the Jewish new year.', 'Um ano bom e doce para quem celebra Rosh Hashaná, o ano-novo judaico.')] },
    diwali: { n: T('el Diwali', 'Diwali', 'o Diwali'), cuando: enMovil('diwali', -1, 1),
      v: { osc: '#3a1147', main: '#8a2a7a', oro: '#f2b632', tinta: '#fef9f0', mar: '#a58ac0' }, g: 'flores', gk: ['#f29a1f', '#f7c23c', '#e2602c', '#b5470f'],
      carga: ['#8a2a7a', '#f2a93b', '#c43d6b', '#2f8f8a'],
      cielo: function () { return fuego(262, 28, 17, '#e0962c') + fuego(100, 24, 14, '#c43d6b', '2'); }, encima: function () { return diya(123, 44) + diya(166, 44) + diya(209, 44); },
      txt: [T('¡Feliz Diwali!', 'Happy Diwali!', 'Feliz Diwali!'), T('Que la luz acompañe a quienes celebran en la India y en todo el mundo.', 'May light be with all who celebrate in India and around the world.', 'Que a luz acompanhe quem celebra na Índia e em todo o mundo.')] },
    januca: { n: T('Janucá', 'Hanukkah', 'Chanucá'), cuando: enMovil('januca', 0, 8),
      v: { osc: '#14264f', main: '#2a53a0', oro: '#d9b154', tinta: '#f6f9fe', mar: '#8fb0dc' }, g: 'estrellas6', gk: ['#2a53a0', '#8fb0e6', '#d9b154'],
      carga: ['#2a53a0', '#b9cbea', '#5f86c9', '#d9b154'], encima: function (h) { var q = movil(h, 'januca', 0, 8); return janucquia(165.5, 44, q === null ? 8 : Math.min(q + 1, 8)); },
      txt: [T('¡Feliz Janucá!', 'Happy Hanukkah!', 'Feliz Chanucá!'), T('Una luz más cada noche para quienes celebran esta fiesta judía.', 'One more light each night for all who celebrate this Jewish holiday.', 'Uma luz a mais a cada noite para quem celebra esta festa judaica.')] },
    kwanzaa: { soloMencion: true, n: T('Kwanzaa', 'Kwanzaa', 'o Kwanzaa'), cuando: function (h) { return entre(h, 12, 26, 12, 31) || entre(h, 1, 1, 1, 1); } }
  };

  /* ---------- Efemérides de comercio, transporte, tecnología y trabajo ----------
     Clave MMDD. Primer dato: el año (hecho histórico) o el nombre del día (conmemoración). En días normales salen en una
     franja discreta con el barco en azul; si coinciden con una fiesta, se agregan a la franja de la fiesta.
     Vista previa: ?efemeride=0426 */
  var EFEM = {
    "0126": [T("Día Internacional de las Aduanas", "International Customs Day", "Dia Internacional das Alfândegas"), T("Reconocimiento a quienes facilitan y resguardan el comercio en cada frontera.", "Recognizing those who enable and safeguard trade at every border.", "Reconhecimento a quem facilita e protege o comércio em cada fronteira.")],
    "0308": [T("Día Internacional de la Mujer", "International Women’s Day", "Dia Internacional da Mulher"), T("Por la igualdad en almacenes, plantas, cabinas, puertos y puestos directivos.", "For equality in warehouses, plants, cabs, ports and boardrooms.", "Pela igualdade em armazéns, fábricas, cabines, portos e diretorias.")],
    "0311": [2020, T("la Organización Mundial de la Salud declaró pandemia a la covid-19. Las cadenas de suministro no volvieron a planearse igual.", "the World Health Organization declared COVID-19 a pandemic. Supply chain planning was never the same.", "a Organização Mundial da Saúde declarou a covid-19 uma pandemia. O planejamento das cadeias de suprimentos nunca mais foi o mesmo.")],
    "0318": [1938, T("México decretó la expropiación petrolera.", "Mexico decreed the expropriation of its oil industry.", "o México decretou a expropriação do petróleo.")],
    "0323": [2021, T("el portacontenedores Ever Given encalló en el canal de Suez y lo bloqueó seis días.", "the container ship Ever Given ran aground in the Suez Canal and blocked it for six days.", "o porta-contêineres Ever Given encalhou no canal de Suez e o bloqueou por seis dias.")],
    "0422": [T("Día de la Tierra", "Earth Day", "Dia da Terra"), T("Cada kilómetro vacío que se evita también cuenta.", "Every empty mile avoided counts too.", "Cada quilômetro vazio evitado também conta.")],
    "0426": [1956, T("el Ideal X zarpó de Newark a Houston con 58 contenedores y demostró que esa forma de mover carga era negocio.", "the Ideal X sailed from Newark to Houston with 58 containers and proved that moving cargo this way was good business.", "o Ideal X zarpou de Newark para Houston com 58 contêineres e provou que essa forma de mover carga era um bom negócio.")],
    "0428": [T("Día Mundial de la Seguridad y la Salud en el Trabajo", "World Day for Safety and Health at Work", "Dia Mundial da Segurança e Saúde no Trabalho"), T("Ninguna entrega vale más que quien la hace.", "No delivery is worth more than the person making it.", "Nenhuma entrega vale mais do que quem a faz.")],
    "0429": [T("Día Nacional de la Cadena de Suministro en Estados Unidos", "National Supply Chain Day in the United States", "Dia Nacional da Cadeia de Suprimentos nos Estados Unidos"), T("Un reconocimiento a quienes conectan al mundo.", "Recognizing the people who connect the world.", "Um reconhecimento a quem conecta o mundo.")],
    "0518": [T("Día Internacional de la Mujer en el Sector Marítimo", "International Day for Women in Maritime", "Dia Internacional da Mulher no Setor Marítimo"), T("Lo promueve la Organización Marítima Internacional para impulsar su presencia en puertos y barcos.", "Led by the International Maritime Organization to raise their presence in ports and aboard ships.", "Promovido pela Organização Marítima Internacional para ampliar sua presença em portos e navios.")],
    "0524": [1844, T("Samuel Morse inauguró la línea de telégrafo entre Washington y Baltimore: la información empezó a viajar más rápido que la carga.", "Samuel Morse opened the telegraph line between Washington and Baltimore: information began to outrun cargo.", "Samuel Morse inaugurou a linha de telégrafo entre Washington e Baltimore: a informação passou a viajar mais rápido que a carga.")],
    "0605": [T("Día Mundial del Medio Ambiente", "World Environment Day", "Dia Mundial do Meio Ambiente"), T("Una cadena de suministro eficiente también desperdicia menos.", "An efficient supply chain also wastes less.", "Uma cadeia de suprimentos eficiente também desperdiça menos.")],
    "0625": [T("Día de la Gente de Mar", "Day of the Seafarer", "Dia do Marítimo"), T("Gracias a quienes mueven por mar la mayor parte del comercio mundial.", "Thank you to those who carry most of world trade by sea.", "Obrigado a quem move por mar a maior parte do comércio mundial.")],
    "0626": [1974, T("se escaneó el primer producto con código de barras UPC en un supermercado de Troy, Ohio: un paquete de chicles.", "the first product with a UPC barcode was scanned at a supermarket in Troy, Ohio: a pack of chewing gum.", "o primeiro produto com código de barras UPC foi lido em um supermercado de Troy, Ohio: um pacote de chicletes.")],
    "0627": [T("Día de las Micro, Pequeñas y Medianas Empresas", "Micro-, Small and Medium-sized Enterprises Day", "Dia das Micro, Pequenas e Médias Empresas"), T("Son el eslabón más numeroso de casi cualquier cadena de suministro.", "They are the most numerous link in almost any supply chain.", "São o elo mais numeroso de quase qualquer cadeia de suprimentos.")],
    "0701": [2020, T("entró en vigor el T-MEC, el tratado comercial entre México, Estados Unidos y Canadá.", "the USMCA, the trade agreement among Mexico, the United States and Canada, entered into force.", "entrou em vigor o USMCA (T-MEC), o acordo comercial entre México, Estados Unidos e Canadá.")],
    "0722": [1944, T("concluyó la conferencia de Bretton Woods, que dio origen al Fondo Monetario Internacional y al Banco Mundial.", "the Bretton Woods conference ended, giving rise to the International Monetary Fund and the World Bank.", "terminou a conferência de Bretton Woods, que deu origem ao Fundo Monetário Internacional e ao Banco Mundial.")],
    "0812": [1981, T("IBM presentó su computadora personal, que llevaría al escritorio la planeación que antes dependía de los grandes centros de cómputo.", "IBM introduced its personal computer, which would bring planning from the mainframe to the desktop.", "a IBM apresentou seu computador pessoal, que levaria à mesa de trabalho o planejamento que antes dependia dos grandes centros de computação.")],
    "0815": [1914, T("se inauguró el canal de Panamá.", "the Panama Canal opened.", "foi inaugurado o canal do Panamá.")],
    "0912": [1958, T("Jack Kilby probó en Texas Instruments su primer circuito integrado, uno de los puntos de partida de la industria de los chips.", "Jack Kilby tested his first integrated circuit at Texas Instruments, one of the starting points of the chip industry.", "Jack Kilby testou na Texas Instruments seu primeiro circuito integrado, um dos pontos de partida da indústria de chips.")],
    "maritimo": [T("Día Marítimo Mundial", "World Maritime Day", "Dia Marítimo Mundial"), T("Se conmemora el último jueves de septiembre. Por mar viaja la mayor parte del comercio.", "Observed on the last Thursday of September. Most of world trade travels by sea.", "Comemorado na última quinta-feira de setembro. A maior parte do comércio viaja por mar.")],
    "1014": [T("Día Mundial de la Normalización", "World Standards Day", "Dia Mundial da Normalização"), T("Sin normas comunes, ni un contenedor ni una tarima cabrían igual en todas partes.", "Without common standards, neither a container nor a pallet would fit the same everywhere.", "Sem normas comuns, nem um contêiner nem um palete caberiam da mesma forma em todo lugar.")],
    "1016": [T("Día Mundial de la Alimentación", "World Food Day", "Dia Mundial da Alimentação"), T("Detrás de cada plato hay cosechas, cadena de frío y transporte.", "Behind every plate there are harvests, a cold chain and transport.", "Por trás de cada prato há colheitas, cadeia de frio e transporte.")],
    "1029": [1969, T("se envió el primer mensaje por ARPANET, la red que dio origen a internet.", "the first message was sent over ARPANET, the network that gave rise to the internet.", "foi enviada a primeira mensagem pela ARPANET, a rede que deu origem à internet.")],
    "1030": [1947, T("23 países firmaron en Ginebra el GATT, el acuerdo general de aranceles y comercio que precedió a la Organización Mundial del Comercio.", "23 countries signed the GATT in Geneva, the tariff and trade agreement that preceded the World Trade Organization.", "23 países assinaram em Genebra o GATT, o acordo geral de tarifas e comércio que antecedeu a Organização Mundial do Comércio.")],
    "1107": [T("Día del Ferrocarrilero en México", "Railroad Workers’ Day in Mexico", "Dia do Ferroviário no México"), T("Honra a Jesús García Corona, el Héroe de Nacozari, quien en 1907 dio la vida por salvar a su pueblo.", "Honors Jesús García Corona, the Hero of Nacozari, who gave his life to save his town in 1907.", "Homenageia Jesús García Corona, o Herói de Nacozari, que em 1907 deu a vida para salvar seu povoado.")],
    "1117": [1869, T("se inauguró el canal de Suez, que acortó la ruta marítima entre Europa y Asia.", "the Suez Canal opened, shortening the sea route between Europe and Asia.", "foi inaugurado o canal de Suez, que encurtou a rota marítima entre a Europa e a Ásia.")],
    "1126": [T("Día Mundial del Transporte Sostenible", "World Sustainable Transport Day", "Dia Mundial do Transporte Sustentável"), T("Mover más con menos emisiones es la siguiente gran ventaja competitiva.", "Moving more with fewer emissions is the next great competitive edge.", "Mover mais com menos emissões é a próxima grande vantagem competitiva.")],
    "1207": [T("Día de la Aviación Civil Internacional", "International Civil Aviation Day", "Dia da Aviação Civil Internacional"), T("Por aire viaja lo urgente, lo valioso y lo que no puede esperar.", "What is urgent, valuable or cannot wait travels by air.", "Pelo ar viaja o que é urgente, valioso ou não pode esperar.")],
    "1211": [2001, T("China ingresó a la Organización Mundial del Comercio y cambió el mapa de la manufactura.", "China joined the World Trade Organization and redrew the map of manufacturing.", "a China ingressou na Organização Mundial do Comércio e mudou o mapa da manufatura.")],
    "1217": [1903, T("los hermanos Wright lograron el primer vuelo controlado de un avión con motor.", "the Wright brothers made the first controlled flight of a powered airplane.", "os irmãos Wright fizeram o primeiro voo controlado de um avião a motor.")],
    "1223": [1947, T("John Bardeen y Walter Brattain presentaron el transistor a los directivos de los Laboratorios Bell. Es la base de los semiconductores de hoy.", "John Bardeen and Walter Brattain demonstrated the transistor to Bell Labs executives. It is the foundation of today’s semiconductors.", "John Bardeen e Walter Brattain apresentaram o transistor aos diretores dos Laboratórios Bell. É a base dos semicondutores de hoje.")]
  };
  function clave(h) {
    if (h.m === 9 && h.d >= 24 && new Date(utc(h.a, 9, h.d)).getUTCDay() === 4) return 'maritimo';
    return ('0' + h.m).slice(-2) + ('0' + h.d).slice(-2);
  }

  /* ---------- Elegir tema ---------- */
  var h = hoy(), id = null, k, activas = [], pedido = (/[?&]fiesta=([a-z]+)/.exec(location.search) || [])[1];
  if (pedido === 'no') return;
  if (pedido && F.hasOwnProperty(pedido) && !F[pedido].soloMencion) id = pedido;
  else if (!APAGADO) {
    for (k in F) if (F[k].cuando(h)) activas.push(k);
    var temas = activas.filter(function (x) { return !F[x].soloMencion; });
    id = temas.filter(function (x) { return !F[x].nucleo || F[x].nucleo(h); })[0] || temas[0];
  }
  var pe = (/[?&]efemeride=(\w+)/.exec(location.search) || [])[1], ef = pe ? EFEM[pe] : pedido || APAGADO ? null : EFEM[clave(h)];
  if (pe && ef) { id = null; activas = []; }
  if (ef) {
    var hist = typeof ef[0] === 'number', cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
    var efT = hist ? T('Un día como hoy, en ' + ef[0], 'On this day in ' + ef[0], 'Neste dia, em ' + ef[0]) : ef[0];
    var efX = hist ? T(cap(ef[1].es), cap(ef[1].en), cap(ef[1].pt)) : ef[1];
  }
  if (!id && ef) {
    id = 'efemeride';
    F.efemeride = { sutil: ['#eef2f8', '#1b3a6b'], v: { osc: '#15171b', main: '#1e4f9c', oro: '#c9a24a', tinta: '#f7f9fc', mar: '#9fb9d6' }, carga: ['#1e4f9c', '#5f86b8', '#0b1f47', '#a9bdd6', '#c9a24a'], txt: [efT, efX] };
  }
  if (!id) return;
  var t = F[id], v = t.v, raiz = document.documentElement;
  if (typeof t.cielo === 'function') t.cielo = t.cielo(h);
  if (typeof t.encima === 'function') t.encima = t.encima(h);
  var txt = typeof t.txt === 'function' ? t.txt(h) : t.txt;
  /* otras fiestas del mismo día */
  var otras = activas.filter(function (x) { return x !== id; }), extra = null;
  if (otras.length) {
    var lista = function (x, y) { var a = otras.map(function (o) { return F[o].n[x]; }), u = a.pop(); return a.length ? a.join(', ') + ' ' + y + ' ' + u : u; };
    extra = T('También celebramos ' + lista('es', 'y') + '.', 'Also celebrating ' + lista('en', 'and') + '.', 'Também celebramos ' + lista('pt', 'e') + '.');
  }
  if (ef && id !== 'efemeride') {
    var une = function (x) { return (extra ? extra[x] + ' ' : '') + efT[x] + (hist ? ', ' + ef[1][x] : '. ' + efX[x]); };
    extra = T(une('es'), une('en'), une('pt'));
  }
  raiz.setAttribute('data-fiesta', id);

  var tira = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="44" viewBox="0 0 240 44">' + (t.g ? GUIRNALDA[t.g](t.gk) : '') + '</svg>') + '")';
  var css =
    'html[data-fiesta]{--fx-osc:' + v.osc + ';--fx-main:' + v.main + ';--fx-oro:' + v.oro + ';--fx-tinta:' + v.tinta + '}' +
    '[data-fiesta] .nx-util{background:var(--fx-osc)}' +
    '[data-fiesta] .nx-lang button{color:#d5d9dd}' +
    '[data-fiesta] .nx-mast{position:relative;overflow:hidden;background:linear-gradient(90deg,#fff 35%,var(--fx-tinta));--accent:var(--fx-main)}' +
    '[data-fiesta] .nx-mast::before{content:"";position:absolute;inset:0 0 auto;height:44px;background:' + tira + ' repeat-x center top;pointer-events:none}' +
    '[data-fiesta] .nx-mast>.nx-wrap{position:relative}' +
    '[data-fiesta] .nx-plate{padding-top:52px}' +
    '[data-fiesta] .nx-ticker{border-bottom-color:var(--fx-oro)}' +
    '[data-fiesta] .nx-bar{--accent:var(--fx-main);border-bottom:2px solid var(--fx-main)}' +
    '[data-fiesta] .nx-foot{position:relative;background:var(--fx-osc);padding-top:66px}' +
    '[data-fiesta] .nx-foot::before{content:"";position:absolute;inset:0 0 auto;height:44px;background:' + tira + ' repeat-x center top}' +
    '[data-fiesta] .nx-foot .nx-disc{color:#b9c0c4}' +
    '.fx-saludo em{font-style:normal}' +
    '.fx-barco{position:absolute;right:20px;bottom:43px;width:272px;pointer-events:none}[data-fiesta] .nx-plate{position:relative}.nx-plate>.fx-barco{right:0;bottom:0;width:196px}[data-fiesta] .nx-back{color:#fff}.fx-barco svg{display:block;width:100%;height:auto;overflow:visible}' +
    '.fx-saludo{background:var(--fx-main);color:#fff;font-size:14.5px;line-height:1.4}' +
    '.fx-saludo .nx-wrap{padding-top:10px;padding-bottom:10px;display:flex;flex-wrap:wrap;gap:2px 12px;align-items:baseline}' +
    '.fx-saludo b{font-family:var(--serif);font-size:1.2rem;font-weight:600}' +
    '.fx-nieve{position:absolute;inset:0;pointer-events:none}.fx-nieve i{position:absolute;top:-8px;width:5px;height:5px;border-radius:50%;background:#b9cfe0;opacity:.75}' +
    '@media(max-width:960px){.fx-barco{width:220px}[data-fiesta] .nx-tag{max-width:calc(100% - 240px)}}' +
    '@media(max-width:720px){.fx-barco{width:128px}[data-fiesta] .nx-tag{max-width:calc(100% - 140px)}.nx-plate>.fx-barco{display:none}}' +
    (t.sutil ? '[data-fiesta] .nx-plate{padding-top:22px}[data-fiesta] .nx-foot{padding-top:28px}[data-fiesta] .nx-mast{--accent:#1e4f9c}[data-fiesta] .nx-ticker{border-bottom-color:#1e4f9c}[data-fiesta] .nx-bar{--accent:#1e4f9c;border-bottom:1px solid var(--line)}.fx-saludo{background:' + t.sutil[0] + ';color:' + t.sutil[1] + ';border-bottom:1px solid var(--line);font-size:13.5px}.fx-saludo .nx-wrap{padding-top:7px;padding-bottom:7px}.fx-saludo b{font-size:1.02rem}' : '') +
    '@media print{.fx-barco,.fx-saludo,.fx-nieve{display:none}}' +
    '@media(prefers-reduced-motion:no-preference){.fx-barco svg{animation:fx-mece 6s ease-in-out infinite;transform-origin:50% 95%}.fx-tw,.fx-tw2{animation:fx-tw 2.6s ease-in-out infinite}.fx-tw2{animation-delay:1.3s}.fx-nieve i{animation:fx-cae linear infinite}' +
    '@keyframes fx-mece{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg) translateY(1px)}}@keyframes fx-tw{0%,100%{opacity:1}50%{opacity:.35}}@keyframes fx-cae{to{transform:translate(18px,230px)}}}' +
    '@media(prefers-reduced-motion:reduce){.fx-nieve{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute('content', v.osc);

  function poner() {
    var m = document.querySelector('.nx-mast'); if (!m) return;
    var w = (!m.querySelector('.nx-tag') && m.querySelector('.nx-plate')) || m.querySelector('.nx-wrap') || m, b = document.createElement('div');
    b.className = 'fx-barco'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = barco(t); w.appendChild(b);
    if (t.nieve) {
      var n = document.createElement('div'); n.className = 'fx-nieve'; n.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 22; i++) { var f = document.createElement('i'), z = 3 + i * 7 % 4; f.style.cssText = 'left:' + (50 + i * 37 % 50) + '%;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (9 + i * 5 % 8) + 's;animation-delay:-' + (i * 3 % 14) + 's'; n.appendChild(f); }
      m.insertBefore(n, m.firstChild);
    }
    var l = (raiz.lang || 'es').slice(0, 2), s = document.createElement('div'), d = document.createElement('div');
    s.className = 'fx-saludo'; d.className = 'nx-wrap'; s.appendChild(d);
    if (extra) txt = [txt[0], txt[1], extra];
    ['b', 'span', 'em'].slice(0, txt.length).forEach(function (tag, q) {
      var e = document.createElement(tag);
      ['es', 'en', 'pt'].forEach(function (x) { var o = document.createElement('span'); o.setAttribute('data-lang', x); o.textContent = txt[q][x]; o.style.display = x === l ? 'inline' : 'none'; e.appendChild(o); });
      d.appendChild(e);
    });
    m.parentNode.insertBefore(s, m.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
