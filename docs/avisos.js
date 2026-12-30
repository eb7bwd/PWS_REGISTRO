/* Avisos de averías de la estación. Lo escribe el programa cada vez que publica la web: no lo edites.
   En el blog, un gadget HTML/JavaScript con <div id="avisos-estacion"></div> y este fichero enseña el aviso. */
(function () {
  var AVISOS = [{"titulo": "Avería del termómetro y del higrómetro", "texto": "El termómetro y el higrómetro dan valores falsos desde el 31 de diciembre de 2026. Estoy trabajando en ello. Mientras tanto, la temperatura, el punto de rocío y la humedad son los de la estación vecina de EA7JHK (ICHICL113), siempre que se puede. Donde no hay datos suyos, los de mi sensor no cuentan en las medias, los récords ni los totales de los informes.", "arreglada": false}, {"titulo": "Arreglado: el termómetro y el higrómetro", "texto": "El termómetro y el higrómetro dieron valores falsos del 27 al 30 de diciembre de 2026. Ya funcionan bien. En esos días, la temperatura, el punto de rocío y la humedad son los de la estación vecina de EA7JHK (ICHICL113), salvo donde se avisa.", "arreglada": true}, {"titulo": "Arreglado: el pluviómetro", "texto": "El pluviómetro falló a ratos del 28 al 29 de diciembre de 2026. Ya funciona bien. En esos días, la cantidad de lluvia es la de la estación vecina de EA7JHK (ICHICL113) en los ratos en que fallaba, salvo donde se avisa. Donde no hay datos suyos, los de mi sensor no cuentan en las medias, los récords ni los totales de los informes.", "arreglada": true}];
  function pinta() {
    var caja = document.getElementById('avisos-estacion');
    if (!caja) { return; }
    var gadget = caja.closest ? caja.closest('.widget') : null;
    caja.textContent = '';
    if (gadget) { gadget.style.display = AVISOS.length ? '' : 'none'; }
    AVISOS.forEach(function (a) {
      var d = document.createElement('div'), t = document.createElement('b'), p = document.createElement('div');
      d.style.cssText = 'border:1px solid ' + (a.arreglada ? '#4caf7a' : '#e0a030') + ';border-left-width:5px;padding:10px 14px;margin:0 0 12px;line-height:1.5;text-align:left';
      t.textContent = (a.arreglada ? '\u2713 ' : '\u26a0 ') + a.titulo;
      p.textContent = a.texto;
      d.appendChild(t); d.appendChild(p); caja.appendChild(d);
    });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', pinta); } else { pinta(); }
})();
