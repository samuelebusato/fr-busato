/* ============================================================
   Certificazioni — riempie le sezioni con data-certificazioni
   ------------------------------------------------------------
   I dati vivono in CERTIFICAZIONI e ASSOCIAZIONI (servizi-dati.js).
   Le sezioni partono nascoste e si mostrano solo se c'è qualcosa
   da mostrare. L'ordine: prima i nomi scritti e i loghi, poi le
   iscrizioni, poi i distintivi e gli attestati, che hanno la
   figura accanto al testo.
     data-certificazioni="home"     → tutte
     data-certificazioni="<id>"     → la pagina di quel servizio. Una
       certificazione col campo solo compare in quella pagina
       soltanto, e senza le altre: ognuna sta dove c'entra
   ============================================================ */
(function () {
  "use strict";

  if (typeof CERTIFICAZIONI === "undefined") return;
  const P = PEZZI;

  function voce(classe, segno, testi) {
    return P.el("li", classe, [segno, P.el("div", null, testi)]);
  }

  function figura(tipo, file, alt) {
    /* Le misure le dà il foglio di stile, l'altezza è fissa per ogni tipo */
    const i = P.immagine(file, alt);
    i.className = "segno " + tipo;
    return i;
  }

  function verifica(indirizzo, dove, numero) {
    const a = P.link(null, indirizzo, "Verifica nel " + dove);
    if (numero) a.title = "Cerca il certificato n° " + numero;
    return a;
  }

  function frase(parti) {
    const piene = parti.filter(Boolean);
    return piene.length ? P.el("span", null, piene.join(". ") + ".") : null;
  }

  /* Più certificazioni dello stesso ente, con lo stesso logo, stanno in una voce sola */
  function raggruppa(elenco) {
    const gruppi = [];
    elenco.forEach(function (c) {
      const g = gruppi.find(function (x) { return c.immagine && x[0].ente === c.ente && x[0].immagine === c.immagine; });
      if (g) g.push(c); else gruppi.push([c]);
    });
    return gruppi;
  }

  /* Il logo dell'ente, o il suo nome scritto dove il logo non c'è. Di una persona certificata si
     dicono, come chiede l'ente, chi è, il numero, la scadenza e le norme */
  function conNome(gruppo) {
    const c = gruppo[0];
    const persona = c.persona && [c.persona, c.numero && "certificato n°\u00a0" + c.numero.replace(/-/g, "‑"),
      c.scadenza && "scadenza " + c.scadenza].filter(Boolean).join(", ");
    const segno = !c.immagine ? P.el("span", "segno nome", c.ente)
      : c.contrassegno ? figura("contrassegno", c.immagine, "Contrassegno " + c.ente + " di " + c.persona + ", certificato n° " + c.numero)
      : figura("logo", c.immagine, c.ente);
    return voce(c.contrassegno ? "prima-voce col-contrassegno" : c.immagine ? null : "prima-voce", segno,
      gruppo.map(function (x) { return P.el("strong", null, x.nome); }).concat(
        frase([c.tipo, persona, c.norme]),
        c.verifica ? verifica(c.verifica, c.registro || "registro dell'ente", c.numero) : null));
  }

  function conFigura(c) {
    return voce("con-figura",
      figura(c.medaglia ? "medaglia" : "foglio", c.immagine, c.medaglia ? "Distintivo " + c.ente : "Attestato del corso"),
      [P.el("strong", null, c.nome),
        P.el("span", null, [c.tipo && c.anno ? c.tipo + " del " + c.anno : c.tipo || c.anno, c.ente].filter(Boolean).join(", "))]);
  }

  function associazione(a) {
    return voce(null, a.immagine ? figura("associazione", a.immagine, a.ente) : P.el("span", "segno nome", a.ente), [
      P.el("strong", null, a.qualifica + " di " + a.ente),
      P.el("span", null, a.iscritto + (a.codice ? ", iscrizione " + a.codice.replace(/-/g, "‑") : "") + "."),
      a.verifica ? verifica(a.verifica, "registro soci") : null
    ]);
  }

  document.querySelectorAll("[data-certificazioni]").forEach(function (sezione) {
    const pagina = sezione.dataset.certificazioni;
    const sue = CERTIFICAZIONI.filter(function (c) { return c.solo === pagina; });
    const mie = pagina === "home" ? CERTIFICAZIONI
      : sue.length ? sue : CERTIFICAZIONI.filter(function (c) { return !c.solo; });
    const accanto = function (c) { return c.medaglia || c.miniatura; };
    if (!mie.length) return;

    sezione.querySelector("ul").append.apply(sezione.querySelector("ul"),
      raggruppa(mie.filter(function (c) { return !accanto(c); })).map(conNome)
        .concat(sue.length || typeof ASSOCIAZIONI === "undefined" ? [] : ASSOCIAZIONI.map(associazione))
        .concat(mie.filter(function (c) { return c.medaglia; }).map(conFigura))
        .concat(mie.filter(function (c) { return c.miniatura; }).map(conFigura)));
    sezione.hidden = false;
  });
})();
