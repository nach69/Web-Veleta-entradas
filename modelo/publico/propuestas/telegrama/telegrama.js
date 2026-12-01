/* Propuesta 4 · El telegrama */
(function () {
  'use strict';
  function anim(sel, frames, ms, easing) {
    var e = document.querySelector(sel);
    return e.animate(frames, { duration: ms, easing: easing || 'ease-in-out', fill: 'forwards' }).finished;
  }
  // Escribe cada tira como a máquina (se destapa letra a letra), una detrás de otra
  function teclear() {
    var tiras = [].slice.call(document.querySelectorAll('.telegrama [data-teclear]'));
    var cadena = Promise.resolve();
    tiras.forEach(function (t) {
      cadena = cadena.then(function () {
        if (Propuesta.reducir) { t.classList.add('hecho'); return; }
        var n = Math.max(1, t.textContent.replace(/\s+/g, ' ').trim().length);
        return t.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: n * 17, easing: 'steps(' + n + ', end)', fill: 'forwards' })
          .finished.then(function () { t.classList.add('hecho'); });
      });
    });
    cadena.then(function () { document.querySelector('.telegrama').classList.add('escrito'); });
  }
  Propuesta.iniciar({
    alAbrir: function () {
      if (Propuesta.reducir) return anim('.sobre', [{ opacity: 1 }, { opacity: 0 }], 300);
      return Promise.all([
        anim('.lacre__izq', [{ transform: 'none' }, { transform: 'translate(-6px,0) rotate(-12deg)', offset: .3 }, { transform: 'translate(-40px,120px) rotate(-70deg)', opacity: 0 }], 900, 'ease-in'),
        anim('.lacre__der', [{ transform: 'none' }, { transform: 'translate(6px,0) rotate(12deg)', offset: .3 }, { transform: 'translate(40px,120px) rotate(70deg)', opacity: 0 }], 900, 'ease-in')
      ])
        .then(function () {
          var solapa = document.querySelector('.sobre__solapa');
          return anim('.sobre__solapa', [{ transform: 'rotateX(0)' }, { transform: 'rotateX(90deg)' }], 300, 'ease-in')
            .then(function () { solapa.style.zIndex = -1; solapa.style.background = 'linear-gradient(#a9a9a9,#c4c4c4)'; return anim('.sobre__solapa', [{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(180deg)' }], 300, 'ease-out'); });
        })
        .then(function () { return anim('.sobre__carta', [{ transform: 'none' }, { transform: 'translateY(-62%)' }], 800, 'cubic-bezier(.3,0,.2,1)'); })
        .then(function () { return anim('.sobre', [{ transform: 'none', opacity: 1 }, { transform: 'translateY(40px) scale(.96)', opacity: 0 }], 450, 'ease-in'); });
    },
    alTerminar: teclear
  });
})();
