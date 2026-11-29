# Revisioni — sito www.fr-busato.it

La cronologia delle modifiche, voci più recenti in cima, compreso ciò che non è ancora in
esercizio. Ciò che gira adesso, e perché, sta nella nota di progetto del Second Brain
(`06 Sviluppo/sito-fr-busato.md`). Aperto il 2026-11-18: ciò che viene prima è in `git log` e
nella nota di progetto. Non si pubblica sul sito (`deploy.yml`, `--exclude`).

## 2026-11-28 (sera) — Il prototipo 3: il taccuino, e dentro l'edificio in 3D (ramo `nuovo-sito`)

- **Perché si è rifatto due volte in un giorno.** Il prototipo 1 (la pagina come tavola, qui sotto) a
  Samuele non è piaciuto: *«non c'è una gerarchia: lo slogan si perde»*, *«non sembra un'azienda di
  informatica»*, partner e certificazioni senza loghi, sfondo piatto, niente animazioni. Ha chiesto
  l'edificio chiuso e in trasparenza sotto la scritta, che scorrendo si allarga e apre un piano alla
  volta: chi siamo, partner e certificazioni, servizi, e nelle fondamenta la consulenza. Il
  prototipo 2 (palco blu notte, piani isometrici che si aprono, voci accanto ai numeri, loghi veri,
  ascensore) è andato *«decisamente meglio»*, ma: troppo blu, il bronzo no, il titolo voleva un
  carattere più minimal e moderno, e nei piani *«una vista proprio come se mi ci trovassi dentro»*,
  non la piantina.
- **Le scelte di Samuele** (2026-11-28): i colori di un taccuino di Leonardo, *«un avorio e scritte
  argento scuro, grigie, grafite, e un blu elegante per aggiungere un tono di colore»*; il titolo in
  **Geist**; la vista interna in **3D vero, con Three.js**. Contrasti, tutti AA: grafite su carta
  11,5:1, argento 5,2:1, blu 7,5:1, il bottone 8,3:1; il più basso è l'argento sul piede, 4,56:1.
- **Che cosa c'è**: la carta con la grana e le costruzioni del taccuino (il cerchio e il quadrato, gli
  assi, due goniometri), che scorrono piano. L'edificio in 3D come un disegno a grafite su carta:
  chiuso e in trasparenza sotto il titolo, poi esploso, poi la camera entra nel primo piano e scende,
  in prospettiva centrale, ad altezza d'occhio. In ogni piano gli oggetti di cui parla il foglio (la
  targa, la mappa del territorio, le scrivanie; lo scaffale dei prodotti, gli attestati, la lavagna
  della formazione; gli armadi coi led, la cassaforte dei backup, la postazione del software, i cavi
  coi pacchetti; le quattro pietre della consulenza), col numero sull'oggetto e la voce scritta in
  alto, sulla carta, unita da un filo. Un clic su un piano dell'edificio, sul menu o sull'ascensore
  porta al piano: lo scroll salta e la camera ci arriva da sé.
- **Come è fatto**: `assets/js/sito.js` legge lo scroll e ne ricava lo stato della storia (un numero,
  da 0 a 4), fa sparire il titolo, accende menu e ascensore; `assets/js/edificio-3d.js` (modulo) legge
  quello stato e disegna la scena. Senza WebGL resta il disegno isometrico fermo di
  `strumenti/disegni.mjs`; senza JavaScript la pagina si legge tutta, coi fogli in fila. Con
  «riduci il movimento» la storia va per stati interi e i led stanno fermi. Tolti `tavola.css` e
  `tavola.js` del prototipo 1; `identita.css` è la loro copia per `identita.html`.
- **Le dipendenze nuove**: Three.js 0.187.0 (`assets/vendor/three/`, licenza MIT) copiato dal progetto
  portfolio-3d, con le stesse impronte SHA-256 scritte nel suo `History.md` (`three.module.js`
  `104f5614…`, `three.core.js` `613e370f…`), ricalcolate dopo la copia. Nessun CDN. ⬜ Sono le
  versioni non minificate, 2,1 MB: prima di pubblicare si passa alla build minificata. Geist e Geist
  Mono (SIL OFL 1.1) dallo stesso progetto, ospitati nel sito.
- **Loghi**: quelli ufficiali, senza modifiche; Microsoft accanto ad Acronis; Dell, Lenovo e WatchGuard
  in testo finché non ci sono i badge del livello. ⬜ Il badge Adobe è usato come sul sito di oggi, ma
  è un **uso nuovo**: prima di pubblicare va approvato da Adobe (brand@adobe.com).
- **Verifica**, sul dispositivo: è un sito statico senza test (FL4). Il pannello del browser integrato
  era nascosto e ne dava schermate ferme, quindi le schermate le ha prese Chrome headless guidato dal
  DevTools Protocol, a 1440×900, 1100×700 e 375×812: l'apertura, la vista esplosa, i quattro piani, i
  passaggi, la fine della pagina; il clic su un piano dell'edificio (porta a «chi siamo» e mette il
  fuoco sul titolo del foglio), l'ascensore, e la pagina con WebGL spento (`--disable-3d-apis`: resta
  il disegno fermo). Nessun errore in console, salvo, senza WebGL, l'avviso di Three.js che non trova
  il contesto. Difetti visti e corretti: le voci che si accavallavano (ora stanno in alto, in fila);
  gli oggetti delle pareti laterali fuori inquadratura (spostati sul fondo e al centro); le sedie in
  primo piano; il percorso dei pacchetti che si rompeva (`CurvePath` restituiva `null`: ora
  un'interpolazione propria). ⬜ Non provati: un telefono vero, la fluidità su una scheda video vera
  (headless disegna in software), `prefers-reduced-motion`. ⬜ `identita.html` ha ancora la palette e
  i caratteri del prototipo 1.

## 2026-11-28 — Il prototipo del nuovo sito: la pagina come tavola (ramo `nuovo-sito`)

> Superato in giornata dal prototipo 3, qui sopra: resta come storia della direzione.

- **Richiesta di Samuele**: rifare il sito, *«PREMIUM»*, coi partner, le certificazioni, l'esperienza
  e le due anime in evidenza; prima la direzione grafica e di marketing, poi *«sviluppa così ho
  qualcosa da vedere e capisco meglio cosa mi piace e cosa no»*. La direzione è scritta nel brain,
  in `Marketing/guida-identita-fr-busato.md`: il disegno tecnico, lo slogan, tre aree (Sistemi,
  Sicurezza, Software), avorio, inchiostro e ottone, Instrument Serif, Instrument Sans e JetBrains Mono.
  ⬜ **Da approvare da Fausto**, come il marchio.
- **Dove sta**: solo sul ramo `nuovo-sito`, in un worktree a parte; `main`, che va online a ogni push,
  non è toccato. La home è nuova (`index.html`, `assets/css/tavola.css`, `assets/js/tavola.js`); le
  altre pagine restano quelle di prima, e si rifanno dopo l'ok sulla home.
- **Che cosa c'è**: la pagina è una serie di tavole, con la cornice coi righelli e il cartiglio fisso
  che dice a che tavola si è. Tav. 01 l'edificio in sezione coi piani che si separano e lo slogan come
  quota; Tav. 02-04 le tre aree, ognuna col suo piano in sezione e la legenda; Tav. 05 la distinta dei
  partner e i timbri delle certificazioni; Tav. 06 la quota degli anni e la tabella delle revisioni;
  Tav. 07 lo schema del metodo e il cartiglio grande coi contatti, dove l'edificio si rimonta.
  `identita.html` è la tavola d'identità, con le tre proposte di marchio (A Cartiglio, B Quota, C
  Asse): la testata usa la A, finché Fausto non sceglie.
- **Perché SVG e non WebGL**: è un disegno tecnico, e le linee vettoriali restano nitide come
  l'inchiostro; il sito non prende librerie, si legge senza JavaScript e si stampa bene. I disegni li
  genera `strumenti/disegni.mjs` (assonometria isometrica) dentro `index.html`, fra i segnaposto:
  è uno strumento d'autore, come `brochure/genera.py`, e il sito funziona senza lanciarlo.
- **I contenuti**: solo dati già pubblici sul sito di oggi (partner, certificazioni, contatti, i numeri
  di Compono). Indirizzo e telefono identici alla scheda Google. Adobe in solo testo: il nuovo uso del
  badge va approvato da Adobe. Il logo di Microsoft accanto ai badge Acronis, come vuole la sua regola.
  `noindex` finché è un prototipo. Il font Instrument Serif viene da `@fontsource/instrument-serif`
  5.3.0 (SIL OFL 1.1), ospitato nel sito come gli altri.
- **Verifica**, nel browser integrato, a 1440 e a 375: le sette tavole, il cartiglio che cambia
  tavola, il menu che segna la voce, i piani che escono col mouse; nessun errore in console, niente
  scroll orizzontale. Difetti visti e corretti: i piani troppo vicini nascondevano l'interno; il
  cartiglio fisso copriva i richiami (ora ha la sua colonna); il contenuto si vedeva attraverso i
  righelli; il logo di Microsoft minuscolo; la riga lunga del marchio A che toccava il bordo.
  ⬜ Non provati: `prefers-reduced-motion` (il browser integrato non lo emula) e un telefono vero.

## 2026-11-18 — Il profilo non dice più che ci sono le intestazioni di sicurezza

- **Richiesta di Fausto**: «Sì, correggi», sulla riga di `docs/profilo.md` trovata falsa durante il
  controllo del posizionamento.
- **Che cosa cambia**: nel profilo, la ragione dell'asse «Sicurezza: basso» non dice più che
  l'alterazione del sito è coperta «dalle intestazioni di sicurezza». Dice che è coperta dal ruolo
  OIDC del deploy, e che le intestazioni **non ci sono**. Di conseguenza la verifica della regola
  SI3 («la risposta ha TLS e le intestazioni») oggi non passa.
  - Il valore dell'asse non cambia, e nemmeno il blocco `profilo`: le regole generate restano le
    stesse, e non serve rigenerarle.
  - Per chi visita il sito non cambia niente: `docs/` è fuori dal deploy.
- **Migrazioni**: nessuna.
- **Prove**: le risposte di www.fr-busato.it, controllate di nuovo, non hanno HSTS,
  `X-Content-Type-Options` né `X-Frame-Options`.
- **In esercizio**: vedi la nota di progetto. Si verifica che `docs/profilo.md` resti 404 sul sito e
  che la home abbia la stessa ETag.
- **Resta fuori**: attivare le intestazioni (la `SecurityHeadersPolicy` di CloudFront, dalla console
  AWS). Quando ci saranno, la riga del profilo va corretta di nuovo.

## 2026-11-18 — Le pagine dei servizi dicono dove lavoriamo

- **Richiesta di Fausto**: «Sì, proponi», sulla proposta di testi locali per le pagine dei servizi.
  Poi, vista l'anteprima, «non limitare la fornitura di software a reggio modena e provincia», e
  infine «Sì, procedi».
- **Che cosa cambia per chi visita**: in `assets/js/servizi-dati.js` ogni servizio dice dove
  lavoriamo, con una frase nella descrizione e/o una domanda nelle FAQ:
  - **Reti sicure**: un paragrafo (province di Reggio Emilia e Modena; sopralluogo e installazione
    in sede, gestione anche da remoto) e la FAQ «Venite in azienda per il sopralluogo?»;
  - **Privacy, GDPR e conformità**: un paragrafo (analisi dei trattamenti in azienda, monitoraggio dei
    siti da remoto) e la FAQ «Serve un incontro in azienda?»;
  - **Assistenza hardware**: il secondo paragrafo dice dove si interviene in sede, e c'è la FAQ «In
    che zona intervenite in sede?»;
  - **Fornitura hardware e software**: la FAQ sull'installazione dice che l'hardware si consegna e si
    configura in sede nelle due province, e che il software e le licenze si forniscono ovunque;
  - **Consulenza e assistenza**: la descrizione si apre con «Siamo a Novellara, nella Bassa reggiana,
    e dal 2000 lavoriamo al fianco delle aziende del territorio», e c'è la FAQ «Lavorate solo in
    zona?».
- **Perché così**: niente elenchi di comuni. Le regole di Google sullo spam citano fra gli esempi
  di parole chiave forzate i «blocchi di testo che elencano città e regioni». Quindi solo
  Novellara, la Bassa reggiana e le due province, che il sito già dichiarava.
- **Migrazioni**: nessuna.
- **Prove**:
  - un'anteprima su una copia del sito fuori dal repository, coi testi nuovi evidenziati, e le
    schermate delle cinque pagine mandate a Fausto;
  - in locale, sul file vero: le cinque pagine si caricano senza errori in console, ognuna ha la
    FAQ nuova in fondo, la zona citata una o due volte e nessun evidenziato rimasto.
- **In esercizio**: vedi la nota di progetto. Si verifica che www.fr-busato.it serva
  `servizi-dati.js` con «Bassa reggiana».
- **Resta fuori**:
  - i casi reali, uno per servizio, che devono venire da Fausto;
  - il «43%» di Reti sicure con fonte «Ricerche di settore», da verificare;
  - la brochure, che riprende i testi dei servizi ma dice già la zona nella pagina dei contatti.

## 2026-11-18 — La brochure con via e telefono, come il sito

- **Richiesta di Fausto**: «Sì, allinea», sulla proposta di dare alla brochure la via e il telefono
  che il sito pubblica dalla revisione sotto.
- **Che cosa cambia**: solo la pagina 8, quella dei contatti.
  - La card «Scrivici» diventa «Scrivici o chiamaci», col 329 158 6865 sotto l'email.
  - «Dove siamo» dice «Via Marzabotto, 42017 Novellara (RE)».
  - L'invito diventa «Scrivici, chiamaci o vieni a trovarci».
  - La riga legale in fondo ha la via e il telefono.
  - Il commento in testa a `brochure.html` aggiunge la regola: indirizzo e telefono uguali al sito
    e alla scheda Google.
- **Per chi visita il sito non cambia niente**: `brochure/` resta fuori dal deploy.
- **Migrazioni**: nessuna.
- **Prove**: PDF rigenerato con `py -I brochure/genera.py`.
  - Ha sempre 8 pagine A4.
  - Le pagine 1–7 hanno il testo identico al PDF di prima, e solo la pagina 8 cambia.
  - I caratteri incorporati sono gli stessi, pagina per pagina.
  - L'anteprima della pagina 8 è controllata: nessun testo oltre i riquadri o il piè.
- **In esercizio**: vedi la nota di progetto. La brochure si distribuisce a mano; dal sito si
  verifica che `brochure/` resti 404 e che la home abbia la stessa ETag.

## 2026-11-18 — Posizionamento: indirizzo e telefono come sulla scheda Google, canonico sulle pagine dinamiche

- **Richiesta di Fausto**: «controlla il posizionamento del sito», e poi «Sì, punti 2 e 3» sulle
  correzioni proposte; per l'indirizzo «Senza civico», per il telefono «Sì, pubblicalo».
- **Che cosa cambia per chi visita**:
  - il piè di pagina di ogni pagina dice «Via Marzabotto, 42017 Novellara (RE)» e il telefono
    329 158 6865, che si può toccare per chiamare;
  - nei Contatti della home, «Dove siamo» ha la via e un collegamento «Apri in Google Maps», e la
    card «Scrivici» diventa «Scrivici o chiamaci», col telefono sotto l'email.
- **Che cosa cambia per i motori di ricerca**:
  - i dati strutturati della home hanno via, telefono e il collegamento alla scheda Google
    (`hasMap`): adesso dicono quello che dice la scheda, che Google mostra terza fra le attività
    sulla mappa per «assistenza informatica Novellara»;
  - le pagine dei servizi hanno il titolo «… a Reggio Emilia» e l'indirizzo canonico su
    www.fr-busato.it, che nasce in `servizio.js`. Quelle dei progetti hanno lo stesso canonico e,
    come descrizione, il testo breve del progetto, al posto del piè di pagina che Google mostrava.
    Un servizio o un progetto che non esiste ha `noindex`;
  - il canonico lo crea lo script, come ammette la documentazione di Google sul JavaScript, che
    chiede che sia l'unico della pagina. Per questo `servizio.html` e `progetto.html` non ne
    hanno uno loro, e il README lo dice.
- **Migrazioni**: nessuna, è un sito statico.
- **Prove**, in locale (`py -m http.server 8765`):
  - tre servizi, due progetti e i due id inesistenti: titolo, descrizione, un solo canonico e
    `noindex` dove serve;
  - i vecchi indirizzi `servizio.html?id=cyberse` e `progetto.html?id=frgest` portano ancora alle
    schede, col loro canonico;
  - il JSON-LD si legge; nessuno sfondamento orizzontale a 375 e a 1024 px.
- **In esercizio**: vedi la nota di progetto. Si verifica che www.fr-busato.it serva il piè di
  pagina con Via Marzabotto e `servizio.js` con `a Reggio Emilia`.
- **Resta fuori**:
  - la «Ultimo aggiornamento» di `privacy.html` non cambia: è cambiato solo il piè di pagina, non
    l'informativa;
  - la brochure dice ancora che il sito non pubblica il telefono (allineata nella revisione sopra);
  - gli orari non sono nei dati strutturati, perché andrebbero tenuti uguali a quelli della
    scheda a ogni cambio;
  - la scheda Google mostra «Sei il proprietario di quest'attività?», quindi forse non è
    rivendicata;
  - la scheda di Cyberse non è nell'indice di Google: si guarda da Search Console.

## 2026-11-18 — Il deploy toglie dal sito i file che esclude

- **Che cosa cambia**: tolto `--dryrun`. A ogni deploy, dopo il sync, il bucket perde ciò che
  corrisponde a `FUORI`; quando non c'è niente, non succede niente. Da chi visita: `README.md` e
  `docs/deploy-aws.md` passano da 200 a 404, il resto del sito è com'era. Il README dice dove si
  aggiunge un file da tenere fuori.
- **Prova a vuoto** (run 44290659839, commit `ab07212`): due sole righe `(dryrun) delete:`,
  `README.md` e `docs/deploy-aws.md`; 61 file caricati come prima.
- **Migrazioni**: nessuna.
- **In esercizio**: vedi la nota di progetto; si verifica dal log (due `delete:`) e dal sito (i
  due file 404, le pagine 200).

## 2026-11-18 — Il deploy toglie dal sito i file che esclude (prova a vuoto)

- **Richiesta di Fausto**: «Sì, procedi», sulla proposta di togliere dal sito il vecchio
  `README.md`, con un primo giro a vuoto.
- **Che cosa cambia**: in `deploy.yml` l'elenco di ciò che non va sul sito è uno solo (`FUORI`) e
  diventa sia le esclusioni del sync sia una cancellazione mirata dopo il sync. In questo commit la
  cancellazione è a vuoto (`--dryrun`): il log elenca che cosa toglierebbe, e non toglie niente.
  Per chi visita non cambia niente.
- **Perché**: le esclusioni non cancellano ciò che era già sul bucket. `README.md` (versione
  `a8c3bf4`) e `docs/deploy-aws.md`, caricati il 2026-07-30, rispondevano ancora 200.
- **Migrazioni**: nessuna.
- **Prove**: in locale, il passo con un `aws` finto che stampa gli argomenti. Senza `set -f` la
  shell espandeva `docs/*` sui file del checkout; con `set -f` gli argomenti sono quelli voluti.
- **Atteso nel log**: due sole righe `(dryrun) delete:`, `README.md` e `docs/deploy-aws.md`. Se è
  così, il commit dopo toglie `--dryrun`.

## 2026-11-18 — La brochure aziendale in PDF

- **Richiesta di Fausto**: «prepara una brochure aziendale in formato pdf», e poi «committa,
  fuori dal sito».
- **Che cosa cambia**: nella cartella `brochure/` c'è la brochure dell'azienda, 8 pagine A4
  (copertina, l'azienda, i servizi, lo sviluppo software e il metodo, Cyberse, frGest,
  certificazioni e partner, contatti), con il sorgente `brochure.html` e lo script `genera.py` che
  la rigenera con Chrome (`py -I brochure/genera.py`). I testi vengono dal sito, con le sue
  regole: marchi dei partner solo in testo, ICMQ col campo, il numero e la persona, i due corsi
  come corsi, Cyberse e frGest solo con ciò che è in esercizio.
- **Per chi visita il sito non cambia niente**: `brochure/` e questo file sono esclusi dal sync
  su S3. La brochure si distribuisce a mano.
- **Migrazioni**: nessuna, è un sito statico.
- **Prove**: il PDF rigenerato ha 8 pagine A4 (209,9 × 297 mm), i caratteri incorporati e il
  testo estraibile; ogni pagina controllata sull'anteprima, nessun contenuto oltre il piè.
- **In esercizio**: vedi la nota di progetto; si verifica che www.fr-busato.it **non** serva
  `brochure/` né `REVISIONI.md`, e che la home sia quella di prima.
- **Resta fuori**: i loghi e i badge dei partner (Adobe e Acronis approvano ogni pubblicazione;
  senza il logo Acronis non regge quello di Microsoft); il numero di telefono, che il sito non
  pubblica. Il repository è pubblico e GitHub Pages è ancora attivo: la brochure resta
  scaricabile da GitHub, come il resto del repository.
