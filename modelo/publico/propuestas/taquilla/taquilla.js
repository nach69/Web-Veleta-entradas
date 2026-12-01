/* Propuesta 1 · La taquilla */
(function () {
  'use strict';
  Propuesta.iniciar({
    alCambiar: function (el) {
      if (Propuesta.reducir || !el.closest('.flap')) return;
      el.classList.remove('gira'); void el.offsetWidth; el.classList.add('gira');
    },
    // La persiana sube sola por CSS al pasar a «abriendo»; esperamos a que termine.
    alAbrir: function () { return Propuesta.espera(1600); }
  });
})();
