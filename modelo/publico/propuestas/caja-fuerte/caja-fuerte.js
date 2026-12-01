/* Propuesta 3 · La caja fuerte */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var dial = document.querySelector('.dial'), rueda = document.querySelector('.rueda');
  var puerta = document.querySelector('.caja__puerta'), caja = document.querySelector('.caja');
  function el(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }

  // Marcas y números de la ruleta (0-90) y remaches de la puerta
  var marcas = document.querySelector('.marcas');
  for (var i = 0; i < 100; i++) {
    var a = i * Math.PI / 50, largo = i % 10 === 0, r1 = largo ? 48 : 52;
    marcas.appendChild(el('line', { x1: 150 + Math.sin(a) * r1, y1: 165 - Math.cos(a) * r1, x2: 150 + Math.sin(a) * 56, y2: 165 - Math.cos(a) * 56, stroke: '#d0d0d0', 'stroke-width': largo ? 1.6 : .8 }));
    if (largo) {
      var t = el('text', { x: 150 + Math.sin(a) * 39, y: 165 - Math.cos(a) * 39 + 3, 'text-anchor': 'middle', 'font-size': 8, 'font-family': 'Courier New, monospace', 'font-weight': 700, fill: '#e2e2e2' });
      t.textContent = i; marcas.appendChild(t);
    }
  }
  var remaches = document.querySelector('.remaches');
  for (var x = 34; x <= 266; x += 29) { remaches.appendChild(el('circle', { cx: x, cy: 26, r: 2.4, fill: '#6a6a6a' })); remaches.appendChild(el('circle', { cx: x, cy: 314, r: 2.4, fill: '#6a6a6a' })); }
  for (var y = 55; y <= 285; y += 29) { remaches.appendChild(el('circle', { cx: 26, cy: y, r: 2.4, fill: '#6a6a6a' })); remaches.appendChild(el('circle', { cx: 274, cy: y, r: 2.4, fill: '#6a6a6a' })); }

  var angulo = 0;
  function girar(a) { angulo = a; dial.style.transform = 'rotate(' + a + 'deg)'; }
  function anim(elemento, frames, ms, easing) {
    return elemento.animate(frames, { duration: ms, easing: easing || 'ease-in-out', fill: 'forwards' }).finished;
  }

  Propuesta.iniciar({
    // Cada segundo, la ruleta salta un número (clic)
    alPaso: function (p) { if (p.total > 0 && !Propuesta.reducir) girar(angulo - 36); },
    alAbrir: function () {
      if (Propuesta.reducir) return Propuesta.espera(300);
      dial.style.transition = 'none';
      var a = angulo;
      return anim(dial, [
        { transform: 'rotate(' + a + 'deg)' }, { transform: 'rotate(' + (a + 270) + 'deg)', offset: .35 },
        { transform: 'rotate(' + (a + 270 - 400) + 'deg)', offset: .75 }, { transform: 'rotate(' + (a + 270 - 400 + 130) + 'deg)' }
      ], 1900)
        .then(function () { return anim(rueda, [{ transform: 'rotate(0)' }, { transform: 'rotate(-100deg)' }], 600, 'cubic-bezier(.5,0,.3,1.3)'); })
        .then(function () { return anim(caja, [{ transform: 'none' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(2px)' }, { transform: 'none' }], 220, 'linear'); })
        .then(function () { return anim(puerta, [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-100deg)' }], 1400, 'cubic-bezier(.45,0,.15,1)'); });
    }
  });
})();
