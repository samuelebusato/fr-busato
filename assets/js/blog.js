/* ============================================================
   BLOG / ANNUNCI — F.R. di Busato Fausto
   ------------------------------------------------------------
   Gli annunci vivono in assets/data/annunci.json. Per pubblicarne
   uno nuovo NON serve toccare questo file: aggiungi una voce
   all'array del JSON e fai commit + push su Git. Campi:

     id         → identificativo univoco (senza spazi)
     data       → data in formato ISO "AAAA-MM-GG" (usata per l'ordine)
     dataLabel  → data leggibile, es. "30 luglio 2026"
     tag        → categoria breve, es. "Novità" (oggi non si mostra)
     titolo     → titolo dell'annuncio
     anteprima  → la frase che si legge ad annuncio chiuso (testo semplice)
     corpo      → il testo intero, che si apre sul posto: array di
                  paragrafi (è consentito HTML semplice: <strong>, <em>, <a>)
     link       → (opzionale) { testo, url } per un collegamento

   Il più recente è già aperto. La fetch è locale (stesso dominio):
   nessun servizio terzo.
   ============================================================ */
(function () {
  "use strict";

  const elenco = document.getElementById("annunci");
  if (!elenco) return;
  const P = PEZZI;

  function avvisa(testo) {
    elenco.replaceChildren(P.el("p", "annunci-vuoto", testo));
  }

  function annuncio(a, aperto) {
    const data = P.el("time", null, a.dataLabel || a.data);
    data.dateTime = a.data;
    const corpo = P.el("div", null, (a.corpo || []).map(function (t) {
      const p = P.el("p");
      p.innerHTML = t.replace(/(<[^>]*>)|'/g, function (_, tag) { return tag || "’"; });
      return p;
    }));
    if (a.link && a.link.url) corpo.append(P.link("btn", a.link.url, a.link.testo || "Scopri di più"));

    const d = P.el("details", null, [
      P.el("summary", null, [data, P.el("div", null, [P.el("h2", null, a.titolo), P.el("p", null, a.anteprima)])]),
      P.el("div", "intero-testo", corpo)
    ]);
    d.open = aperto;
    return d;
  }

  fetch("assets/data/annunci.json", { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    })
    .then(function (annunci) {
      if (!Array.isArray(annunci) || !annunci.length) {
        avvisa("Non ci sono ancora annunci. Torna a trovarci presto!");
        return;
      }
      annunci.sort(function (a, b) { return String(b.data).localeCompare(String(a.data)); });
      elenco.replaceChildren.apply(elenco, annunci.map(function (a, i) { return annuncio(a, i === 0); }));
    })
    .catch(function () {
      avvisa("Non è stato possibile caricare gli annunci. Ricarica la pagina, o riprova fra poco.");
    });
})();
