/* ============================================================
   RECENSIONI — F.R. di Busato Fausto
   ------------------------------------------------------------
   Le recensioni MOSTRATE vivono in assets/data/recensioni.json:
   pubblichi solo quelle che approvi (moderazione curata). Per
   aggiungerne una NON serve toccare questo file — aggiungi una
   voce all'array del JSON e fai commit + push su Git. Campi:

     nome     → nome/etichetta di chi scrive (testo semplice)
     stelle   → voto intero da 1 a 5
     commento → testo della recensione (testo semplice)
     data     → (opzionale) data leggibile, es. "agosto 2026"

   Finché il file è vuoto la sezione resta nascosta.

   Il MODULO non salva nulla e non traccia: compone un'email
   precompilata verso fausto@fr-busato.it (si apre il programma di
   posta di chi scrive). Coerente con il sito: nessun cookie di
   profilazione, nessuna richiesta a terzi. La recensione viene
   pubblicata solo dopo verifica, aggiungendola al JSON.
   ============================================================ */
(function () {
  "use strict";

  const EMAIL = "fausto@fr-busato.it";
  const MAX = 5;
  const P = PEZZI;

  /* ---------- Quelle pubblicate ---------- */
  const sezione = document.getElementById("recensioni-pubblicate");

  function mostra(elenco) {
    const valide = (Array.isArray(elenco) ? elenco : []).filter(function (r) {
      return r && r.nome && r.commento && Number(r.stelle) >= 1;
    });
    if (!valide.length) return;

    const voto = function (r) { return Math.min(MAX, Number(r.stelle)); };
    const media = valide.reduce(function (s, r) { return s + voto(r); }, 0) / valide.length;
    document.getElementById("recensioni-media").textContent =
      "In media " + media.toFixed(1).replace(".", ",") + " stelle su " + MAX + ", " +
      (valide.length === 1 ? "da una recensione." : "da " + valide.length + " recensioni.");

    const ul = sezione.querySelector("ul");
    valide.forEach(function (r) {
      ul.append(P.el("li", null, [
        P.el("p", null, [P.el("strong", null, r.nome), voto(r) + " stelle su " + MAX + (r.data ? ", " + r.data : "")]),
        P.el("blockquote", null, r.commento)
      ]));
    });
    sezione.hidden = false;
  }

  if (sezione) {
    fetch("assets/data/recensioni.json", { cache: "no-cache" })
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(mostra)
      .catch(function () { /* senza elenco la sezione resta nascosta, il modulo funziona lo stesso */ });
  }

  /* ---------- Il modulo: compone l'email ---------- */
  const modulo = document.getElementById("recensione-modulo");
  if (!modulo) return;
  const esito = document.getElementById("recensione-esito");

  /* Che cosa manca, campo per campo. Il messaggio sparisce appena il campo si riempie */
  const campi = [
    { nome: "nome", messaggio: "Scrivi il tuo nome, come vuoi che compaia." },
    { nome: "stelle", messaggio: "Scegli un voto da 1 a 5 stelle." },
    { nome: "commento", messaggio: "Racconta in poche parole com'è andata." }
  ].map(function (c) {
    c.campo = modulo.elements[c.nome];
    c.controlli = c.campo instanceof RadioNodeList ? Array.from(c.campo) : [c.campo];
    c.errore = document.getElementById("errore-" + c.nome);
    c.controlli.forEach(function (x) {
      x.addEventListener("input", function () { if (valore(c)) segnala(c, false); });
    });
    return c;
  });

  function valore(c) {
    return String(c.campo.value || "").trim();
  }

  function segnala(c, manca) {
    c.errore.textContent = manca ? P.testo(c.messaggio) : "";
    c.errore.hidden = !manca;
    c.controlli.forEach(function (x) {
      if (manca) x.setAttribute("aria-invalid", "true"); else x.removeAttribute("aria-invalid");
    });
  }

  modulo.addEventListener("submit", function (e) {
    e.preventDefault();
    const mancanti = campi.filter(function (c) { return !valore(c); });
    campi.forEach(function (c) { segnala(c, mancanti.includes(c)); });
    if (mancanti.length) {
      mancanti[0].controlli[0].focus();
      return;
    }

    const stelle = Number(valore(campi[1]));
    const oggetto = "Recensione F.R. di Busato Fausto — " + stelle + " " + (stelle === 1 ? "stella" : "stelle");
    const corpo =
      "Nome: " + valore(campi[0]) + "\n" +
      "Valutazione: " + stelle + "/" + MAX + " stelle\n\n" +
      "Commento:\n" + valore(campi[2]) + "\n\n" +
      "— Inviato dal form recensioni di fr-busato.it";
    window.location.href =
      "mailto:" + EMAIL + "?subject=" + encodeURIComponent(oggetto) + "&body=" + encodeURIComponent(corpo);
    esito.hidden = false;
  });
})();
