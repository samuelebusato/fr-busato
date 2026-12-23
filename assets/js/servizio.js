/* ============================================================
   Pagina servizio — servizio.html?id=...
   Legge i dati da SERVIZI (servizi-dati.js) e costruisce la pagina
   coi pezzi di pezzi.js.
   ============================================================ */
(function () {
  "use strict";

  const cont = document.getElementById("servizio");
  if (!cont || typeof SERVIZI === "undefined") return;
  const P = PEZZI;
  const id = new URLSearchParams(window.location.search).get("id");

  /* Servizi con una pagina tutta loro: il vecchio indirizzo porta lì */
  if (id === "cyberse") {
    window.location.replace("cyberse.html");
    return;
  }

  const s = SERVIZI.find(function (x) { return x.id === id; });
  if (!s) {
    cont.append(P.nonTrovato("Servizio non trovato",
      "Il servizio richiesto non esiste. Torna alla home per scoprire tutti i nostri servizi.",
      ["index.html#servizi", "Tutti i servizi"]));
    return;
  }

  /* Il titolo porta la zona, per la ricerca locale */
  P.perIMotori(s.nome + " a Reggio Emilia — F.R. di Busato Fausto", s.nome + " — " + s.sottotitolo,
    "servizio.html?id=" + encodeURIComponent(s.id));

  const oggetto = "Preventivo: " + s.titolo;
  cont.append(P.soglia({
    ritorno: ["index.html#servizi", "Tutti i servizi"],
    titolo: s.titolo,
    testo: s.sottotitolo,
    gesti: [P.link("btn", "tel:+393291586865", "Chiama 329 158 6865"), P.scrivici(oggetto, "Chiedi un preventivo")],
    foto: s.foto
  }));

  cont.append(P.capitolo("Cos'è", P.scritto(s.descrizione)));

  /* La riempie certificazioni.js */
  if (s.certificazioni) {
    const sez = P.el("section", "certi sei linea", P.el("div", "dentro", [
      P.el("h2", null, "Certificazioni e formazione"), P.el("ul")
    ]));
    sez.dataset.certificazioni = "servizio";
    sez.hidden = true;
    cont.append(sez);
  }

  if (s.approfondimenti) cont.append(P.capitolo("In dettaglio", P.punti(s.approfondimenti), { classe: "banda" }));
  if (s.statistiche) {
    cont.append(P.capitolo("Perché è importante",
      P.cifre(s.statistiche.map(function (c) { return { valore: c.numero, testo: c.testo, fonte: c.fonte }; })),
      { testo: s.perche, classe: "intero" }));
  }
  if (s.approccio) cont.append(P.capitolo("Come lavoriamo", P.passi(s.approccio), { classe: "linea" }));

  const elenchi = [["Casi d'uso", s.casiUso], ["A chi serve", s.aChiServe]].filter(function (e) { return e[1]; });
  if (elenchi.length) {
    cont.append(P.capitolo("", P.el("div", "due-liste", elenchi.map(function (e) {
      return P.el("div", null, [P.el("h2", null, e[0]), P.lista(e[1])]);
    })), { classe: "banda intero" }));
  }

  if (s.faq) cont.append(P.capitolo("Domande frequenti", P.domande(s.faq)));

  /* Gli altri servizi. Lo sviluppo software ha una pagina sua, e non sta in SERVIZI */
  const altri = SERVIZI.map(function (x) {
    return { titolo: x.titolo, foto: x.foto, url: "servizio.html?id=" + x.id, id: x.id };
  }).concat({ titolo: "Sviluppo software", foto: "sviluppo-software", url: "sviluppo-software.html" });
  cont.append(P.el("section", "famiglia linea", P.el("div", "dentro", [
    P.el("h2", null, "Gli altri servizi"),
    P.el("ul", null, altri.filter(function (x) { return x.id !== s.id; }).map(function (x) {
      return P.el("li", null, [
        P.immagine("assets/img/foto/" + x.foto + "-piccola.webp", "", 640, 427), P.link(null, x.url, x.titolo)
      ]);
    }))
  ])));

  /* L'invito in fondo alla pagina sa di quale servizio si parla */
  const invito = document.querySelector("#contatti .btn-blu");
  if (invito) invito.href = P.scrivici(oggetto).href;
})();
