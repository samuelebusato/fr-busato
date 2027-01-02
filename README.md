# F.R. di Busato Fausto — sito web

Sito statico (HTML + CSS + JavaScript, senza framework né passaggi di build) di
**F.R. di Busato Fausto** — l'informatica al tuo servizio. In esercizio su
**https://www.fr-busato.it**.

Fondo chiaro, un carattere solo (Instrument Sans) e un'idea sola: **tante cose bianche e una
blu**. Il blu vuol dire sempre «qui si agisce». Le immagini sono rese in 3D per il sito, tutte
con la stessa luce. Niente si muove da solo: il movimento risponde a un gesto. Pagine di
servizio e di progetto generate da file di dati. Le regole dello stile sono in testa a
`assets/css/style.css`.

## Struttura

```
├── index.html               → home
├── sviluppo-software.html   → elenco dei progetti col filtro per anno, e il metodo
├── progetto.html            → dettaglio di un progetto (dinamica, ?id=...)
├── servizio.html            → pagina di un servizio (dinamica, ?id=...)
├── blog.html                → annunci e novità
├── recensioni.html          → recensioni pubblicate e modulo per lasciarne una
├── cyberse.html             → la scheda di Cyberse
├── frgest.html              → la scheda di frGest
├── privacy.html             → informativa privacy (GDPR)
├── cookie-policy.html       → cookie policy (Linee guida Garante)
├── 404.html                 → pagina non trovata (la restituisce CloudFront, col codice 404)
├── robots.txt, sitemap.xml
├── assets/
│   ├── css/style.css        → tutti gli stili: i colori sono solo nei nomi dichiarati in testa
│   ├── fonts/               → Instrument Sans per il sito; Sora e JetBrains Mono solo per la brochure
│   ├── data/
│   │   ├── annunci.json     → ★ annunci del blog
│   │   └── recensioni.json  → ★ recensioni pubblicate
│   ├── js/
│   │   ├── progetti.js      → ★ dati dei progetti
│   │   ├── servizi-dati.js  → ★ dati dei servizi e delle certificazioni
│   │   ├── main.js          → anno nel piede, menu del telefono, avviso cookie (tutte le pagine)
│   │   ├── pezzi.js         → i blocchi con cui si montano le pagine (capitoli, elenchi, cifre)
│   │   ├── portfolio.js     → elenco dei progetti (home e Sviluppo software) e filtro per anno
│   │   ├── progetto.js      → pagina di un progetto
│   │   ├── servizio.js      → pagina di un servizio
│   │   ├── certificazioni.js→ certificazioni e formazione
│   │   ├── blog.js          → annunci
│   │   └── recensioni.js    → recensioni e modulo
│   └── img/
│       ├── foto/            → le immagini 3D: aperture, servizi, progetti
│       ├── cyberse/, frgest/→ le schermate, solo da ambienti dimostrativi
│       └── progetti/image_<id>/ → immagini vere dei progetti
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
| Progetti | `assets/js/progetti.js`, array `PROGETTI` | I campi sono descritti in testa al file. L'elenco è intero sia in home (con la `sintesi`) sia in Sviluppo software (con `breve`), nell'ordine dell'array. |
| Il metodo | `sviluppo-software.html`, sezione `#metodo` | Testo fisso nella pagina, dopo l'elenco. Le regole sui testi sono nel commento in testa alla sezione: discorsivo, onesto sull'intelligenza artificiale (la usiamo, e lo si dice), nessuna promessa che il lavoro non mantenga. |
| Immagine in testa a un servizio o a un progetto | `assets/img/foto/<foto>.webp`, 1400×934 | Il nome va nel campo `foto` dei dati. I servizi hanno anche `<foto>-piccola.webp`, 640×427, per l'elenco «Gli altri servizi». |
| Immagini vere di un progetto | `assets/img/progetti/image_<id>/` | Il file va nella cartella **e** va scritto nel campo `immagini` del progetto, con testo alternativo e misure: compare dopo «Il contesto». Un'immagine non scritta lì non compare. |
| Servizi | `assets/js/servizi-dati.js`, array `SERVIZI` | I sette servizi hanno i nomi e l'ordine del biglietto da visita. Un servizio nuovo va aggiunto anche alla lastra dei servizi in `index.html` e a `sitemap.xml`. Titolo («… a Reggio Emilia»), descrizione e indirizzo canonico li mette `servizio.js`, e lo stesso fa `progetto.js` per i progetti: per questo `servizio.html` e `progetto.html` **non devono avere** un `rel="canonical"` loro. |
| Indirizzo e telefono | Piede e blocco dei contatti di **ogni** pagina, apertura di `index.html` e di `servizio.js` («Chiama …»), dati strutturati (JSON-LD) in testa a `index.html` | Devono dire **esattamente** ciò che dice la scheda Google dell'azienda (Via Marzabotto senza civico, 42017 Novellara, 329 158 6865): per la ricerca locale conta che coincidano. Se cambia uno, si cambiano tutti. |
| Cyberse | `cyberse.html` (la scheda, dalla presentazione ai clienti) + blocco Cyberse nella sezione `#prodotti` di `index.html` + prima voce di `progetti.js` (campo `pagina` verso la scheda) | Le regole sui testi sono in testa a `cyberse.html`. Le schermate in `assets/img/cyberse/` vengono solo dall'ambiente dimostrativo. `progetto.html?id=cyberse` e `servizio.html?id=cyberse` rimandano alla scheda. «Accedi a MSP», nel menu di ogni pagina, porta a `https://msp.fr-busato.it/accesso`. |
| HeleoX | `heleox.html` (la scheda, più corta delle altre due) + blocco HeleoX nella sezione `#prodotti` di `index.html` + voce in `progetti.js` (campo `pagina`) | Ha un sito suo, `www.heleox.it`: la scheda dice che cos'è e rimanda là. Le regole sui testi sono nel commento in testa alla pagina. Le immagini in `assets/img/heleox/` sono il rapporto d'esempio, coi risultati inventati, e la didascalia lo dice. Quando finisce la beta gratuita si cambia la frase in home e in fondo alla scheda. |
| frGest | `frgest.html` (la scheda, stessi blocchi di Cyberse) + blocco frGest nella sezione `#prodotti` di `index.html` + voce in `progetti.js` (campo `pagina`) | Le regole sui testi sono nel commento in testa alla pagina. Le schermate in `assets/img/frgest/` vengono da aziende dimostrative, che hanno «(demo)» nel nome. |
| Menu e piede | In **ogni** pagina, uguali | Sei voci: Servizi, Prodotti, Progetti, L'azienda, Contatti, Accedi a MSP. Le prime cinque portano alle sezioni della home. Sul telefono il menu è un `<details>` e funziona anche senza script. |
| Pagina non trovata | `404.html`. CloudFront la restituisce, col codice 404, per ogni indirizzo che non esiste (scheda «Error pages» della distribuzione, `docs/deploy-aws.md`) | **Tutti i percorsi partono da `/`**, perché la pagina compare a qualunque indirizzo, anche annidato come `/servizi/reti-sicure`: con un percorso relativo il CSS non si caricherebbe. Ha il menu e il piede delle altre pagine, e quando cambiano si cambiano anche qui. Ha `noindex`: niente canonico e niente `sitemap.xml`. |
| Certificazioni | `assets/js/servizi-dati.js`, array `CERTIFICAZIONI` | Con l'array vuoto la sezione resta nascosta. Una certificazione che riguarda un campo solo porta `solo: "<id del servizio>"`: sta in home e in quella pagina, e in nessun'altra. Il contrassegno ICMQ (`assets/img/cert-icmq-cde-manager.svg`) viene dal vettoriale ufficiale, coi colori e i dati che il regolamento PS DOC 04 chiede: se cambia un dato del certificato si rifà, e se il certificato decade si toglie lo stesso giorno. |
| Annunci del blog | `assets/data/annunci.json` | I campi sono descritti in testa a `blog.js`. |
| Recensioni | `assets/data/recensioni.json` | Si pubblicano solo quelle approvate, in `recensioni.html`: con l'elenco vuoto si vede solo il modulo. Il modulo non salva nulla: apre un'email precompilata verso fausto@fr-busato.it. |

Esempio di progetto:

```js
{
  id: "nome-progetto",            // nell'URL: progetto.html?id=nome-progetto
  nome: "Nome Progetto",
  anno: 2026,                     // compare da solo nel filtro per anno
  categoria: "Gestionale",
  sintesi: "Una frase, per l'elenco della home.",
  breve: "La descrizione dell'elenco completo e della testa della pagina.",
  foto: "nome-progetto",          // assets/img/foto/nome-progetto.webp
  contesto: "Paragrafo 'Il contesto'.",
  soluzione: "Paragrafo 'La soluzione'.",
  funzionalita: ["Funzione 1", "Funzione 2"],
  tecnologie: ["VB.NET", "SQL"]
}
```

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
  CSS. Dal 2027-01-02 nemmeno gli stili scritti dentro le pagine (`style="…"`, `<style>`): vanno nei
  file `.css`. In locale la regola non c'è, quindi lì funziona tutto e online no: si usano file del sito,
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
