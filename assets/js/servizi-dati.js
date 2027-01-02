/* ============================================================
   SERVIZI — dati per le pagine dedicate (servizio.html?id=...)
   ------------------------------------------------------------
   Ogni servizio ha una pagina generata da servizio.js a partire
   da questo array. Campi disponibili:

   id          → identificativo univoco usato nell'URL
   nome        → nome del servizio (usato nel titolo pagina)
   titolo      → titolo della pagina, e nome nell'elenco "Gli altri servizi"
   sottotitolo → frase introduttiva
   foto        → il nome dell'immagine in testa alla pagina, della serie
                 "tutto bianco, un pezzo blu": assets/img/foto/<foto>.webp
                 (1400×934) e <foto>-piccola.webp (640×427) per l'elenco
   descrizione → array di paragrafi ("Cos'è")
   perche      → paragrafo introduttivo della sezione dati
   statistiche → array di { numero, testo, fonte } (dati/motivi)
   casiUso     → array di stringhe (casi d'uso)
   aChiServe   → array di stringhe (destinatari)
   certificazioni → true per mostrare la sezione certificazioni
   parteDi     → opzionale: l'id del servizio di cui questa pagina è una
                 parte. La pagina resta, ma non sta fra "Gli altri servizi"
   rimando     → opzionale: { testo, id, etichetta }, una frase in fondo a
                 "Cos'è" col collegamento a un altro servizio

   I servizi sono i sette del biglietto da visita, con gli stessi nomi
   (titolo) e nello stesso ordine: qui mancano lo sviluppo software, che
   ha una pagina sua, e il monitoraggio siti, che sta in privacy-conformita.

   Per aggiungere/modificare un servizio basta editare questo file
   e fare commit + push. Un servizio nuovo va aggiunto anche alla
   lastra dei servizi in index.html e a sitemap.xml.
   ============================================================ */

const SERVIZI = [
  {
    id: "consulenza-assistenza",
    nome: "Consulenza e Assistenza",
    titolo: "Consulenza e assistenza informatica",
    sottotitolo: "Individuiamo insieme a te le soluzioni più adatte e ti seguiamo nella loro realizzazione, anche con assistenza remota.",
    foto: "consulenza-assistenza",
    descrizione: [
      "Siamo a Novellara, nella Bassa reggiana, e dal 2000 lavoriamo al fianco delle aziende del territorio. Il mondo informatico cambia in fretta e non è sempre facile capire quali strumenti servono davvero. Ti affianchiamo come consulente di fiducia: analizziamo le esigenze, proponiamo soluzioni concrete e ti seguiamo nella loro realizzazione.",
      "Grazie all'assistenza remota possiamo intervenire rapidamente sui problemi quotidiani, senza dover attendere un intervento in sede."
    ],
    rimando: { testo: "Si è guastato un PC, un server o un apparato di rete?", id: "assistenza-hardware", etichetta: "Ecco come lo ripariamo" },
    perche: "Avere un interlocutore unico e competente evita scelte sbagliate, doppioni e tempo perso a coordinare fornitori diversi.",
    statistiche: [
      { numero: "assistenza remota", testo: "interventi rapidi sui problemi urgenti, con la partecipazione dell'operatore", fonte: "" },
      { numero: "dal 2000", testo: "al fianco delle aziende del territorio reggiano", fonte: "" }
    ],
    casiUso: [
      "Scelta di nuovi software o servizi per l'azienda",
      "Supporto nella digitalizzazione di processi manuali",
      "Assistenza rapida da remoto sui problemi di tutti i giorni",
      "Affiancamento nella gestione dei fornitori informatici"
    ],
    aChiServe: [
      "Aziende senza un reparto IT interno",
      "Chi cerca un punto di riferimento stabile per l'informatica",
      "Attività che vogliono migliorare o digitalizzare i propri processi"
    ],
    approfondimenti: [
      { titolo: "Che cos'è l'assistenza remota?", testo: "È la possibilità di collegarci in sicurezza al tuo computer, con il tuo consenso, per vedere il problema e risolverlo in diretta. Molti interventi si concludono in pochi minuti, senza bisogno di spostamenti né di attese." },
      { titolo: "Perché avere un interlocutore unico?", testo: "Perché evita di dover coordinare fornitori diversi che non si parlano tra loro. Un unico referente conosce la tua infrastruttura, mantiene coerenti le scelte nel tempo e ti fa risparmiare tempo ed errori." }
    ],
    approccio: [
      { titolo: "Ascolto", testo: "Partiamo dalle tue esigenze e dai problemi concreti da risolvere." },
      { titolo: "Proposta", testo: "Individuiamo le soluzioni più adatte e te le spieghiamo in modo semplice." },
      { titolo: "Realizzazione e supporto", testo: "Ti seguiamo nella realizzazione e restiamo raggiungibili nel tempo, anche da remoto." }
    ],
    faq: [
      { domanda: "Posso contattarvi anche per un singolo problema?", risposta: "Sì, anche per interventi occasionali: non serve un contratto continuativo." },
      { domanda: "Fate assistenza da remoto?", risposta: "Sì: per i problemi urgenti ci colleghiamo subito, con il tuo consenso." },
      { domanda: "Lavorate anche con software non vostri?", risposta: "Sì, ti aiutiamo a scegliere e gestire anche soluzioni di terze parti." },
      { domanda: "Lavorate solo in zona?", risposta: "Gli incontri e gli interventi in sede sono nelle province di Reggio Emilia e Modena; consulenza e assistenza da remoto anche altrove." }
    ]
  },
  {
    id: "assistenza-hardware",
    nome: "Assistenza Hardware",
    titolo: "Assistenza hardware",
    sottotitolo: "Individuiamo e risolviamo i guasti di PC, server e apparati di rete, con interventi rapidi in sede o da remoto.",
    foto: "assistenza-hardware",
    parteDi: "consulenza-assistenza",
    descrizione: [
      "Un guasto informatico può bloccare il lavoro di un'intera azienda. Ci occupiamo della diagnosi e della riparazione degli apparati — PC, server, periferiche e dispositivi di rete — con l'obiettivo di rimettere tutto in funzione nel minor tempo possibile.",
      "Interveniamo in sede nelle province di Reggio Emilia e Modena quando serve mettere mano agli apparati, e da remoto per i problemi che si possono risolvere subito, senza attese."
    ],
    rimando: { testo: "Fa parte del servizio", id: "consulenza-assistenza", etichetta: "Consulenza e assistenza informatica" },
    perche: "Quando un sistema si ferma, ogni ora di inattività ha un costo: in produttività, in ordini persi e in stress per il personale.",
    statistiche: [
      { numero: "25+ anni", testo: "di esperienza su hardware, server e reti aziendali", fonte: "" },
      { numero: "in sede o da remoto", testo: "scegliamo l'intervento più veloce per rimetterti al lavoro", fonte: "" },
      { numero: "interventi celeri", testo: "diagnosi e soluzione dei guasti in tempi brevi", fonte: "" }
    ],
    casiUso: [
      "PC o server che non si avvia o è diventato lento",
      "Sostituzione di componenti guasti (dischi, alimentatori, memorie)",
      "Problemi di rete, stampanti o periferiche",
      "Manutenzione preventiva per evitare fermi improvvisi"
    ],
    aChiServe: [
      "Aziende che non hanno un tecnico informatico interno",
      "Uffici e studi che devono ridurre al minimo i tempi di fermo",
      "Chi cerca un riferimento affidabile e sempre raggiungibile"
    ],
    approfondimenti: [
      { titolo: "Assistenza in sede o da remoto?", testo: "Da remoto ci colleghiamo al tuo computer per risolvere subito i problemi software e di configurazione, senza attese. In sede interveniamo quando serve mettere le mani sull'hardware: sostituire un componente, riparare un guasto fisico o intervenire sugli apparati di rete." },
      { titolo: "Cos'è la manutenzione preventiva?", testo: "È l'insieme dei controlli periodici — stato dei dischi, aggiornamenti, temperature, verifica dei backup — che permettono di individuare un problema prima che diventi un fermo improvviso. Prevenire costa molto meno che riparare un guasto non previsto." }
    ],
    approccio: [
      { titolo: "Diagnosi", testo: "Individuiamo la causa del problema, da remoto o in sede." },
      { titolo: "Intervento", testo: "Ripariamo o sostituiamo ciò che serve, cercando sempre la soluzione più rapida." },
      { titolo: "Verifica", testo: "Controlliamo che tutto funzioni e ti diamo qualche consiglio per evitare che riaccada." }
    ],
    faq: [
      { domanda: "Intervenite anche in giornata?", risposta: "Per le urgenze cerchiamo di intervenire il prima possibile, spesso subito da remoto." },
      { domanda: "Riparate anche i server?", risposta: "Sì: PC, server, periferiche e apparati di rete." },
      { domanda: "Conviene riparare o sostituire?", risposta: "Ti diamo un consiglio onesto in base ai costi e all'età dell'apparato, così spendi il giusto." },
      { domanda: "In che zona intervenite in sede?", risposta: "Nelle province di Reggio Emilia e Modena, partendo da Novellara. Fuori zona lavoriamo da remoto, quando il problema lo permette." }
    ]
  },
  {
    id: "fornitura-hardware",
    nome: "Fornitura Hardware e Software",
    titolo: "Fornitura di hardware e software",
    sottotitolo: "Consigliamo e forniamo PC, server, componenti, accessori e software dei migliori marchi, scelti in base alle tue reali esigenze.",
    foto: "fornitura-hardware",
    descrizione: [
      "Acquistare la tecnologia giusta significa non spendere più del necessario e avere strumenti adatti al proprio lavoro. Dopo un'analisi delle esigenze, forniamo componenti, PC, server e accessori per reti dei marchi più affidabili, come Dell e Lenovo.",
      "Alla parte hardware affianchiamo la fornitura dei software: sistemi operativi, applicativi da ufficio e soluzioni per la sicurezza e il backup, con licenze in regola e configurate a dovere.",
      "Ti aiutiamo a scegliere configurazioni equilibrate, pensate per durare e per crescere insieme all'azienda."
    ],
    perche: "Un acquisto sbagliato si paga due volte: prima nell'investimento, poi nei problemi e nelle sostituzioni anticipate.",
    statistiche: [
      { numero: "marchi affidabili", testo: "forniamo hardware dei produttori più solidi sul mercato, come Dell e Lenovo", fonte: "" },
      { numero: "hardware + software", testo: "un unico fornitore per macchine, licenze e configurazione", fonte: "" },
      { numero: "su misura", testo: "configurazioni scelte in base alle reali esigenze, senza sprechi", fonte: "" }
    ],
    casiUso: [
      "Rinnovo del parco PC dell'ufficio",
      "Acquisto di un nuovo server o di un sistema di storage",
      "Fornitura di componenti e accessori per la rete",
      "Fornitura di software e licenze: sistemi operativi, Office, sicurezza e backup",
      "Consulenza pre-acquisto per scegliere la configurazione giusta"
    ],
    aChiServe: [
      "Aziende che devono rinnovare o ampliare la dotazione informatica",
      "Chi vuole un consiglio indipendente prima di acquistare",
      "Attività che cercano un unico fornitore affidabile"
    ],
    approfondimenti: [
      { titolo: "Perché farsi consigliare prima di acquistare?", testo: "Perché la configurazione giusta dipende dall'uso reale: un acquisto sovradimensionato è denaro sprecato, uno sottodimensionato crea rallentamenti e sostituzioni anticipate. Un consiglio indipendente ti fa spendere il giusto, senza pagare per ciò che non ti serve." },
      { titolo: "Cosa vuol dire configurazione scalabile?", testo: "Significa scegliere hardware che possa crescere insieme all'azienda — per esempio un server con spazio per aggiungere memoria o dischi in seguito — evitando di dover ricominciare da capo al primo aumento delle esigenze." }
    ],
    approccio: [
      { titolo: "Analisi delle esigenze", testo: "Capiamo come lavori e cosa ti serve davvero, oggi e nei prossimi anni." },
      { titolo: "Proposta", testo: "Ti proponiamo configurazioni equilibrate, con alternative e prezzi chiari." },
      { titolo: "Fornitura e installazione", testo: "Consegniamo e, se vuoi, installiamo e configuriamo tutto, pronto all'uso." }
    ],
    faq: [
      { domanda: "Che marchi trattate?", risposta: "Produttori affidabili come Dell e Lenovo, oltre a componenti e accessori di qualità per PC e reti." },
      { domanda: "Fornite anche i software?", risposta: "Sì: sistemi operativi, applicativi da ufficio e soluzioni per sicurezza e backup, con licenze regolari e già configurate." },
      { domanda: "Posso farmi consigliare senza impegno?", risposta: "Certo: la consulenza prima dell'acquisto è parte del servizio." },
      { domanda: "Vi occupate anche dell'installazione?", risposta: "Sì. L'hardware lo consegniamo e lo configuriamo pronto all'uso in sede, nelle province di Reggio Emilia e Modena; il software e le licenze li forniamo ovunque, senza limiti di zona." }
    ]
  },
  {
    id: "reti-sicure",
    nome: "Reti sicure",
    titolo: "Reti sicure",
    sottotitolo: "Progettiamo e proteggiamo la rete della tua azienda: segmentazione, backup, difesa dai malware e continuità operativa.",
    foto: "reti-sicure",
    descrizione: [
      "Una rete aziendale ben progettata è la base di tutto: collega postazioni, server e servizi cloud e, allo stesso tempo, deve proteggerli. Ci occupiamo della progettazione, della configurazione e della gestione di reti sicure, con firewall, segmentazione, backup e sistemi di protezione dei dati basati su soluzioni WatchGuard e Acronis.",
      "L'obiettivo è duplice: tenere l'infrastruttura efficiente e difenderla da attacchi, guasti e perdite di dati, con un piano di continuità che riduce al minimo i tempi di fermo.",
      "Lavoriamo con aziende e studi delle province di Reggio Emilia e Modena: sopralluogo e installazione si fanno in sede, la gestione nel tempo anche da remoto."
    ],
    perche: "Gli attacchi informatici non colpiscono solo le grandi aziende: le piccole e medie imprese sono un bersaglio frequente, proprio perché spesso meno protette.",
    statistiche: [
      { numero: "43%", testo: "degli attacchi informatici prende di mira le piccole e medie imprese", fonte: "Ricerche di settore" },
      { numero: "≈ 4,4 mln €", testo: "il costo medio di una violazione dei dati per un'azienda", fonte: "IBM Cost of a Data Breach" },
      { numero: "10.500 mld $", testo: "il costo globale stimato del cybercrime entro il 2025", fonte: "Cybersecurity Ventures" },
      { numero: "in crescita", testo: "gli attacchi gravi in Italia aumentano di anno in anno", fonte: "Rapporto Clusit" }
    ],
    casiUso: [
      "Realizzazione o rifacimento della rete di un ufficio o di una sede produttiva",
      "Segmentazione della rete per separare uffici, produzione e ospiti",
      "Backup automatici e ripristino rapido in caso di guasto o ransomware",
      "Protezione da malware e filtro dei contenuti sulle postazioni di lavoro",
      "Collegamento sicuro tra più sedi o per chi lavora da remoto"
    ],
    aChiServe: [
      "Piccole e medie imprese che vogliono mettere in sicurezza i propri dati",
      "Aziende con più sedi o con personale che lavora da remoto",
      "Studi professionali che trattano dati sensibili",
      "Chi ha già subito un attacco o una perdita di dati e vuole evitare che riaccada"
    ],
    approfondimenti: [
      { titolo: "Che cos'è un firewall?", testo: "È il sistema — hardware o software — che controlla il traffico in entrata e in uscita dalla rete, lasciando passare solo ciò che è autorizzato e bloccando i tentativi di accesso indesiderati. È la prima barriera tra la rete aziendale e Internet." },
      { titolo: "Cosa significa segmentare la rete?", testo: "Vuol dire dividere la rete in zone separate — per esempio uffici, reparto produttivo e rete ospiti. Così, se un dispositivo viene compromesso o infettato, il problema resta confinato e non si propaga a tutta l'azienda." },
      { titolo: "Che cos'è un ransomware?", testo: "È un tipo di malware che blocca i dati dell'azienda cifrandoli e chiede un riscatto per sbloccarli. È una delle minacce più diffuse e costose: la difesa migliore è la prevenzione, unita a backup affidabili che permettono di ripartire senza pagare." },
      { titolo: "Perché il backup è così importante?", testo: "Un backup aggiornato è ciò che ti permette di recuperare i dati dopo un guasto, un errore umano o un attacco. Senza un backup testato, una singola disavventura può significare la perdita definitiva di anni di lavoro." }
    ],
    approccio: [
      { titolo: "Analisi", testo: "Analizziamo la rete esistente, i dispositivi collegati e le reali esigenze dell'azienda." },
      { titolo: "Progettazione", testo: "Definiamo l'architettura più adatta: segmentazione, firewall, backup e sistemi di protezione." },
      { titolo: "Realizzazione", testo: "Configuriamo e installiamo tutto, con test per verificare sicurezza e prestazioni." },
      { titolo: "Gestione nel tempo", testo: "Restiamo a disposizione per manutenzione, aggiornamenti e monitoraggio continuativo." }
    ],
    faq: [
      { domanda: "Quanto tempo serve per mettere in sicurezza la rete?", risposta: "Dipende dalla dimensione e dallo stato attuale. Dopo un sopralluogo ti diamo tempi e un preventivo chiari, senza sorprese." },
      { domanda: "Dovrò cambiare tutti gli apparati?", risposta: "Non necessariamente: partiamo da ciò che hai già e integriamo o sostituiamo solo dove serve davvero." },
      { domanda: "Cosa succede se subiamo un attacco?", risposta: "Con backup aggiornati e procedure di ripristino si riparte in tempi rapidi. Ti affianchiamo anche nella gestione dell'incidente." },
      { domanda: "Fate assistenza anche dopo l'installazione?", risposta: "Sì: manutenzione, aggiornamenti e monitoraggio della rete nel tempo fanno parte del servizio." },
      { domanda: "Venite in azienda per il sopralluogo?", risposta: "Sì. Partiamo da Novellara e seguiamo le aziende delle province di Reggio Emilia e Modena: il sopralluogo e l'installazione si fanno sul posto, monitoraggio e aggiornamenti anche da remoto." }
    ],
    certificazioni: true
  },
  {
    id: "privacy-conformita",
    nome: "Privacy, GDPR e Conformità",
    titolo: "Privacy e NIS2",
    sottotitolo: "Ti affianchiamo nell'adeguamento a GDPR e NIS2 e monitoriamo domini e siti web, segnalando problemi di sicurezza e conformità con indicazioni chiare su come intervenire.",
    foto: "privacy-conformita",
    descrizione: [
      "Adeguarsi al GDPR e alla direttiva NIS2 non è solo un obbligo di legge: è un modo per proteggere i dati dei clienti e la reputazione dell'azienda. Ti aiutiamo con l'analisi dei rischi, le procedure, le informative e le misure di sicurezza necessarie.",
      "A questo affianchiamo il monitoraggio continuo di domini e siti web: controlliamo con regolarità la sicurezza e la conformità (headers di sicurezza, certificati, cookie e privacy) e ti segnaliamo cosa correggere, citando la norma di riferimento. Un controllo costante che trasforma la conformità in un'attività semplice e sotto controllo.",
      "Seguiamo aziende e professionisti delle province di Reggio Emilia e Modena. L'analisi dei trattamenti si fa in azienda, con le persone che i dati li usano ogni giorno; il monitoraggio di domini e siti funziona da remoto, ovunque sia il sito."
    ],
    perche: "Le sanzioni per chi non rispetta le norme sulla protezione dei dati sono tra le più elevate previste dalla legge europea — e con la direttiva NIS2, recepita in Italia con il D.Lgs. 138/2024, gli obblighi si estendono a molte medie imprese.",
    statistiche: [
      { numero: "fino a 20 mln €", testo: "o il 4% del fatturato annuo globale: la sanzione massima prevista dal GDPR", fonte: "Reg. UE 2016/679" },
      { numero: "fino a 10 mln €", testo: "o il 2% del fatturato: le sanzioni previste dalla direttiva NIS2", fonte: "Direttiva UE 2022/2555" },
      { numero: "oltre 5,8 mld €", testo: "il totale delle sanzioni GDPR comminate in Europa dal 2018", fonte: "Stime di settore" },
      { numero: "controllo continuo", testo: "monitoraggio periodico di domini e siti, con report su sicurezza e conformità", fonte: "" }
    ],
    casiUso: [
      "Adeguamento al GDPR: registro dei trattamenti, informative e consensi",
      "Analisi dei rischi e misure tecniche e organizzative richieste da GDPR e NIS2",
      "Verifica di un sito web: cookie banner, privacy policy, certificati e headers di sicurezza",
      "Monitoraggio periodico dei domini con report su sicurezza e conformità",
      "Supporto in caso di richieste degli interessati o di segnalazioni all'autorità"
    ],
    aChiServe: [
      "Aziende e professionisti che trattano dati personali di clienti o dipendenti",
      "Chi gestisce uno o più siti web e vuole essere sicuro di essere in regola",
      "Soggetti che rientrano negli obblighi della direttiva NIS2",
      "E-commerce e attività che raccolgono dati online"
    ],
    approfondimenti: [
      { titolo: "Che cos'è il GDPR?", testo: [
        "Il GDPR (General Data Protection Regulation, Regolamento UE 2016/679) è la normativa europea sulla protezione dei dati personali, in vigore dal maggio 2018. Si applica a qualunque impresa o professionista che tratti dati di persone che si trovano nell'Unione Europea, indipendentemente dalle dimensioni dell'attività.",
        "Stabilisce alcuni principi fondamentali — liceità, trasparenza, minimizzazione e limitazione delle finalità — e riconosce alle persone diritti precisi sui propri dati: accesso, rettifica, cancellazione e portabilità." ] },
      { titolo: "Perché è importante adeguarsi al GDPR?", testo: [
        "Adeguarsi non significa soltanto evitare le sanzioni, che possono arrivare a 20 milioni di euro o al 4% del fatturato: significa proteggere i dati dei tuoi clienti e la fiducia che ripongono in te.",
        "Un trattamento dei dati corretto e documentato riduce i rischi, previene i danni reputazionali di una violazione e diventa un segno di serietà e affidabilità agli occhi di clienti e partner." ] },
      { titolo: "Che cos'è la direttiva NIS2?", testo: "NIS2 (Direttiva UE 2022/2555) è la normativa europea sulla sicurezza informatica, recepita in Italia con il D.Lgs. 138/2024. Rispetto al passato amplia notevolmente i soggetti coinvolti — comprese molte medie imprese e le loro catene di fornitura — e impone misure di gestione del rischio, obblighi di segnalazione degli incidenti e responsabilità dirette in capo agli organi di gestione." },
      { titolo: "Cosa significa monitorare un sito o un dominio?", testo: "Significa controllare con regolarità che il sito rispetti gli standard di sicurezza e conformità: certificati e cifratura (HTTPS), header di sicurezza, gestione corretta di cookie e informative privacy, assenza di dati o credenziali esposti. Ogni controllo produce un report chiaro, con le priorità e le azioni da intraprendere." }
    ],
    approccio: [
      { titolo: "Analisi", testo: "Esaminiamo i trattamenti di dati, i siti e i sistemi per fotografare lo stato attuale." },
      { titolo: "Valutazione dei rischi", testo: "Individuiamo criticità e lacune rispetto agli obblighi di GDPR e NIS2." },
      { titolo: "Adeguamento", testo: "Predisponiamo procedure, informative, consensi e le misure tecniche e organizzative necessarie." },
      { titolo: "Monitoraggio", testo: "Controlliamo periodicamente domini e siti e ti segnaliamo cosa mantenere in regola." }
    ],
    faq: [
      { domanda: "Il GDPR vale anche per una piccola impresa?", risposta: "Sì. Si applica a chiunque tratti dati personali, indipendentemente dalle dimensioni dell'attività." },
      { domanda: "Ho già una privacy policy sul sito, basta?", risposta: "È un buon punto di partenza, ma non basta: la conformità riguarda anche consensi, sicurezza, registro dei trattamenti e gestione dei diritti degli interessati." },
      { domanda: "Cosa rischio se non sono in regola?", risposta: "Sanzioni molto elevate (fino a 20 milioni di euro o al 4% del fatturato), oltre a danni reputazionali e alla perdita di fiducia dei clienti." },
      { domanda: "Ogni quanto va controllato un sito?", risposta: "Un monitoraggio periodico — ad esempio settimanale o mensile — intercetta i problemi nuovi prima che diventino gravi." },
      { domanda: "Serve un incontro in azienda?", risposta: "Per l'adeguamento sì, almeno all'inizio: i trattamenti si capiscono guardando come lavora l'azienda. Il monitoraggio dei siti non richiede visite." }
    ],
    certificazioni: true
  },
  /* Gli obblighi citati vengono dal Codice dei contratti pubblici (D.Lgs. 36/2023, art. 43 e
     allegato I.9): se il Codice cambia, vanno riletti. La certificazione ICMQ la mette
     certificazioni.js, con campo, numero e scadenza come chiede l'ente */
  {
    id: "gestione-cde",
    nome: "Gestione CDE per il BIM",
    titolo: "Gestione CDE per il BIM",
    sottotitolo: "Configuriamo e teniamo in ordine l'ambiente dove chi lavora a un'opera condivide modelli e documenti.",
    foto: "gestione-cde",
    descrizione: [
      "Nel BIM un'opera si progetta su modelli digitali, e attorno ai modelli girano tavole, relazioni, computi e verbali prodotti da studi e imprese diversi. Il CDE, che le norme italiane chiamano ACDat, è il posto unico dove tutto questo si raccoglie, si controlla e si condivide.",
      "Non è una cartella condivisa. Ogni file ha uno stato, un responsabile e una storia: si sa chi l'ha caricato, chi l'ha approvato e qual è la versione buona. Perché resti così serve qualcuno che configuri l'ambiente all'inizio della commessa e lo segua fino alla consegna. Ce ne occupiamo noi."
    ],
    perche: "Negli appalti pubblici, sopra una certa soglia, la gestione informativa digitale è un obbligo. Chi la adotta deve avere un ambiente di condivisione dei dati e qualcuno che lo gestisca.",
    statistiche: [
      { numero: "oltre 2 mln €", testo: "di costo presunto dei lavori: la soglia dell'obbligo negli appalti pubblici dal 1° gennaio 2025, salvo le eccezioni previste dalla legge", fonte: "D.Lgs. 36/2023, art. 43" },
      { numero: "un gestore", testo: "dell'ambiente di condivisione dei dati: la stazione appaltante che lavora in BIM lo deve nominare, fra i suoi dipendenti o con un incarico esterno", fonte: "D.Lgs. 36/2023, allegato I.9" },
      { numero: "quattro stati", testo: "per ogni file della commessa: in elaborazione, in condivisione, in pubblicazione, archiviato", fonte: "UNI 11337-4" }
    ],
    casiUso: [
      "Un appalto in BIM che chiede un ACDat e qualcuno che lo gestisca",
      "Più studi sulla stessa opera, ognuno coi suoi file e le sue versioni",
      "Un CDE da configurare da capo, o da rimettere in ordine",
      "Tavole, relazioni e schede tecniche da collegare agli oggetti del modello"
    ],
    aChiServe: [
      "Studi di progettazione che lavorano in BIM e non hanno un CDE Manager",
      "Imprese che partecipano ad appalti con gestione informativa digitale",
      "Committenti che devono avere un proprio ambiente di condivisione dei dati"
    ],
    approfondimenti: [
      { titolo: "CDE o ACDat?", testo: "Sono due nomi della stessa cosa. CDE, Common Data Environment, è quello internazionale della ISO 19650; ACDat, ambiente di condivisione dei dati, è quello della UNI 11337 e del Codice dei contratti pubblici." },
      { titolo: "Perché non basta una cartella in cloud?", testo: "Perché una cartella conserva i file, ma non sa a che punto sono. In un CDE un file passa da uno stato all'altro solo dopo una verifica, ognuno vede ciò che gli compete e di ogni passaggio resta traccia." },
      { titolo: "Chi è il CDE Manager?", testo: "È la figura che la UNI 11337-7 incarica di gestire l'ambiente: cura che le informazioni arrivino giuste e in tempo, e protegge i dati e la proprietà intellettuale. Lavora accanto al BIM Manager, che stabilisce regole e procedure." },
      { titolo: "Come si proteggono i dati di un'opera?", testo: "Con accessi personali, permessi legati al ruolo, copie di sicurezza e un registro di chi ha caricato, visto e approvato ogni file. A incarico finito, gli accessi si chiudono." }
    ],
    approccio: [
      { titolo: "Lettura delle richieste", testo: "Partiamo da ciò che chiedono il committente e il capitolato informativo: ruoli, consegne, formati, sicurezza." },
      { titolo: "Configurazione", testo: "Prepariamo cartelle, stati, permessi e passaggi di verifica, con una regola sola per i nomi dei file, e diamo a ognuno il suo accesso." },
      { titolo: "Gestione fino alla consegna", testo: "Teniamo d'occhio flussi, scadenze e accessi per tutta la commessa, e alla fine archiviamo tutto in ordine." }
    ],
    faq: [
      { domanda: "Che cos'è il BIM?", risposta: "Building Information Modeling: progettare, costruire e gestire un'opera su modelli digitali che portano, oltre alle forme, le informazioni su materiali, impianti, costi e manutenzione." },
      { domanda: "Il gestore dell'ACDat può essere esterno?", risposta: "Sì. Per le stazioni appaltanti il Codice preferisce un dipendente, ma ammette l'affidamento a un esterno con competenza documentata. In studi e imprese è spesso una figura esterna al gruppo di lavoro." },
      { domanda: "Serve anche nei lavori privati?", risposta: "Fuori dagli appalti pubblici non è un obbligo, ma il problema è lo stesso: più aziende, molti file, una sola versione giusta." },
      { domanda: "In che zona lavorate?", risposta: "L'ambiente è in cloud, quindi lo gestiamo da remoto ovunque sia l'opera. Per gli incontri in sede siamo nelle province di Reggio Emilia e Modena." }
    ]
  }
];

/* ============================================================
   CERTIFICAZIONI — certificazioni e formazione
   ------------------------------------------------------------
   Compaiono nella home e nelle pagine dei servizi che hanno
   certificazioni: true. Finché l'array è vuoto le relative sezioni
   restano nascoste (nessun contenuto incompleto sul sito).

   Per pubblicarle aggiungi un oggetto per ogni certificazione:
     { nome: "Nome certificazione",
       tipo: "Corso di formazione",    // opzionale: solo per ciò che NON è
                                       // una certificazione ottenuta
       ente: "Ente che la rilascia",   // opzionale
       anno: "2025",                    // opzionale
       immagine: "assets/img/cert-xxx.png", // opzionale (logo). Senza, al suo posto si
                                        // legge il nome dell'ente
       medaglia: true,                  // opzionale: l'immagine è il badge della
                                        // certificazione, non un logo, e sta accanto al testo
       contrassegno: true,              // opzionale: l'immagine è il marchio dell'ente composto coi
                                        // dati della persona certificata, e sta accanto al testo
       miniatura: true,                 // opzionale: l'immagine è la miniatura dell'attestato,
                                        // mostrata come un foglio. Togliere prima i dati
                                        // personali (codice fiscale, firme)
       norme: "UNI 0000:2020",          // opzionali, per la certificazione di una persona:
       persona: "Nome Cognome",         // le norme, chi è certificato, il numero e la
       numero: "00-00000",              // scadenza, come sul certificato; verifica è il
       scadenza: "gg/mm/aaaa",          // registro pubblico dell'ente, registro il suo nome
       verifica: "https://...", registro: "registro ICMQ",
       solo: "id-servizio" }            // opzionale: fra le pagine dei servizi compare solo in
                                        // questa, e lì da sola. Nelle altre sarebbe estranea
   e fai commit + push.
   ============================================================ */

const CERTIFICAZIONI = [
  // Certificazione del personale ICMQ, certificato e lettera di concessione del 28/10/2026.
  // Regole ICMQ (PS DOC 01 art. 13, PS DOC 04 del 15/07/2024):
  // - si cita sempre col campo, i limiti e il numero del certificato;
  // - dev'essere chiaro che è certificata la persona, Fausto Busato, e non l'azienda;
  // - il marchio va solo dal file ufficiale, coi colori del regolamento (grigio #504F4E, magenta
  //   #E6007E), e con norma, profilo, nome, cognome e numero del certificato. Il file in assets/img
  //   viene dal vettoriale di ICMQ, composto come gli esempi del PS DOC 04: se cambia un dato del
  //   certificato va rifatto. Il marchio ACCREDIA non si usa;
  // - certificato sospeso, revocato o scaduto: si toglie subito (penale 500 € a violazione).
  // Il registro si consulta solo con la ricerca (POST), quindi il link va alla pagina di ricerca.
  // Solo in home e nella pagina della gestione del CDE, che è il suo campo: le altre parlano di
  // privacy e sicurezza, e lì sarebbe fuori campo, che ICMQ giudica uso scorretto (PS DOC 04 art. 4).
  { nome: "Esperto in Building Information Modeling, CDE Manager", tipo: "Certificazione del personale", ente: "ICMQ",
    immagine: "assets/img/cert-icmq-cde-manager.svg", contrassegno: true,
    norme: "UNI 11337-7:2018 e UNI/PdR 78:2020",
    persona: "Fausto Busato", numero: "26-02391", scadenza: "27/10/2031",
    verifica: "https://www.icmq.it/ricerca-persone.php", registro: "registro ICMQ", solo: "gestione-cde" },
  // È un corso, non una certificazione: Fausto l'ha frequentato, la certificazione
  // non l'ha mai ottenuta. Niente logo Federprivacy da solo: il regolamento lo ammette solo
  // per attestare l'iscrizione all'associazione (vedi ASSOCIAZIONI qui sotto). Al suo posto la
  // miniatura dell'attestato di Fausto (ottobre 2020), con la firma del presidente coperta.
  { nome: "Master per Privacy Officer e Consulente della Privacy", tipo: "Corso di formazione", ente: "Federprivacy", anno: "2020",
    immagine: "assets/img/cert-master-privacy-attestato.png", miniatura: true },
  // Anche questo è un corso frequentato, non una certificazione. Niente logo Wolters Kluwer da
  // solo (i loro termini d'uso non lo concedono); al suo posto la miniatura dell'attestato di
  // Fausto del 20/02/2025, col codice fiscale e la firma della direttrice coperti.
  { nome: "Direttiva NIS2: indicazioni operative", tipo: "Corso di formazione", ente: "Wolters Kluwer", anno: "2025",
    immagine: "assets/img/cert-nis2-attestato.png", miniatura: true },
  // Badge ufficiali dell'Acronis Academy, ridotti in proporzione da 600x600 a 200x200,
  // senza altre modifiche. Originali nel Second Brain, allegati/marchi-partner/acronis.
  { nome: "Acronis Cyber Protect Sales Pro", ente: "Acronis Academy, Sales", immagine: "assets/img/cert-acronis-cyber-protect-sales-pro.png", medaglia: true },
  { nome: "EDR Pro", ente: "Acronis Academy, Cloud Tech", immagine: "assets/img/cert-acronis-edr-pro-cloud-tech.png", medaglia: true },
  { nome: "VMware Technical Solutions Professional (VTSP)", ente: "VMware", immagine: "assets/img/cert-vmware.svg" },
  { nome: "VMware Sales Professional (VSP)", ente: "VMware", immagine: "assets/img/cert-vmware.svg" }
];

/* ============================================================
   ASSOCIAZIONI — iscrizioni ad associazioni di categoria
   ------------------------------------------------------------
   Compaiono fra le certificazioni, nella home e nelle pagine dei
   servizi che le mostrano, col logo piccolo e la qualifica esatta.

   Federprivacy (regolamento «Tutela e disciplina utilizzo marchi
   Federprivacy», federprivacy.org/associazione/regolamento-uso-loghi):
   il logo si usa solo finché l'iscrizione è valida e solo per
   attestarla; non si modifica; resta più piccolo del marchio F.R.;
   va accompagnato dalla qualifica esatta del registro soci
   ("Socio Membro" per le persone fisiche). Iscrizione scaduta →
   si toglie la riga.

     { ente: "Nome associazione",
       iscritto: "Chi è iscritto",       // persona o azienda, come nel registro
       qualifica: "Socio Membro",        // esattamente come nel registro
       codice: "FP-00000",               // opzionale
       verifica: "https://...",          // opzionale: scheda nel registro soci
       immagine: "assets/img/xxx.png" }  // logo ufficiale, senza modifiche
   ============================================================ */

const ASSOCIAZIONI = [
  { ente: "Federprivacy", iscritto: "Fausto Busato", qualifica: "Socio Membro", codice: "FP-16198",
    verifica: "https://www.federprivacy.org/cb-profile/16198-fausto-busato",
    immagine: "assets/img/federprivacy-logo.png" }
];
