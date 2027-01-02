# Revisioni — sito www.fr-busato.it

La cronologia delle modifiche, voci più recenti in cima, compreso ciò che non è ancora in
esercizio. Ciò che gira adesso, e perché, sta nella nota di progetto del Second Brain
(`06 Sviluppo/sito-fr-busato.md`). Aperto il 2026-11-18: ciò che viene prima è in `git log` e
nella nota di progetto. Non si pubblica sul sito (`deploy.yml`, `--exclude`).

## 2027-01-02 — Gli stili solo dai file del sito

- **Richiesta di Fausto**: «togli i permessi da AWS».
- **Che cosa cambia per chi visita**: niente di visibile. Il browser ora rifiuta anche uno stile infilato dentro
  una pagina, non solo uno script.
- **Che cosa cambia nel sito**: nella funzione CloudFront `intestazioni-sicurezza-sito`, `style-src` passa da
  `'self' 'unsafe-inline'` a `'self'`. Le altre intestazioni sono le stesse. Fatto dalla console AWS; la copia
  in `docs/cloudfront-intestazioni.js` è uguale carattere per carattere.
- **Che cosa cambia per chi aggiorna il sito**: `style="…"` e `<style>` in esercizio non hanno effetto, mentre in
  locale sì. Gli stili vanno nei file `.css`. I rami `nuovo-sito` e `nuovo-sito-lite` ne hanno parecchi: prima
  di pubblicarli vanno spostati.
- **Per tornare al sito di prima** c'è un passo in più, perché anche quello ne ha: prima si rimette
  `'unsafe-inline'` nella funzione (`docs/deploy-aws.md`, §5), poi il comando della voce «La nuova veste è
  online».
- **Migrazioni**: nessuna.
- **Prove**: prima, la regola applicata solo nel browser di prova alle 21 pagine online; nella console, la
  funzione su una risposta come quella vera.
- **In esercizio** dalle 20:41 UTC del 2027-01-02, qualche secondo dopo *Publish*. Verificato su
  www.fr-busato.it:
  - l'intestazione servita è `style-src 'self'`;
  - 21 pagine a 1280 e a 390 px senza blocchi, e su tutte uno stile di prova scritto nella pagina viene fermato;
  - menu del telefono, avviso cookie, vecchi indirizzi delle schede, modulo recensioni;
  - controllo gratuito di HeleoX: da 63 a **70**, ancora fascia C. «Content-Security-Policy debole» non c'è più.
- **Resta fuori**:
  - le due voci medie rimaste, su `fr-busato.it` senza www, che reindirizza Aruba; i record CAA nel DNS;
  - Safari e Firefox non provati.

## 2027-01-02 — Il contrassegno ICMQ accanto alla certificazione di CDE Manager

- **Richiesta di Fausto**: «questo zip contiene i loghi e le regole per la certificazione CDE, verifica ed
  eventualmente correggi».
- **Che cosa si è verificato**: il regolamento nell'archivio, PS DOC 04 del 15/07/2024, è lo stesso già letto il
  2026-11-05 (stessa impronta). I testi lo rispettavano già, tranne una frase della cronologia. Mancava il
  marchio, perché non c'era il file ufficiale.
- **Che cosa cambia per chi visita**:
  - in home e in `servizio.html?id=gestione-cde` c'è il contrassegno ICMQ al posto del nome scritto, composto
    come gli esempi del regolamento: norma, CDE Manager, Fausto Busato, certificato n° 26-02391;
  - nella cronologia dell'azienda la frase sul 2026 dice chi è certificato e con quale numero.
- **Che cosa cambia per chi aggiorna il sito**: `assets/img/cert-icmq-cde-manager.svg` e il campo `contrassegno`
  in `CERTIFICAZIONI`. Il file viene dall'EPS di ICMQ, coi tracciati intatti e i colori RGB del regolamento,
  `#504F4E` e `#E6007E`. Il JPG dell'archivio è per la stampa: sullo schermo i colori escono diversi.
- **Migrazioni**: nessuna.
- **In esercizio**: con questo commit, come ogni push su `main`.
- **Resta fuori**: il timbro personalizzato, che fornisce ICMQ; il numero cercato nel registro, non provato.

## 2027-01-02 — La pagina di frGest non nega più due cose che frGest fa

- **Richiesta di Fausto**: «Sì, toglile», alla proposta di togliere le due negazioni.
- **Che cosa cambia per chi visita**: in `frgest.html`, «Che cosa frGest non fa» non dice più che mancano la
  ritenuta d'acconto e i dati di trasporto sul DDT. frGest li ha dal 2026-12-28. Restano la cassa previdenziale,
  il registro dei corrispettivi e le altre voci.
- **Che cosa non dice**: la pagina non presenta la ritenuta come novità, perché il calcolo va ancora confermato
  dal commercialista prima della prima fattura vera.
- **Migrazioni**: nessuna.
- **In esercizio**: con questo commit, come ogni push su `main`.

## 2027-01-02 — La nuova veste è online

- **Richiesta di Fausto**: «possiamo salvare il sito attuale e poi pubblicare il nuovo?».
- **Che cosa cambia per chi visita**: tutto l'aspetto, in una volta sola. I cambiamenti sono nelle sette voci
  del 2026-12-24 e del 2026-12-28 segnate «online dal 2027-01-02». Gli indirizzi sono quelli di prima; in più
  ci sono `heleox.html`, `recensioni.html` e `servizio.html?id=gestione-cde`.
- **Il sito di prima è salvato** nel tag `sito/prima-della-nuova-veste` (commit `af120c0`), su GitHub. Prima di
  metterlo, i 55 file pubblicati sono stati confrontati con quelli serviti da www.fr-busato.it: tutti uguali.
  Una copia in zip è nella cartella di lavoro di Fausto, in `.claude/salvataggi/`, fuori da git.
- **Per tornare indietro**: **prima** si rimette `'unsafe-inline'` nella funzione CloudFront (voce «Gli stili solo
  dai file del sito»). Poi, su `main`, il comando qui sotto, commit e push. Il sito di prima torna online da solo,
  come a ogni push. Provato il 2027-01-02 in una copia a parte: i file tornano tutti uguali a quelli
  salvati. `git revert -m 1 438bf8a`, che il messaggio di quel commit suggerisce, si ferma su questo file.

  `git restore --source=sito/prima-della-nuova-veste --staged --worktree -- . ":!REVISIONI.md"`
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: 21 pagine a 14 larghezze da 320 a 2560 px, senza scorrimento orizzontale,
  immagini mancanti o deformate, errori o contenuti bloccati; 34 collegamenti interni e 35 ancore, tutti buoni.
- **In esercizio** da `438bf8a`, dalle 17:55 UTC del 2027-01-02 (run 53335154395 verde, controllo dei segreti
  compreso). Verificato su www.fr-busato.it:
  - i 111 file pubblicati sono uguali al commit; `motivi.js`, `metodo.js` e i documenti rispondono 404;
  - le stesse 21 pagine a 5 larghezze, con la regola di sicurezza attiva: nessun blocco;
  - menu del telefono, avviso cookie, filtro per anno, modulo delle recensioni coi campi vuoti, vecchi
    indirizzi delle schede, pagina non trovata e `/joomlaCMS`;
  - menu, filtri e stelle delle recensioni, che prima erano sotto i 44 px, ora ci arrivano tutti.
- **Resta fuori**:
  - la regola sugli stili nella funzione CloudFront `intestazioni-sicurezza-sito`: la veste nuova non ha più
    bisogno di `'unsafe-inline'`, ma toglierlo è una modifica a parte, dalla console AWS. Tolto la sera stessa
    («Gli stili solo dai file del sito»);
  - due frasi di `frgest.html`, che erano già sul sito di prima: dicono che frGest non ha la ritenuta d'acconto
    né i dati di trasporto sul DDT, e dal 2026-12-28 li ha. Corrette subito dopo (voce qui sopra);
  - Safari, Firefox e un telefono vero.

## 2026-12-28 — Il sito dice al browser che cosa può caricare

- **Richiesta di Fausto**: «Sì, prepara la proposta» per la sicurezza di fr-busato.it, dopo il controllo
  di HeleoX; sulla proposta «per il momento non modifichi la veste però», e poi il via.
- **Che cosa cambia per chi visita**: niente di visibile. Le pagine sono identiche. Se qualcuno riuscisse
  a infilare nel sito uno script o un contenuto di un altro sito, il browser lo rifiuterebbe.
- **Che cosa cambia nel sito**: dalle 16:44 UTC del 2026-12-28, una CloudFront Function,
  `intestazioni-sicurezza-sito`, aggiunge a ogni pagina che esiste:
  - `Content-Security-Policy`: solo file del sito; stili scritti nelle pagine ancora permessi;
  - `Permissions-Policy`: niente fotocamera, microfono, posizione, pagamenti, USB;
  - `Cross-Origin-Opener-Policy: same-origin`;
  - `includeSubDomains` in HSTS, solo su `www`: `msp.`, `frgest.` e gli altri non cambiano.

  È stata fatta dalla console AWS. La politica gestita del 2026-12-22 resta attiva. Quella voce dice che
  per queste intestazioni serve il piano Business: vale per le politiche, non per le funzioni, che nel
  piano Free sono comprese.
- **Che cosa cambia per chi aggiorna il sito**: script scritti dentro le pagine, risorse da altri siti e
  immagini `data:` in esercizio non funzionano più, mentre in locale sì (`README.md`, «Conformità»). I
  rami `nuovo-sito` e `nuovo-sito-lite` hanno un'immagine `data:` nel CSS: prima di pubblicarli va
  spostata in un file.
- **Nel repository**: il codice della funzione in `docs/cloudfront-intestazioni.js`, con `docs/deploy-aws.md`,
  `docs/profilo.md` e `README.md` aggiornati. Nessun file del sito cambia.
- **Migrazioni**: nessuna.
- **Prove**: prima, la regola applicata solo nel browser di prova, con una controprova che la regola
  bloccasse davvero; nella console, la funzione su una risposta come quella vera.
- **In esercizio**, confronto fra prima e dopo:
  - 20 indirizzi con lo stesso contenuto; le intestazioni nuove su tutti tranne la 404;
  - 11 pagine a 1280 e a 390 px: nessun elemento cambiato di misura o di colore, nessun blocco;
  - menu del telefono, avviso cookie, modulo recensioni, vecchi indirizzi delle schede e
    `/joomlaCMS` funzionano come prima;
  - controllo gratuito di HeleoX: da 48 (fascia D) a **63 (fascia C)**, nessuna voce alta.
- **Per tornare indietro**: comportamento predefinito → Function associations → Viewer response →
  *No association*.
- **Resta fuori**:
  - gli stili scritti nelle pagine, che HeleoX segna come «regola debole»: si chiude con la nuova veste;
  - `fr-busato.it` senza www, che reindirizza Aruba, e i record CAA nel DNS;
  - Safari e Firefox non provati.

## 2026-12-28 — Una pagina per HeleoX (online dal 2027-01-02)

- **Richiesta di Fausto**: «anche per heleox crea una pagina prodotto con la descrizione e una immagine del
  controllo e lì poi rimanda al sito».
- **Che cosa cambia per chi visita**: c'è `heleox.html`, sorella di quelle di Cyberse e di frGest ma più corta: che
  cos'è, il rapporto visto da vicino, che cosa guarda subito e che cosa dopo la verifica del dominio, il controllo
  settimanale, che cosa HeleoX non fa. Il pulsante principale porta a www.heleox.it. In home il pulsante di HeleoX
  diventa «Scopri HeleoX» e apre questa pagina, e così «Tutti i progetti»; `progetto.html?id=heleox` rimanda qui.
- **L'immagine**: il rapporto d'esempio che heleox.it usa per le prove, su un dominio che non può esistere. L'aspetto
  è quello vero, i risultati sono inventati, e la didascalia lo dice. L'idea era il rapporto vero di fr-busato.it:
  il controllo, fatto il 2026-12-28, ha dato un voto troppo basso per metterlo in vetrina.
- **Che cosa cambia per chi aggiorna il sito**: le regole sui testi stanno in testa a `heleox.html`. In
  `progetti.js` la voce HeleoX ha il campo `pagina`, e i testi della vecchia pagina di dettaglio sono tolti. Nel
  foglio di stile i link dentro gli elenchi a righe hanno lo stesso aspetto di quelli nel testo.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: `heleox.html` e la home a 28 larghezze da 320 a 2560 px, senza scorrimento
  orizzontale, immagini mancanti o deformate, testo sotto i 16 px, pulsanti sotto i 44 px o salti di titolo;
  collegamenti interni tutti buoni; il rimando dal vecchio indirizzo funziona. Il controllo gratuito di heleox.it è
  stato provato davvero, ed è arrivato in fondo in poco più di un minuto.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).
- **Resta fuori**: prezzi e limiti della beta, che stanno su heleox.it. Safari, Firefox e un telefono vero.

## 2026-12-28 — HeleoX fra i prodotti della home, al posto di Compono (online dal 2027-01-02)

- **Richiesta di Fausto**: «nei prodotti aggiungi heleox; nell'ordine: cyberse heleox frGest»; su Compono, prima
  «Tieni anche Compono» e poi «ho cambiato idea, toglio compono».
- **Che cosa cambia per chi visita**: sotto Cyberse, a tutta larghezza, ci sono HeleoX a sinistra e frGest a
  destra. HeleoX ha lo stesso schema di frGest, con l'immagine che ha già nella sua pagina di progetto; il
  pulsante «Prova il controllo gratuito» porta a www.heleox.it. Compono non è più fra i prodotti: resta in «Tutti
  i progetti», con la sua pagina, e in «Sviluppo software» coi numeri del collaudo.
- **Che cosa cambia per chi aggiorna il sito**: i testi del blocco vengono da www.heleox.it, letto il 2026-12-28.
  Quando là finisce la beta gratuita si cambia la frase in `index.html`. Una riga in più nel `README.md`.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: la home a 28 larghezze da 320 a 2560 px, senza scorrimento orizzontale,
  immagini o ancore mancanti, testo dei due blocchi sotto i 16 px o pulsanti sotto i 44 px; i due blocchi allineati
  riga per riga. www.heleox.it risponde.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).
- **Resta fuori**: l'ordine di «Tutti i progetti», e il servizio «Monitoraggio siti», che non nomina HeleoX. Il
  controllo gratuito non è stato provato.

## 2026-12-28 — In frGest i moduli Autotrasporto e Mediazione, con le schermate (online dal 2027-01-02)

- **Richiesta di Fausto**: «per frgest aggiungi anche i dettagli per i moduli mediazione e autotrasporti»,
  «con delle anteprime specifiche», e sulla proposta «Sì, procedi con i due moduli di frGest».
- **Che cosa cambia per chi visita**:
  - la pagina di frGest ha un capitolo nuovo, «Due moduli per mestieri precisi», fra «Per chi vende anche
    servizi» e «Quello che si vede appena entrati». Autotrasporto: i viaggi, le spese sul mezzo giusto, il
    costo al km, i documenti in scadenza. Mediazione: i contratti, la scheda, l'archivio di prima;
  - ci sono quattro schermate: costo al km, documenti in scadenza, elenco dei contratti, scheda di un
    contratto. Con un clic si apre la schermata intera; il telefono ha i suoi ritagli;
  - che Mediazione oggi si consulta soltanto è scritto nel capitolo e in «Che cosa frGest non fa»;
  - in home il blocco di frGest ha una frase sui due moduli.
- **Che cosa cambia per chi aggiorna il sito**: dodici immagini in `assets/img/frgest/`, per ogni schermata
  l'intera, `-ritaglio` e `-telefono`; classe `.mestiere` in `style.css`. Le regole sui due moduli sono nel
  commento in testa a `frgest.html`.
- **Da dove vengono le schermate**: una copia di frGest (commit `d7ce88b`) su un database provvisorio, con
  due aziende inventate che hanno «(demo)» nel nome. Il frGest in uso e i suoi dati non sono stati toccati.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: pagina di frGest e home a 28 larghezze da 320 a 2560 px, senza scorrimento
  orizzontale, immagini mancanti o ancore rotte; nel capitolo nuovo, nessun testo sotto i 16 px e nessuna
  immagine deformata o tagliata. Le frasi confrontate col codice di frGest.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).
- **Resta fuori**: gli avvisi di scadenza per posta, perché non ne risulta partito nessuno. Safari, Firefox e
  un telefono vero non sono stati provati.

## 2026-12-24 — Il titolo dei partner grande come quello delle certificazioni (online dal 2027-01-02)

- **Richiesta di Fausto**: «metti "Rivenditori e partner" della stessa dimensione di "Certificazioni"».
- **Che cosa cambia per chi visita**: in home «Rivenditori e partner di canale» ha la stessa misura di
  «Certificazioni e formazione», a ogni larghezza, e sta sopra i loghi invece che accanto. Sul computer i
  loghi passano su due righe allineate alle certificazioni: Microsoft, Adobe e i due Acronis, poi Dell
  Technologies, WatchGuard e Lenovo. I loghi e la loro misura sono gli stessi.
- **Che cosa cambia per chi aggiorna il sito**: solo `style.css`; il titolo non ha più regole sue.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: la home a 28 larghezze da 320 a 2560 px, i due titoli uguali per misura,
  interlinea e filo sinistro, nessun logo che esca dalla colonna o ne tocchi un altro, niente scorrimento
  orizzontale.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).

## 2026-12-24 — In home prima che cosa facciamo, poi certificazioni e partner (online dal 2027-01-02)

- **Richiesta di Fausto**: «metti prima cosa facciamo poi certificazioni e partner».
- **Che cosa cambia per chi visita**: dopo l'apertura la home comincia da «Che cosa facciamo». I
  rivenditori e partner, che venivano prima, stanno sotto le certificazioni, divisi da un filo. L'ordine
  intero è: apertura, servizi, certificazioni, partner, prodotti, progetti, azienda, domande frequenti,
  contatti. Loghi, nomi e misure dei partner sono gli stessi.
- **Che cosa cambia per chi aggiorna il sito**: niente, il blocco è lo stesso in un altro punto di
  `index.html`.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: la home a 23 larghezze da 320 a 2560 px, senza scorrimento orizzontale,
  testo tagliato o sotto i 16 px, aree di tocco sotto i 44 px, immagini o ancore mancanti.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).

## 2026-12-24 — I servizi sono quelli del biglietto da visita (online dal 2027-01-02)

- **Richiesta di Fausto**: «rivedi l'elenco dei servizi come quello dei biglietti da visita», e sulla
  proposta «Sì, procedi».
- **Che cosa cambia per chi visita**:
  - in home i sette servizi hanno i nomi e l'ordine del biglietto: Consulenza e assistenza informatica,
    Fornitura di hardware e software, Reti sicure, Privacy e NIS2, Gestione CDE per il BIM, Sviluppo
    software, Monitoraggio siti. Resta l'ottavo riquadro, «Non sai da dove partire?»;
  - c'è una pagina nuova, `servizio.html?id=gestione-cde`, con la sua immagine 3D, la certificazione ICMQ
    (campo, numero, scadenza, norme) e gli obblighi del Codice dei contratti pubblici con la fonte;
  - l'assistenza hardware non è più una voce a sé: la sua pagina resta allo stesso indirizzo, ci si arriva
    da Consulenza e assistenza informatica, e non sta più fra «Gli altri servizi»;
  - il titolo in alto delle pagine Consulenza, Fornitura e Privacy è quello del biglietto. I titoli e le
    descrizioni per i motori di ricerca sono quelli di prima.
- **Che cosa cambia per chi aggiorna il sito**: in `servizi-dati.js` l'ordine di `SERVIZI` è quello del
  biglietto e ci sono due campi nuovi, `parteDi` e `rimando`. In `CERTIFICAZIONI` il campo `solo` prende il
  posto di `soloHome`: la certificazione sta in home e nella pagina di quel servizio, da sola. Un indirizzo
  in più in `sitemap.xml`. `README.md` aggiornato.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome: home, sei pagine di servizio e Sviluppo software a 23 larghezze da 320
  a 2560 px, senza scorrimento orizzontale, testo sotto i 16 px, aree di tocco sotto i 44 px o immagini
  mancanti; la certificazione ICMQ compare in home e nella pagina del CDE e in nessun'altra; i testi delle
  pagine che c'erano già non sono cambiati, titolo a parte. Soglia dei 2 milioni e gestore dell'ACDat
  ricontrollati sul web il 2026-12-24.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).
- **Resta fuori**:
  - i testi della pagina sul CDE li deve rileggere Fausto. La pagina non nomina nessuna piattaforma;
  - la descrizione della home per i motori di ricerca e i dati strutturati non parlano del CDE;
  - la brochure elenca ancora i servizi di prima.

## 2026-12-24 — Il sito rifatto da capo nell'aspetto (online dal 2027-01-02)

- **Richiesta di Fausto**: «provi a farmi una proposta per un aspetto grafico premium e che non sembri
  fatto da una AI?», poi «deve essere professionale, elegante, chiaro». Sul disegno: «i loghi di partner
  e certificazioni devono rimanere», «sotto al logo mantieni lo slogan», «rendiamo meno piatto l'aspetto
  complessivo», «certificazioni subito dopo cosa facciamo», «stringi le certificazioni», «metti anche una
  schermata di frgest». Il via al codice: «procedi con il codice sul ramo a parte».
- **Che cosa cambia per chi visita**:
  - un'idea sola, tante cose bianche e una blu, in diciassette immagini 3D fatte per il sito, tutte con la
    stessa luce. Il blu resta per ciò su cui si agisce;
  - la home ha testi nuovi e più corti, in quest'ordine: apertura, partner, servizi, certificazioni,
    prodotti, progetti, azienda, domande frequenti, contatti. Le altre pagine tengono i loro testi e
    cambiano impaginazione;
  - il menu ha sei voci e nessun sottomenu; sul telefono si apre con «Menu»;
  - i progetti sono un elenco, intero anche in home, col filtro per anno in Sviluppo software;
  - gli annunci del blog si aprono sul posto; le recensioni hanno la loro pagina, `recensioni.html`,
    e il modulo dice campo per campo che cosa manca;
  - `frgest.html` ha la sua prima schermata, il cruscotto dell'azienda dimostrativa;
  - non ci sono più lo sfondo animato, il terminale, i contatori, la barra di avanzamento e le comparse
    allo scorrimento;
  - indirizzi, titoli, descrizioni, canonici e dati strutturati sono quelli di prima.
- **Che cosa cambia per chi aggiorna il sito**:
  - `style.css` riscritto (1.090 righe invece di 2.590): i colori stanno solo nei nomi dichiarati in testa;
  - nuovo `pezzi.js`, con i blocchi che le pagine generate hanno in comune; tolti `motivi.js` e
    `metodo.js`;
  - in `progetti.js` ci sono `sintesi` e `foto`, e `immagini` porta anche testo alternativo e misure;
    non ci sono più `colore`, `dimensione` ed `evidenza`. In `servizi-dati.js` c'è `foto` e non c'è più
    `azioni`. I testi non sono cambiati. `README.md` aggiornato.
- **Migrazioni**: nessuna.
- **Prove**, in locale con Chrome:
  - 22 indirizzi (le undici pagine, i servizi, i progetti, gli `id` inesistenti) a 23 larghezze da 320 a
    2560 px: nessuno scorrimento orizzontale, niente testo tagliato, corpo mai sotto i 16 px salvo la nota
    sui marchi, aree di tocco di almeno 44 px, contrasto minimo 5,17, un solo `h1`, nessuna immagine
    mancante, nessun collegamento o ancora interna a vuoto;
  - teste a confronto con quelle di `main` su 24 indirizzi: uguali, dati strutturati compresi;
  - i rimandi di Cyberse e frGest; il menu del telefono (scelta, Esc, tocco fuori); il filtro per anno;
    il modulo delle recensioni coi campi vuoti; l'avviso cookie, che si ricorda di essere stato chiuso;
    il tasto Tab; la console senza errori;
  - parole di privacy e cookie policy uguali a prima.
- **In esercizio**: dal 2027-01-02, con tutta la nuova veste (voce in cima).
- **Resta fuori**:
  - Safari, Firefox e un telefono vero non sono stati provati;
  - l'email composta dal modulo delle recensioni non è stata aperta in un programma di posta;
  - le cinque schermate interne di Cyberse hanno l'aspetto che il programma aveva prima;
  - i testi di `frgest.html` non parlano ancora del menu ad aree e dei moduli da accendere per azienda;
  - file rimasti senza uso, non cancellati: `jetbrains-mono-latin-ext.woff2`, `heleox-logo.png`,
    `acronis-logo.svg`;
  - la brochure e i programmi Cyberse e frGest restano col loro aspetto.

## 2026-12-22 — Foto più leggera, «Ho capito» più alto, contorno del fuoco più scuro

- **Richiesta di Fausto**: «proponi la correzione dei tre punti rimasti aperti», e sulla proposta
  «Sì, procedi».
- **Che cosa cambia per chi visita**:
  - la foto della scheda Second Brain pesa 86 KB invece di 471, con le stesse dimensioni: `1.webp`,
    qualità 0,9, al posto di `1.png`;
  - «Ho capito», nell'avviso cookie, è alto 44 px invece di 38. L'avviso cresce di 6 px sul telefono e
    non cambia sul computer;
  - chi si sposta con la tastiera vede meglio il contorno dell'elemento scelto. Prima era sotto il
    contrasto 3 in tre schede (Second Brain 1,88, gestionale aste 2,43, resi AWS 2,64); ora il minimo
    è 4,00. Le pagine blu sono come prima.
  - `style.css`: il contorno usa lo stesso colore scurito dei pulsanti principali. La variabile, che
    ora serve a due cose, si chiama `--accent-scuro` invece di `--pieno`.
- **Migrazioni**: nessuna.
- **Prove**, in locale: 14 pagine a 1280 px e due a 375 px (pulsanti dello stesso colore di prima,
  avviso, nessuna richiesta a vuoto); il fuoco col tasto Tab vero su sette pagine, compresi un
  pulsante di Cyberse nella home e quello bianco sul riquadro scuro.
- **In esercizio**: vedi la nota di progetto.
- **Resta fuori**:
  - altri elementi sotto i 44 px: «Apri il menu» sul telefono (41×40), «Contatti» e «Accedi a MSP» nel
    menu da computer (37), i filtri per anno (33), le stelle delle recensioni (29×34);
  - Safari e Firefox non sono stati provati.

## 2026-12-22 — Le schede progetto non cercano più le immagini per tentativi

- **Richiesta di Fausto**: «Sì, proponi» (la correzione delle immagini cercate a vuoto), e sulla
  proposta «Sì, procedi».
- **Che cosa cambia per chi visita**: le sei schede progetto si dispongono subito. Prima, per 0,6–1,2
  secondi, le righe restavano su due colonne con un posto vuoto, poi si allargavano e la pagina si
  accorciava di 110–320 px. Non ci sono più le 11 o 12 richieste a vuoto per visita, che dalla
  mattina scaricavano ognuna l'intera pagina 404 (circa 50 KB in tutto). A pagina caricata le schede
  sono come prima.
- **Che cosa cambia per chi aggiorna il sito**: un'immagine nuova va messa nella cartella **e** scritta
  nel campo `immagini` del progetto, in `progetti.js`. Una non scritta lì non compare.
  - `progetto.js` legge quel campo: la voce N va con la riga N. Se il file indicato non esiste, la riga
    si mostra come senza immagine.
  - `progetti.js`: Second Brain dichiara la sua foto, l'unica che c'è. Istruzioni in testa rifatte.
  - Tolti i sette `LEGGIMI.txt` nelle cartelle delle immagini: dicevano che le immagini «compaiono da
    sole», e si potevano aprire dal sito.
  - `README.md` aggiornato.
- **Migrazioni**: nessuna.
- **Prove**, in locale:
  - le sei schede a 1280 e a 375 px: nessuna richiesta a vuoto, righe a posto da subito, altezze uguali
    a quelle del codice di prima, nessuno scorrimento orizzontale;
  - con un file dichiarato e mancante torna il motivo animato;
  - home, Sviluppo Software, «Progetto non trovato» e il rimando a Cyberse come prima.
- **In esercizio**: vedi la nota di progetto.
- **Resta fuori**: la foto di Second Brain pesa 471 KB e si può alleggerire.

## 2026-12-22 — I pulsanti principali del sito sono piatti

- **Richiesta di Fausto**: «sì, proponi i pulsanti piatti per il resto del sito», e sulla proposta
  «Sì, procedi».
- **Che cosa cambia per chi visita**: i pulsanti principali di tutte le pagine sono di un colore solo,
  senza gradiente e senza ombra colorata. Dove il colore era troppo chiaro per la scritta bianca, ora
  è più scuro. Il blu della home e di frGest è quello di prima; l'indaco di Cyberse si scurisce poco;
  cambiano di più gli azzurri di Second Brain e del gestionale aste, e l'arancio dei resi AWS. Al
  passaggio del mouse il pulsante si scurisce e sale di 2 punti. Forma, misure e testi non cambiano.
  - `style.css`: `.btn-pieno` ricava il colore dall'accento della pagina, con la luminosità portata al
    massimo a .55 (`oklch(from …)`). I browser che non la conoscono usano `--accent-2`.
  - Il pulsante bianco «Scopri Compono» (`.btn-notte`) perde l'ombra azzurra.
  - `404.html` torna a `.btn-pieno`, e `.btn-piatto`, nato la mattina stessa, non c'è più.
- **Migrazioni**: nessuna.
- **Prove**, in locale, su 15 pagine (le fisse coi pulsanti, la 404, un servizio, i sei progetti con
  la loro scheda, «Servizio non trovato» e «Progetto non trovato»):
  - nessun pulsante principale ha più gradiente o ombra;
  - contrasto della scritta fra 4,57 e 5,43, e fra 6,38 e 7,78 al passaggio del mouse (soglia 4,5).
    Prima, sette degli otto colori erano sotto, fino a 2,14;
  - altezze di sempre (53 px; 38 nell'avviso cookie); fuoco da tastiera visibile; a 375 px nessuno
    scorrimento orizzontale;
  - col colore di riserva, 3,29 per Second Brain, 4,11 per il gestionale aste e 4,50 per i resi AWS:
    sotto o al limite della soglia, ma meglio di prima. Le altre pagine stanno sopra.
- **In esercizio**: vedi la nota di progetto.
- **Resta fuori**:
  - la regola non basta per un verde acceso (scende a 4,01): oggi nessun progetto è verde;
  - Safari e Firefox non sono stati provati;
  - il gradiente su titoli, icone e schede, e l'ordine dei pulsanti (il principale sta a sinistra).

## 2026-12-22 — Una pagina «non trovata» del sito, al posto del messaggio di S3

- **Richiesta di Fausto**: «proponi la pagina 404 personalizzata», e sulla proposta «Sì, procedi».
- **Che cosa cambia per chi visita**: un indirizzo che non esiste non mostra più il messaggio in
  XML di S3 (`NoSuchKey`), ma una pagina del sito, col menu e il piè di pagina di sempre:
  «Questa pagina non c'è», due righe su perché può succedere (un collegamento al sito di prima o
  un errore di battitura) e due pulsanti, «Scrivici» e «Torna alla home». Il codice resta 404.
  - `404.html`, nuova, con `noindex` e senza canonico, fuori da `sitemap.xml`. Tutti i percorsi
    partono da `/`, perché la pagina compare anche a indirizzi annidati.
  - `style.css`: il blocco `.non-trovata` e la variante **`.btn-piatto`**, il pulsante principale
    pieno e piatto (un colore solo, senza gradiente né ombra colorata), come Fausto ha deciso il
    2026-12-01. La usa solo questa pagina: gli altri pulsanti principali sono ancora `.btn-pieno`.
  - In CloudFront, dopo il deploy, la scheda «Error pages» restituisce `/404.html` per il 404.
- **Nel repository**: il README dice dove sta la pagina e che i suoi percorsi sono assoluti;
  `docs/deploy-aws.md` descrive la risposta d'errore.
- **Migrazioni**: nessuna.
- **Prove**, in locale con un piccolo server che risponde come CloudFront (la pagina d'errore col
  codice 404 per ogni indirizzo che non esiste):
  - a `/servizi/reti-sicure` CSS, script, caratteri e icona si caricano;
  - righe del testo fra 53 e 59 caratteri; pulsanti alti 53 px;
  - nessuno scorrimento orizzontale a 300, 375 e 1280 px; a 300 px i pulsanti vanno a capo e il
    principale sta sopra; il titolo è bilanciato su due righe a 375 px;
  - con la tastiera il fuoco va da «Scrivici» a «Torna alla home», è visibile, e Invio porta alla home.
- **In esercizio**: vedi la nota di progetto. Si verifica che tre indirizzi inesistenti, anche
  annidati, rispondano 404 con la pagina nuova, che `/joomlaCMS/…` porti ancora alla home e che
  `servizio.html?id=…` inesistente non cambi.
- **Resta fuori**:
  - i pulsanti principali del resto del sito, compresi quelli dei messaggi «Servizio non trovato»
    e «Progetto non trovato», hanno ancora il gradiente;
  - la copia su GitHub Pages userà da sola `404.html`, ma lì i percorsi assoluti non trovano il
    CSS, perché la copia sta sotto `/fr-busato/`. Va spenta comunque;
  - gli altri codici d'errore (403, 5xx) restano quelli di CloudFront e di S3.

## 2026-12-22 — Le intestazioni di sicurezza sono attive su CloudFront

- **Richiesta di Fausto**: «proponi le intestazioni di sicurezza su CloudFront», e sulla proposta
  «Sì, procedi».
- **Che cosa cambia**: dalle 07:24 UTC del 2026-12-22, il comportamento predefinito della
  distribuzione del sito (`E26HZ7V1ZVYHL1`) usa la politica gestita «SecurityHeadersPolicy»
  (id `67f7725c-6f97-4210-82d7-5512b31e9d03`). La modifica è stata fatta dalla console AWS, non
  dal codice. Ogni risposta di www.fr-busato.it ha ora:
  - `Strict-Transport-Security: max-age=31536000`;
  - `X-Content-Type-Options: nosniff`;
  - `X-Frame-Options: SAMEORIGIN`;
  - `Referrer-Policy: strict-origin-when-cross-origin`;
  - `X-XSS-Protection: 1; mode=block`.

  Chi visita il sito non vede differenze. Il browser che ha ricevuto HSTS usa solo HTTPS per un
  anno. Senza `includeSubDomains`, gli altri sottodomini non cambiano.
- **Nel repository**: `docs/profilo.md` dice che le intestazioni ci sono e che la verifica di SI3
  passa. `docs/deploy-aws.md` dà la politica come attiva, con il limite del piano Free.
- **Migrazioni**: nessuna.
- **Prove**, prima di cambiare (2026-12-21):
  - tutti i file JS e CSS del sito, e un file per ogni altro tipo, sono serviti col `Content-Type`
    giusto, quindi `nosniff` non blocca niente;
  - nessuna pagina del sito, di frGest o di MSP incorpora www.fr-busato.it in un iframe;
  - `fr-busato.it` senza www è reindirizzato da Aruba (`aruba-proxy`) con un certificato suo: non
    passa da CloudFront.
- **In esercizio**, verificato dopo il salvataggio:
  - le cinque intestazioni compaiono su 12 risposte: home, Cyberse, frGest, una pagina servizio,
    JS, CSS, JSON, font, immagine, `sitemap.xml`, `robots.txt` e la 404, anche su quelle servite
    dalla cache di CloudFront;
  - le ETag sono le stesse di prima, e la home risponde ancora 304 alla richiesta condizionata;
  - nel browser, home, Cyberse e la pagina «Fornitura hardware e software» si caricano senza
    errori in console e senza risorse fallite;
  - i reindirizzamenti HTTP → HTTPS, di Aruba e di CloudFront, funzionano come prima.
- **Per tornare indietro**: nella console AWS, comportamento predefinito → «Response headers
  policy» → None. Resta solo il ricordo di HSTS nei browser che l'hanno ricevuto.
- **Resta fuori**:
  - `Content-Security-Policy` e `Permissions-Policy`, che chiedono una politica propria, quindi
    il piano Business;
  - HSTS su `fr-busato.it` senza www, che dipende dal reindirizzamento di Aruba;
  - la pagina 404, ancora quella grezza di S3.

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
