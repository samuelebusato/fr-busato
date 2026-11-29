// L'edificio del sito, in assonometria isometrica: le fondamenta, tre piani e il tetto. È un SVG
// scritto DENTRO index.html, fra i segnaposto <!-- disegno:edificio --> e <!-- /disegno:edificio -->,
// perché il CSS e sito.js lo devono animare (un SVG in <img> non si raggiunge). Accanto scrive, in
// un <script type="application/json">, dove sta ogni piano: sito.js ci punta la «camera».
// È uno strumento d'autore, come brochure/genera.py: il sito non ha una build e funziona senza
// lanciarlo. Lo si lancia quando il disegno cambia:
//     node strumenti/disegni.mjs
// I piani, dall'alto (Samuele, 2026-11-28): 1 chi siamo e gli anni d'esperienza; 2 le certificazioni
// e i partner; 3 i servizi; le fondamenta, la consulenza. Più avanti un piano per i clienti e i casi.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const C = Math.cos(Math.PI / 6), S = 0.5;
const r1 = (v) => Math.round(v * 10) / 10;
const SCALA = 40;

// Le misure, in metri immaginari: la pianta, la soletta, l'altezza delle pareti.
const W = 8, D = 5.4, T = 0.22, H = 1.25, PIANO = H + T;

class Tavola {
  constructor() { this.minX = Infinity; this.minY = Infinity; this.maxX = -Infinity; this.maxY = -Infinity; }
  p([x, y, z]) {
    const px = (x - y) * C * SCALA, py = (x + y) * S * SCALA - z * SCALA;
    this.allarga(px, py);
    return [r1(px), r1(py)];
  }
  allarga(px, py) {
    this.minX = Math.min(this.minX, px); this.maxX = Math.max(this.maxX, px);
    this.minY = Math.min(this.minY, py); this.maxY = Math.max(this.maxY, py);
  }
  d(punti, chiuso) { return 'M' + punti.map((q) => this.p(q).join(',')).join(' L') + (chiuso ? ' Z' : ''); }
  faccia(punti, classe) { return `<path class="linea ${classe}" d="${this.d(punti, true)}"/>`; }
  tratto(punti, classe = 'dettaglio') { return `<path class="linea ${classe}" d="${this.d(punti, false)}"/>`; }
  scatola([x, y, z], [w, d, h], classe = 'oggetto') {
    return this.faccia([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], `f-sx ${classe}`)
      + this.faccia([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], `f-dx ${classe}`)
      + this.faccia([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], `f-alto ${classe}`);
  }
  // Righe orizzontali sulla faccia sinistra (+y): cassetti, unità di un armadio, ripiani.
  righe([x, y, z], [w, d, h], quante, margine = 0.08) {
    let s = '';
    for (let i = 1; i <= quante; i++) {
      const zz = z + (h * i) / (quante + 1);
      s += this.tratto([[x + w * margine, y + d, zz], [x + w * (1 - margine), y + d, zz]]);
    }
    return s;
  }
  // Righe verticali sulla faccia sinistra: i dorsi dei raccoglitori.
  dorsi([x, y, z], [w, d, h], quanti) {
    let s = '';
    for (let i = 1; i <= quanti; i++) { const xx = x + (w * i) / (quanti + 1); s += this.tratto([[xx, y + d, z + 0.06], [xx, y + d, z + h - 0.06]]); }
    return s;
  }
  // Righe orizzontali sulla faccia destra (+x): i ripiani di uno scaffale contro la parete.
  ripiani([x, y, z], [w, d, h], quanti) {
    let s = '';
    for (let i = 1; i <= quanti; i++) { const zz = z + (h * i) / (quanti + 1); s += this.tratto([[x + w, y + 0.06, zz], [x + w, y + d - 0.06, zz]]); }
    return s;
  }
  cerchio(cx, y, cz, r, classe = 'dettaglio') {
    const punti = [];
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; punti.push([cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]); }
    return this.faccia(punti, classe);
  }
  // Un rettangolo sulla parete di fondo (il piano y costante): uno schermo, una cornice.
  pannello(x0, x1, y, z0, z1, classe) { return this.faccia([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], classe); }
  // Un led: un punto acceso, che sito.css fa lampeggiare con un ritardo suo.
  led(q, ritardo) { const [x, y] = this.p(q); return `<circle class="led" cx="${x}" cy="${y}" r="2.2" style="--r: ${ritardo}s"/>`; }
  // Un cavo, e sopra il suo traffico: i pacchetti che corrono.
  cavo(punti) { return this.tratto(punti, 'cavo') + `<path class="pacchetti" d="${this.d(punti, false)}"/>`; }
}

// --- La struttura di ogni piano -------------------------------------------------------

function struttura(t, z0) {
  return t.scatola([0, 0, z0 - T], [W, D, T], 'soletta')
    + t.scatola([0, 0, z0], [0.12, D, H], 'parete')
    + t.scatola([0.12, 0, z0], [W - 0.12, 0.12, H], 'parete');
}
const Y_PARETE = 0.125;
const scrivania = (t, x, y, z0, w = 1.6) => t.scatola([x, y, z0], [w, 0.75, 0.42]);
function monitor(t, x, y, z) {
  return t.scatola([x, y, z], [0.7, 0.05, 0.42]) + t.faccia([[x + 0.05, y + 0.051, z + 0.06], [x + 0.65, y + 0.051, z + 0.06], [x + 0.65, y + 0.051, z + 0.38], [x + 0.05, y + 0.051, z + 0.38]], 'schermo');
}

// Ogni piano: il disegno, i punti dei richiami e le loro voci (titolo, e sotto una riga breve).
const PIANI = {
  fondamenta(t) {
    let s = '';
    for (const [x, y] of [[0.3, 0.3], [W - 1.0, 0.3], [0.3, D - 1.0], [W - 1.0, D - 1.0]]) s += t.scatola([x, y, -1.05], [0.7, 0.7, 0.6], 'soletta');
    s += t.scatola([0, 0, -0.45], [W, D, 0.45], 'soletta');
    // Il percorso: quattro pietre, dall'analisi all'assistenza, unite dal tracciato.
    const pietre = [[0.9, 0.9], [2.7, 1.7], [4.5, 2.5], [6.3, 3.3]];
    s += t.tratto(pietre.map(([x, y]) => [x + 0.55, y + 0.55, 0.01]), 'cavo');
    pietre.forEach(([x, y]) => { s += t.scatola([x, y, 0], [1.1, 1.1, 0.1], 'pietra'); });
    return {
      disegno: s,
      richiami: pietre.map(([x, y]) => [x + 0.55, y + 0.55, 0.1]),
      voci: [['Analisi', 'come lavora la tua azienda'], ['Progetto', 'che cosa faremmo, e quanto costa'], ['Fornitura o sviluppo', 'sistemi, sicurezza, software'], ['Assistenza', 'chi l\'ha fatto lo segue']],
    };
  },
  servizi(t, z0) {
    let s = struttura(t, z0);
    s += t.pannello(2.2, 4.6, Y_PARETE, z0 + 0.35, z0 + 1.05, 'schermo-parete');
    for (let i = 0; i < 6; i++) {
      const x = 2.4 + i * 0.36, alto = [0.22, 0.38, 0.3, 0.48, 0.4, 0.56][i];
      s += t.tratto([[x, Y_PARETE, z0 + 0.42], [x, Y_PARETE, z0 + 0.42 + alto]], 'barra');
    }
    s += t.cavo([[1.35, 1.8, z0 + 0.01], [1.35, 4.4, z0 + 0.01], [6.3, 4.4, z0 + 0.01], [6.3, 4.0, z0 + 0.01]]);
    s += t.cavo([[3.2, 4.4, z0 + 0.01], [3.2, 3.65, z0 + 0.01]]);
    s += t.scatola([0.9, 0.9, z0], [0.9, 0.9, 1.15]) + t.righe([0.9, 0.9, z0], [0.9, 0.9, 1.15], 7);
    for (let i = 0; i < 5; i++) s += t.led([1.02, 1.8, z0 + 0.2 + i * 0.18], (i * 0.37) % 1.3);
    s += scrivania(t, 2.4, 2.9, z0) + monitor(t, 2.85, 3.05, z0 + 0.42);
    s += t.scatola([5.6, 1.0, z0], [1.3, 1.1, 1.0]) + t.cerchio(6.25, 2.1, z0 + 0.52, 0.24) + t.cerchio(6.25, 2.1, z0 + 0.52, 0.09);
    s += t.scatola([5.7, 3.3, z0], [1.3, 0.7, 0.28]);
    for (let i = 0; i < 4; i++) s += t.led([5.85 + i * 0.22, 4.0, z0 + 0.17], 0.2 + i * 0.41);
    return {
      disegno: s,
      richiami: [[1.35, 1.35, z0 + 1.15], [6.25, 1.55, z0 + 1.0], [3.4, Y_PARETE, z0 + 1.05]],
      voci: [['Sistemi', 'postazioni · server · rete'], ['Sicurezza', 'backup · firewall · privacy'], ['Software', 'gestionale · su misura']],
    };
  },
  partner(t, z0) {
    let s = struttura(t, z0);
    // Le cinque certificazioni appese alla parete di fondo, ognuna col suo sigillo.
    for (let i = 0; i < 5; i++) {
      const x = 2.0 + i * 1.15;
      s += t.pannello(x, x + 0.85, Y_PARETE, z0 + 0.42, z0 + 1.02, 'cornice');
      s += t.cerchio(x + 0.62, Y_PARETE + 0.002, z0 + 0.56, 0.08, 'sigillo');
      s += t.tratto([[x + 0.12, Y_PARETE, z0 + 0.88], [x + 0.6, Y_PARETE, z0 + 0.88]]);
      s += t.tratto([[x + 0.12, Y_PARETE, z0 + 0.78], [x + 0.5, Y_PARETE, z0 + 0.78]]);
    }
    // Lo scaffale coi prodotti dei partner, contro la parete di sinistra.
    s += t.scatola([0.13, 1.0, z0], [0.55, 2.8, 1.12]) + t.ripiani([0.13, 1.0, z0], [0.55, 2.8, 1.12], 3);
    s += t.scatola([3.0, 2.8, z0], [1.0, 0.8, 0.5]) + t.scatola([3.1, 2.9, z0 + 0.5], [0.8, 0.6, 0.38]) + t.scatola([4.2, 3.0, z0], [0.7, 0.6, 0.42]);
    // I raccoglitori della formazione.
    s += t.scatola([5.8, 2.7, z0], [1.4, 0.5, 0.9]) + t.dorsi([5.8, 2.7, z0], [1.4, 0.5, 0.9], 7);
    return {
      disegno: s,
      richiami: [[0.4, 2.4, z0 + 1.12], [4.3, Y_PARETE, z0 + 1.02], [6.5, 2.95, z0 + 0.9]],
      voci: [['6 partner di canale', 'Microsoft, Adobe, Acronis e altri tre'], ['5 certificazioni', 'verificabili nei registri degli enti'], ['La formazione', 'privacy e direttiva NIS2']],
    };
  },
  chisiamo(t, z0) {
    let s = struttura(t, z0);
    // La targa sulla parete: dal 2000.
    s += t.pannello(1.0, 2.6, Y_PARETE, z0 + 0.42, z0 + 1.02, 'targa');
    s += t.tratto([[1.2, Y_PARETE, z0 + 0.82], [2.4, Y_PARETE, z0 + 0.82]], 'barra') + t.tratto([[1.2, Y_PARETE, z0 + 0.64], [2.0, Y_PARETE, z0 + 0.64]]);
    // Il tavolo delle riunioni, con le sedie.
    for (const [x, y] of [[1.35, 2.15], [2.45, 2.15], [1.35, 3.65], [2.45, 3.65]]) s += t.scatola([x, y, z0], [0.38, 0.38, 0.26]);
    s += t.scatola([1.1, 2.55, z0], [2.0, 1.05, 0.4]);
    // Le due postazioni: chi segue i sistemi, chi segue il software.
    s += scrivania(t, 4.4, 0.9, z0) + monitor(t, 4.85, 1.05, z0 + 0.42) + t.scatola([5.0, 1.8, z0], [0.38, 0.38, 0.28]);
    s += scrivania(t, 6.2, 2.5, z0, 1.5) + monitor(t, 6.6, 2.65, z0 + 0.42) + t.scatola([6.75, 3.4, z0], [0.38, 0.38, 0.28]);
    return {
      disegno: s,
      richiami: [[1.8, Y_PARETE, z0 + 1.02], [5.2, 1.07, z0 + 0.84], [6.95, 2.67, z0 + 0.84], [2.1, 3.05, z0 + 0.4]],
      voci: [['Dal 2000 a Novellara (RE)', 'impresa di famiglia'], ['Fausto Busato', 'consulenza e sistemi, dal 1996'], ['Samuele Busato', 'sviluppo del software'], ['Reggio Emilia e Modena', 'le aziende del territorio']],
    };
  },
  tetto(t, z0) {
    let s = t.scatola([0, 0, z0], [W, D, 0.2], 'soletta') + t.scatola([1.4, 1.5, z0 + 0.2], [1.6, 0.9, 0.12]) + t.scatola([1.4, 3.1, z0 + 0.2], [1.6, 0.9, 0.12]);
    // L'antenna, con le onde che partono: la rete arriva fin qui.
    s += t.scatola([6.4, 1.0, z0 + 0.2], [0.14, 0.14, 1.3]) + t.cerchio(6.47, 1.15, z0 + 1.35, 0.34, 'parabola');
    const [ax, ay] = t.p([6.47, 1.07, z0 + 1.55]);
    for (const [r, k] of [[14, 0], [24, 1], [34, 2]]) {
      s += `<path class="onda" style="--k: ${k}" d="M${r1(ax - r * 0.7)},${r1(ay - r * 0.7)} A${r},${r} 0 0 1 ${r1(ax + r * 0.7)},${r1(ay - r * 0.7)}"/>`;
    }
    return { disegno: s, richiami: [], voci: [] };
  },
};

// --- L'edificio: i piani impilati, coi richiami di ciascuno -----------------------------

const QUOTE = { fondamenta: 0, servizi: T, partner: T + PIANO, chisiamo: T + 2 * PIANO, tetto: T + 2 * PIANO + H };
// Dal basso, nell'ordine in cui si disegnano (i piani di sopra coprono quelli di sotto).
const ORDINE = [
  { id: 'fondamenta', href: '#consulenza', nome: 'Le fondamenta: la consulenza' },
  { id: 'servizi', href: '#servizi', nome: 'Piano 3: i servizi' },
  { id: 'partner', href: '#partner', nome: 'Piano 2: partner e certificazioni' },
  { id: 'chisiamo', href: '#chi-siamo', nome: 'Piano 1: chi siamo' },
  { id: 'tetto' },
];

function edificio() {
  const tutto = new Tavola();
  const dati = [];
  let svg = '';
  for (const p of ORDINE) {
    const t = new Tavola();
    const z0 = QUOTE[p.id];
    const { disegno, richiami, voci } = PIANI[p.id](t, z0);
    // I richiami: dal punto a una colonna a destra del piano, in ordine verticale, senza sovrapporsi.
    const xCol = r1(t.maxX + 42);
    const ordinati = richiami.map((q, i) => ({ q: t.p(q), i })).sort((a, b) => a.q[1] - b.q[1]);
    // L'etichetta (palloncino, titolo, riga) sta in un gruppo a parte: sito.js la tiene della stessa
    // misura sullo schermo qualunque sia lo zoom, scalandola attorno al centro del palloncino
    // (data-cx, data-cy). Il richiamo arriva al centro: il palloncino, pieno, ne copre la fine.
    let prec = -Infinity, etichette = '';
    ordinati.forEach((o, n) => {
      const y = r1(Math.max(o.q[1], prec + 48));
      prec = y;
      const [titolo, riga] = voci[o.i];
      etichette += `<g class="voce" style="--n: ${n}"><path class="richiamo" d="M${o.q[0]},${o.q[1]} L${r1(xCol - 30)},${y} L${xCol},${y}"/>`
        + `<circle class="punto" cx="${o.q[0]}" cy="${o.q[1]}" r="2.6"/>`
        + `<g class="etichetta" data-cx="${xCol}" data-cy="${y}">`
        + `<circle class="palla" cx="${xCol}" cy="${y}" r="12"/><text class="palla-n" x="${xCol}" y="${r1(y + 3.8)}" text-anchor="middle">${n + 1}</text>`
        + `<text class="voce-titolo" x="${r1(xCol + 20)}" y="${r1(y + 1.5)}">${titolo}</text>`
        + `<text class="voce-riga" x="${r1(xCol + 20)}" y="${r1(y + 17)}">${riga}</text></g></g>`;
      t.allarga(xCol + 20 + Math.max(titolo.length * 7.5, riga.length * 6.3), y + 20);
    });
    const centro = t.p([W / 2, D / 2, z0 + (p.id === 'fondamenta' ? -0.2 : H / 2)]);
    tutto.allarga(t.minX, t.minY); tutto.allarga(t.maxX, t.maxY);
    dati.push({ id: p.id, href: p.href ?? null, centro, box: [r1(t.minX), r1(t.minY), r1(t.maxX), r1(t.maxY)] });
    const corpo = `<g class="piano-corpo">${disegno}</g>`;
    svg += p.href
      ? `<a class="piano" href="${p.href}" data-piano="${p.id}" aria-label="${p.nome}">${corpo}<g class="piano-voci">${etichette}</g></a>`
      : `<g class="piano" data-piano="${p.id}" aria-hidden="true">${corpo}</g>`;
  }
  const vb = [r1(tutto.minX - 20), r1(tutto.minY - 20), r1(tutto.maxX - tutto.minX + 40), r1(tutto.maxY - tutto.minY + 40)];
  const json = JSON.stringify({ scala: SCALA, box: [r1(tutto.minX), r1(tutto.minY), r1(tutto.maxX), r1(tutto.maxY)], piani: dati });
  return `<svg class="edificio" viewBox="${vb.join(' ')}" data-viewbox="${vb.join(' ')}" role="img" aria-labelledby="edificio-titolo">`
    + `<title id="edificio-titolo">L'edificio di F.R. Busato: le fondamenta della consulenza, i servizi, i partner e le certificazioni, chi siamo</title>`
    + `<g class="mondo">${svg}</g></svg>\n<script type="application/json" id="edificio-dati">${json}</script>`;
}

const file = path.join(RADICE, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const re = /(<!-- disegno:edificio -->)[\s\S]*?(<!-- \/disegno:edificio -->)/;
if (!re.test(html)) throw new Error('index.html: manca il segnaposto <!-- disegno:edificio -->');
html = html.replace(re, `$1\n${edificio()}\n$2`);
fs.writeFileSync(file, html);
console.log('edificio scritto in index.html');
