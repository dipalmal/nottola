/* Gufo Perché — italiano, fascia scuola media: 31 domande del nostro tempo. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["media"].cards = [
    {
      id: "like", icon: "📱", theme: "Identità", title: "I like e la mia foto",
      situation: "Pubblichi una foto. Riceve pochi «mi piace» e qualcuno commenta con una battuta. Cancelli la foto.",
      question: "Quanto conta quello che gli altri pensano di noi?",
      why: { q: "Perché non siamo il numero di «mi piace» che riceviamo?", a: "Perché un «mi piace» registra una reazione, non racconta chi sei. Hannah Arendt ha descritto il pensare come un dialogo silenzioso con sé stessi: una buona occasione per domandarsi se stiamo scegliendo in base a ciò che riteniamo importante o soltanto per ottenere approvazione." },
      options: [
        { text: "Ripenso a perché avevo pubblicato la foto: mi piaceva a me, e questo basta.", stars: 2, feedback: "Bene! Il tuo valore non dipende da un contatore. Chiediti sempre: «Questo mi rappresenta?»" },
        { text: "Cancello tutto e decido di non pubblicare mai più niente.", stars: 1, feedback: "Capire cosa ti ferisce è utile, ma ritirarsi non è l’unica strada. Puoi scegliere con calma cosa condividere e con chi." },
        { text: "Ripubblico finché non ottengo abbastanza «mi piace».", stars: 1, feedback: "I «mi piace» non sono una bilancia del tuo valore. Cercarli a tutti i costi ti fa dipendere dal giudizio degli altri." }
      ]
    },
    {
      id: "fake", icon: "📰", theme: "Verità", title: "La notizia da condividere",
      situation: "Nel gruppo della classe arriva una notizia scandalosa su una persona famosa. Sembra vera: c’è una foto e tanti la condividono.",
      question: "Come si distingue una notizia vera da una falsa?",
      why: { q: "Perché la verità ha bisogno di prove?", a: "Perché dire «è vero» perché lo dicono tutti non è un buon motivo. Una notizia va verificata: chi lo dice? quali prove ci sono? Se non ci sono, si sospende il giudizio. Socrate chiamava «sapienza» sapere di non sapere." },
      options: [
        { text: "Non la condivido e cerco la fonte: chi lo dice? Ci sono prove?", stars: 2, feedback: "Esatto! Verificare prima di condividere è il primo dovere di chi pensa con la propria testa." },
        { text: "La condivido: se la dicono tutti, sarà vera.", stars: 1, feedback: "«Lo dicono tutti» non è una prova: a volte tutti sbagliano. Una notizia falsa può fare molto male a una persona." },
        { text: "Rido e la condivido, tanto è solo uno scherzo.", stars: 1, feedback: "Anche gli scherzi, se spacciati per veri, possono ingannare. Prima di condividere, chiediti: è vero?" }
      ]
    },
    {
      id: "ai", icon: "🤖", theme: "Tecnologia", title: "Il compito con l’intelligenza artificiale",
      situation: "Devi scrivere un testo per scuola. Un’app di intelligenza artificiale lo scrive in dieci secondi. La maestra non se ne accorgerà.",
      question: "Che cosa vuol dire imparare davvero?",
      why: { q: "Perché usare l’IA senza pensare è come farsi portare in spalla?", a: "Perché uno strumento può aiutarti a produrre un testo senza garantirti che tu abbia capito ciò che contiene. L’IA può essere utile per cercare spunti, confrontare idee o rivedere una bozza; la responsabilità di verificare, comprendere e dichiarare come l’hai usata resta tua. La maieutica socratica, il dialogo che aiuta a far emergere le idee, ricorda che imparare non è soltanto ricevere una risposta." },
      options: [
        { text: "Scrivo il mio testo, poi uso l’IA solo per correggere gli errori.", stars: 2, feedback: "Ottimo uso! Lo strumento aiuta, ma le idee e la fatica restano tue." },
        { text: "Consegno il testo dell’IA senza leggerlo.", stars: 1, feedback: "Farai presto, ma non imparerai nulla. E se la maestra fa domande, non saprai rispondere." },
        { text: "Uso l’IA e poi racconto alla maestra che l’ho scritto io.", stars: 1, feedback: "C’è un inganno: l’IA non ti ha sostituito solo nella scrittura, ma anche nella verità. Meglio dire come hai lavorato." }
      ]
    },
    {
      id: "cyberbullismo", icon: "💻", theme: "Responsabilità", title: "Il gruppo contro uno",
      situation: "In un gruppo online alcuni compagni prendono in giro uno studente. Un amico aggiunge una battuta e ti invita a fare lo stesso.",
      question: "Che responsabilità ho per ciò che accade online?",
      why: { q: "Perché online le parole fanno più rumore?", a: "Perché un messaggio può raggiungere molte persone e restare visibile anche dopo che chi l’ha scritto ha smesso di pensarci. Non sei responsabile di tutto ciò che fanno gli altri, ma puoi scegliere di non alimentare l’attacco, sostenere chi è preso di mira e chiedere aiuto a un adulto." },
      options: [
        { text: "Non partecipo e scrivo in privato allo studente: «Non sono d’accordo con loro, ci sono io».", stars: 2, feedback: "Bravissimo! Offrire sostegno a chi è preso di mira può cambiare tutto. E potresti parlarne anche con un adulto." },
        { text: "Non scrivo niente, ma non faccio altro: non è un mio problema.", stars: 1, feedback: "Lo schermo non cancella la responsabilità. Chi tace davanti a un’ingiustizia, anche online, la lascia continuare." },
        { text: "Faccio una battuta ancora più divertente.", stars: 1, feedback: "La «battuta» contro una persona è un attacco. Online resta scritta, la vedono tutti e ferisce a lungo." }
      ]
    },
    {
      id: "dubbio", icon: "❓", theme: "Conoscenza", title: "La verità è una sola?",
      situation: "Due amici litigano: uno dice «la verità è una sola», l’altro «no, ognuno ha la sua verità». Ti chiedono che cosa pensi.",
      question: "Ognuno ha la sua verità?",
      why: { q: "Perché distinguere «opinione» e «verità»?", a: "Perché un’opinione è un punto di vista: può essere diversa dalla mia e va rispettata, ma non tutte le opinioni hanno lo stesso peso. Una verità è un fatto che si può verificare con prove: l’acqua bolle a 100 gradi. Tra opinione e verità c’è però anche l’interpretazione: i fatti si leggono sempre attraverso idee e domande. Chi conosce le proprie opinioni, chiede prove e accetta di rivedere il proprio punto di vista scopre la verità, senza credere di possederla per sempre." },
      options: [
        { text: "Dico: «Le opinioni possono essere diverse; i fatti si verificano con prove».", stars: 2, feedback: "Ottima distinzione! Rispettare le opinioni non vuol dire rinunciare a cercare la verità." },
        { text: "Dico: «Ognuno ha la sua verità, quindi niente è vero».", stars: 1, feedback: "Così nessuna discussione avrebbe senso: nemmeno questa! Alcune cose si possono verificare, e lì la verità è una." },
        { text: "Dico: «La verità è quella che dico io».", stars: 1, feedback: "Dire «ho ragione io» senza prove è solo un modo di chiudere il dialogo. La verità non si impone: si dimostra." }
      ]
    },
    {
      id: "caverna", icon: "🕯️", theme: "Conoscenza", title: "La caverna di Platone",
      situation: "Immagina persone incatenate in una caverna che vedono solo ombre sulla parete. Credono che le ombre siano tutto il mondo. Uno di loro riesce a uscire e vede il sole.",
      question: "Che cosa faresti se uscissi dalla caverna?",
      why: { q: "Perché Platone racconta la caverna?", a: "Nel racconto di Platone, i prigionieri scambiano le ombre per la realtà perché non hanno mai visto altro. Uscire dalla caverna rappresenta un percorso difficile di conoscenza e trasformazione. Il mito invita anche a domandarci perché, a volte, facciamo fatica ad accettare idee che mettono in discussione ciò che credevamo." },
      options: [
        { text: "Tornerei nella caverna a raccontare agli altri che cosa ho visto.", stars: 2, feedback: "È il senso del mito di Platone: la conoscenza vale di più se si condivide. Anche tu puoi portare luce dove c’è confusione." },
        { text: "Resto fuori da solo, godendomi il sole: gli altri si arrangino.", stars: 1, feedback: "Chi resta solo con la verità e non la condivide è un po’ più povero. Platone diceva che il filosofo ha il dovere di tornare tra gli altri." },
        { text: "Tornerei e direi: «Ho ragione io, siete tutti ignoranti».", stars: 1, feedback: "Così nessuno ti ascolterebbe. Chi ha capito qualcosa di nuovo deve avere pazienza e aiutare gli altri a vedere." }
      ]
    },
    {
      id: "bullo", icon: "🛡️", theme: "Coraggio", title: "Il prepotente del corridoio",
      situation: "Un ragazzo più grande fa cadere i libri di un compagno e ride. Gli altri si allontanano. Tu sei lì vicino.",
      question: "Che cosa si può fare davanti a una prepotenza?",
      why: { q: "Perché la paura non toglie il diritto di intervenire?", a: "Perché la paura è comprensibile, ma non deve lasciarti senza possibilità di agire. Non devi affrontare il prepotente da solo: puoi stare accanto alla persona colpita, documentare ciò che accade senza diffonderlo e chiedere aiuto a un adulto. La responsabilità non coincide con l’esporsi a un pericolo." },
      options: [
        { text: "Aiuto il compagno a raccogliere i libri e poi avviso un adulto.", stars: 2, feedback: "Hai scelto la strada più intelligente e coraggiosa: sostenere chi è in difficoltà e non lasciarlo solo." },
        { text: "Non intervengo: non voglio che il prepotente ce l’abbia con me.", stars: 1, feedback: "La paura è umana. Ma anche un piccolo gesto, come stare accanto a chi è stato spinto, rompe la solitudine." },
        { text: "Vado a spingere il prepotente per farlo smettere.", stars: 1, feedback: "Capiamo la rabbia, ma la violenza chiama altra violenza. La forza vera sa fermare un’ingiustizia senza diventare come chi la commette." }
      ]
    },
    {
      id: "morte", icon: "🌌", theme: "Morte", title: "Perché si muore?",
      situation: "È morto il padre di un tuo compagno. Non sai cosa dirgli. E dentro di te nasce una domanda: «Perché si muore?»",
      question: "Che senso ha la morte nella vita?",
      why: { q: "Perché i filosofi dicono che pensare alla morte aiuta a vivere?", a: "Perché la consapevolezza della nostra finitezza può farci riflettere su come usiamo il tempo e su ciò che conta. Epicuro cercava di ridurre la paura della morte, ma non esiste una frase che cancelli il dolore di un lutto. Davanti alla perdita di qualcuno, spesso la cosa più importante è esserci, senza pretendere di trovare subito una spiegazione." },
      options: [
        { text: "Gli dico: «Mi dispiace. Se vuoi, ci sono».", stars: 2, feedback: "Esserci con poche parole sincere è più prezioso di mille frasi fatte. E chiedere aiuto per lui è un gesto d’amore." },
        { text: "Non gli dico niente, per non farlo stare peggio, ma poi mi pento.", stars: 1, feedback: "Il silenzio a volte sembra prudente, ma chi soffre può sentirsi abbandonato. Una frase semplice come «mi dispiace» apre una porta." },
        { text: "Gli dico: «Su, non pensarci!», e cambio discorso.", stars: 1, feedback: "Vuoi consolarlo, ma il dolore non si spegne con un ordine. Rispettare la tristezza degli altri è già una forma di aiuto." }
      ]
    },
    {
      id: "amore", icon: "❤️", theme: "Amore", title: "Gelosia e libertà",
      situation: "Una persona a cui vuoi molto bene passa tanto tempo con altri amici. Tu ti senti geloso e vorresti che stesse solo con te.",
      question: "Amare vuol dire tenere l’altro per sé?",
      why: { q: "Perché la gelosia non è la prova dell’amore?", a: "Perché chi ama vuole la libertà dell’altro, non la sua gabbia. Simone de Beauvoir scriveva che l’amore vero riconosce l’altro come persona libera, non come cosa da possedere. La gelosia dice paura, non affetto." },
      options: [
        { text: "Ne parlo con sincerità: gli dico che mi sento insicuro, senza accusarlo.", stars: 2, feedback: "Bravissimo! Esprimere la propria paura senza voler possedere l’altro è un modo maturo di voler bene." },
        { text: "Gli chiedo di non vedere più quegli amici.", stars: 1, feedback: "Imporre un divieto sembra proteggere, ma in realtà chiude l’altro in una gabbia. L’amore vero non ha bisogno di gabbie." },
        { text: "Non dico niente e controllo di nascosto il suo telefono.", stars: 1, feedback: "Controllare di nascosto non calma la gelosia: la alimenta. Meglio parlarne, con calma e con rispetto." }
      ]
    },
    {
      id: "liberta", icon: "🕊️", theme: "Libertà", title: "Siamo davvero liberi?",
      situation: "Dici: «Voglio essere libero di fare quello che voglio». Il tuo amico risponde: «Ma se fai quello che vuoi, perché poi ti lamenti delle conseguenze?»",
      question: "Libertà vuol dire fare quello che si vuole?",
      why: { q: "Perché la libertà è una responsabilità?", a: "Perché ogni scelta che facciamo ci dice chi siamo. Sartre scriveva che «l’uomo è condannato a essere libero»: non possiamo non scegliere, e ogni scelta lascia un segno. Libero non è chi non ha limiti: è chi sceglie sapendo quello che fa." },
      options: [
        { text: "Dico: «Hai ragione: sono libero, quindi sono anche responsabile delle mie scelte».", stars: 2, feedback: "Esatto! La libertà vera è consapevole: scegliere e accettare le conseguenze." },
        { text: "Dico: «Faccio come voglio io e non mi importa delle conseguenze».", stars: 1, feedback: "Così la libertà diventa un capriccio. Chi ignora le conseguenze finisce per non essere libero nemmeno dalle loro conseguenze." },
        { text: "Dico: «Allora non siamo liberi: facciamo solo quello che vogliono gli altri».", stars: 1, feedback: "Subire tutto non è libertà, ma nemmeno la libertà assoluta esiste: si impara a scegliere con la propria testa, anche dentro regole comuni." }
      ]
    },
    {
      id: "regole", icon: "🏛️", theme: "Giustizia", title: "Una regola ingiusta",
      situation: "A scuola c’è una regola che ti sembra ingiusta: chi arriva tardi resta fuori anche se aveva un buon motivo. Vuoi contestarla.",
      question: "Quando una regola è ingiusta, che cosa si può fare?",
      why: { q: "Perché si può disobbedire a una legge ingiusta senza usare la violenza?", a: "Perché la disobbedienza civile, come la chiamava Thoreau e come faceva Gandhi, non è violenza: è dire pubblicamente «questa legge è sbagliata» e accettarne le conseguenze per cambiarla. Antigone, nella tragedia di Sofocle, sfida una legge ingiusta in nome di un dovere più grande." },
      options: [
        { text: "Ne parlo con calma con i rappresentanti e con la scuola, e propongo una regola diversa.", stars: 2, feedback: "Ottimo! Cambiare una regola ingiusta con il dialogo e le buone ragioni è la strada più efficace." },
        { text: "Infrango la regola ogni giorno e dico: «Tanto è ingiusta».", stars: 1, feedback: "Se la regola è ingiusta, ha senso contestarla, non tradirla in silenzio. Meglio dirlo chiaramente e proporre un cambiamento." },
        { text: "Organizzo una protesta con i compagni, con cartelli e discorsi, senza violenza.", stars: 2, feedback: "Manifestare pacificamente è un diritto. Rendete chiare le ragioni e cercate il dialogo: è così che si cambia una regola." }
      ]
    },
    {
      id: "pena", icon: "⚖️", theme: "Giustizia", title: "A che cosa serve la punizione?",
      situation: "Un compagno ha rotto una finestra della scuola giocando a palla. Alcuni chiedono una punizione esemplare, altri dicono che basta fargli riparare il danno.",
      question: "Perché si punisce?",
      why: { q: "Perché la giustizia non è vendetta?", a: "Perché la vendetta fa male per restituire il male, mentre la giustizia cerca di riparare e di impedire che si ripeta. Cesare Beccaria, nel Settecento, sosteneva che le pene devono essere giuste e umane, non crudeli. Punire serve a insegnare, non a far soffrire." },
      options: [
        { text: "Propongo: il compagno aiuti a riparare il danno e nessuno lo umilia.", stars: 2, feedback: "Bellissimo! Una punizione giusta ripara il danno e dà una possibilità di imparare." },
        { text: "Chiedo che venga punito duramente, per fargli capire chi comanda.", stars: 1, feedback: "La paura fa rispettare la regola per un po’, ma non insegna la giustizia. Una punizione eccessiva umilia e allontana." },
        { text: "Dico che non va fatto niente: era solo un gioco.", stars: 1, feedback: "Capire il gioco è giusto, ma una finestra rotta è un danno reale. Chi sbaglia deve poter rimediare: è il senso della responsabilità." }
      ]
    },
    {
      id: "diversita", icon: "🌏", theme: "Pregiudizio", title: "Lo stereotipo",
      situation: "In una discussione qualcuno dice: «Le persone di quel posto sono tutte così». Tu conosci una persona di quel posto che è completamente diversa.",
      question: "Che cosa vuol dire «pregiudizio»?",
      why: { q: "Perché il pregiudizio è una trappola per la mente?", a: "Perché un pregiudizio giudica prima di conoscere: mette un’etichetta a milioni di persone. È un’idea senza esame. L’unico antidoto è conoscere, ascoltare e chiedersi: «Chi me lo dice? Su quale prova?»" },
      options: [
        { text: "Dico: «Conosco una persona di quel posto e non è così».", stars: 2, feedback: "Bravissimo! Rispondere a un pregiudizio con la conoscenza è il modo più forte di combatterlo." },
        { text: "Non dico niente: ognuno pensa quello che vuole, e il pregiudizio resta.", stars: 1, feedback: "Le opinioni si possono discutere, ma il pregiudizio che ferisce merita risposta. Il silenzio lo lascia passare." },
        { text: "Dico: «Sì, in fondo è vero, sono tutti un po’ così», e rido.", stars: 1, feedback: "Accomodarsi su un’etichetta è comodo e ingiusto. Ogni persona è una storia, non una categoria." }
      ]
    },
    {
      id: "mondo", icon: "🕊️", theme: "Guerra e pace", title: "Si può giustificare la guerra?",
      situation: "In classe si parla di un Paese in guerra. Un compagno dice: «Se ti attaccano, devi rispondere con la forza». Un altro: «La guerra non risolve mai niente».",
      question: "La guerra può essere giusta?",
      why: { q: "Perché la pace è più difficile della guerra?", a: "Perché la guerra sembra una soluzione rapida, ma lascia macerie e odio. Filosofi come Kant hanno immaginato una «pace perpetua» fondata sul diritto e sul dialogo. Costruire la pace richiede più coraggio che sparare." },
      options: [
        { text: "Dico: «Difendersi può essere necessario, ma la guerra va evitata con il dialogo e il diritto».", stars: 2, feedback: "Risposta matura! Riconosce i limiti della guerra e indica la strada più difficile ma più giusta: la pace." },
        { text: "Dico: «La guerra è sempre sbagliata, punto. Chi si difende è come chi attacca».", stars: 1, feedback: "La pace è l’ideale, ma la storia è più complessa: difendersi non è uguale ad aggredire. Il pensiero critico riflette, non semplifica." },
        { text: "Dico: «Se ci attaccano, dobbiamo rispondere con la forza: la pace si difende anche così».", stars: 1, feedback: "La difesa è comprensibile, ma la forza non è l’unica risposta. Il pensiero critico cerca anche vie diplomatiche." }
      ]
    },
    {
      id: "ambiente", icon: "🌡️", theme: "Ambiente", title: "Il clima e la mia vita",
      situation: "Senti parlare di cambiamento climatico: ghiacciai che si sciolgono, stagioni strane, eventi estremi. Pensi: «Ma che cosa posso fare io?»",
      question: "Di chi è la responsabilità del pianeta?",
      why: { q: "Perché i piccoli gesti contano anche per il clima?", a: "Perché il clima è un «bene comune»: nessuno lo possiede e tutti lo danneggiano o lo curano. Se ognuno pensa «lo faccio solo io», alla fine nessuno fa niente. Cambiare abitudini e chiedere leggi giuste sono due facce della stessa responsabilità." },
      options: [
        { text: "Cambio le mie abitudini e partecipo a iniziative per il clima.", stars: 2, feedback: "Esatto! Impegno personale e impegno collettivo insieme: il pianeta è la casa di tutti." },
        { text: "Penso: «Tanto la mia parte è piccolissima» e non cambio niente, ma mi sento in colpa.", stars: 1, feedback: "Se tutti pensano così, nessuno fa la propria parte. La somma di tanti «piccolissimi» gesti è enorme." },
        { text: "Dico: «È colpa solo dei grandi», e non faccio nulla.", stars: 1, feedback: "Le scelte dei potenti pesano molto, ma anche i cittadini contano: con i consumi, il voto e le richieste. La responsabilità non si scarica su altri." }
      ]
    },
    {
      id: "animali", icon: "🐄", theme: "Diritti animali", title: "Gli animali e il nostro piatto",
      situation: "A tavola qualcuno dice: «Gli animali sono fatti per essere mangiati». Tu pensi agli animali che amiamo, come i cani e i gatti.",
      question: "Che rapporto abbiamo con gli animali?",
      why: { q: "Perché gli animali non sono «cose»?", a: "Perché provano dolore, paura e affetto. Il filosofo Peter Singer, nel Novecento, ha chiesto di considerare gli interessi degli animali, non solo quelli degli esseri umani. Mangiare carne non è un crimine, ma chiedersi come trattiamo gli animali è una domanda etica seria." },
      options: [
        { text: "Dico: «Possiamo mangiare carne, ma non dovremmo far soffrire inutilmente gli animali».", stars: 2, feedback: "Risposta equilibrata! Il rispetto per gli animali si misura anche in come vengono allevati e trattati." },
        { text: "Dico: «Gli animali sono solo cibo e non provano niente».", stars: 1, feedback: "Sappiamo che provano dolore e paura. Ignorarlo rende il nostro rapporto con loro più povero, non più libero." },
        { text: "Dico che nessuno dovrebbe mangiare carne, e chi lo fa è una persona cattiva.", stars: 1, feedback: "Scegliere di non mangiare carne è una scelta etica rispettabile, ma giudicare gli altri con ferocia non aiuta il dialogo." }
      ]
    },
    {
      id: "felicita", icon: "🌞", theme: "Felicità", title: "Voglio di più",
      situation: "Hai appena ricevuto un regalo che desideravi. Sei felice. Dopo due giorni vedi una cosa nuova e pensi: «Mi servirebbe anche quella».",
      question: "Che cos’è la felicità?",
      why: { q: "Perché i desideri non finiscono mai?", a: "Perché il desiderio si accende sempre di nuovo: appena lo ottieni, ne nasce un altro. Epicuro distingueva i desideri naturali, come il cibo e l’amicizia, dai desideri vani, come il lusso e il successo. La felicità non è avere tutto, ma godere di ciò che vale." },
      options: [
        { text: "Mi fermo a godermi quello che ho e mi chiedo: «Di che cosa ho davvero bisogno?»", stars: 2, feedback: "Bellissima domanda! Distinguere i bisogni dai capricci è una delle lezioni più antiche della filosofia." },
        { text: "Faccio subito una lista di altre cose da comprare.", stars: 1, feedback: "Riempire la lista non riempie la felicità. Prova a chiederti: quanto durano davvero questi desideri?" },
        { text: "Decido che non sarò mai felice se non avrò tutto.", stars: 1, feedback: "Volere tutto vuol dire non essere mai sazi. La felicità cresce quando impari a riconoscere il bene che hai." }
      ]
    },
    {
      id: "successo", icon: "🏆", theme: "Successo", title: "Il voto più alto",
      situation: "In classe c’è chi ha sempre il voto più alto ed è ammirato da tutti, e chi studia tanto ma prende voti bassi. Ti chiedi che cosa vuol dire «riuscire».",
      question: "Che cosa vuol dire avere successo?",
      why: { q: "Perché il successo non è solo una classifica?", a: "Perché una classifica misura una cosa sola: una prestazione. Ma una vita riuscita comprende anche la gentilezza, la curiosità, l’onestà e le relazioni. Aristotele chiamava «eudaimonia» il fiorire della persona: non vincere contro gli altri, ma diventare pienamente sé stessi." },
      options: [
        { text: "Dico: «Riuscire vuol dire diventare la persona che posso essere».", stars: 2, feedback: "Bellissimo! Il successo più vero è la crescita personale, non la gara." },
        { text: "Dico: «Riuscire vuol dire essere il primo della classe, e basta».", stars: 1, feedback: "I voti sono importanti, ma sono una parte. Chi ha solo voti e nessuna curiosità rischia di fermarsi presto." },
        { text: "Dico: «Se non sono il primo, sono un fallito», e mi abbasso.", stars: 1, feedback: "Pensarlo fa male e non è vero. Ogni persona cresce con tempi e strade diverse: la gara contro sé stessi è già abbastanza." }
      ]
    },
    {
      id: "potere", icon: "👑", theme: "Potere", title: "Il capo del gruppo",
      situation: "Nel gruppo c’è un ragazzo simpatico che decide tutto: chi partecipa, che cosa si fa, chi resta fuori. Gli altri non osano contraddirlo.",
      question: "Che cosa rende legittimo un potere?",
      why: { q: "Perché il potere ha bisogno di limiti?", a: "Perché chi ha potere può usarlo per il bene di tutti o solo per sé. Platone e Aristotele dicevano che il potere giusto è quello che serve alla comunità, non a chi lo detiene. Anche «il capo» di un gruppo di amici deve ascoltare, altrimenti comanda invece di guidare." },
      options: [
        { text: "Propongo che le decisioni si prendano insieme, anche ascoltando chi non parla mai.", stars: 2, feedback: "Ottima idea! Un gruppo sano si basa sull’ascolto e sulla partecipazione, non sulla paura." },
        { text: "Sto zitto: è più facile andare d’accordo con il capo.", stars: 1, feedback: "Andare d’accordo tacendo prepara il terreno a un gruppo ingiusto. La tua voce è un contrappeso." },
        { text: "Sfido il capo con un altro gruppo ancora più esclusivo.", stars: 1, feedback: "Sostituire un potere con un altro potere non risolve: cambiano i capi, non il modo di stare insieme." }
      ]
    },
    {
      id: "consenso", icon: "🤝", theme: "Pressione", title: "Dire no agli amici",
      situation: "Gli amici ti spingono a fare una cosa che non ti convince — trasgredire una regola, prendere in giro qualcuno, provare qualcosa di rischioso. Dicono: «Se sei nostro amico, lo fai».",
      question: "Quanto contano gli altri nelle mie scelte?",
      why: { q: "Perché dire «no» può essere un atto di libertà?", a: "Perché la libertà non è fare quello che fanno tutti: è scegliere secondo la propria coscienza. Kant diceva: «Abbi il coraggio di usare il tuo intelletto». Dire «no» agli amici richiede coraggio, ma un’amicizia che ricatta non è vera amicizia." },
      options: [
        { text: "Dico: «Vi voglio bene, ma su questo non ci sto».", stars: 2, feedback: "Bravissimo! Un «no» detto con calma e senza aggressione è la prova di una personalità libera." },
        { text: "Faccio quello che dicono: non voglio perderli, anche se non mi va.", stars: 1, feedback: "La paura di restare soli è forte. Ma se per restare devi tradire te stesso, il prezzo è troppo alto." },
        { text: "Litigo e li accuso di essere cattivi amici, e me ne vado.", stars: 1, feedback: "Il «no» è giusto, ma le parole dure chiudono il dialogo. Prova a dire con calma: «Questo non lo faccio»." }
      ]
    },
    {
      id: "tempo", icon: "⏳", theme: "Tempo", title: "La noia",
      situation: "Non hai niente da fare, il telefono è scarico e fuori piove. Ti annoi. Cominci a guardare il soffitto.",
      question: "La noia è un male o può essere utile?",
      why: { q: "Perché la noia può accendere la creatività?", a: "Perché quando non c’è niente da fare, la mente comincia a cercare. Filosofi e artisti hanno spesso avuto le idee migliori nei momenti vuoti. Pascal diceva che l’uomo fugge dalla noia per non pensare alle domande importanti." },
      options: [
        { text: "Lascio la noia un po’ e poi provo a inventarmi qualcosa: scrivo, disegno, osservo.", stars: 2, feedback: "Bellissimo! La noia è una porta: se non scappi subito, ti porta alla creatività." },
        { text: "Prendo il telefono e scorro video finché non si ricarica.", stars: 1, feedback: "Riempire il vuoto con lo schermo è facile, ma non fa nascere idee. Prova a resistere cinque minuti." },
        { text: "Mi lamento e dico: «Non c’è mai niente da fare!»", stars: 1, feedback: "Il lamento spegne la fantasia. Chiediti: «Che cosa potrei inventare con quello che ho qui?»" }
      ]
    },
    {
      id: "sofferenza", icon: "💔", theme: "Bene e male", title: "Perché il dolore?",
      situation: "Vedi un servizio su bambini che soffrono per una guerra o una malattia. Ti chiedi: «Se il mondo è stato creato bene, perché esiste il male?»",
      question: "Perché esiste la sofferenza?",
      why: { q: "Perché i filosofi si chiedono perché esiste il male?", a: "Perché è una delle domande più antiche: se c’è un Dio buono, perché permette il dolore innocente? Alcuni rispondono che l’uomo è libero e può scegliere il male; altri che il dolore resta un mistero da non giustificare mai. La domanda resta il compito più difficile della ragione." },
      options: [
        { text: "Dico: «Non so spiegarlo, ma posso fare qualcosa per chi soffre».", stars: 2, feedback: "Risposta saggia e generosa! Lottare contro il dolore, anche in piccolo, è più utile di ogni spiegazione." },
        { text: "Dico: «Se il dolore esiste, allora non esiste nessun bene».", stars: 1, feedback: "Il dolore è reale, ma anche la solidarietà e la cura lo sono. Una risposta troppo veloce non rende giustizia alla complessità." },
        { text: "Dico: «La sofferenza degli altri non mi riguarda».", stars: 1, feedback: "Chiudere gli occhi è comodo, ma rende il mondo più freddo. La nostra attenzione può già essere un aiuto." }
      ]
    },
    {
      id: "fede", icon: "🪔", theme: "Fede", title: "Credere e dubitare",
      situation: "Un amico crede in Dio, un altro dice di non credere. Ognuno chiede a te: «Tu che cosa pensi?» Tu non hai una risposta sicura.",
      question: "Si può dubitare e avere fede?",
      why: { q: "Perché il dubbio può essere una strada verso la fede?", a: "Perché credere senza mai porsi domande è abitudine, non fede. Agostino e Tommaso d’Aquino cercavano di capire ciò in cui credevano, e il dubbio li spingeva a studiare. Rispettare chi crede e chi non crede è la base della convivenza." },
      options: [
        { text: "Dico: «Ci penso ancora, e rispetto chi crede e chi non crede».", stars: 2, feedback: "Onesto e rispettoso! Le domande più grandi non hanno risposte facili: portarle con sé è già filosofia." },
        { text: "Dico: «Chi non crede è una persona cattiva».", stars: 1, feedback: "La fede non si misura disprezzando gli altri. Molte persone buone credono e molte altre buone non credono." },
        { text: "Dico: «Basta, non voglio pensarci: è una cosa da adulti».", stars: 1, feedback: "Le domande su Dio e sul senso della vita riguardano tutti. Puoi affrontarle piano piano, parlando con chi ti ascolta." }
      ]
    },
    {
      id: "identita", icon: "🪞", theme: "Identità", title: "Chi sono io?",
      situation: "Ti chiedono di descriverti in tre parole. Scrivi: «studente, figlio, amico». Poi pensi: «Ma se cambio scuola e amici? Chi sono davvero?»",
      question: "Che cosa mi rende me stesso nel tempo?",
      why: { q: "Perché non siamo solo i nostri ruoli?", a: "Perché i ruoli cambiano: la scuola, gli amici, le abitudini. Ma resta qualcosa: la memoria di quello che abbiamo vissuto, i valori che scegliamo, il modo in cui pensiamo. Locke diceva che l’identità è la continuità della coscienza; Hume, che siamo un flusso di esperienze." },
      options: [
        { text: "Dico: «Sono le mie scelte e le persone che amo a rendermi me stesso».", stars: 2, feedback: "Bella risposta! L’identità non è una fotografia: è la storia che costruiamo scegliendo." },
        { text: "Dico: «Sono solo il mio nome e il mio aspetto», e mi fermo lì.", stars: 1, feedback: "Nome e aspetto sono una parte, ma non tutta. Dentro di te c’è molto più di ciò che si vede allo specchio." },
        { text: "Dico: «Non so chi sono, quindi sono nessuno», e mi arrendo.", stars: 1, feedback: "Non sapere ancora è una tappa normale: l’identità si costruisce con il tempo, con le domande e con le esperienze." }
      ]
    },
    {
      id: "apparenza", icon: "📷", theme: "Bellezza", title: "I filtri e lo specchio",
      situation: "Sui social tutti sembrano perfetti: luci, filtri, sorrisi. Tu ti guardi allo specchio e pensi: «Perché non sono come loro?»",
      question: "Che cosa rende bella una persona?",
      why: { q: "Perché le immagini perfette dei social sono un inganno?", a: "Perché mostrano solo un istante scelto e ritoccato. Dietro ogni foto «perfetta» c’è una vita normale, con insicurezze e giornate difficili. La vera bellezza non è una maschera: è l’armonia tra ciò che siamo e ciò che mostriamo." },
      options: [
        { text: "Dico: «Le foto perfette sono solo un momento scelto: io valgo per quello che sono».", stars: 2, feedback: "Esatto! Smontare l’inganno della perfezione è un atto di libertà e di autostima." },
        { text: "Passo ore a confrontarmi e a modificare le mie foto.", stars: 1, feedback: "Confrontarsi con immagini ritoccate è una gara persa in partenza. La tua unicità non ha bisogno di filtri." },
        { text: "Dico: «Voglio piacere agli altri, quindi mi preoccupo molto del mio aspetto».", stars: 1, feedback: "Preoccuparsi dell’aspetto è normale, ma non è tutto. Il valore di una persona non si misura in «mi piace»." }
      ]
    },
    {
      id: "compromesso", icon: "🚋", theme: "Etica", title: "Il dilemma del carrello",
      situation: "Immagina un carrello che rotola senza freni verso cinque persone. Puoi azionare una leva per deviarlo su un altro binario, dove c’è una sola persona. Che cosa fai?",
      question: "Si può fare un male per evitare un male più grande?",
      why: { q: "Perché il dilemma del carrello divide i filosofi?", a: "Perché mette in tensione due principi: «non fare mai del male a un innocente» e «salva il maggior numero di persone». Gli utilitaristi scelgono la leva, Kant direbbe che non si può usare una persona come mezzo. Non c’è una risposta facile: il valore del dilemma è obbligarci a pensare." },
      options: [
        { text: "Dico: «Tiro la leva: salvare cinque vite vale più di una».", stars: 2, feedback: "Hai scelto di salvare il maggior numero: è la risposta utilitarista, motivata e difendibile." },
        { text: "Dico: «Non tiro la leva: non posso usare una persona come mezzo».", stars: 2, feedback: "Hai scelto di non fare del male a un innocente: è la risposta kantiana, motivata e difendibile." },
        { text: "Dico: «Non faccio niente, così non mi sporco le mani».", stars: 1, feedback: "Non scegliere è ancora una scelta, con le sue conseguenze. Anche la comodità, a volte, ha un costo etico." }
      ]
    },
    {
      id: "promessa_verita", icon: "🤫", theme: "Lealtà", title: "La promessa e la verità",
      situation: "Hai promesso al tuo migliore amico di non raccontare un suo segreto. Scopri però che quel segreto potrebbe mettere in difficoltà un’altra persona.",
      question: "Che cosa si fa quando la lealtà e la verità vanno in conflitto?",
      why: { q: "Perché alcuni dilemmi non hanno una risposta facile?", a: "Perché qui entrano in gioco valori diversi: la lealtà verso un amico, la responsabilità verso chi potrebbe essere danneggiato, la verità e le conseguenze delle nostre azioni. Kant direbbe che non si mente mai; l’utilitarismo guarderebbe alle conseguenze. Il dilemma non serve a indovinare la risposta giusta: serve a imparare a pesare i valori e a cercare soluzioni che non tradiscano nessuno." },
      options: [
        { text: "Mantengo la promessa, ma cerco di convincere l’amico a dire la verità lui stesso.", stars: 2, feedback: "Hai cercato una via che rispetta la lealtà e insieme la responsabilità. Non è sempre possibile, ma tentare è già filosofia." },
        { text: "Racconto tutto, perché la verità viene prima di ogni promessa.", stars: 2, feedback: "Hai messo la verità e la responsabilità verso gli altri al primo posto. È una scelta motivata e difendibile." },
        { text: "Cerco un’altra soluzione: parlo con un adulto di fiducia senza tradire nessuno.", stars: 1, feedback: "Hai cercato una terza via: non rompere il legame e non voltare le spalle a chi è in difficoltà. Anche questo è un modo di ragionare." }
      ]
    },
    {
      id: "sapere", icon: "📚", theme: "Sapere", title: "A che serve studiare?",
      situation: "Un giorno ti chiedi: «Perché devo studiare cose che poi magari non userò? A che cosa serve la scuola?»",
      question: "Che cosa impariamo a scuola, oltre alle materie?",
      why: { q: "Perché studiare non è solo accumulare nozioni?", a: "Perché studiare allena il pensiero: a leggere, a discutere, a riconoscere un errore, a capire il mondo. Socrate diceva che una vita senza ricerca non vale la pena di essere vissuta. Le nozioni cambiano, ma la capacità di pensare resta per sempre." },
      options: [
        { text: "Dico: «Studio anche per imparare a pensare e a capire il mondo, non solo per i voti».", stars: 2, feedback: "Bellissimo! La scuola non è un magazzino di nozioni: è una palestra di pensiero." },
        { text: "Dico: «Se una cosa non serve per il lavoro, non ha senso studiarla».", stars: 1, feedback: "Il lavoro cambia, e il mondo cambia con lui. Una mente allenata a capire vale più di una qualifica sola." },
        { text: "Dico: «Si studia solo per obbedire agli adulti».", stars: 1, feedback: "Obbedire senza capire rende la scuola noiosa. Chiediti piuttosto: che cosa vorrei sapere davvero?" }
      ]
    },
    {
      id: "famiglia", icon: "🏠", theme: "Famiglia", title: "Il litigio con i genitori",
      situation: "Vuoi andare a una festa, ma i tuoi genitori dicono no. Discutete e alzi la voce. Poi vai in camera e sbatti la porta.",
      question: "Che cosa si fa quando si è in conflitto con chi ci vuole bene?",
      why: { q: "Perché il conflitto può essere utile?", a: "Perché dove ci sono persone diverse, ci sono anche opinioni diverse. Il conflitto non è il male: il male è non saperlo affrontare. Ascoltare le ragioni dell’altro e spiegare le proprie con calma si chiama «dialogo», ed è la base della vita comune." },
      options: [
        { text: "Dopo essermi calmato, vado a parlarne con calma.", stars: 2, feedback: "Bravissimo! Trasformare un litigio in dialogo richiede maturità e fa crescere la fiducia." },
        { text: "Sto chiuso in camera e non parlo per tutta la sera, ma non risolvo nulla.", stars: 1, feedback: "Il silenzio punisce l’altro, ma non risolve. Le buone ragioni crescono quando si ha il coraggio di dire e di ascoltare." },
        { text: "Dico: «Non mi capite mai!» e vado via, sbattendo la porta.", stars: 1, feedback: "La frase accusa, non spiega. Prova a dire che cosa vuoi e che cosa temi: è più difficile, ma funziona." }
      ]
    },
    {
      id: "futuro", icon: "🔭", theme: "Futuro", title: "E dopo?",
      situation: "Si avvicina la scelta della scuola superiore. Tutti hanno un’opinione: i genitori, gli amici, gli insegnanti. Tu hai paura di sbagliare.",
      question: "Come si affronta l’incertezza del futuro?",
      why: { q: "Perché non possiamo sapere tutto in anticipo?", a: "Perché il futuro non è scritto: si costruisce con le scelte di oggi. Non esiste una scelta perfetta che garantisca tutto; esiste la scelta che, ragionando, ci somiglia di più. Kierkegaard diceva: «La vita si comprende guardando indietro, ma si deve vivere guardando avanti»." },
      options: [
        { text: "Raccolgo le informazioni, ascolto i consigli e poi scelgo quello che mi somiglia di più.", stars: 2, feedback: "Ottimo metodo! Né subire le scelte degli altri né decidere a caso: informarsi, riflettere, scegliere." },
        { text: "Faccio scegliere ai miei genitori: così se va male non è colpa mia.", stars: 1, feedback: "La responsabilità spaventa, ma evitarla non protegge: la tua vita resta tua. Meglio partecipare alla scelta." },
        { text: "Scelgo come i miei amici, così stiamo insieme.", stars: 1, feedback: "Stare con gli amici è bello, ma la scuola superiore dura anni: sceglierla per gli altri potrebbe non essere giusto per te." }
      ]
    },
    {
      id: "soldi", icon: "💳", theme: "Consumo", title: "Comprare per essere felici",
      situation: "La pubblicità dice: «Compralo! Sarai felice». Hai visto un paio di scarpe «firmate» che tutti vogliono. Costano tantissimo.",
      question: "Le cose ci fanno felici?",
      why: { q: "Perché la pubblicità promette felicità?", a: "Perché spesso non propone soltanto un oggetto: associa l’acquisto a un’immagine di felicità, successo o appartenenza. Zygmunt Bauman ha analizzato una società in cui il consumo contribuisce a costruire identità e desideri. Questo non significa che comprare sia sempre sbagliato: la domanda è se stiamo scegliendo noi o seguendo un desiderio costruito da altri." },
      options: [
        { text: "Dico: «Se compro solo per la marca, sto comprando un’immagine».", stars: 2, feedback: "Consapevole! Distinguere ciò che voglio da ciò che vogliono farti desiderare è una forma di libertà." },
        { text: "Faccio di tutto per comprarle: senza quelle scarpe non valgo niente, dico.", stars: 1, feedback: "Nessun oggetto dà valore a una persona. Se devi dimostrare chi sei con una marca, la marca decide per te." },
        { text: "Le compro a rate, tanto la pubblicità dice che sarò felice, e mi indebito.", stars: 1, feedback: "Le rate arrivano ogni mese; la felicità promessa, di solito, no. Prova a chiederti che cosa desideri davvero." }
      ]
    }
  ];
})();
