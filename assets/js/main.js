/* ============================================================
   F.R. di Busato Fausto — ciò che serve a tutte le pagine
   L'anno nel piede, il menu del telefono, l'avviso sui cookie.
   ============================================================ */
(function () {
  "use strict";

  const anno = document.getElementById("anno-corrente");
  if (anno) anno.textContent = new Date().getFullYear();

  /* Il menu del telefono è un <details>: si apre e si chiude da solo, anche senza script.
     Qui si aggiunge solo il chiuderlo dopo una scelta, con Esc o toccando altrove */
  const menu = document.querySelector(".menu");
  if (menu) {
    document.addEventListener("click", function (e) {
      if (menu.open && (e.target.closest(".menu a") || !menu.contains(e.target))) menu.open = false;
    });
    menu.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !menu.open) return;
      menu.open = false;
      menu.querySelector("summary").focus();
    });
  }

  /* L'avviso ricorda solo di essere già stato letto (cookie-policy.html, punto 2) */
  const avviso = document.getElementById("avviso-cookie");
  if (avviso) {
    let letto = false;
    try { letto = localStorage.getItem("frb-avviso-cookie") === "ok"; } catch (e) { /* memoria non disponibile */ }
    avviso.hidden = letto;
    document.getElementById("chiudi-cookie").addEventListener("click", function () {
      avviso.hidden = true;
      try { localStorage.setItem("frb-avviso-cookie", "ok"); } catch (e) { /* ignora */ }
    });
  }
})();
