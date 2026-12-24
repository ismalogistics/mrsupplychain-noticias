/* Mr. Supply Chain® México · Noticias — diseño de temporada.
   Viste el portal según la festividad del día (hora de la Ciudad de México) y lo quita solo al terminar.
   Se carga SIN defer en el <head> para que no haya parpadeo.
   · Ver un tema antes de su fecha:  ?fiesta=navidad   (o anonuevo, reyes, valentin, santa, trabajo, madres,
     independencia, muertos, revolucion, gracias, guadalupe)      · Ver el diseño normal:  ?fiesta=no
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

  /* ---------- Piezas de dibujo (ilustración propia) ---------- */
  function c(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o ? ' ' + o : '') + '/>'; }
  function p(d, f, o) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (o ? ' ' + o : '') + '/>'; }
  function r(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' ' + o : '') + '/>'; }
  function en(x, y, s, t) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + t + '</g>'; }
  function estrella(x, y, R, f, n) { var s = '', k = n || 5; for (var i = 0; i < k * 2; i++) { var q = i % 2 ? R * .42 : R, t = Math.PI * i / k - Math.PI / 2; s += (i ? 'L' : 'M') + (x + q * Math.cos(t)).toFixed(1) + ' ' + (y + q * Math.sin(t)).toFixed(1); } return p(s + 'Z', f); }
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
  var F = {
    anonuevo: { cuando: function (h) { return entre(h, 12, 29, 12, 31) || entre(h, 1, 1, 1, 2); },
      v: { osc: '#101a3c', main: '#23357a', oro: '#e3b94f', tinta: '#f3f4fb', mar: '#6d83c4' }, g: 'estrellas', gk: ['#e3b94f', '#8fa3e0', '#cfd6ee'],
      carga: ['#23357a', '#3f56a8', '#8fa3e0', '#e3b94f'],
      cielo: function () { return fuego(120, 20, 18, '#e3b94f') + fuego(215, 17, 16, '#c4536f', '2') + fuego(278, 34, 17, '#5b74d1'); },
      encima: function (h) { var a = String(h.m === 12 ? h.a + 1 : h.a), s = ''; for (var i = 0; i < 4; i++) s += r(110 + i * 28, 44, 27, 44, '#101a3c', 'rx="1.500"') + '<text x="' + (123.5 + i * 28) + '" y="77" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="33" fill="#f0cc6a">' + a[i] + '</text>'; return s; },
      txt: function (h) { var a = h.m === 12 ? h.a + 1 : h.a; return h.m === 12
        ? [T('¡Feliz fin de año!', 'Here’s to the year ahead!', 'Boas festas de fim de ano!'), T('Gracias por leernos en ' + h.a + '. Nos vemos en ' + a + '.', 'Thank you for reading us in ' + h.a + '. See you in ' + a + '.', 'Obrigado por nos ler em ' + h.a + '. Até ' + a + '.')]
        : [T('¡Feliz ' + a + '!', 'Happy ' + a + '!', 'Feliz ' + a + '!'), T('Que sea un año de entregas a tiempo y buenas noticias.', 'May it be a year of on-time deliveries and good news.', 'Que seja um ano de entregas no prazo e boas notícias.')]; } },
    reyes: { cuando: function (h) { return entre(h, 1, 5, 1, 6); },
      v: { osc: '#2b1a4d', main: '#5a3a9a', oro: '#e3b94f', tinta: '#f7f4fc', mar: '#8f7cc0' }, g: 'estrellas', gk: ['#e3b94f', '#5a3a9a', '#1f8a5b'],
      carga: ['#5a3a9a', '#1f8a5b', '#b3324a', '#d19a2e'], regalo: ['#f7e3a6', '#fff'],
      cielo: function () { return p('M262 26 200 8 258 18Z', '#e3b94f', 'opacity=".5"') + estrella(268, 24, 14, '#e3b94f', 8); },
      encima: function () { return corona(123, 37, '#e3b94f', '#b3324a') + corona(166, 37, '#e3b94f', '#1f8a5b') + corona(209, 37, '#e3b94f', '#5a3a9a'); },
      txt: [T('¡Feliz Día de Reyes!', 'Happy Three Kings’ Day!', 'Feliz Dia de Reis!'), T('La entrega nocturna más esperada del año.', 'The most awaited overnight delivery of the year.', 'A entrega noturna mais esperada do ano.')] },
    valentin: { cuando: function (h) { return entre(h, 2, 13, 2, 14); },
      v: { osc: '#5c1230', main: '#b8325a', oro: '#f2b8c6', tinta: '#fdf5f7', mar: '#d9a0b2' }, g: 'corazones', gk: ['#b8325a', '#e7849d', '#f2b8c6'],
      carga: ['#b8325a', '#e7849d', '#8f1f45', '#f2b8c6'],
      cielo: function () { return corazon(145, 26, 1.1, '#e7849d') + corazon(192, 18, 1.5, '#b8325a') + corazon(240, 34, 1, '#f2b8c6'); },
      txt: [T('Feliz Día del Amor y la Amistad', 'Happy Valentine’s Day', 'Feliz Dia de São Valentim'), T('Detrás de cada flor y cada caja de chocolates hay una cadena de suministro.', 'Behind every flower and every box of chocolates there is a supply chain.', 'Por trás de cada flor e de cada caixa de chocolates há uma cadeia de suprimentos.')] },
    santa: { cuando: function (h) { var q = pascua(h.a), x = utc(h.a, h.m, h.d); return x >= q - 7 * DIA && x <= q; },
      v: { osc: '#3a2a55', main: '#75589f', oro: '#e2c77c', tinta: '#f9f6fc', mar: '#9fb6d6' }, g: 'flores', gk: ['#8f72bb', '#c3aede', '#f0d98c'],
      carga: ['#75589f', '#a78fc9', '#5e8f7b', '#e2c77c'],
      cielo: function () { return c(255, 30, 15, '#f3d98a') + c(255, 30, 22, '#f3d98a', 'opacity=".3"'); },
      encima: function () { return flor(123, 35, 11, '#c3aede', '#f0d98c') + flor(166, 35, 11, '#8f72bb', '#f0d98c') + flor(209, 35, 11, '#c3aede', '#f0d98c'); },
      txt: [T('Buena Semana Santa', 'Wishing you a good Holy Week', 'Boa Semana Santa'), T('Revisa los horarios de puertos, aduanas y transportistas antes del descanso.', 'Check port, customs and carrier schedules before the break.', 'Confira os horários de portos, alfândegas e transportadoras antes do descanso.')] },
    trabajo: { cuando: function (h) { return entre(h, 5, 1, 5, 1); },
      v: { osc: '#3b1717', main: '#a8322d', oro: '#f0b429', tinta: '#fcf7f4', mar: '#8aa7bd' }, g: 'banderines', gk: ['#a8322d', '#f0b429', '#28405f'],
      carga: ['#a8322d', '#28405f', '#f0b429', '#5f7d99'],
      encima: function () { return casco(123, 44, '#f0b429') + casco(166, 44, '#f3f1ea') + casco(209, 44, '#e0672c'); },
      txt: [T('Feliz Día del Trabajo', 'Happy Labor Day', 'Feliz Dia do Trabalho'), T('Gracias a quienes producen, cargan, manejan y entregan.', 'Thank you to those who make, load, drive and deliver.', 'Obrigado a quem produz, carrega, dirige e entrega.')] },
    madres: { cuando: function (h) { return entre(h, 5, 9, 5, 10); },
      v: { osc: '#5a1f3d', main: '#b04a7a', oro: '#f4c6a8', tinta: '#fdf6f8', mar: '#a9c3d8' }, g: 'flores', gk: ['#d9668f', '#f0a5b8', '#f3b77d', '#fff3c9'],
      carga: ['#b04a7a', '#f0a5b8', '#5e9f82', '#f3b77d'],
      encima: function () { return tulipan(117, 44, '#d9668f') + tulipan(134, 44, '#f3b77d') + tulipan(158, 44, '#b04a7a') + tulipan(175, 44, '#f0a5b8') + tulipan(201, 44, '#d9668f') + tulipan(218, 44, '#f3b77d'); },
      txt: [T('¡Feliz Día de las Madres!', 'Happy Mother’s Day!', 'Feliz Dia das Mães!'), T('Para las que lo planean todo y siempre llegan a tiempo.', 'To those who plan it all and always arrive on time.', 'Para as que planejam tudo e sempre chegam na hora.')] },
    independencia: { cuando: function (h) { return entre(h, 9, 13, 9, 16); },
      v: { osc: '#073b26', main: '#0b7a4b', oro: '#d9a441', tinta: '#f5faf6', mar: '#7fb39a' }, g: 'papel', gk: ['#0b7a4b', '#e9e4d6', '#c4213a'], carga: MX,
      columnas: ['#0b7a4b', '#0b7a4b', '#f3f1ea', '#f3f1ea', '#c4213a', '#c4213a', '#c4213a'],
      cielo: function () { return fuego(112, 22, 17, '#0b7a4b') + fuego(222, 20, 17, '#c4213a', '2') + fuego(276, 40, 14, '#d9a441'); }, encima: function () { return campana(166, 42); },
      txt: [T('¡Viva México!', '¡Viva México!', '¡Viva México!'), T('Celebramos la Independencia con el país que mueve a Norteamérica.', 'Celebrating Independence with the country that keeps North America moving.', 'Celebramos a Independência com o país que move a América do Norte.')] },
    muertos: { cuando: function (h) { return entre(h, 10, 31, 11, 2); },
      v: { osc: '#2a1238', main: '#6d2a86', oro: '#f29a1f', tinta: '#fdf8f1', mar: '#8d6ba6' }, g: 'papel', gk: ['#f29a1f', '#6d2a86', '#d4337b', '#1f8f8a'],
      carga: ['#6d2a86', '#d4337b', '#1f8f8a', '#f29a1f'],
      encima: function () { return flor(117, 35, 10, '#f29a1f', '#c96a0b', 9) + vela(138, 44) + flor(160, 35, 10, '#f7b733', '#c96a0b', 9) + vela(181, 44) + flor(203, 35, 10, '#f29a1f', '#c96a0b', 9) + vela(224, 59); },
      txt: [T('Día de Muertos', 'Day of the Dead', 'Dia dos Mortos'), T('Flor de cempasúchil, pan y memoria: recordamos a quienes abrieron camino.', 'Marigolds, bread and memory: we remember those who paved the way.', 'Cempasúchil, pão e memória: lembramos quem abriu caminho.')] },
    revolucion: { cuando: function (h) { return entre(h, 11, 20, 11, 20) || utc(h.a, h.m, h.d) === enesimo(h.a, 11, 1, 3); },
      v: { osc: '#3a2415', main: '#8a3b22', oro: '#d9a441', tinta: '#fbf7f0', mar: '#a9b7a6' }, g: 'papel', gk: ['#0b7a4b', '#e9e4d6', '#c4213a'],
      carga: ['#8a3b22', '#0b7a4b', '#d9a441', '#c4213a'], encima: function () { return maguey(123, 44) + maguey(166, 44) + maguey(209, 44); },
      txt: [T('Aniversario de la Revolución Mexicana', 'Mexican Revolution Day', 'Aniversário da Revolução Mexicana'), T('Una historia que también se movió sobre rieles.', 'A story that also moved by rail.', 'Uma história que também andou sobre trilhos.')] },
    gracias: { cuando: function (h) { return utc(h.a, h.m, h.d) === enesimo(h.a, 11, 4, 4); },
      v: { osc: '#42230f', main: '#a5521c', oro: '#e6a93c', tinta: '#fcf7ef', mar: '#a8b9b4' }, g: 'hojas', gk: ['#c4571c', '#e0962c', '#8f3a1d', '#a98a2e'],
      carga: ['#a5521c', '#e0962c', '#7a8a3a', '#8f3a1d'], encima: function () { return calabaza(123, 43, 1) + calabaza(166, 43, 1.25) + calabaza(209, 43, 1); },
      txt: [T('Feliz Día de Acción de Gracias', 'Happy Thanksgiving', 'Feliz Dia de Ação de Graças'), T('Un saludo a nuestros lectores en Estados Unidos.', 'Greetings to our readers in the United States.', 'Saudações aos nossos leitores nos Estados Unidos.')] },
    guadalupe: { cuando: function (h) { return entre(h, 12, 12, 12, 12); },
      v: { osc: '#0d3b3f', main: '#1c7a78', oro: '#e3b94f', tinta: '#f4faf9', mar: '#7fb5b3' }, g: 'flores', gk: ['#c93553', '#e7738a', '#f0cf7a'],
      carga: ['#1c7a78', '#c93553', '#e3b94f', '#4fa19e'],
      cielo: function () { return estrella(140, 14, 5, '#e3b94f') + estrella(190, 9, 6, '#e3b94f') + estrella(244, 20, 5, '#e3b94f') + estrella(278, 44, 5, '#e3b94f'); },
      encima: function () { return flor(123, 35, 10, '#c93553', '#f0cf7a', 8) + flor(166, 35, 10, '#e7738a', '#f0cf7a', 8) + flor(209, 35, 10, '#c93553', '#f0cf7a', 8); },
      txt: [T('Día de la Virgen de Guadalupe', 'Day of Our Lady of Guadalupe', 'Dia de Nossa Senhora de Guadalupe'), T('Un saludo a quienes celebran en México y en toda la región.', 'Greetings to all who celebrate in Mexico and across the region.', 'Saudações a quem celebra no México e em toda a região.')] },
    navidad: { cuando: function (h) { return entre(h, 12, 13, 12, 28); }, nieve: true,
      v: { osc: '#0d3b2a', main: '#b3202e', oro: '#e6b84a', tinta: '#fbf8f1', mar: '#86aec4' }, g: 'luces', gk: ['#d8343f', '#f2c14e', '#2f9e64', '#3d7fd0', '#f08a3c'],
      carga: ['#b3202e', '#1c6b45', '#d9a63a', '#2a5a8f'], regalo: ['#f7ecd0', '#f2c14e'], alturas: [2, 3, 2, 0, 2, 3, 2],
      encima: function () { return pino(179.5, 88, 1.55); },
      txt: function (h) { return h.d === 24
        ? [T('¡Feliz Nochebuena!', 'Merry Christmas Eve!', 'Feliz véspera de Natal!'), T('Gracias a quienes hoy siguen en ruta para completar la última entrega.', 'Thank you to those still on the road today, completing the last delivery.', 'Obrigado a quem ainda está na estrada hoje para concluir a última entrega.')]
        : h.d === 25
          ? [T('¡Feliz Navidad!', 'Merry Christmas!', 'Feliz Natal!'), T('Que hoy lo más importante ya esté en casa.', 'May what matters most already be home today.', 'Que hoje o mais importante já esteja em casa.')]
          : [T('¡Felices fiestas!', 'Happy holidays!', 'Boas festas!'), T('Gracias por leernos durante la temporada más intensa del año.', 'Thank you for reading us through the busiest season of the year.', 'Obrigado por nos ler na temporada mais intensa do ano.')]; } }
  };

  /* ---------- Elegir tema ---------- */
  var h = hoy(), id = null, k, pedido = (/[?&]fiesta=([a-z]+)/.exec(location.search) || [])[1];
  if (pedido === 'no') return;
  if (pedido && F.hasOwnProperty(pedido)) id = pedido;
  else if (!APAGADO) for (k in F) if (F[k].cuando(h)) { id = k; break; }
  if (!id) return;
  var t = F[id], v = t.v, raiz = document.documentElement;
  if (typeof t.cielo === 'function') t.cielo = t.cielo(h);
  if (typeof t.encima === 'function') t.encima = t.encima(h);
  var txt = typeof t.txt === 'function' ? t.txt(h) : t.txt;
  raiz.setAttribute('data-fiesta', id);

  var tira = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="44" viewBox="0 0 240 44">' + GUIRNALDA[t.g](t.gk) + '</svg>') + '")';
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
    '.fx-barco{position:absolute;right:20px;bottom:43px;width:272px;pointer-events:none}[data-fiesta] .nx-plate{position:relative}.nx-plate>.fx-barco{right:0;bottom:0;width:196px}[data-fiesta] .nx-back{color:#fff}.fx-barco svg{display:block;width:100%;height:auto;overflow:visible}' +
    '.fx-saludo{background:var(--fx-main);color:#fff;font-size:14.5px;line-height:1.4}' +
    '.fx-saludo .nx-wrap{padding-top:10px;padding-bottom:10px;display:flex;flex-wrap:wrap;gap:2px 12px;align-items:baseline}' +
    '.fx-saludo b{font-family:var(--serif);font-size:1.2rem;font-weight:600}' +
    '.fx-nieve{position:absolute;inset:0;pointer-events:none}.fx-nieve i{position:absolute;top:-8px;width:5px;height:5px;border-radius:50%;background:#b9cfe0;opacity:.75}' +
    '@media(max-width:960px){.fx-barco{width:220px}[data-fiesta] .nx-tag{max-width:calc(100% - 240px)}}' +
    '@media(max-width:720px){.fx-barco{width:128px}[data-fiesta] .nx-tag{max-width:calc(100% - 140px)}.nx-plate>.fx-barco{display:none}}' +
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
    ['b', 'span'].forEach(function (tag, q) {
      var e = document.createElement(tag);
      ['es', 'en', 'pt'].forEach(function (x) { var o = document.createElement('span'); o.setAttribute('data-lang', x); o.textContent = txt[q][x]; o.style.display = x === l ? 'inline' : 'none'; e.appendChild(o); });
      d.appendChild(e);
    });
    m.parentNode.insertBefore(s, m.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
