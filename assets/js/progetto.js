/* ============================================================
   Pagina di dettaglio di un progetto — progetto.html?id=...
   Legge i dati da PROGETTI (progetti.js) e costruisce la pagina
   coi pezzi di pezzi.js.
   ============================================================ */
(function () {
  "use strict";

  const cont = document.getElementById("progetto");
  if (!cont || typeof PROGETTI === "undefined") return;
  const P = PEZZI;
  const id = new URLSearchParams(window.location.search).get("id");
  const p = PROGETTI.find(function (x) { return x.id === id; });

  /* Progetti con una scheda propria (Cyberse, frGest): il vecchio indirizzo porta lì */
  if (p && p.pagina) {
    window.location.replace(p.pagina);
    return;
  }

  if (!p) {
    cont.append(P.nonTrovato("Progetto non trovato",
      "Il progetto richiesto non esiste o non è più disponibile. Torna all'elenco per scoprire tutti i nostri lavori.",
      ["sviluppo-software.html", "Vai ai progetti"]));
    return;
  }

  /* La descrizione per i motori è quella breve, tagliata a fine parola */
  const descrizione = p.breve.length > 160 ? p.breve.slice(0, p.breve.lastIndexOf(" ", 157)) + "…" : p.breve;
  P.perIMotori(p.nome + " — F.R. di Busato Fausto", descrizione, "progetto.html?id=" + encodeURIComponent(p.id));

  cont.append(P.soglia({
    ritorno: ["sviluppo-software.html", "Tutti i progetti"],
    titolo: p.nome,
    testo: p.breve,
    gesti: P.scrivici(p.nome, "Chiedi informazioni"),
    foto: p.foto
  }));

  if (p.inBreve) cont.append(P.capitolo("", P.cifre(p.inBreve), { classe: "intero" }));

  if (p.contesto) {
    cont.append(P.capitolo(p.titoloContesto || "Il contesto", [
      P.scritto(P.dividi(p.contesto, 2)),
      P.righe([["Anno", p.anno], ["Tipo", p.categoria], ["Tecnologie", p.tecnologie.join(", ")]])
    ], { classe: p.inBreve ? "linea" : "" }));  // subito sotto la foto la riga non serve
  }

  (p.immagini || []).forEach(function (i) {
    cont.append(P.el("figure", "ritratto dentro", P.immagine(i.file, i.alt, i.larghezza, i.altezza)));
  });

  if (p.puntiForza) {
    cont.append(P.capitolo(p.titoloForza || "Punti di forza", [
      p.flusso ? P.flusso(p.flusso, p.nome, "Il percorso") : null, P.punti(p.puntiForza)
    ], { testo: p.testoForza, classe: "banda intero" }));
  }

  if (p.soluzione) cont.append(P.capitolo(p.titoloSoluzione || "La soluzione", P.scritto(P.dividi(p.soluzione, 3))));

  (p.sezioni || []).forEach(function (s) {
    const classe = s.tema === "notte" ? "scura intero" : s.confronto ? "intero linea" : s.link ? "linea" : "";
    cont.append(P.capitolo(s.titolo, [
      s.confronto ? P.confronto(s.confronto) : null,
      s.punti ? P.punti(s.punti) : null,
      s.cifre ? P.cifre(s.cifre) : null,
      s.link ? P.link("btn", s.link.href, s.link.testo) : null
    ], { testo: s.testo, classe: classe }));
  });

  if (p.funzionalita) {
    cont.append(P.capitolo(p.titoloFunzionalita || "Funzionalità principali", P.lista(p.funzionalita), { classe: "banda" }));
  }
})();
