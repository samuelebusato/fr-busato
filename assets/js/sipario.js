/* sipario.js — decide, prima che la pagina si disegni, se mostrare il sipario d'apertura (prototipo
   «lite», proposta 4 del 2026-11-29): una volta per visita, mai col movimento ridotto. È caricato
   senza defer nella testata, perché la classe deve esserci prima del primo disegno: per questo è
   minuscolo. Il resto (il marchio che si traccia, la carta che si alza) è nel foglio di stile, e
   lite.js toglie il sipario quando ha finito. */
(function () {
  'use strict';
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.sessionStorage.getItem('fr-sipario')) return;
    window.sessionStorage.setItem('fr-sipario', '1');
    document.documentElement.classList.add('sipario-su');
  } catch (e) {
    /* Senza sessionStorage (navigazione privata rigida) niente sipario: la pagina c'è già. */
  }
})();
