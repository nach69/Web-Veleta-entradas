/* Propuestas de cuenta atrás (1/12): motor común.
   - Cuenta atrás hasta que abre la venta. En el modelo, por defecto abre a los 20 s (?seg=N para cambiarlo,
     ?abre=AAAA-MM-DDTHH:MM para una hora de Madrid, ?abierto para verlo ya abierto).
   - Estados en <html data-estado>: cerrado → abriendo → abierto.
   - El formulario de aviso NO envía nada (es un modelo). */
(function () {
  'use strict';
  var raiz = document.documentElement;
  raiz.classList.add('js');
  raiz.setAttribute('data-estado', 'cerrado');
  var reducir = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (reducir) raiz.classList.add('quieto');

  function msMadrid(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(iso || '');
    if (!m) return null;
    var utc = Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]);
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date(utc)).forEach(function (x) { p[x.type] = x.value; });
    return utc - (Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute) - utc);
  }
  var q = new URLSearchParams(location.search);
  var objetivo = msMadrid(q.get('abre')) || Date.now() + 1000 * Math.max(0, Number(q.get('seg') || 20));
  if (q.has('abierto')) objetivo = 0;
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };
  var espera = function (ms) { return new Promise(function (r) { setTimeout(r, reducir ? 0 : ms); }); };

  window.Propuesta = {
    reducir: reducir,
    espera: espera,
    iniciar: function (op) {
      op = op || {};
      var abierto = false, temporizador;
      function paso() {
        var resto = Math.max(0, objetivo - Date.now());
        var s = Math.ceil(resto / 1000);
        var partes = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60, total: s };
        document.querySelectorAll('[data-c]').forEach(function (el) {
          var v = dos(partes[el.getAttribute('data-c')]);
          if (el.textContent !== v) { el.textContent = v; if (op.alCambiar) op.alCambiar(el, v); }
        });
        if (op.alPaso) op.alPaso(partes);
        if (s <= 0) { if (!abierto) { abierto = true; abrir(); } return; }
        temporizador = setTimeout(paso, resto % 1000 || 1000);
      }
      function abrir() {
        raiz.setAttribute('data-estado', 'abriendo');
        var fin = function () { raiz.setAttribute('data-estado', 'abierto'); if (op.alTerminar) op.alTerminar(); };
        // Abierto al cargar (?abierto): sin animación
        if (objetivo === 0 || !op.alAbrir) return fin();
        Promise.resolve(op.alAbrir()).then(fin, fin);
      }
      document.querySelectorAll('[data-abrir-ya]').forEach(function (b) {
        b.addEventListener('click', function (e) { e.preventDefault(); if (abierto) return; objetivo = Date.now(); clearTimeout(temporizador); paso(); });
      });
      paso();
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form[data-falso]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = f.querySelector('.aviso__ok');
        f.querySelector('.aviso__fila').hidden = true;
        if (ok) ok.hidden = false;
      });
    });
    document.querySelectorAll('[data-repetir]').forEach(function (b) {
      b.addEventListener('click', function () { location.href = location.pathname; });
    });
  });
})();
