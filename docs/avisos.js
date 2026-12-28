/* Avisos de averías de la estación. Lo escribe el programa cada vez que publica la web: no lo edites.
   En el blog, un gadget HTML/JavaScript con <div id="avisos-estacion"></div> y este fichero enseña el aviso. */
(function () {
  var AVISOS = [{"titulo": "Avería del termómetro y del higrómetro", "texto": "El termómetro y el higrómetro dan valores falsos desde el 27 de diciembre de 2026. Estoy trabajando en ello. Hasta que lo arregle, la temperatura, el punto de rocío y la humedad no son fiables.", "arreglada": false}, {"titulo": "Avería del pluviómetro", "texto": "El pluviómetro falla a ratos desde el 28 de diciembre de 2026. Estoy trabajando en ello. Hasta que lo arregle, la cantidad de lluvia no es fiable. Esos datos no cuentan en las medias, los récords ni los totales de los informes.", "arreglada": false}];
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
