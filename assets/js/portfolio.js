/* ============================================================
   Gli elenchi dei progetti, dai dati di progetti.js:
   - #progetti-breve  (home): nome, una frase, anno;
   - #progetti-elenco (sviluppo-software.html): con la descrizione
     intera e il filtro per anno. Gli anni sono quelli dei dati.
   ============================================================ */
(function () {
  "use strict";

  if (typeof PROGETTI === "undefined") return;
  const P = PEZZI;

  function collegamento(p) {
    return P.link(null, p.pagina || "progetto.html?id=" + p.id, p.nome);
  }

  const breve = document.getElementById("progetti-breve");
  if (breve) {
    breve.append.apply(breve, PROGETTI.map(function (p) {
      return P.el("li", null, [collegamento(p), P.el("p", null, p.sintesi), P.el("span", null, String(p.anno))]);
    }));
  }

  const elenco = document.getElementById("progetti-elenco");
  const filtri = document.getElementById("progetti-filtri");
  if (!elenco || !filtri) return;

  const voci = PROGETTI.map(function (p) {
    const li = P.el("li", null, [
      P.el("div", null, [collegamento(p), P.el("small", null, p.categoria)]),
      P.el("p", null, p.breve),
      P.el("span", null, String(p.anno))
    ]);
    elenco.append(li);
    return { li: li, anno: String(p.anno) };
  });

  const anni = voci.map(function (v) { return v.anno; })
    .filter(function (a, i, tutti) { return tutti.indexOf(a) === i; })
    .sort().reverse();

  ["Tutti"].concat(anni).forEach(function (anno, i) {
    const quanti = i === 0 ? voci.length : voci.filter(function (v) { return v.anno === anno; }).length;
    const radio = P.el("input");
    radio.type = "radio";
    radio.name = "anno";
    radio.value = anno;
    radio.checked = i === 0;
    radio.addEventListener("change", function () {
      voci.forEach(function (v) { v.li.hidden = i > 0 && v.anno !== anno; });
    });
    filtri.append(P.el("label", null, [radio, anno + " ", P.el("span", null, String(quanti))]));
  });
})();
