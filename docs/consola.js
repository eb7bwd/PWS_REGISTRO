/* ============================================================
   Consola EB7BWD
   AJUSTES: cambia estos valores a tu gusto y vuelve a generar la web
   ============================================================ */
var AJUSTES = {
  lluvia: true,        /* false = cabecera sin movimiento */
  velocidad: 1,        /* 0.5 lenta, 1 normal, 2 rapida */
  cantidad: 1,         /* 0.5 menos gotas, 2 el doble */
  teclas: true         /* atajos de teclado del menu */
};
(function() {
  var CASA = 'data:image/png;base64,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';
  var PUEBLO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVAAAABACAYAAABMSS/2AAAFb0lEQVR4Xu3dPc7cNhCH8XXgJk0OkSJ9Wh8iJ/DxfIIcwm16FzlEmjQBbNDxOAwhSjNDDkWKzw8wFt7lSrv6+JMiqX1fL6CDX96/+9xhMcBS3iz1aTGlMjw/ffjIcQUAWrRAsaMfdvzSANADAYpuaIViN/RVoUktNOkHxQ4IUJhZW5qEKZ6KAIXbVZASnHi6t0//goj15+9/HK7g599+jV0xMAECFM3KsKyFKvA0jMKjixSaBCd2Q4ACgBMBCgBOBCgAODGIhC4YdceOmAcKlas5n1rMDb3Wa1sfYfv3RYDCxHtyc+Ke827XFuwTYLB0or/96UfTvzvCYQVpu8j2rD2mbR39GvvHj0Ek4Aa10EpzaVN/sjzmol5LCFEfAhQYTMJKbj4YHZi19RGidgRoZxyEOJOH59EtsHeFqeD4tSFAgYFk4CYPypGX67WAFgws2TTNA+1ZW62442rf/+j5Fb+fRm3+J/fF16VjIR0j+bYr+zfz7TfiteSpx2gkc4D2DM1cvtxVduTR50zfY5XP30sZlkyqvybHiATp6MCU9aV9tdvx2pP6El6mXMiGz399J38uaX1N1tXziwIzSuGV/v3z19/fH89apjnLqLwsM1+PrHvG7bKKyxZo3umdlH03ovdlRlqerHv2GrJsla/YmsY8yuP904ePXz+cPL5er88pCOU5Od6+Pfe/14r3obPLABUSnFGBmZzVqDPLD/gdL+ExlvShlkFrPfZauuNmb9SMcnoJf/d8NdGyo4EnkhD1XO306CLrsYwnOA3QfMpF7qylGPEatd3c0tVJ/g9jWPswj8Yx5MpPHo/GM85e2z1ILweRjuatjQrThPCcmwwYlo+YS+Sto0lt+U93GaASYinIZCQv+m4JmVpBeAJ9RVwh7kw9iFS2BqXG6TEqL75NsZhuf1hrV2t5WtqIpG19tsxFTTlgHcR6AlUL9Ij0v5Rz2OT/0oqU6Rby//R4NBdt5tZm9GeLXj72lh9fUVePuzYCTC1Qi6OpFqvXUBG3J3LXDkaQ81HW1Wvetti1EeBugWqUO23XjQzMoPesmhXC09OdZhEaoLs264FZ5beOps/o+Um9RLrhdm8UhV3CYw/aX2OKbgmc2f0kr8m3i9wmWnSzff/FqPzW0ZkdHWflcz2PBwIUzTS/xlR254zS82TZwdHYxUrbsPX2VisCFENFDMTVMEDno63s7ryqEEfhPvLHfQhQp6O+o5KmDDAjTYhqykSqtYzz56Nn/kwdoDPUcGfyH6Wt0ZQBVjbyqkLMcnURPgrfYqW+FwD7mboFKu6o4Uqz1HgA5rFEgD7d7F0VmNcqf7XhqQjQBppWqabM3Z3xWrXPqfmONdaBNmt5PJe24aEtV3PWlUiAOmm6FTRlctbyI2knzHtYB9os5VtPnrus3P/vqeQ87xnhaj+EB6hMI1j1QAZGuzppV2Cp5ETLeyJorqzCAzSJmIulrbG05fBcM7fsS5qTFvOYehrTlfzvz5/RlgPwr4hGzxMNaYECZ6ytLmt5+BCi1whQp5FdAxHrilimh/Xy2loe9/BUcp733I0AbeDp9PaKWFfEMldjrUis5RPPe1bmqeQ87zkyelsvHaDaGuus3NlrrTs1ctmagyfX+l1GG7ntrBWJtXziec8TjdivV9u652dYNkC1gaApd1RGG85XIpd9ZPT6Ij3pu+A/M+zXXp9h6VF4ALjTsi3QGfRqpWpErCtimcBOCFAnTddALxHriljmqqwVibV84nkPfEZuawIUW7NWJNbyiec98Bm9rekDBQAnAhQAnAhQAHAiQAHAiQAFAKc3zveptf7Nlh1+iHn1P+mhscp3nIHlB5Vbz68a7XKffn5e7YsvbvOBWwkc16cAAAAASUVORK5CYII=';
  var doc = document, raiz = doc.documentElement;
  var id = function(x) { return doc.getElementById(x); };
  var lee = function(s, k) { try { return window[s].getItem(k); } catch (e) { return null; } };
  var guarda = function(s, k, v) { try { window[s].setItem(k, v); } catch (e) {} };
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Ultimo parte de la estacion ---------- */
  var parte = null, alLlegar = [];
  function num(t) { var m = /-?\d+(?:[.,]\d+)?/.exec(t || ''); return m ? parseFloat(m[0].replace(',', '.')) : null; }
  function llega(p) { if (p) { parte = p; alLlegar.forEach(function(f) { f(p); }); } }
  function buscaParte() {
    var n = id('ultimo-parte');
    if (n) { try { llega(JSON.parse(n.textContent)); } catch (e) {} }
  }

  /* ---------- 2. La frase de bienvenida ---------- */
  var frase = id('parte-texto');
  if (frase && !quieto && !lee('sessionStorage', 'eb7bwd-visto')) {
    guarda('sessionStorage', 'eb7bwd-visto', '1');
    var t = frase.textContent, a = doc.createElement('span'), b = doc.createElement('span'), t0 = 0;
    b.style.visibility = 'hidden'; b.textContent = t; frase.textContent = ''; frase.appendChild(a); frase.appendChild(b);
    (function escribe(ms) {
      t0 = t0 || ms || 0; var i = Math.min(t.length, Math.floor(((ms || 0) - t0) / 16));
      a.textContent = t.slice(0, i); b.textContent = t.slice(i);
      if (i < t.length) { requestAnimationFrame(escribe); } else { frase.textContent = t; }
    })();
  }
  var hora = id('hora-utc');
  if (hora) {
    var ponHora = function() { hora.textContent = new Date().toISOString().slice(11, 16); };
    ponHora(); setInterval(ponHora, 10000);
  }

  /* ---------- 3. Lluvia de datos ---------- */
  var lienzo = id('lluvia'), boton = id('lluvia-boton');
  var ctx = lienzo && lienzo.getContext && lienzo.getContext('2d');
  if (ctx) { cielo(); } else if (boton) { boton.hidden = true; }

  function cielo() {
    var LETRAS = {
      G: { an: 9, al: 11, sep: 2, E: '111111111111111111111000000111000000111000000111111100111111100111000000111000000111111111111111111',
        B: '111111100111111110111000111111000111111111110111111100111111110111000111111000111111111110111111100',
        7: '111111111111111111000000111000001110000011100000111000001110000011100000111000000111000000111000000',
        W: '110000011110000011110000011110010011110111011110111011111101111111101111111000111111000111110000011',
        D: '111111100111111110111001111111000111111000111111000111111000111111000111111001111111111110111111100' },
      P: { an: 5, al: 7, sep: 1, E: '11111100001000011110100001000011111', B: '11110100011000111110100011000111110', 7: '11111000010001000100010000100001000',
        W: '10001100011000110101101011010101010', D: '11110100011000110001100011000111110' }
    };
    var nombre = lienzo.getAttribute('data-nombre') || '';
      if (!nombre.split('').every(function(x) { return LETRAS.P[x]; })) { nombre = ''; }   /* solo hay dibujo para estas letras */
    var W, H, dpr, cw, ch, cols, filas, luz, glifo, fijo, gotas = [], chispas = [], atlas, atlasDe = {}, orden = '';
    var esc, casaX, casaY, puebloY, izq, ancho, col = {}, imgCasa, imgPueblo, listo = 0;
    var agua = 0.3, viento = 0.12, giro = 0, ang = 0, textos = ['EB7BWD', '73', 'CQ', 'hPa', 'QSL'];
    var marcha = AJUSTES.lluvia && lee('localStorage', 'eb7bwd-lluvia') !== 'no', visible = true, antes = 0, reloj = 0;
    var paraguas = { x: -999, y: -999, dx: -999, dy: -999, on: false };
    var MORSE = '.  -...  --...  -...  .--  -..      ', clave = [];
    MORSE.split('').forEach(function(s) { if (s === '.') { clave.push(1, 0); } else if (s === '-') { clave.push(1, 1, 1, 0); } else { clave.push(0); } });

    function rgb(v) { var c = doc.createElement('canvas').getContext('2d'); c.fillStyle = v; c.fillRect(0, 0, 1, 1); return c.getImageData(0, 0, 1, 1).data; }
    function mezcla(a, b, t) { return [0, 1, 2].map(function(i) { return Math.round(a[i] * t + b[i] * (1 - t)); }); }
    var css = function(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; };
    function colores() {
      var s = getComputedStyle(raiz), v = function(n, d) { return rgb((s.getPropertyValue(n) || d).trim()); };
      col.f = v('--fondo', '#040e09'); col.b = v('--brillo', '#8dffa9'); col.l = v('--luz', '#ffb454');
      col.m = mezcla(col.b, col.f, 0.6); col.t = mezcla(col.b, col.f, 0.33); col.p = mezcla([255, 255, 255], col.b, 0.72);
    }
    /* pinta los dibujos con los colores del tema */
    function tinta(im) {
      var c = doc.createElement('canvas'); c.width = im.width; c.height = im.height;
      var x = c.getContext('2d'); x.drawImage(im, 0, 0);
      var d = x.getImageData(0, 0, c.width, c.height), q = d.data;
      var mapa = { 141: col.b, 74: col.m, 38: col.t, 4: col.f, 6: mezcla(col.b, col.f, 0.03), 255: col.l, 214: mezcla(col.l, col.f, 0.8), 28: mezcla(col.l, col.f, 0.08) };
      for (var i = 0; i < q.length; i += 4) { var n = q[i + 3] && mapa[q[i]]; if (n) { q[i] = n[0]; q[i + 1] = n[1]; q[i + 2] = n[2]; } }
      x.putImageData(d, 0, 0); return c;
    }
    function letra(c) {
      if (!(c in atlasDe)) { atlasDe[c] = orden.length; orden += c; }
      return atlasDe[c];
    }
    var NIV = 14;
    function hazAtlas() {
      atlasDe = {}; orden = '';
      (textos.join('') + '0123456789.-').split('').forEach(letra);
      atlas = doc.createElement('canvas'); var w = Math.ceil(cw * dpr), h = Math.ceil(ch * dpr);
      atlas.width = w * orden.length; atlas.height = h * NIV;
      var a = atlas.getContext('2d'); a.textAlign = 'center'; a.textBaseline = 'middle';
      a.font = Math.round(ch * dpr * 1.12) + 'px VT323, Consolas, monospace';
      for (var n = 0; n < NIV; n++) {
        var t = (n + 1) / NIV; a.fillStyle = n === NIV - 1 ? css(col.p) : css(mezcla(col.b, col.f, Math.pow(t, 1.25)));
        for (var i = 0; i < orden.length; i++) { a.fillText(orden[i], (i + 0.5) * w, (n + 0.54) * h); }
      }
      atlas.w = w; atlas.h = h;
    }
    function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
    function mide() {
      var caja = lienzo.parentNode.getBoundingClientRect();
      if (!caja.width) { return; }
      W = caja.width; H = caja.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      var guia = doc.querySelector('header .container'), g = guia && guia.getBoundingClientRect();
      var m = guia ? parseFloat(getComputedStyle(guia).paddingLeft) || 0 : 0;
      izq = g ? g.left + m : 16; ancho = g ? g.width - 2 * m : W - 32;
      var L = ancho >= 900 ? LETRAS.G : LETRAS.P, n = nombre.length, total = n ? n * L.an + (n - 1) * L.sep : 64;
      esc = ancho >= 1160 ? 3 : ancho >= 700 ? 2 : Math.max(1, Math.round(dpr * Math.min(1.5, ancho / 215)) / dpr);
      cw = L === LETRAS.G ? Math.min(11, (ancho - 150 * esc) / total) : Math.min(13, ancho / total);
      ch = Math.round(cw * 1.38);
      cols = Math.ceil(W / cw) + 1; filas = Math.ceil(H / ch) + 1;
      luz = new Float32Array(cols * filas); glifo = new Uint8Array(cols * filas); fijo = new Uint8Array(cols * filas);
      hazAtlas();
      var c0 = Math.round(izq / cw), f0 = Math.max(1, Math.round((L === LETRAS.G ? H * 0.13 : 20) / ch));
      for (var k = 0; k < n; k++) {
        var m = L[nombre[k]];
        for (var i = 0; i < m.length; i++) {
          if (m[i] === '1') {
            var c = c0 + k * (L.an + L.sep) + i % L.an, f = f0 + Math.floor(i / L.an);
            if (c < cols && f < filas) { fijo[f * cols + c] = 1; luz[f * cols + c] = 0.8; glifo[f * cols + c] = letra(azar(orden)); }
          }
        }
      }
      casaX = Math.round(izq + ancho - 182 * esc); casaY = H - 100 * esc; puebloY = H - 64 * esc;
      gotas = []; chispas = []; ajustaGotas(true);
    }
    function suelo(x) {
      var a = (x - casaX) / esc;
      if (a >= 43 && a <= 175) { return casaY + 55 * esc; }
      if (a >= 2 && a < 43) { return casaY + 71 * esc; }
      return H - 22 * esc;
    }
    function nueva(g, arriba) {
      g.y = arriba ? -Math.random() * filas * 0.8 : Math.random() * filas - filas * 0.3;
      g.x = Math.random() * (cols + filas * viento) - filas * viento;
      g.v = (9 + Math.random() * 15) * (0.75 + agua * 0.5); g.s = azar(textos); g.i = Math.floor(Math.random() * g.s.length); g.f = -99;
      return g;
    }
    function ajustaGotas(repartidas) {
      var n = Math.round(cols * (0.1 + agua * 0.95) * AJUSTES.cantidad);
      while (gotas.length < n) { gotas.push(nueva({}, !repartidas)); }
      gotas.length = n;
    }
    function paso(dt) {
      var i, n = luz.length, k = Math.exp(-dt * 2.1), km = Math.exp(-dt * 1.3);
      for (i = 0; i < n; i++) { luz[i] = fijo[i] ? 0.8 + (luz[i] - 0.8) * km : luz[i] * k; }
      for (i = 0; i < gotas.length; i++) {
        var g = gotas[i]; g.y += g.v * dt * AJUSTES.velocidad;
        var f = Math.floor(g.y); if (f === g.f) { continue; }
        for (var q = Math.max(g.f + 1, f - 3, 0); q <= f; q++) {
          var c = Math.floor(g.x + q * viento), px = (c + 0.5) * cw, py = (q + 0.5) * ch;
          var seco = paraguas.on && Math.abs(px - paraguas.x) < 13 * esc && py > paraguas.y - 9 * esc && py < paraguas.y + 14 * esc;
          if (py >= suelo(px) || seco) {
            if (px > 0 && px < W) { chispas.push({ x: px, y: seco ? paraguas.y - 8 * esc : suelo(px) - esc, t: 0, d: Math.random() < 0.5 ? -1 : 1 }); }
            nueva(g, true); f = -99; break;
          }
          if (c >= 0 && c < cols && q < filas) { var j = q * cols + c; luz[j] = 1; glifo[j] = letra(g.s[g.i]); g.i = (g.i + 1) % g.s.length; if (!g.i) { g.s = azar(textos); } }
        }
        g.f = f;
      }
      for (i = chispas.length - 1; i >= 0; i--) { chispas[i].t += dt; if (chispas[i].t > 0.26) { chispas.splice(i, 1); } }
      ang += dt * giro; reloj += dt;
      paraguas.x += (paraguas.dx - paraguas.x) * Math.min(1, dt * 14); paraguas.y += (paraguas.dy - paraguas.y) * Math.min(1, dt * 14);
    }
    function pix(x, y, w, h, c) { ctx.fillStyle = css(c); ctx.fillRect(Math.round(x * dpr) / dpr, Math.round(y * dpr) / dpr, w, h); }
    function pinta() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      var i, f, c, w = atlas.w, h = atlas.h;
      ctx.fillStyle = css(mezcla(col.b, col.f, 0.3));
      for (i = 0; i < luz.length; i++) { if (fijo[i]) { ctx.fillRect(Math.round((i % cols) * cw * dpr), Math.floor(i / cols) * ch * dpr, Math.ceil(cw * dpr), Math.ceil(ch * dpr)); } }
      for (f = 0; f < filas; f++) {
        for (c = 0; c < cols; c++) {
          var v = luz[f * cols + c]; if (v < 0.06) { continue; }
          var n = Math.min(NIV - 1, Math.floor(v * NIV));
          ctx.drawImage(atlas, glifo[f * cols + c] * w, n * h, w, h, Math.round(c * cw * dpr), Math.round(f * ch * dpr), w, h);
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = false;
      if (listo === 2) {
        var pw = imgPueblo.width * esc, x;
        for (x = casaX - pw + 6 * esc; x > -pw; x -= pw) { ctx.drawImage(imgPueblo, x, puebloY, pw, 64 * esc); }
        ctx.drawImage(imgPueblo, casaX - pw + 6 * esc, puebloY, pw, 64 * esc);
        for (x = casaX + 176 * esc; x < W; x += pw) { ctx.drawImage(imgPueblo, x, puebloY, pw, 64 * esc); }
        ctx.drawImage(imgCasa, casaX, casaY, 186 * esc, 100 * esc);
        for (i = 0; i < 3; i++) {                                 /* anemometro */
          var a = ang + i * 2.094, lx = Math.cos(a) * 7, dl = Math.sin(a) > 0 ? col.b : col.m, ox = casaX + 148 * esc, oy = casaY + 20 * esc;
          pix(ox + Math.min(0, lx) * esc, oy, Math.max(1, Math.abs(lx)) * esc, esc, dl); pix(ox + (lx - 1) * esc, oy - esc, 3 * esc, 3 * esc, dl);
        }
        if (clave[Math.floor(reloj / 0.25) % clave.length]) { pix(casaX + 73 * esc, casaY + 9 * esc, 3 * esc, 3 * esc, col.l); }  /* baliza: EB7BWD en morse */
      }
      for (i = 0; i < chispas.length; i++) {
        var s = chispas[i], r = s.t * 26 * esc / 3; pix(s.x + s.d * r, s.y - r * 1.1 + s.t * s.t * 180, esc, esc, col.m); pix(s.x - s.d * r * 0.7, s.y - r * 0.6 + s.t * s.t * 180, esc, esc, col.t);
      }
      if (paraguas.on) {
        var U = ['....#....', '..#####..', '.#######.', '#########', '#.#.#.#.#', '....#....', '....#....', '....#....', '..#.#....', '..##.....'];
        for (f = 0; f < U.length; f++) { for (c = 0; c < 9; c++) { if (U[f][c] === '#') { pix(paraguas.x + (c - 4.5) * esc * 2, paraguas.y + (f - 5) * esc * 1.6, Math.ceil(esc * 2), Math.ceil(esc * 1.6), f < 5 ? col.b : col.m); } } }
      }
    }
    function bucle(ms) {
      if (!marcha || !visible || doc.hidden) { antes = 0; return; }
      requestAnimationFrame(bucle);
      if (antes && ms - antes < 24) { return; }
      paso(antes ? Math.min(0.08, (ms - antes) / 1000) : 0.016); antes = ms; pinta();
    }
    function arranca() { if (marcha && !antes) { antes = 0; requestAnimationFrame(bucle); } }
    function rotulo() {
      if (boton) { boton.lastChild.textContent = marcha ? ' parar la lluvia' : ' que llueva'; boton.setAttribute('aria-pressed', marcha ? 'false' : 'true'); }
    }
    function para() { for (var i = 0; i < luz.length; i++) { if (!fijo[i]) { luz[i] = 0; } } chispas = []; pinta(); }
    function cambia() {
      marcha = !marcha; guarda('localStorage', 'eb7bwd-lluvia', marcha ? 'si' : 'no'); rotulo();
      if (marcha) { ajustaGotas(); arranca(); } else { setTimeout(para, 60); }
    }
    alLlegar.push(function(p) {
      agua = Math.min(1, Math.sqrt(Math.max(0, num(p.agua) || 0) / 25)); var r = num(p.viento) || 0;
      viento = Math.min(0.55, r / 130); giro = 1 + r / 5;
      var t = [p.max, p.min, p.agua, p.viento, p.humedad, p.presion].filter(Boolean).map(function(x) { return x.replace(/\s/g, ''); });
      textos = t.concat((p.sol || '').split(' / ').filter(Boolean), ['EB7BWD', '73']);
      if (luz) { hazAtlas(); for (var i = 0; i < glifo.length; i++) { glifo[i] = letra(azar(orden)); } gotas = []; ajustaGotas(true); if (!marcha) { para(); } }
    });
    if (quieto) { marcha = false; }
    colores(); raiz.classList.add('con-lluvia'); mide(); rotulo();
    [[CASA, function(c) { imgCasa = c; }], [PUEBLO, function(c) { imgPueblo = c; }]].forEach(function(z) {
      var im = new Image(); im.onload = function() { z[1](tinta(im)); if (++listo === 2) { pinta(); } }; im.src = z[0];
    });
    var espera; window.addEventListener('resize', function() { clearTimeout(espera); espera = setTimeout(function() { mide(); pinta(); }, 120); });
    if (doc.fonts && doc.fonts.load) { doc.fonts.load('20px VT323').then(function() { hazAtlas(); pinta(); }); }
    doc.addEventListener('visibilitychange', arranca);
    if (window.IntersectionObserver) { new IntersectionObserver(function(e) { visible = e[0].isIntersecting; arranca(); }).observe(lienzo); }
    var mueve = function(e) { var r = lienzo.getBoundingClientRect(); paraguas.dx = e.clientX - r.left; paraguas.dy = e.clientY - r.top - 12; if (!paraguas.on) { paraguas.x = paraguas.dx; paraguas.y = paraguas.dy; paraguas.on = true; } };
    lienzo.addEventListener('pointermove', mueve); lienzo.addEventListener('pointerdown', mueve);
    lienzo.addEventListener('pointerleave', function() { paraguas.on = false; });
    if (boton) { boton.addEventListener('click', cambia); }
    window.EB7BWD_lluvia = cambia;
    arranca(); if (!marcha) { pinta(); }
  }

  /* ---------- 4. Menu por teclas y barra inferior ---------- */
  var suave = quieto ? 'auto' : 'smooth';
  var enlaces = doc.querySelectorAll('.year-btn');
  var paradas = [].slice.call(doc.querySelectorAll('.year-title, details.month > summary'));
  function va(d) {
    var y = 96, i, q = null;
    if (d > 0) { for (i = 0; i < paradas.length; i++) { if (paradas[i].getBoundingClientRect().top > y) { q = paradas[i]; break; } } }
    else { for (i = paradas.length - 1; i >= 0; i--) { if (paradas[i].getBoundingClientRect().top < 60) { q = paradas[i]; break; } } }
    if (!q) { window.scrollTo({ top: d > 0 ? doc.body.scrollHeight : 0, behavior: suave }); return; }
    window.scrollTo({ top: q.getBoundingClientRect().top + window.pageYOffset - 80, behavior: suave });
    if (q.tagName === 'SUMMARY') { q.focus({ preventScroll: true }); }
  }
  var ordenes = {
    s: function() { va(1); }, a: function() { va(-1); },
    m: function() { window.scrollTo({ top: 0, behavior: suave }); if (enlaces[0]) { enlaces[0].focus({ preventScroll: true }); } },
    l: function() { if (window.EB7BWD_lluvia) { window.EB7BWD_lluvia(); } }
  };
  [].forEach.call(doc.querySelectorAll('.barra [data-tecla]'), function(x) {
    x.addEventListener('click', function() { ordenes[x.getAttribute('data-tecla')](); });
  });
  if (AJUSTES.teclas) {
    doc.addEventListener('keydown', function(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) { return; }
      var k = (e.key || '').toLowerCase();
      if (/^[1-9]$/.test(k) && enlaces[k - 1]) { enlaces[k - 1].click(); }
      else if (Object.prototype.hasOwnProperty.call(ordenes, k)) { e.preventDefault(); ordenes[k](); }
    });
  }
  buscaParte();
})();
