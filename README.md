# F.R. di Busato Fausto — sito web

Sito statico (HTML + CSS + JavaScript, senza framework né passaggi di build) di
**F.R. di Busato Fausto** — l'informatica al tuo servizio. In esercizio su
**https://www.fr-busato.it**.

Tema chiaro con accento blu, sfondo animato a costellazione di nodi, terminale animato
nella hero, comparse allo scroll. Pagine di servizio e di progetto generate da file di dati.
Completamente responsive; le animazioni si disattivano per chi ha attivo
`prefers-reduced-motion`.

## Struttura

```
├── index.html               → home
├── sviluppo-software.html   → griglia dei progetti con filtri per anno, e «Il metodo»
├── progetto.html            → dettaglio di un progetto (dinamica, ?id=...)
├── servizio.html            → pagina di un servizio (dinamica, ?id=...)
├── blog.html                → annunci e novità
├── cyberse.html             → la scheda di Cyberse
├── frgest.html              → la scheda di frGest
├── privacy.html             → informativa privacy (GDPR)
├── cookie-policy.html       → cookie policy (Linee guida Garante)
├── 404.html                 → pagina non trovata (la restituisce CloudFront, col codice 404)
├── robots.txt, sitemap.xml
├── assets/
│   ├── css/style.css        → tutti gli stili, compresi i @font-face
│   ├── fonts/               → Sora, Instrument Sans, JetBrains Mono (woff2 + OFL.txt)
│   ├── data/
│   │   ├── annunci.json     → ★ annunci del blog
│   │   └── recensioni.json  → ★ recensioni pubblicate
│   ├── js/
│   │   ├── progetti.js      → ★ dati dei progetti
│   │   ├── servizi-dati.js  → ★ dati dei servizi e delle certificazioni
│   │   ├── main.js          → sfondo, animazioni, menu, avviso cookie (tutte le pagine)
│   │   ├── portfolio.js     → griglia progetti, filtri, progetti in evidenza in home
│   │   ├── progetto.js      → pagina di dettaglio progetto
│   │   ├── motivi.js        → decorazioni animate, una per progetto
│   │   ├── metodo.js        → la linea del percorso che si accende in «Il metodo»
│   │   ├── servizio.js      → pagina servizio
│   │   ├── certificazioni.js→ sezione certificazioni
│   │   ├── blog.js          → annunci (home e blog)
│   │   └── recensioni.js    → recensioni e modulo "lascia una recensione"
│   └── img/
│       └── progetti/image_<id>/ → immagini delle pagine progetto
├── brochure/                → brochure aziendale in PDF: brochure.html, genera.py, il PDF (non si pubblica)
├── REVISIONI.md             → cronologia delle modifiche (non si pubblica)
├── docs/deploy-aws.md       → come è configurato il rilascio su AWS
├── docs/cloudfront-intestazioni.js → la funzione che aggiunge le intestazioni di sicurezza
└── .github/workflows/deploy.yml
```

I file segnati con ★ sono quelli da modificare per cambiare i contenuti: il resto si
aggiorna da solo.

## Come si aggiornano i contenuti

| Cosa | Dove | Note |
|---|---|---|
| Progetti | `assets/js/progetti.js`, array `PROGETTI` | I campi sono descritti in testa al file. I **primi 3** dell'array compaiono anche in home. |
| Il metodo | `sviluppo-software.html`, sezione `#metodo` | Testo fisso nella pagina, dopo la griglia. Le regole sui testi sono nel commento in testa alla sezione: discorsivo, onesto sull'intelligenza artificiale (la usiamo, e lo si dice), nessuna promessa che il lavoro non mantenga. |
| Immagini di un progetto | `assets/img/progetti/image_<id>/` | Il file va nella cartella **e** il suo percorso va scritto nel campo `immagini` del progetto, in `assets/js/progetti.js`: la voce N accompagna la riga N della pagina. Un'immagine non scritta lì non compare. |
| Servizi | `assets/js/servizi-dati.js`, array `SERVIZI` | Un servizio nuovo va aggiunto anche a `sitemap.xml`. Il campo opzionale `azioni` sostituisce i pulsanti in testa alla pagina. Titolo («… a Reggio Emilia»), descrizione e indirizzo canonico li mette `servizio.js`, e lo stesso fa `progetto.js` per i progetti: per questo `servizio.html` e `progetto.html` **non devono avere** un `rel="canonical"` loro. |
| Indirizzo e telefono | Piè di pagina di **ogni** pagina, card «Dove siamo» e «Scrivici o chiamaci» nei Contatti di `index.html`, dati strutturati (JSON-LD) in testa a `index.html` | Devono dire **esattamente** ciò che dice la scheda Google dell'azienda (Via Marzabotto senza civico, 42017 Novellara, 329 158 6865): per la ricerca locale conta che coincidano. Se cambia uno, si cambiano tutti. |
| Cyberse | `cyberse.html` (la scheda, dalla presentazione ai clienti) + riquadro `.richiamo` nella sezione Servizi di `index.html` + card in `progetti.js` (prima voce, «Disponibile per MSP», campo `pagina` verso la scheda) | Le regole sui testi sono in testa a `cyberse.html`. Le schermate in `assets/img/cyberse/` vengono solo dall'ambiente dimostrativo. `progetto.html?id=cyberse` e `servizio.html?id=cyberse` rimandano alla scheda. Il bottone «Accedi a MSP» nel menu di ogni pagina, dopo «Contatti» e con lo stesso stile, porta a `https://msp.fr-busato.it/accesso`. |
| frGest | `frgest.html` (la scheda, stessi blocchi `.cy-*` di Cyberse) + riquadro `.richiamo-frgest` nella sezione Servizi di `index.html` + card in `progetti.js` (campo `pagina`). Il segno è `assets/img/frgest.svg`, copia di quello del programma. Le regole sui testi sono nel commento in testa alla pagina. |
| Menu «Prodotti» | La voce `.nav-gruppo` nel menu di **ogni** pagina, a fianco di «Servizi» | Porta a `#prodotti` nella home (il riquadro di Cyberse), il sottomenu alle schede. Una voce in più può schiacciare il marchio: si rimisura la barra, come dice il commento in `style.css`. |
| Pagina non trovata | `404.html`. CloudFront la restituisce, col codice 404, per ogni indirizzo che non esiste (scheda «Error pages» della distribuzione, `docs/deploy-aws.md`) | **Tutti i percorsi partono da `/`**, perché la pagina compare a qualunque indirizzo, anche annidato come `/servizi/reti-sicure`: con un percorso relativo il CSS non si caricherebbe. Ha il menu e il piè di pagina delle altre pagine, e quando cambiano si cambiano anche qui. Ha `noindex`: niente canonico e niente `sitemap.xml`. |
| Certificazioni | `assets/js/servizi-dati.js`, array `CERTIFICAZIONI` | Con l'array vuoto la sezione resta nascosta. |
| Annunci del blog | `assets/data/annunci.json` | I campi sono descritti in testa a `blog.js`. |
| Recensioni | `assets/data/recensioni.json` | Si pubblicano solo quelle approvate. Il modulo sul sito non salva nulla: apre un'email precompilata verso fausto@fr-busato.it. |

Esempio di progetto:

```js
{
  id: "nome-progetto",            // nell'URL: progetto.html?id=nome-progetto
  nome: "Nome Progetto",
  anno: 2026,                     // compare da solo nel filtro per anno
  categoria: "Gestionale",
  colore: "#4d8dff",              // colore della card e accento della pagina di dettaglio
  dimensione: "md",               // "xl" | "lg" | "md" (dimensione nella griglia)
  breve: "Descrizione breve mostrata sulla card.",
  contesto: "Paragrafo 'Il contesto'.",
  soluzione: "Paragrafo 'La soluzione'.",
  funzionalita: ["Funzione 1", "Funzione 2"],
  tecnologie: ["VB.NET", "SQL"],
  immagini: []                    // percorsi delle immagini, una per riga della pagina di dettaglio
}
```

L'anteprima sulla card è, in quest'ordine: il motivo animato del progetto (se `motivi.js`
ne ha uno per quell'`id`), altrimenti la prima voce di `immagini`, altrimenti un
segnaposto.

## Vedere il sito in locale

Annunci e recensioni si caricano con `fetch` dai file JSON, che il browser non permette
aprendo le pagine direttamente dal disco (`file://`). Serve un piccolo server locale
dalla cartella del progetto:

```bash
py -m http.server 8765
```

e poi http://localhost:8765.

## Pubblicazione

Ogni **push su `main`** pubblica da solo: il workflow
`.github/workflows/deploy.yml` copia i file sul bucket S3 e svuota la cache di
CloudFront. L'autenticazione verso AWS usa OIDC, quindi su GitHub non ci sono chiavi.
Configurazione completa in [`docs/deploy-aws.md`](docs/deploy-aws.md).

Che il workflow sia verde vuol dire che i file sono stati caricati: la modifica si
conferma aprendo **www.fr-busato.it** e controllando che ci sia.

Non vanno sul sito `.git/`, `.github/`, `docs/`, `brochure/`, `README.md` e `REVISIONI.md`.
L'elenco è uno solo, la variabile `FUORI` del passo di sync in `deploy.yml`: il sync non li
carica, e subito dopo il deploy li toglie dal bucket se ci sono (le esclusioni da sole non
cancellano ciò che era già online). Un file da tenere fuori si aggiunge lì. Ogni modifica si
scrive anche in `REVISIONI.md`, nello stesso commit.

## La brochure

`brochure/F.R. di Busato Fausto - Brochure aziendale.pdf`, 8 pagine A4, si distribuisce a
mano. Si cambia `brochure/brochure.html` (i testi seguono le regole del sito, elencate nel
commento in testa) e si rigenera con `py -I brochure/genera.py`, che la stampa con Chrome;
`--anteprime <cartella>` scrive anche una PNG per pagina, da controllare prima del commit.
Quando cambia un testo del sito (servizi, Cyberse, frGest, certificazioni, partner), va
riletta anche la brochure.

Sulla repo è ancora attivo anche **GitHub Pages**, che pubblica una seconda copia su
`https://samuelebusato.github.io/fr-busato/`. Il sito ufficiale è quello su
www.fr-busato.it.

## Conformità

- **Nessuna risorsa di terze parti.** Caratteri, immagini e script sono serviti dal sito
  stesso. I caratteri stanno in `assets/fonts/`: sono gli stessi file variabili di Google
  Fonts, divisi in latin e latin-ext, con licenza SIL OFL 1.1 (`assets/fonts/OFL.txt`).
  Chi aggiunge una risorsa esterna (font, mappa, video, script di analisi) deve
  aggiornare privacy e cookie policy.
- **Il sito lo fa rispettare.** Dal 2026-12-28 `Content-Security-Policy` dice al browser di non
  caricare risorse da altri siti, `<script>` scritti dentro le pagine e immagini `data:`, anche nel
  CSS. In locale la regola non c'è, quindi lì funziona tutto e online no: si usano file del sito,
  oppure si cambia prima la regola ([`docs/deploy-aws.md`](docs/deploy-aws.md), §5). I collegamenti
  verso altri siti non sono toccati.
- **Cookie**: il sito non usa cookie di profilazione né strumenti di analisi. L'unico
  elemento tecnico è la voce di local storage `frb-avviso-cookie`, che ricorda la
  chiusura del banner e non richiede consenso (Linee guida del Garante del 10/06/2021).
- **Privacy policy** ai sensi degli artt. 13-14 GDPR e del D.Lgs. 196/2003 (come modificato
  dal D.Lgs. 101/2018). A ogni modifica di `privacy.html` o `cookie-policy.html` va
  aggiornata la riga "Ultimo aggiornamento".
- **Footer** con ragione sociale, sede e P.IVA su ogni pagina (art. 35 D.P.R. 633/72 e
  art. 2250 c.c.).
- **Accessibilità**: HTML semantico, skip-link, focus visibile, `aria-label`, contrasti
  adeguati, supporto a `prefers-reduced-motion`.
