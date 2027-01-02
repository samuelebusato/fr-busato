/* ============================================================
   PEZZI — ciò che le pagine costruite dai dati hanno in comune
   ------------------------------------------------------------
   Va caricato prima di servizio.js, progetto.js, portfolio.js,
   certificazioni.js, blog.js e recensioni.js. Ogni funzione
   restituisce un elemento pronto, con le classi di style.css. Le
   stesse forme, scritte a mano, sono in cyberse.html e frgest.html.

   I testi si inseriscono sempre come testo, mai come HTML: un
   carattere speciale nei dati non può rompere la pagina. L'unica
   eccezione è il corpo degli annunci (vedi blog.js).
   ============================================================ */
const PEZZI = (function () {
  "use strict";

  /* L'apostrofo dritto dei dati diventa quello tipografico */
  function testo(s) {
    return String(s).replace(/'/g, "’");
  }

  /* contenuto: una stringa, un elemento, o un elenco di stringhe ed elementi */
  function el(tag, classe, contenuto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (contenuto == null) return e;
    (Array.isArray(contenuto) ? contenuto : [contenuto]).forEach(function (c) {
      if (c) e.append(typeof c === "string" ? testo(c) : c);
    });
    return e;
  }

  function link(classe, href, contenuto) {
    const a = el("a", classe, contenuto);
    a.href = href;
    return a;
  }

  function immagine(file, alt, larghezza, altezza) {
    const i = el("img");
    i.alt = alt ? testo(alt) : "";
    if (larghezza) i.width = larghezza;
    if (altezza) i.height = altezza;
    i.loading = "lazy";
    i.src = file;
    return i;
  }

  /* Uno o più paragrafi */
  function paragrafi(t) {
    return (Array.isArray(t) ? t : [t]).filter(Boolean).map(function (p) { return el("p", null, p); });
  }

  /* Un paragrafo lungo, diviso a fine frase in parti simili: le parole restano le stesse */
  function dividi(t, quante) {
    const frasi = String(t).replace(/([.!?]) (?=[A-ZÈ])/g, "$1\n").split("\n");
    const parti = [""];
    frasi.forEach(function (f) {
      const ultima = parti.length - 1;
      if (parti[ultima].length > t.length / quante * 0.8 && parti.length < quante) parti.push(f);
      else parti[ultima] = (parti[ultima] + " " + f).trim();
    });
    return parti;
  }

  /* Un capitolo: il titolo a sinistra, il contenuto a destra.
     testo → il paragrafo sotto il titolo; classe → banda, linea, intero, scura */
  function capitolo(titolo, contenuto, opzioni) {
    const o = opzioni || {};
    const testa = titolo ? el("div", "cap-testa", [el("h2", null, titolo)].concat(paragrafi(o.testo))) : null;
    return el("section", ("cap " + (o.classe || "")).trim(),
      el("div", "dentro", [testa, el("div", "cap-corpo", contenuto)]));
  }

  function scritto(parti) {
    return el("div", "testo", paragrafi(parti));
  }

  /* [{ titolo, testo }] → un titolo e una frase, su due colonne */
  function punti(voci) {
    return el("ul", "punti", voci.map(function (v) {
      return el("li", null, [el("h3", null, v.titolo)].concat(paragrafi(v.testo)));
    }));
  }

  /* [{ titolo, testo }] → passi numerati: solo dove l'ordine conta */
  function passi(voci) {
    return el("ol", "passi", voci.map(function (v) {
      return el("li", null, el("div", null, [el("h3", null, v.titolo)].concat(paragrafi(v.testo))));
    }));
  }

  function lista(voci) {
    return el("ul", "voce-lista", voci.map(function (v) { return el("li", null, v); }));
  }

  /* [{ valore, testo, fonte }] → una fila di numeri */
  function cifre(voci) {
    const colonne = { 2: " due", 3: " tre" }[voci.length] || "";
    const lunghe = voci.some(function (v) { return v.valore.length > 12; }) ? " lunghe" : "";
    return el("dl", "cifre" + colonne + lunghe, voci.map(function (v) {
      return el("div", null, [
        el("dt", null, v.valore),
        el("dd", null, [v.testo, v.fonte ? el("small", null, "Fonte: " + v.fonte) : null])
      ]);
    }));
  }

  /* [[nome, valore], ...] → righe a colore alternato */
  function righe(voci) {
    return el("dl", "righe", voci.map(function (v) {
      return el("div", null, [el("dt", null, v[0]), el("dd", null, String(v[1]))]);
    }));
  }

  /* Le tappe di un percorso, unite da un cavo; quella col nome dato è in evidenza */
  function flusso(tappe, evidenza, nome) {
    const ol = el("ol", "flusso", tappe.map(function (t) {
      return el("li", t === evidenza ? "qui" : null, t);
    }));
    ol.setAttribute("aria-label", nome);
    return ol;
  }

  /* { colonne: [prima, dopo], righe: [[tema, prima, dopo], ...] } */
  function confronto(c) {
    function cella(tag, scope, contenuto) {
      const e = el(tag, null, contenuto);
      if (scope) e.scope = scope;
      return e;
    }
    const intestazione = el("tr", null, [cella("th", "col", el("span", "solo-lettori", "Che cosa"))].concat(
      c.colonne.map(function (nome) { return cella("th", "col", nome); })));
    const corpo = c.righe.map(function (r) {
      const celle = [r[1], r[2]].map(function (t, i) {
        const td = el("td", i === 0 ? "prima" : null, t);
        td.dataset.modo = testo(c.colonne[i]);
        return td;
      });
      return el("tr", null, [cella("th", "row", r[0])].concat(celle));
    });
    return el("table", "modi", [el("thead", null, intestazione), el("tbody", null, corpo)]);
  }

  /* [{ domanda, risposta }] → si aprono sul posto */
  function domande(voci) {
    return el("div", "domande", voci.map(function (v) {
      return el("details", null, [el("summary", null, v.domanda), el("p", null, v.risposta)]);
    }));
  }

  /* La testa di una pagina interna: il testo a sinistra, la foto che esce dal bordo destro */
  function soglia(o) {
    const foto = immagine("assets/img/foto/" + o.foto + ".webp", "", 1400, 934);
    foto.loading = "eager";
    foto.fetchPriority = "high";
    return el("div", "soglia", [
      el("div", "soglia-testo", [
        link("ritorno", o.ritorno[0], o.ritorno[1]),
        el("h1", null, o.titolo),
        el("p", null, o.testo),
        el("div", "gesti", o.gesti)
      ]),
      foto
    ]);
  }

  function scrivici(oggetto, etichetta) {
    return link("btn btn-blu", "mailto:fausto@fr-busato.it?subject=" + encodeURIComponent(oggetto), etichetta);
  }

  /* L'indirizzo chiede qualcosa che non c'è: la pagina lo dice, dà l'uscita e resta
     fuori dai motori di ricerca */
  function nonTrovato(titolo, spiegazione, uscita) {
    const nr = document.createElement("meta");
    nr.name = "robots";
    nr.content = "noindex";
    document.head.appendChild(nr);
    return el("div", "piana dentro", [
      el("h1", null, titolo),
      el("p", null, spiegazione),
      el("div", "gesti", link("btn btn-blu", uscita[0], uscita[1]))
    ]);
  }

  /* Per i motori di ricerca. L'indirizzo canonico nasce solo qui, perché l'id lo conosce
     solo lo script: servizio.html e progetto.html non devono averne uno loro, Google
     vuole che sia l'unico della pagina */
  function perIMotori(titolo, descrizione, indirizzo) {
    document.title = titolo;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", descrizione);
    const canonico = document.createElement("link");
    canonico.rel = "canonical";
    canonico.href = "https://www.fr-busato.it/" + indirizzo;
    document.head.appendChild(canonico);
  }

  return {
    testo: testo, el: el, link: link, immagine: immagine, dividi: dividi, capitolo: capitolo,
    scritto: scritto, punti: punti, passi: passi, lista: lista, cifre: cifre, righe: righe,
    flusso: flusso, confronto: confronto, domande: domande, soglia: soglia, scrivici: scrivici,
    nonTrovato: nonTrovato, perIMotori: perIMotori
  };
})();
