# Revisioni — sito www.fr-busato.it

La cronologia delle modifiche, voci più recenti in cima, compreso ciò che non è ancora in
esercizio. Ciò che gira adesso, e perché, sta nella nota di progetto del Second Brain
(`06 Sviluppo/sito-fr-busato.md`). Aperto il 2026-11-18: ciò che viene prima è in `git log` e
nella nota di progetto. Non si pubblica sul sito (`deploy.yml`, `--exclude`).

## 2026-11-29 (notte, ritocco) — La galleria: le immagini più grandi, il titolo che non copre il muro

- **Richiesta di Samuele**: *«vorrei le immagini ancora un po' più grandi così si vede ancora meglio.
  inoltre il titolo si sovrappone alla galleria diventando illeggibile»*.
- **Le immagini**:
  - a metà del tratto, dove porta il clic, lo schermo era cresciuto solo in parte (la crescita finiva
    al 58 % del tratto). Ora la porta è aperta al 20 %, il piedistallo fuori al 30 %, lo schermo
    cresciuto al 42 %, e il clic porta al 46 %;
  - la camera sta alla distanza a cui lo schermo prende il 57 % della larghezza (il 50 % su uno
    schermo stretto) e al più il 60 % dell'altezza. A 1440 l'immagine è larga circa 830 punti, prima
    circa 560;
  - la scheda è un poco più stretta (28,5 rem, il 40 % sotto gli 80 rem), e il ventaglio di frGest
    si apre meno, per non finirle sotto.
- **Il titolo**:
  - su due righe e più raccolto («Quello che abbiamo costruito, / e per chi.»);
  - il muro dell'apertura più in basso (il piede al 90 % dell'altezza);
  - il titolo se ne va al primo tratto di scorrimento, prima che la camera parta.

  A 1440, 1536×730 e 1025×700 il titolo finisce fra il 42 e il 49 % dell'altezza, il muro comincia
  al 71 %.
- **Il menu col bottone sotto i 1152 punti**: con «Galleria dei progetti» le sette voci andavano a
  capo fra 900 e 1150 punti. Ora le voci non vanno a capo, e il menu si apre col bottone «Menu».
- **Prove**, con Chrome headless: a 1440×900, 1536×730 e 1025×700 l'apertura, il primo tratto,
  Compono, Cyberse e frGest. La scheda è intera ovunque (a 1025×700 prima scorreva dentro). Il menu
  della home a 1100 e a 1160. Nessun errore in console.

## 2026-11-29 (notte, infine) — La galleria dei progetti: una pagina in 3D, con una porta per progetto

- **Richieste di Samuele, in fila**: dare più importanza ai prodotti, *«una sorta di portfolio»*;
  poi *«nella stessa pagina della software house mi sembra che diventi un po' troppo lungo.
  Spezzerei le due pagine»*; poi *«come portfolio potremmo usare una pagina 3D: una sorta di
  galleria con delle porte e ogni porta si apre ed esce un piedistallo con sopra delle
  foto/immagini del software e a fianco la spiegazione del software, cos'è e come è utile con dati
  dove possibile. Sotto voglio l'elenco dei software con la possibilità di andare direttamente a
  quello interessato»*; poi *«devi mettere anche heleox ed MSP e le foto devono essere ben visibili.
  Inoltre quando clicco su uno devo passare direttamente a quella porta senza aprire tutte quelle
  prima»*, *«invece che portfolio chiamalo "galleria dei progetti"»* e *«voglio comunque
  l'animazione di apertura di quella porta e uscita del piedistallo quando premo su un progetto»*.
- **Una pagina sua, `galleria-progetti.html`**, col buio e il piede della software house. La
  software house riprende la sua sezione 01 («Che cosa facciamo») e in fondo ha l'indice dei
  progetti (06), che porta alle porte della galleria; la home ha la voce nel menu e il rimando dalla
  sezione del software.
- **La galleria** (`galleria` in `disegni-3d.js`, la regia in `lite.js`):
  - un muro con cinque porte ad arco, disegnato a gesso: Compono, il gestionale delle aste, Cyberse
    (la piattaforma MSP: Samuele conferma, *«Sì, è Cyberse»*), frGest e HeleoX;
  - l'apertura è il prospetto del muro intero, di fronte e in basso, col titolo sopra;
  - scorrendo, la camera va davanti a una porta alla volta, da destra a sinistra. La porta si apre
    verso l'interno, dentro c'è una stanza tratteggiata, la luce esce sul pavimento, e il piedistallo
    viene avanti. Lasciata, la porta si richiude: è aperta una porta alla volta;
  - **lo schermo si ingrandisce fuori dalla porta** (1,55 volte), e la camera sta alla distanza che
    lo fa entrare nella metà sinistra: su un portatile a 1440 è largo circa 560 punti;
  - a destra la scheda della sala, come il cartellino accanto a un'opera: cos'è, a cosa serve, e i
    numeri dove ci sono (Compono 517, 99,94 %, 1.000+; frGest 5.381 su 5.382, 640+, 2002; per le
    aste, Cyberse e HeleoX i fatti, perché numeri pubblicabili non ce ne sono);
  - **il salto**: un clic sull'elenco, sui passi in basso a destra o un indirizzo con `#cyberse`
    spegne la scena un attimo, va alla porta ancora chiusa senza passare dalle altre, e lì la porta
    si apre e il piedistallo esce; la scheda arriva a porta aperta.
- **Le immagini sugli schermi**: le schermate solo per Cyberse, dall'ambiente dimostrativo; per
  Compono e per le aste le foto dei clienti, le stesse della home, perché schermate pubblicabili non
  ce ne sono (i dati sono veri); per frGest i documenti a ventaglio, per HeleoX una lente su una
  pagina web, disegnati (il rapporto d'esempio di HeleoX è su un sito vero). ⬜ Le schermate di
  Compono, delle aste, di frGest e di HeleoX da un'azienda dimostrativa, quando ci sono.
- **Senza galleria** (telefono e tablet, movimento ridotto, niente WebGL) le sale sono schede di
  carta in fila, ognuna con le sue immagini che passano come un video, o col suo disegno; l'elenco
  porta alla scheda con un'ancora normale.
- **Due difetti trovati provando**: la classe del salto si chiamava `salta`, come il bottone «Vai al
  contenuto», e ne prendeva lo stile, che accartocciava la galleria (ora è `stacco`); e l'arrivo con
  un indirizzo `#…` veniva annullato dal salto all'ancora del browser (ora parte dopo il load).
- **Restano nel codice, senza pagina**: i disegni `distinta` e `aste` e i fogli impilati del primo
  portfolio sono stati tolti dalle pagine; i due disegni restano registrati in `disegni-3d.js`.
- **Prove**, con Chrome headless:
  - a 1440×900 l'apertura, ogni porta (1,45, 2,45 … 5,45), il passaggio fra due porte, l'elenco, il
    clic su Cyberse (porta chiusa a 0,4 s, aperta a 4,5 s) e sul passo 1, l'arrivo con
    `#frgest`;
  - a 1536×730 la scheda intera (prima sforava di 70 punti: ora si stringe sugli schermi bassi);
  - a 1920×1080 l'apertura;
  - a 375×812, col movimento ridotto e senza WebGL le schede in fila, la pagina larga quanto lo
    schermo;
  - il menu con «Galleria dei progetti» sta a 1025 e a 1440.

  Nessun errore in console.
- **Non provato**: una scheda grafica vera (headless disegna in software, lento: lì il tratto si fa
  in qualche secondo in più), la rotella di un mouse vero, un telefono vero, un lettore di schermo.

## 2026-11-29 (notte, poi) — La pagina della software house al buio: la palette della home, invertita

- **Richiesta di Samuele**: *«per la homepage direi che ci siamo. Ora lavoriamo sulla pagina della
  software house. Cosa mi consigli? Io la farei con lo stesso stile ma con una palette complementare.
  Manterrei lo stesso footer della pagina home»*; fra le palette proposte (notte e ambra, verde
  circuito, terracotta): *«io userei come colore la palette della homepage ma "invertita"»*.
- **La palette invertita**: la pagina è al buio (classe `notte` sul body, `pagina-notte` sull'html):
  grafite di fondo, avorio per il testo, l'azzurro al posto del blu. Si capovolgono con lei la
  pillola della testata, il menu del telefono, il sipario e il bottone per saltare al contenuto. I
  momenti chiari sono fogli di carta, con la classe `giorno`, che rimette le variabili del taccuino
  com'erano: le due offerte, le regole, l'introduzione dell'esempio. Le finestre in 3D
  dell'apertura sono disegnate a gesso, come il lucchetto della home.
- **Il metodo, una tappa alla volta**: la stessa fascia dei clienti della home (`data-casi`). Si
  ferma e, scorrendo, passa da una tappa all'altra, col numero grande, la tappa e il timbro che cade
  quando arriva; un clic sul nome porta a quella tappa. Sul telefono e col movimento ridotto le
  tappe stanno una sotto l'altra.
- **Le regole senza riquadri**: su un foglio chiaro, il numero grande e la regola accanto, separati da
  un filetto.
- **L'esempio con le foto di Gamma come un video**, a tutta larghezza, coi tre numeri del collaudo
  sopra, a destra, sul velo scuro.
- **Il piede identico alla home**, anche nei testi («Si comincia da un'analisi»).
- **Due difetti trovati provando**: lo zero barrato di Geist Mono, a quella misura, faceva leggere
  «Ø1» nei numeri delle tappe e delle regole (ora sono in Geist); e al buio il bottone secondario
  diventava pieno come il primo (ora resta a filo).
- **Prove**, con Chrome headless: a 1440×900 la pagina intera, le tappe che passano scorrendo (1, 3,
  5), le righe sopra i nomi; a 375×812 le tappe una sotto l'altra, il menu scuro, la pagina larga 375;
  col movimento ridotto niente sipario e le tappe in fila. Nessun errore in console.

## 2026-11-29 (notte, ancora) — Più premium: il ritmo di chiaro e scuro, la chiusura al buio, lo scorrimento morbido, il sipario

- **Richiesta di Samuele**: *«Ora come potremmo rendere la pagina più premium e suggestiva?»*; fra
  sei proposte: *«procedi con 1,2,3,4»*.
- **1. Un ritmo di chiaro e scuro**, al posto del campionario di carte. Le sezioni di testo stanno
  sulla carta della pagina; i Sistemi e la Software house tengono la loro carta solo come **foglio
  dietro il disegno** (quadretti, puntini), con l'ombra leggera di un foglio vero. La **Sicurezza va
  al buio**: la carta di sicurezza in negativo, la rosetta in linee chiare, il lucchetto disegnato a
  inchiostro chiaro, come a gesso. I momenti scuri sono tre: la Sicurezza, i clienti, la chiusura.
  - **Come funziona il buio**: la classe `notte` capovolge dentro la sezione le variabili del
    taccuino (la grafite diventa avorio, il blu azzurro, i filetti chiari), così ogni regola della
    pagina vale anche al buio senza riscriverla; il bottone pieno diventa chiaro. I disegni in 3D
    leggono `data-inchiostro` e `data-blu`. Contrasti sul #2B2D31: avorio 12,9:1, testo 9,5:1,
    argento 6,6:1, azzurro 6,4:1.
- **2. La chiusura al buio**: la consulenza e l'ufficio del piede su fondo grafite, l'ufficio in
  linee chiare come una cianografia, il bottone chiaro. In tutte e due le pagine.
- **3. Lo scorrimento morbido**: la rotella del mouse non salta a scatti, la pagina scivola verso il
  punto chiesto e si posa in circa mezzo secondo (provato: 300 px in 0,8 s, 98 → 205 → 271 → 295 →
  300). Non sequestra lo scorrimento: ogni scatto sposta la pagina di quanto la sposterebbe il
  browser. Il touchpad, la tastiera, la barra e i link restano quelli del browser; spento col
  movimento ridotto, col tasto Ctrl e dentro i riquadri che scorrono da sé. Senza librerie.
- **4. Il sipario d'apertura**: una volta per visita (`sessionStorage`), sulla carta il marchio
  «Cartiglio» si traccia a penna, compare il motto, poi la carta si alza (solo transform) e sotto il
  titolo sale; 2,3 secondi in tutto. Lo decide `assets/js/sipario.js`, caricato senza defer nella
  testata perché la classe ci sia prima del primo disegno; i disegni in 3D aspettano che il sipario
  si alzi. Mai col movimento ridotto; senza JavaScript non c'è. In tutte e due le pagine.
- **Prove**, con Chrome headless: a 1440×900 il sipario fotogramma per fotogramma, la rotella, i
  fogli dei Sistemi e della Software house, la Sicurezza e la chiusura al buio; a 375×812 le stesse
  sezioni, la pagina larga 375; col movimento ridotto niente sipario; senza WebGL il lucchetto fermo
  in linee chiare. Nessun errore in console.
- **Non provato**: lo scorrimento morbido con una rotella vera (headless manda eventi finti), su un
  telefono vero, con un lettore di schermo.

## 2026-11-29 (notte, dopo) — Restart e Historica come Gamma, e la fascia fra due cornici di carta

- **Richiesta di Samuele**: *«ok mi piace, fa le stesse cose anche per restart e historicaSelecta.
  L'unica cosa forse rimpicciolirei leggermente in altezza, così magari non prende tutta la pagina
  ma lascia due cornici in alto e in basso»*; poi, visto un passaggio intermedio in cui il video si
  era ristretto alla colonna del testo: *«non mi piacciono le cornici laterali. Io direi che i video
  devono prendere tutta la pagina in larghezza e aumenta anche l'altezza ma non di troppo»*.
- **Restart e Historica hanno ora le loro foto come un video**, come Gamma, al posto dei disegni in
  3D delle sedi e delle aste, che sono stati tolti dal codice (con quello della distinta, non più
  usato).
  - **Restart**: quattro foto dal loro sito (restartengineering.it), le immagini dei loro settori:
    una città illuminata di notte, i pannelli fotovoltaici, le caldaie di una centrale termica, una
    città dall'alto. Le due verticali ritagliate in orizzontale. ⬜ Alcune (le città) sembrano foto
    d'archivio: prima di pubblicare, chiedere a Restart se si possono usare anche fuori dal loro sito.
  - **Historica**: quattro immagini dal loro sito (classiccarauctionyearbook.com): il Yearbook
    2025-2026 sul tavolo, la classifica delle 281 auto della stagione, e due doppie pagine con le auto.
    Queste due sono larghe 768 px, e a tutta fascia sono morbide; con originali più grandi migliorano.
    Niente foto di persone.
  - In `assets/img/clienti/restart/` e `historica/`, JPEG fino a 1600 px (90-360 KB), non ritoccate.
- **La fascia**: il video è largo quanto lo schermo e sta fra due cornici di carta, sopra sotto la
  testata e sotto con le schede coi nomi; la riga che si riempie sopra il nome corre sul bordo del
  video, come la barra di un filmato. Le schede ora stanno sulla carta, nei loro colori. A 1440×900 il
  video va da 74 a 836 px.
- **Prove**, con Chrome headless: a 1440×900 e a 1536×730 i tre casi scorrendo, le foto che passano
  da sole in ognuno, le misure della fascia, nessuna cornice laterale; a 375×812 i tre video in un
  riquadro sopra il testo, la pagina larga 375; col movimento ridotto la prima foto ferma. Nessun
  errore in console.

## 2026-11-29 (notte, ultimo giro) — I clienti coi loro nomi, e le foto di Gamma come un video

- **Richiesta di Samuele**: tre clienti da citare, coi loro siti. **Gamma Insonorizzazioni**, *«sono
  i clienti di Compono. Puoi scaricare immagini e video da questo sito da usare per la scheda dei
  "clienti" e citarli»*; **Restart Engineering**, *«per cui gestiamo l'intera struttura server … noi
  ci occupiamo del complesso sistema di server, computer e manutenzione della rete»*; **Historica
  Selecta**, *«per cui ci occupiamo della rete e del gestionale e pagine web»*. Poi, viste le foto:
  *«invece di un "elenco" di foto potremmo renderle una sorta di "video" in modo da renderle un po'
  più suggestive. Se guardi il sito di webion la parte dedicata ai clienti è più suggestiva»*.
- **I fatti sui clienti vengono dai loro siti**, letti il 2026-11-29: Gamma, a Cavriago (RE),
  insonorizzazioni industriali e civili su misura dal 1996; Restart, società d'ingegneria per la
  transizione energetica, con le sedi del gruppo in nove città (Reggio Emilia, Faenza, Sanluri, Roma,
  Brescia, Potenza, Viagrande, Casina, e Johannesburg con Restart Africa, nata nel 2026); Historica
  Selecta, il Classic Car Auction Yearbook dal 1994. Che cosa facciamo per loro, con le parole di
  Samuele.
- **La sezione 06**: tre casi, con la fascia che si ferma e i casi che passano scorrendo.
  - **Gamma**: le sue foto **come un video**. Coprono tutta la fascia, come la parte dei clienti di
    Webion; passano una dopo l'altra in dissolvenza, ognuna con un movimento lento di camera (zoom e
    spostamento, solo transform), con le barre come nelle storie, e il testo sopra, a destra, su un
    velo scuro. Il numero resta quello di Compono, 517 distinte.
  - **Restart**: un disegno in 3D nuovo, le sedi. L'armadio dei server al centro, attorno le sedi del
    gruppo unite da fili blu su cui corrono i pacchetti dei dati, e Johannesburg più lontana, col filo
    tratteggiato. Il numero: 9 città.
  - **Historica**: il disegno delle aste; il numero, 1994, l'anno del primo Yearbook.
  - Ogni caso ha il link al sito del cliente, in grigio per distinguerlo dai nostri.
  - Sul telefono le foto stanno in un riquadro sopra il testo e passano da sole; col movimento
    ridotto resta la prima foto, ferma.
- **Le foto**: quattro, scaricate da gammainsonorizzazioni.it con l'autorizzazione data a Samuele,
  convertite in JPEG da 1200 px (110-220 KB ciascuna) in `assets/img/clienti/gamma/`, non
  ritoccate. Il loro video (30,7 MB) no: è troppo pesante per la pagina, e sul portatile non c'è uno
  strumento per accorciarlo. Le foto sono larghe 1200 px: sugli schermi grandi, a tutta fascia,
  sono un poco morbide; con originali più grandi migliorano.
- **La pagina della software house**: l'esempio di Compono ora nomina Gamma Insonorizzazioni.
- **⬜ Prima di pubblicare**: il sì scritto dei tre clienti a essere citati (per Compono il contratto
  prometteva riservatezza: il commento in `progetti.js`) e all'uso delle foto.
- **Prove**, con Chrome headless: a 1440×900 i tre casi scorrendo, le foto di Gamma che passano da
  sole (barre «fatta, in corso»), il velo e le schede chiare sopra la foto, poi la carta per Restart;
  a 375×812 il video in un riquadro, la pagina larga 375; col movimento ridotto la prima foto ferma.
  Nessun errore in console.

## 2026-11-29 (notte, più tardi) — I clienti nella versione grande, l'ufficio intero, la carta a puntini

- **Richieste di Samuele**: *«non mi piace lo sfondo della parte software house. il "profilo" in
  fondo non viene disegnato del tutto sembra che manchino dei pezzi. Per la parte "clienti" io
  adotterei la versione "grande" ma se scrollo con il mouse devo passare i vari casi»*.
- **La Software house nella home**: via il modulo continuo, la carta a puntini, quella su cui si
  schizzano le interfacce dei programmi.
- **L'ufficio nel piede, a pezzi: due cause, viste a 1920×1080.**
  - I tratti avevano `vector-effect: non-scaling-stroke`, e con quello Chrome misura il tratteggio
    che li disegna (`pathLength="1"`, `stroke-dasharray: 1 1`) come se il disegno non fosse
    ingrandito: sopra il 100 % ogni forma restava aperta (i rettangoli senza un lato, le ruote della
    sedia a «C»). Tolto `non-scaling-stroke`, il tratto si ingrandisce un poco col disegno; sul
    telefono è più spesso, per compensare. Lo stesso difetto c'era nelle costruzioni dell'apertura,
    corretto allo stesso modo.
  - L'altezza era fissa, e sugli schermi larghi la parte alta veniva tagliata (la finestra,
    l'attestato): ora il disegno tiene le sue proporzioni, fino a 110rem di larghezza. Sul telefono
    resta tagliato apposta, sulla scrivania.
- **I clienti: solo il caso in grande, e i casi passano scorrendo.** Tolte la versione in orizzontale
  e il selettore. La fascia si ferma (sticky) e, scorrendo, passa da Compono alle aste; la riga sopra
  il nome si riempie mentre si scorre, e un clic sul nome (o le frecce) porta a quel caso. Niente più
  scorrere a tempo né bottone «Ferma». Sul telefono e col movimento ridotto i casi stanno uno sotto
  l'altro, senza schede.
- **Prove**, con Chrome headless: a 1440×900 i due casi che si danno il cambio scorrendo (riga a 0,3 e
  0,9 nel primo, poi il secondo), il clic che riporta al primo, la carta a puntini; a 1920×1080
  l'ufficio intero e non tagliato; a 375×812 e col movimento ridotto i casi uno sotto l'altro, la
  pagina larga 375. Nessun errore in console.

## 2026-11-29 (notte) — La Software house torna nella home, fra le aree, e tiene anche la sua pagina

- **Richiesta di Samuele**: *«il servizio software house deve comunque esserci nella homepage tra gli
  altri»*. Nella home torna la sezione **05 Software house**, fra la Sicurezza e i Clienti (che
  diventano 06), fatta come le altre due aree; la pagina `software-house.html` resta, col metodo per
  intero. La voce «Software house» del menu, nella home, porta alla sezione.
- **La sua carta**: il modulo continuo su cui si stampavano i programmi, con le fasce alterne appena
  azzurre e, ai due lati, la striscia coi fori di trascinamento oltre la perforazione. Non il quaderno
  a righe, che Samuele aveva scartato per la pagina.
- **Il contenuto**, in breve: il titolo «Il programma che serve al tuo lavoro», l'introduzione della
  pagina, tre voci (software su misura, il gestionale frGest, il metodo) con i rimandi, la scheda
  (frGest, Compono come esempio) e «La software house, per intero →».
- **Il movimento**: come nei Sistemi, la voce che si legge si accende; le finestre del programma in 3D
  si aprono a ventaglio un poco a ogni voce e riscrivono il codice. Nella pagina della software house
  le finestre restano come prima, al passaggio del puntatore. L'inquadratura delle finestre è più
  larga: aperte del tutto, l'ultima usciva dal disegno.
- **Prove**, con Chrome headless a 1440×900 e a 375×812: la voce accesa e il ventaglio (voce 1 → 0,
  voce 3 → 2), la numerazione, il menu, la pagina larga 375; la pagina della software house invariata.
  Nessun errore in console.

## 2026-11-29 (sera tardi) — Il prototipo «lite», terzo giro: la software house in una pagina sua, due versioni dei clienti, l'ufficio nel piede

- **Richieste di Samuele**, una dopo l'altra:
  - *«nel mio browser non vedo bene»*. Causa probabile: il server locale (`python -m http.server`)
    non manda intestazioni di cache, e un browser che aveva già aperto la pagina poteva tenere il
    foglio di stile e lo script vecchi accanto alla pagina nuova: le sezioni nuove senza stile. Ora i
    file hanno la versione nell'indirizzo (`lite.css?v=…`), da cambiare a ogni modifica.
  - *«la parte software house deve essere una scheda a se non nella homepage»*: la sezione è uscita
    dalla home ed è diventata `software-house.html`, voce «Software house» del menu.
  - *«vorrei che ci fosse il puntatore normale ovunque»*: via il puntatore a croce sui disegni e il
    mirino che seguiva il puntatore nell'apertura.
  - Sulla pagina della software house: *«non mi piace lo sfondo e le 5 tappe le terrei nella pagina
    dedicata non in questa»*. Via il quaderno a righe: la pagina è sulla carta dell'apertura. Le
    cinque tappe stanno solo nella pagina della software house, non più nella home. ⬜ Se Samuele
    intendeva una pagina del metodo ancora a parte, si sposta lì.
  - *«Non mi piace la parte dedicata ai clienti»*; poi, fra tre proposte (non i riquadri di Webion:
    *«noi abbiamo già le certificazioni fatte in questa maniera»*): *«mi piacciono la proposta
    "storie in orizzontale" e la proposta 1. Implementale entrambe dandomi la possibilità di passare
    da una all'altra»*.
  - *«non mi piace la parte in basso con scritto FR-BUSATO, magari invece della scritta si potrebbe
    essere il "profilo" di un ufficio con un computer»*.
- **La pagina della software house** (`software-house.html`), coi testi di `sviluppo-software.html` e
  le sue regole (niente sigle; l'intelligenza artificiale la usiamo, e si dice; «occhi freschi»):
  l'apertura col titolo del metodo e le finestre in 3D; che cosa facciamo (il software su misura e
  frGest); il metodo, con le due frasi d'ingresso e il percorso in cinque tappe coi timbri; le cinque
  regole che non cambiano; il confronto «fatto in fretta / con il nostro metodo», col tratto di penna
  dei clienti; Compono come esempio misurato; nel piede, «Hai un lavoro che merita questo metodo?».
  Nel menu la voce della pagina tiene il segno blu. ⬜ Quando il sito va online prende l'indirizzo di
  `sviluppo-software.html` (la guida: le pagine dei servizi restano agli stessi indirizzi).
- **I clienti, in due versioni**, scelte col selettore «Prova · versione» in testa alla sezione (solo
  del prototipo; la scelta resta per le visite dopo, e `?clienti=grande` o `?clienti=orizzontale`
  nell'indirizzo la impone):
  - **Il caso in grande**: una fascia a tutta larghezza, un cliente alla volta, col disegno del suo
    mondo e un numero grande (517 distinte per Compono; «2 in 1» per le aste, i due bisogni del
    cliente); sotto, le schede che scorrono da sole, con la riga che si riempie, e si fermano appena
    le si tocca.
  - **Le storie in orizzontale**: la sezione si ferma e, scorrendo, tre fogli del taccuino passano
    da destra a sinistra: Compono e le aste, ognuno col disegno e il prima e dopo cancellato a penna,
    e un ultimo foglio per chi legge («Il prossimo foglio può essere il tuo»). Sul telefono e col
    movimento ridotto i fogli si scorrono a mano, di lato.
  - **Due disegni in 3D nuovi**: la distinta, un blocco che si scompone nei sottoinsiemi e nei pezzi
    come l'albero di una distinta base, coi rami blu (generico di proposito: di Compono non si dice che
    cosa produce il cliente); le aste, i fogli sparsi che volano nel database mentre le barre del
    grafico salgono. Si aprono da sé ogni otto secondi e al passaggio del puntatore.
- **Il piede**: al posto di «FR-BUSATO», l'ufficio in prospetto, a tratto di penna: la pianta, la
  libreria coi raccoglitori, un attestato, la finestra, l'orologio, la scrivania col computer, la
  tazza, la lampada, la sedia, l'armadio dei server, la stampante. Si disegna tratto per tratto quando
  arriva in vista; poi vive appena, solo finché si vede: il codice si scrive sullo schermo, i led
  lampeggiano, il caffè fuma, la lancetta gira, esce un foglio dalla stampante, la pianta ondeggia.
  Sul telefono si vede la parte centrale, la scrivania. In tutte e due le pagine.
- **Due difetti trovati provando**: nella versione orizzontale, sul telefono, le intestazioni
  nascoste del prima e dopo uscivano dalla striscia dei fogli e allargavano la pagina di 14 px (ora
  la tabella le tiene dentro); nella pagina della software house i numeri dell'esempio cadevano sotto
  il testo invece che accanto.
- **Prove**, con Chrome headless: a 1440×900 e a 1536×730 (uno schermo da portatile) la home, le due
  versioni dei clienti (le schede, il clic che le ferma, i fogli a 1/3, 2/3, 3/3, il selettore che
  ricorda la scelta), il piede che si disegna e poi vive; la pagina della software house intera; a
  375×812 le due pagine, larghe esattamente 375; col movimento ridotto i fogli a mano, le schede
  ferme, il piede intero e fermo; senza WebGL i disegni fermi in SVG. Nessun errore in console.
- **Non provato**: un telefono vero, una scheda video vera, un lettore di schermo.

## 2026-11-29 (sera) — Il prototipo «lite», secondo giro: una sezione per area, e i clienti al posto dei progetti

- **Richiesta di Samuele**, visto il primo giro: la frase di «Chi siamo» diventa *«Dal 2000 al
  fianco delle aziende. Un partner informatico, non un semplice fornitore.»*; le sezioni sono
  l'apertura, chi siamo, partner e certificazioni, poi *«invece dei servizi uno a fianco all'altro
  ogni servizio ha la sua sezione con magari uno sfondo personalizzato. la parte "Scrivere un
  programma oggi è facile. Fidarsene è un'altra cosa." può diventare la pagina specifica della
  software house. Infine la parte "progetti" che diventerà però la parte "clienti"»*.
- **Le sezioni, ora**: 01 Chi siamo, 02 Partner e certificazioni, 03 Sistemi, 04 Sicurezza, 05
  Software house, 06 Clienti; la consulenza e i recapiti in cima al piede. Il menu ha le stesse voci.
  La «pagina specifica della software house» è letta come la sezione 05; se Samuele intendeva una
  pagina a sé (`sviluppo-software.html`), si sposta lì.
- **Ogni area una sezione, ognuna con la sua carta**, sempre nei colori del taccuino:
  - **03 Sistemi, la carta quadrettata** blu: a fianco, fermo mentre si legge, l'armadio dei server
    in 3D. Le quattro voci (postazioni e licenze, server e virtualizzazione, la rete e il Wi-Fi,
    l'assistenza) si accendono una alla volta mentre si scorrono, e l'armadio apre il cassetto che
    corrisponde a quella accesa; anche al passaggio del puntatore sulla voce.
  - **04 Sicurezza, la carta di sicurezza**: la carta scura con una rosetta di fili intrecciati, come
    sulle banconote e sui certificati. I tre anelli si tracciano entrando e girano piano, in versi
    opposti, come la manopola di una cassaforte. Le quattro voci (backup, firewall e rete in zone,
    privacy GDPR e NIS2, il monitoraggio dei siti con HeleoX) si spuntano mentre si leggono, e il
    lucchetto si chiude un poco a ogni spunta; alla quarta scatta. Sotto, un rimando a Cyberse per chi
    fa informatica per altri (guida d'identità §2: pagina a sé, non in home).
  - **05 Software house, il quaderno a righe**, col doppio margine blu che si traccia entrando: il
    titolo del metodo, l'offerta (software su misura, il gestionale frGest), le finestre in 3D, e il
    metodo in cinque tappe con la riga che si accende e i timbri.
  - In ogni area, la scheda dei partner e delle certificazioni. ⬜ L'abbinamento dei partner alle
    aree è quello della guida d'identità §2, da confermare con Fausto.
  - I testi vengono dalle pagine dei servizi di oggi (`servizi-dati.js`), da `progetti.js` e da
    `sviluppo-software.html`, accorciati.
- **06 Clienti**, al posto dei progetti: per ogni cliente, chi è (senza il nome, e la sezione lo
  dice: si fanno solo col loro permesso), che cosa è cambiato in un prima e dopo, e i numeri. Il
  «prima» si cancella con un tratto di penna, poi il «dopo» si scrive accanto, in blu.
  - **Compono**, «un'azienda che produce su misura»: le righe del confronto col vecchio programma
    già pubblicate in `progetti.js`, e quattro numeri diversi da quelli di «Chi siamo» (517
    distinte, il 99,94 % del prodotto più complesso, 29 fogli su 29, 24 versioni). Di Compono,
    come in `progetti.js`, niente cliente, tipo di prodotto o volumi dell'attività.
  - **Il gestionale delle aste**, «il mondo delle aste automobilistiche»: dal contesto e dalla
    soluzione già pubblicati, senza numeri (non ce ne sono di pubblicati).
  - Sotto, l'invito a lasciare una recensione, come nella home di oggi: una mail a Fausto, pubblicata
    dopo una verifica.
  - frGest, HeleoX e Cyberse, che non sono clienti, stanno ora nelle loro aree.
- **Un difetto vecchio, trovato col lucchetto**: il tratteggio dei disegni scriveva la carta in spazio
  lineare senza riconvertirla, e il riempimento veniva più scuro della carta (sulla carta scura il
  lucchetto sembrava d'ottone). Ora carta e inchiostro arrivano allo shader in sRGB, e il riempimento
  ha esattamente il colore della sezione; anche il portatile dell'apertura ne ha guadagnato.
- **Un'eccezione voluta a «solo transform e opacity»**: il tratto di penna sul «prima» allunga lo
  sfondo di poche parole, una volta sola. Le sezioni delle aree tagliano ciò che esce con
  `overflow: clip` e non `hidden`, perché `hidden` impediva al disegno di restare fermo accanto alle
  voci.
- **Prove**, con Chrome headless sul portatile: a 1440×900 ogni sezione, la voce accesa e il
  cassetto giusto (voce 2 → secondo cassetto dall'alto, voce 4 → quarto), le spunte (2 a metà, 4 in
  fondo) col lucchetto chiuso; a 375×812 l'ordine sul telefono (titolo, introduzione, disegno,
  voci), il prima e dopo uno sotto l'altro, la pagina larga 375; la pillola del menu, con sei voci,
  dentro la finestra da 900 a 1280 px; col movimento ridotto tutte le spunte, il lucchetto chiuso, la
  rosetta intera e i «prima» già cancellati; senza WebGL i disegni fermi in SVG, con le voci che si
  accendono lo stesso. Nessun errore in console.
- **Non provato**, come prima: un telefono vero, una scheda video vera, un lettore di schermo.

## 2026-11-29 — Il prototipo «lite»: il taccuino in una pagina animata, col 3D solo nei dettagli (ramo `nuovo-sito-lite`)

- **Richiesta di Samuele**, visto il prototipo 3 (ramo `nuovo-sito`, che resta com'è): *«mantenendo
  lo stile, la palette e in generale la linea che abbiamo tenuto … un qualcosa di un po' più "lite":
  una pagina web dinamica con qualche elemento 3D ma in cui il 3D non è l'elemento principale … La
  pagina deve essere ricca di animazioni. Non sovrascrivere il progetto appena fatto ma creane un
  altro»*. Come esempio, webion.com: guardato, non copiato. Poi, visto il primo giro: *«invece di una
  casa potrebbe esserci un computer portatile che si separa nelle varie componenti»*.
- **Dove sta**: un ramo nuovo, `nuovo-sito-lite`, nato da `main`, in un suo worktree
  (`.claude/worktrees/fr-busato-lite` del brain, voce `fr-busato-lite` del `launch.json`, porta
  4326). `main`, che va online a ogni push, non è toccato; il prototipo 3 nemmeno.
- **Che cosa c'è**: la home intera in una pagina sola (`index.html`, `assets/css/lite.css`,
  `assets/js/lite.js`, `assets/js/disegni-3d.js`). Colori, caratteri e segni del taccuino: la carta
  avorio, grafite e argento, un blu; Geist e Geist Mono; le croci di registro, le costruzioni.
  - **La testata** è una pillola ferma in alto, col segno blu che scivola sotto la sezione in cui si
    è, e una riga blu in cima che dice quanto si è letto. Sul telefono le voci stanno in un menu.
  - **L'apertura**: «FR-BUSATO» e lo slogan, i due bottoni, e accanto un portatile disegnato a
    tratteggio che si separa nei suoi pezzi, come un disegno di montaggio (vedi sotto). Le
    costruzioni del taccuino si tracciano da sole al caricamento; il mirino del tavolo da disegno
    segue il puntatore e ne scrive le quote; sotto, il nastro dei servizi che scorre.
  - **01 Chi siamo**: la frase *«Dal 2000, a Novellara, al fianco delle aziende di Reggio Emilia e
    Modena. Un partner informatico, non un semplice fornitore.»* si accende parola per parola mentre
    la si scorre; i numeri (26 e 30 anni, il 99,45 % e i 1.000+ test del caso Compono) ruotano come
    un contachilometri; le date su una riga che si traccia.
  - **02 Partner e certificazioni**: la griglia dei loghi con le croci agli incroci, che entrano
    sfalsate; le certificazioni con un timbro d'inchiostro «certificato» che cade sulla scheda; la
    formazione a parte.
  - **03 Servizi**: le tre aree, ognuna con un piccolo oggetto in 3D che si anima al passaggio del
    puntatore: il cassetto del server esce, il lucchetto scatta, le finestre del programma si aprono
    a ventaglio e il codice si riscrive.
  - **04 Il metodo**, dalla pagina del software su misura: la riga si accende mentre si legge, e ogni
    tappa raggiunta riceve il suo timbro («criteri approvati», «test superati»…).
  - **05 Progetti**: Compono, frGest, HeleoX, Cyberse in schede che scorrono da sole (sette secondi,
    con la riga che si riempie), si fermano appena le si tocca e hanno il bottone «Ferma». Testi da
    `progetti.js`; di Compono niente cliente né tipo di prodotto.
  - **06 Consulenza** e i recapiti; nel piede il nome grande a contorno, che sale lettera per lettera.
- **Il 3D, solo in quattro disegni piccoli**: oggetti in Three.js disegnati come a penna. Gli spigoli
  a grafite si tracciano uno dopo l'altro quando il disegno entra in vista; le facce in ombra si
  riempiono di tratteggio, più fitto dove la luce arriva meno, che trema appena come una linea fatta
  a mano (uno shader di quattro famiglie di linee in coordinate dello schermo).
  - **Il portatile** dell'apertura, dal basso: la scocca, la batteria, la scheda madre col
    processore (spigoli blu), la ventola che gira, la memoria e il disco, la tastiera coi tasti, lo
    schermo aperto col codice. Si separa da sé ogni otto secondi, al passaggio del puntatore e
    scorrendo; separato, la camera arretra, compaiono le linee d'asse del montaggio e le voci dei
    pezzi in colonna, unite al pezzo da un filo. Le distanze fra i pezzi sono calcolate perché, dalla
    camera, nessuno ne copra un altro: alla prima prova la scheda madre restava sotto la tastiera.
  - Un renderer per disegno, che disegna solo quando il suo disegno è in vista.
- **Le animazioni**: JavaScript semplice, senza librerie (niente da scaricare): le entrate con
  IntersectionObserver, ciò che segue lo scroll in un solo requestAnimationFrame. Si muovono solo
  `transform` e `opacity`, salvo le costruzioni dell'apertura, che si tracciano una volta. Entrate
  piccole (18 px), una volta sola, sfalsate di 70 ms; nell'apertura nulla entra, c'è già. Gli stati
  di partenza stanno dietro la classe `.anim`, che si mette solo se il movimento ridotto è spento.
  - Col **movimento ridotto**: la pagina è ferma e tutta visibile; i disegni sono finiti e fermi, il
    portatile già separato con le voci; le schede dei progetti non scorrono da sole.
  - **Senza WebGL**: al posto di ogni disegno il suo disegno fermo in SVG. Senza JavaScript: tutto
    visibile, i progetti in fila.
- **Dipendenze**: Three.js 0.187.0 e Geist, copiati dal portfolio-3d con le impronte verificate
  (`three.module.js` 104f5614…, `three.core.js` 613e370f…); `OFL.txt` come nel prototipo 3.
- **Loghi**: le regole di sempre. Solo i file ufficiali, senza modifiche; nessuno è un collegamento; le
  animazioni muovono le celle, mai i loghi (niente rotazioni, filtri o colori). Dell, WatchGuard e
  Lenovo in testo. Il timbro «certificato» è un segno nostro, non un logo.
- **Contrasti** (WCAG): oltre a quelli del prototipo 3, le parole non ancora accese della frase di
  «Chi siamo» (`#85837D` sulla carta) fanno 3,17:1, che basta solo per il testo grande, ed è testo
  grande; l'argento sul piè di pagina 4,56:1; il blu dei timbri 8,94:1 e 6,62:1; il testo sulla
  carta scura del metodo 8,01:1. Le tappe non ancora raggiunte hanno il testo all'80 %: 4,83:1.
- **Prove**, con Chrome headless sul portatile (il pannello del browser dell'app dava schermate
  ferme):
  - a 1440×900: ogni sezione mentre si scorre; il passaggio del puntatore sul portatile e sulle tre
    aree; le schede dei progetti (lo scorrere da sé, il clic che le ferma, le frecce della tastiera);
    le 12 croci della griglia;
  - a 375×812, come telefono: il menu che si apre e si chiude, ogni sezione, la pagina larga
    esattamente 375. Due difetti trovati e corretti: il «99,45 %» usciva dalla sua scheda, e i
    timbri, ingranditi prima di cadere, allargavano la pagina di 8 px;
  - col movimento ridotto e con WebGL spento, come sopra;
  - nessun errore in console in nessuna prova.
- **Non provato**: un telefono vero, la fluidità su una scheda video vera (headless disegna in
  software), un lettore di schermo.
- **Resta fuori, prima di pubblicare**: Three.js minificato; l'ok di Adobe al nuovo uso del badge;
  l'approvazione di Fausto; la scelta fra questo prototipo e il prototipo 3.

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
