/* Gufo Perché — italiano, fascia scuola media: 30 domande del nostro tempo. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["media"].cards = [
    {
      id: "like", icon: "📱", theme: "Identità", title: "I like e la mia foto",
      situation: "Pubblichi una foto. Riceve pochi «mi piace» e qualcuno commenta con una battuta. Cancelli la foto.",
      question: "Quanto conta quello che gli altri pensano di noi?",
      why: { q: "Quanto contano i «mi piace»?", a: "Un «mi piace» registra una reazione, non racconta chi sei. Hannah Arendt ha descritto il pensare come un dialogo silenzioso con sé stessi: una buona occasione per domandarsi se stiamo scegliendo in base a ciò che riteniamo importante o soltanto per ottenere approvazione. Ma l’approvazione degli altri può anche far piacere. Tu che cosa ne pensi?" },
      options: [
        { text: "Provo a capire perché mi ha ferito quel commento: la foto mi piaceva, e forse basta così.", feedback: "Un «mi piace» registra una reazione, non racconta chi sei. Chiedersi se la foto ti rappresenta sposta l’attenzione dal giudizio degli altri a quello che pensi tu." },
        { text: "La lascio cancellata per ora: non mi va di sentirmi giudicato, e forse quella foto non era per questo gruppo.", feedback: "Togliere una foto può proteggere da un giudizio che ferisce. Alcuni lo fanno per stare tranquilli, altri per capire che cosa condividere e con chi." },
        { text: "La ripubblico con un’altra didascalia, più leggera, per far vedere che la battuta non mi tocca.", feedback: "Rispondere con ironia può cambiare il tono di un commento. Può anche alimentare la discussione: dipende da che cosa vuoi ottenere." }
      ]
    },
    {
      id: "fake", icon: "📰", theme: "Verità", title: "La notizia da condividere",
      situation: "Nel gruppo della classe arriva una notizia scandalosa su una persona famosa. Sembra vera: c’è una foto e tanti la condividono.",
      question: "Come si distingue una notizia vera da una falsa?",
      why: { q: "Come si riconosce una notizia vera?", a: "Dire «è vero» perché lo dicono tutti non è un buon motivo. Una notizia va verificata: chi lo dice? quali prove ci sono? Se non ci sono, si sospende il giudizio. Socrate chiamava «sapienza» sapere di non sapere. A volte però chiedere prove a tutto può stancare: dove metti il confine?" },
      options: [
        { text: "Non la condivido e cerco la fonte: chi lo dice? Ci sono prove?", feedback: "Cercare la fonte è un modo per non farsi guidare dalle apparenze. Controllare richiede tempo, e a volte la notizia è proprio vera." },
        { text: "La condivido con un «dicono che…»: così nessuno può dire che l’ho inventata io.", feedback: "Scrivere «dicono che» prende le distanze, ma il messaggio arriva lo stesso. Una notizia falsa può fare molto male a una persona, anche con un punto di domanda." },
        { text: "La mando agli amici come battuta: si capisce che non è vera.", feedback: "Una battuta può sembrare innocua a chi la scrive. Chi la riceve può crederci e passarla ad altri: il tono scherzoso non accompagna sempre il messaggio." }
      ]
    },
    {
      id: "ai", icon: "🤖", theme: "Tecnologia", title: "Il compito con l’intelligenza artificiale",
      situation: "Devi scrivere un testo per scuola. Un’app di intelligenza artificiale lo scrive in dieci secondi. La maestra non se ne accorgerà.",
      question: "Che cosa vuol dire imparare davvero?",
      why: { q: "Che cosa vuol dire imparare davvero?", a: "Uno strumento può aiutarti a produrre un testo senza garantirti che tu abbia capito ciò che contiene. L’IA può essere utile per cercare spunti, confrontare idee o rivedere una bozza; la responsabilità di verificare, comprendere e dichiarare come l’hai usata resta tua. La maieutica socratica, il dialogo che aiuta a far emergere le idee, ricorda che imparare non è soltanto ricevere una risposta. Però l’IA può anche aiutare a capire meglio. Tu che cosa ne pensi?" },
      options: [
        { text: "Scrivo prima una bozza mia, poi chiedo all’IA di suggerirmi come migliorarla.", feedback: "Una bozza propria dà qualcosa su cui ragionare. I suggerimenti dello strumento possono essere utili o fuori strada: ogni modifica va verificata." },
        { text: "Chiedo all’IA spiegazioni e domande sull’argomento, poi scrivo io il testo.", feedback: "L’IA può funzionare come un compagno che interroga. La maieutica socratica ricorda che imparare non è ricevere una risposta, ma arrivare a capirla." },
        { text: "Faccio scrivere all’IA una bozza, poi la riscrivo e controllo ogni frase.", feedback: "Una bozza pronta fa risparmiare tempo, o toglie il momento in cui nascono le idee. I compiti chiedono spesso di dire come si è lavorato: dichiarare l’uso dell’IA fa parte del patto con la maestra." }
      ]
    },
    {
      id: "cyberbullismo", icon: "💻", theme: "Responsabilità", title: "Il gruppo contro uno",
      situation: "In un gruppo online alcuni compagni prendono in giro uno studente. Un amico aggiunge una battuta e ti invita a fare lo stesso.",
      question: "Che responsabilità ho per ciò che accade online?",
      why: { q: "Che cosa può fare ciascuno di noi online?", a: "Un messaggio può raggiungere molte persone e restare visibile anche dopo che chi l’ha scritto ha smesso di pensarci. Non sei responsabile di tutto ciò che fanno gli altri, ma puoi scegliere di non alimentare l’attacco, sostenere chi è preso di mira e chiedere aiuto a un adulto. A volte anche un silenzio può pesare. Tu che cosa faresti?" },
      options: [
        { text: "Non partecipo e scrivo in privato allo studente: «Non sono d’accordo con loro, ci sono io».", feedback: "Scrivere in privato a chi è preso di mira offre un appoggio concreto. Resta il dubbio se basti, o se serva anche parlarne nel gruppo o con un adulto." },
        { text: "Parlo con i compagni che scrivono, uno per uno: forse smettono senza bisogno di una scenata.", feedback: "Parlare a quattr’occhi può far cambiare idea senza mettere qualcuno alla gogna. Può anche non bastare, se il gruppo trova forza nella complicità." },
        { text: "Esco dal gruppo senza dire niente: non voglio essere parte di questo.", feedback: "Uscire dichiara che non condividi quel modo di stare insieme. Chi è preso di mira, però, resta nel gruppo da solo." }
      ]
    },
    {
      id: "caverna", icon: "🕯️", theme: "Conoscenza", title: "La caverna di Platone",
      situation: "Immagina persone incatenate in una caverna che vedono solo ombre sulla parete. Credono che le ombre siano tutto il mondo. Uno di loro riesce a uscire e vede il sole.",
      question: "Che cosa faresti se uscissi dalla caverna?",
      why: { q: "Perché Platone racconta la caverna?", a: "Nel racconto di Platone, i prigionieri scambiano le ombre per la realtà perché non hanno mai visto altro. Uscire dalla caverna rappresenta un percorso difficile di conoscenza e trasformazione. Il mito invita anche a domandarci perché, a volte, facciamo fatica ad accettare idee che mettono in discussione ciò che credevamo." },
      options: [
        { text: "Tornerei a raccontare agli altri che cosa ho visto, senza pretendere che mi credano.", feedback: "Nel mito, chi esce torna tra gli altri: la conoscenza vale di più se si condivide. Tornare costa fatica, perché gli altri possono non crederti." },
        { text: "Resto fuori: chi vuole sapere può fare il mio stesso percorso.", feedback: "Restare fuori è una scelta comprensibile: chi ha conosciuto qualcosa di nuovo può aver bisogno di tempo. Platone legge il ritorno come un dovere; altri leggono il diritto di godere di ciò che si è capito." },
        { text: "Tornerei, ma prima ascolterei che cosa pensano loro: forse hanno visto qualcosa che io non so.", feedback: "Ascoltare prima di parlare trasforma il ritorno in un dialogo. Una domanda: gli altri possono vedere altro, o in fondo è la stessa caverna?" }
      ]
    },
    {
      id: "bullo", icon: "🛡️", theme: "Coraggio", title: "Il prepotente del corridoio",
      situation: "Un ragazzo più grande fa cadere i libri di un compagno e ride. Gli altri si allontanano. Tu sei lì vicino.",
      question: "Che cosa si può fare davanti a una prepotenza?",
      why: { q: "Che cosa si può fare davanti a una prepotenza?", a: "La paura è comprensibile, ma non deve lasciarti senza possibilità di agire. Non devi affrontare il prepotente da solo: puoi stare accanto alla persona colpita, documentare ciò che accade senza diffonderlo e chiedere aiuto a un adulto. La responsabilità non coincide con l’esporsi a un pericolo. Alcuni pensano che intervenire sia sempre un dovere: tu che cosa ne pensi?" },
      options: [
        { text: "Aiuto il compagno a raccogliere i libri e poi ne parlo con un adulto.", feedback: "Stare vicino a chi è stato colpito e coinvolgere un adulto spezza la solitudine. Resta da vedere se l’adulto interviene senza esporre il compagno." },
        { text: "Non intervengo in quel momento, ma dopo vado dal compagno a chiedergli come sta.", feedback: "Farsi vedere dopo può essere un modo di esserci senza esporsi. Chi ha subito la prepotenza, però, può aver sentito la solitudine anche in quel momento." },
        { text: "Dico al ragazzo più grande, davanti agli altri: «Non è divertente, smetti».", feedback: "Prendere posizione davanti agli altri può fermare la prepotenza, o spostarla su di te. La paura è umana: la domanda è che cosa vuoi rischiare." }
      ]
    },
    {
      id: "morte", icon: "🌌", theme: "Morte", title: "Perché si muore?",
      situation: "È morto il padre di un tuo compagno. Non sai cosa dirgli. E dentro di te nasce una domanda: «Perché si muore?»",
      question: "Che senso ha la morte nella vita?",
      why: { q: "Che cosa pensano i filosofi della morte?", a: "La consapevolezza della nostra finitezza può farci riflettere su come usiamo il tempo e su ciò che conta. Epicuro cercava di ridurre la paura della morte, ma non esiste una frase che cancelli il dolore di un lutto. Davanti alla perdita di qualcuno, spesso la cosa più importante è esserci, senza pretendere di trovare subito una spiegazione. Tu che cosa ne pensi?" },
      options: [
        { text: "Gli dico: «Mi dispiace. Se vuoi, ci sono».", feedback: "Poche parole sincere possono dire più di molti discorsi. Non tutti, però, vogliono parlarne subito." },
        { text: "Gli sto vicino senza dire niente: forse le parole adesso lo farebbero stare peggio.", feedback: "La presenza silenziosa è un modo di esserci. C’è il rischio che l’altro la prenda per indifferenza: una frase breve può sciogliere il dubbio." },
        { text: "Gli dico: «Su, non pensarci» e gli propongo di giocare insieme.", feedback: "Proporre un gioco fa vedere che la vita continua. Alcuni lo vivono come una cura, altri come una fuga: dipende dal momento e dalla persona." }
      ]
    },
    {
      id: "amore", icon: "❤️", theme: "Amore", title: "Gelosia e libertà",
      situation: "Una persona a cui vuoi molto bene passa tanto tempo con altri amici. Tu ti senti geloso e vorresti che stesse solo con te.",
      question: "Amare vuol dire tenere l’altro per sé?",
      why: { q: "Che cosa vuol dire amare?", a: "C’è chi pensa che chi ama voglia la libertà dell’altro, non la sua gabbia. Simone de Beauvoir scriveva che l’amore vero riconosce l’altro come persona libera, non come cosa da possedere. La gelosia dice paura, non affetto. Ma c’è chi pensa che un po’ di gelosia faccia parte dell’amore. Tu che cosa ne pensi?" },
      options: [
        { text: "Ne parlo con sincerità: gli dico che mi sento insicuro, senza accusarlo.", feedback: "Dire la propria paura senza accusare apre un confronto. L’altra persona può ascoltare, o sentirsi comunque sotto esame." },
        { text: "Chiedo un po’ più di tempo da passare insieme: sento la sua mancanza.", feedback: "Chiedere più tempo per sé è un modo di dire che ci tieni. Una richiesta può diventare un conto da pagare: dipende se resta un desiderio o diventa una condizione." },
        { text: "Controllo il suo telefono quando si allontana: se non c’è niente, smetto di preoccuparmi.", feedback: "Cercare prove può dare sollievo per un po’. La fiducia che dipende da un controllo continuo chiede di essere ripetuta: la domanda è che cosa davvero ti rassicura." }
      ]
    },
    {
      id: "liberta", icon: "🕊️", theme: "Libertà", title: "Siamo davvero liberi?",
      situation: "Dici: «Voglio essere libero di fare quello che voglio». Il tuo amico risponde: «Ma se fai quello che vuoi, perché poi ti lamenti delle conseguenze?»",
      question: "Libertà vuol dire fare quello che si vuole?",
      why: { q: "Libertà vuol dire fare quello che si vuole?", a: "Ogni scelta che facciamo ci dice chi siamo. Sartre scriveva che «l’uomo è condannato a essere libero»: non possiamo non scegliere, e ogni scelta lascia un segno. C’è chi dice che libero è chi non ha limiti e chi dice che libero è chi sceglie sapendo quello che fa. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Hai ragione: sono libero, quindi sono anche responsabile delle mie scelte».", feedback: "Legare libertà e responsabilità vuol dire che ogni scelta lascia un segno. Resta il problema di chi non ha scelto le condizioni in cui vive." },
        { text: "Dico: «Se faccio quello che voglio, poi sono io a pagare le conseguenze: è un affare mio».", feedback: "Prendersi le proprie conseguenze è una forma di libertà. A volte, però, le conseguenze ricadono anche sugli altri." },
        { text: "Dico: «Allora non siamo davvero liberi: dipendiamo dalle regole e dagli altri».", feedback: "Sartre direbbe che anche non scegliere è una scelta. L’ambiente e le aspettative degli altri pesano: quanto, e si possono cambiare?" }
      ]
    },
    {
      id: "regole", icon: "🏛️", theme: "Giustizia", title: "Una regola ingiusta",
      situation: "A scuola c’è una regola che ti sembra ingiusta: chi arriva tardi resta fuori anche se aveva un buon motivo. Vuoi contestarla.",
      question: "Quando una regola è ingiusta, che cosa si può fare?",
      why: { q: "Quando una legge è ingiusta, che cosa si può fare?", a: "La disobbedienza civile, come la chiamava Thoreau e come faceva Gandhi, non è violenza: è dire pubblicamente «questa legge è sbagliata» e accettarne le conseguenze per cambiarla. Antigone, nella tragedia di Sofocle, sfida una legge ingiusta in nome di un dovere più grande. C’è però chi pensa che le leggi vanno rispettate comunque. Tu che cosa faresti?" },
      options: [
        { text: "Ne parlo con calma con i rappresentanti e con la scuola, e propongo una regola diversa.", feedback: "Proporre un cambiamento attraverso il dialogo richiede tempo e ascolto. Qualcuno può obiettare che le vie ufficiali sono lente." },
        { text: "Non rispetto la regola e lo dico apertamente, andando incontro alle conseguenze.", feedback: "Dire pubblicamente che una regola è sbagliata e accettarne le conseguenze è la strada che Thoreau e Gandhi chiamarono disobbedienza civile. La domanda è se apre un cambiamento o rompe la convivenza." },
        { text: "Organizzo una protesta con i compagni, con cartelli e discorsi, senza violenza.", feedback: "Manifestare è un diritto e rende visibile il problema. Per cambiare una regola, però, servono anche qualcuno che ascolti le ragioni." }
      ]
    },
    {
      id: "pena", icon: "⚖️", theme: "Giustizia", title: "A che cosa serve la punizione?",
      situation: "Un compagno ha rotto una finestra della scuola giocando a palla. Alcuni chiedono una punizione esemplare, altri dicono che basta fargli riparare il danno.",
      question: "Perché si punisce?",
      why: { q: "A che cosa serve punire?", a: "La vendetta fa male per restituire il male, mentre la giustizia cerca di riparare e di impedire che si ripeta. Cesare Beccaria, nel Settecento, sosteneva che le pene devono essere giuste e umane, non crudeli. Punire può servire a insegnare, non a far soffrire. C’è anche chi chiede una punizione più dura. Tu che cosa ne pensi?" },
      options: [
        { text: "Propongo: il compagno aiuti a riparare il danno e nessuno lo umilia.", feedback: "Riparare il danno dà la possibilità di rimediare. Qualcuno chiede anche una conseguenza chiara, per non far passare il messaggio che rompere non costi nulla." },
        { text: "Chiedo una punizione esemplare: se nessuno paga, gli altri penseranno che si può fare.", feedback: "Una punizione esemplare spaventa chi guarda, ma può insegnare solo la paura. Beccaria chiedeva pene giuste e umane: la domanda è che cosa serve davvero a far capire l’errore." },
        { text: "Propongo di non punirlo: era un gioco, e lui si scusa di già.", feedback: "Perdonare un errore senza colpa può aiutare. Una finestra rotta, però, resta rotta: chi si fa carico del danno?" }
      ]
    },
    {
      id: "diversita", icon: "🌏", theme: "Pregiudizio", title: "Lo stereotipo",
      situation: "In una discussione qualcuno dice: «Le persone di quel posto sono tutte così». Tu conosci una persona di quel posto che è completamente diversa.",
      question: "Che cosa vuol dire «pregiudizio»?",
      why: { q: "Che cos’è un pregiudizio?", a: "Un pregiudizio giudica prima di conoscere: mette un’etichetta a milioni di persone. È un’idea senza esame. Un antidoto è conoscere, ascoltare e chiedersi: «Chi me lo dice? Su quale prova?» A volte però giudicare in fretta serve a orientarsi. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Conosco una persona di quel posto e non è così».", feedback: "Raccontare una persona concreta contrasta un’etichetta. Un solo esempio, però, può essere preso per un’eccezione." },
        { text: "Non dico niente: litigare rinforzerebbe chi vuole solo provocarmi.", feedback: "Il silenzio può evitare una lite. Lo lascia però passare come un’idea qualsiasi: che cosa succede a chi lo ascolta?" },
        { text: "Rispondo con una battuta: «E io che pensavo di essere unica». Forse capisce che sta generalizzando.", feedback: "L’ironia può far riflettere senza attaccare. Può anche essere fraintesa, o dare l’idea che il pregiudizio sia solo uno scherzo." }
      ]
    },
    {
      id: "mondo", icon: "🕊️", theme: "Guerra e pace", title: "Si può giustificare la guerra?",
      situation: "In classe si parla di un Paese in guerra. Un compagno dice: «Se ti attaccano, devi rispondere con la forza». Un altro: «La guerra non risolve mai niente».",
      question: "La guerra può essere giusta?",
      why: { q: "La pace è più difficile della guerra?", a: "La guerra sembra una soluzione rapida, ma lascia macerie e odio. Filosofi come Kant hanno immaginato una «pace perpetua» fondata sul diritto e sul dialogo. Costruire la pace richiede più coraggio che sparare. C’è però chi pensa che a volte la forza serva a difendersi. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «La guerra è sempre sbagliata: anche rispondere con le armi fa crescere la violenza».", feedback: "Il pacifismo mette la nonviolenza come principio, non come ultima spiaggia. La domanda che pone è scomoda: si può restare pacifisti davanti a chi attacca?" },
        { text: "Dico: «Se ci attaccano, dobbiamo rispondere con la forza: la pace si difende anche così».", feedback: "La difesa armata chiede come fermare un’aggressione senza diventare aggressori. La domanda è dove finisce la difesa e comincia la guerra." },
        { text: "Dico: «La guerra va evitata con il dialogo e il diritto; le armi sono l’ultima risorsa».", feedback: "Il diritto e il dialogo richiedono tempo e hanno molti fallimenti. Kant immaginava una «pace perpetua» fondata sul diritto: un ideale difficile." }
      ]
    },
    {
      id: "ambiente", icon: "🌡️", theme: "Ambiente", title: "Il clima e la mia vita",
      situation: "Senti parlare di cambiamento climatico: ghiacciai che si sciolgono, stagioni strane, eventi estremi. Pensi: «Ma che cosa posso fare io?»",
      question: "Di chi è la responsabilità del pianeta?",
      why: { q: "I piccoli gesti contano per il clima?", a: "Il clima è un «bene comune»: nessuno lo possiede e tutti lo danneggiano o lo curano. Se ognuno pensa «lo faccio solo io», alla fine nessuno fa niente. Cambiare abitudini e chiedere leggi giuste sono due facce della stessa responsabilità. Ma un gesto piccolo fa davvero la differenza? Che cosa ne pensi?" },
      options: [
        { text: "Cambio le mie abitudini e partecipo a iniziative per il clima.", feedback: "Impegno personale e impegno collettivo insieme: il pianeta è la casa di tutti. Un gesto singolo pesa poco: la domanda è se, ripetuto e chiesto da molti, cambi anche le regole." },
        { text: "Continuo la mia vita di sempre: la mia parte è così piccola che non cambia niente.", feedback: "Se tutti pensano così, la somma fa zero. Un gesto individuale, però, da solo non ferma i ghiacciai: servono anche leggi e scelte collettive." },
        { text: "Partecipo a una protesta e chiedo leggi più severe, ma non cambio le mie abitudini.", feedback: "Chiedere regole giuste sposta il problema sui sistemi. La domanda è se si può chiedere agli altri quello che non si fa." }
      ]
    },
    {
      id: "animali", icon: "🐄", theme: "Diritti animali", title: "Gli animali e il nostro piatto",
      situation: "A tavola qualcuno dice: «Gli animali sono fatti per essere mangiati». Tu pensi agli animali che amiamo, come i cani e i gatti.",
      question: "Che rapporto abbiamo con gli animali?",
      why: { q: "Come trattiamo gli animali?", a: "Gli animali provano dolore, paura e affetto. Il filosofo Peter Singer, nel Novecento, ha chiesto di considerare gli interessi degli animali, non solo quelli degli esseri umani. Mangiare carne non è un crimine, ma chiedersi come trattiamo gli animali è una domanda etica seria. C’è chi sceglie di non mangiarli e chi la pensa diversamente. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Possiamo mangiare carne, ma non dovremmo far soffrire inutilmente gli animali».", feedback: "Questa posizione accetta l’allevamento e ne chiede limiti. Singer chiede di considerare gli interessi degli animali: quanto peso hanno rispetto al gusto?" },
        { text: "Dico: «Mangiare carne è normale: gli animali sono allevati per questo».", feedback: "È la posizione di chi guarda a una pratica antica. Resta la domanda se il fatto che una cosa si faccia da sempre la renda giusta." },
        { text: "Dico: «Se sappiamo che soffrono, non dovremmo mangiarli: gli animali non sono cibo».", feedback: "Scegliere di non mangiare carne è una posizione etica con una sua logica. Porla come regola per tutti chiede di spiegare perché e di lasciare spazio a chi la pensa diversamente." }
      ]
    },
    {
      id: "felicita", icon: "🌞", theme: "Felicità", title: "Voglio di più",
      situation: "Hai appena ricevuto un regalo che desideravi. Sei felice. Dopo due giorni vedi una cosa nuova e pensi: «Mi servirebbe anche quella».",
      question: "Che cos’è la felicità?",
      why: { q: "Che cosa rende felici?", a: "Il desiderio si accende sempre di nuovo: appena lo ottieni, ne nasce un altro. Epicuro distingueva i desideri naturali, come il cibo e l’amicizia, dai desideri vani, come il lusso e il successo. C’è chi pensa che la felicità non sia avere tutto, ma godere di ciò che vale. Tu che cosa ne pensi?" },
      options: [
        { text: "Mi fermo a godermi quello che ho e mi chiedo: «Di che cosa ho davvero bisogno?»", feedback: "Distinguere desiderio e bisogno è una delle lezioni più antiche. A volte, però, il desiderio di qualcosa di nuovo spinge a scoprire." },
        { text: "Comincio a mettere da parte per comprarla: un obiettivo mi dà voglia di fare.", feedback: "Un progetto può dare energia e soddisfazione. La domanda è se la felicità arriva con l’oggetto o con il percorso." },
        { text: "Penso che la felicità sia avere tutto quello che si desidera.", feedback: "Desiderare molto può spingere lontano. Vuol dire allora che chi ha poco non può essere felice? Epicuro distingueva i bisogni naturali dai desideri vani." }
      ]
    },
    {
      id: "successo", icon: "🏆", theme: "Successo", title: "Il voto più alto",
      situation: "In classe c’è chi ha sempre il voto più alto ed è ammirato da tutti, e chi studia tanto ma prende voti bassi. Ti chiedi che cosa vuol dire «riuscire».",
      question: "Che cosa vuol dire avere successo?",
      why: { q: "Che cosa vuol dire avere successo?", a: "Una classifica misura una cosa sola: una prestazione. Ma una vita riuscita può comprendere anche la gentilezza, la curiosità, l’onestà e le relazioni. Aristotele chiamava «eudaimonia» il fiorire della persona: non vincere contro gli altri, ma diventare pienamente sé stessi. Però il successo conta anche per costruire il proprio futuro. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Riuscire vuol dire diventare la persona che posso essere».", feedback: "L’idea di fiorire come persona viene da Aristotele, che la chiamava «eudaimonia». Non dice che cosa fare quando la realtà chiede voti e risultati." },
        { text: "Dico: «Riuscire vuol dire essere il primo della classe: chi è bravo lo si vede dai voti».", feedback: "La classifica è un modo semplice per capire chi ha capito. Misura una prestazione, non tutto quello che una persona sa fare." },
        { text: "Dico: «Se non sono il primo, per me è un fallimento».", feedback: "Questa idea spinge a impegnarsi e fa paura. Chiedersi se la gara è contro gli altri o contro sé stessi cambia il modo di studiare." }
      ]
    },
    {
      id: "potere", icon: "👑", theme: "Potere", title: "Il capo del gruppo",
      situation: "Nel gruppo c’è un ragazzo simpatico che decide tutto: chi partecipa, che cosa si fa, chi resta fuori. Gli altri non osano contraddirlo.",
      question: "Che cosa rende legittimo un potere?",
      why: { q: "Che cosa rende legittimo un potere?", a: "Chi ha potere può usarlo per il bene di tutti o solo per sé. Platone e Aristotele dicevano che il potere giusto è quello che serve alla comunità, non a chi lo detiene. Anche «il capo» di un gruppo di amici deve ascoltare, altrimenti comanda invece di guidare. C’è chi pensa che un capo debba decidere da solo, senza troppe discussioni. Tu che cosa ne pensi?" },
      options: [
        { text: "Propongo che le decisioni si prendano insieme, anche ascoltando chi non parla mai.", feedback: "Decidere insieme dà voce a tutti, ma può essere lento. Platone e Aristotele chiedevano che il potere serva alla comunità: quanto tempo si è disposti a dare all’ascolto?" },
        { text: "Sto zitto: litigare con il capo mi escluderebbe dal gruppo.", feedback: "Restare nel gruppo ha un valore. Tacere, però, lascia che le decisioni le prenda sempre uno solo." },
        { text: "Mi allontano con chi la pensa come me: forse si sta meglio in un gruppo più piccolo.", feedback: "Uscire può proteggere da un ambiente che non funziona. Lascia però il gruppo com’era, e chi resta senza alternativa." }
      ]
    },
    {
      id: "consenso", icon: "🤝", theme: "Pressione", title: "Dire no agli amici",
      situation: "Gli amici ti spingono a fare una cosa che non ti convince — trasgredire una regola, prendere in giro qualcuno, provare qualcosa di rischioso. Dicono: «Se sei nostro amico, lo fai».",
      question: "Quanto contano gli altri nelle mie scelte?",
      why: { q: "Dire «no» può essere un atto di libertà?", a: "La libertà non è fare quello che fanno tutti: è scegliere secondo la propria coscienza. Kant diceva: «Abbi il coraggio di usare il tuo intelletto». Dire «no» agli amici richiede coraggio, ma un’amicizia che ricatta non è vera amicizia. C’è però chi pensa che dire sempre no porti a restare soli. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Vi voglio bene, ma su questo non ci sto».", feedback: "Dire «no» con calma lascia aperto il dialogo. C’è il rischio di restare soli: la domanda è che cosa sia davvero un’amicizia." },
        { text: "Faccio quello che dicono: per questa volta non voglio litigare.", feedback: "Cedere può mantenere la pace. Chiedersi se il prezzo è solo una sera o una parte di sé stessi è già un modo di scegliere." },
        { text: "Dico: «Se siete miei amici, dovreste capirlo» e me ne vado.", feedback: "La frase mette alla prova l’amicizia e chiarisce che qualcosa non va. Può anche chiudere la porta a una spiegazione." }
      ]
    },
    {
      id: "tempo", icon: "⏳", theme: "Tempo", title: "La noia",
      situation: "Non hai niente da fare, il telefono è scarico e fuori piove. Ti annoi. Cominci a guardare il soffitto.",
      question: "La noia è un male o può essere utile?",
      why: { q: "La noia è un male o può essere utile?", a: "Quando non c’è niente da fare, la mente comincia a cercare. Filosofi e artisti hanno spesso avuto le idee migliori nei momenti vuoti. Pascal diceva che l’uomo fugge dalla noia per non pensare alle domande importanti. Ma la noia può anche pesare. Tu che cosa ne pensi?" },
      options: [
        { text: "Lascio la noia un po’ e poi provo a inventarmi qualcosa: scrivo, disegno, osservo.", feedback: "La noia può lasciare spazio alla creatività. Non a tutti succede subito: c’è chi si annoia soltanto." },
        { text: "Guardo video finché il telefono si ricarica: almeno il tempo passa.", feedback: "Riempire il vuoto è facile, e a volte è proprio quello che serve. La domanda è se dopo il tempo è passato o è stato consumato." },
        { text: "Telefono a un amico per uscire: la noia si batte cercando compagnia.", feedback: "Cercare compagnia è un modo per non restare soli con il vuoto. Pascal diceva che l’uomo fugge dalla noia per non pensare alle domande importanti." }
      ]
    },
    {
      id: "sofferenza", icon: "💔", theme: "Bene e male", title: "Perché il dolore?",
      situation: "Vedi un servizio su bambini che soffrono per una guerra o una malattia. Ti chiedi: «Se il mondo è stato creato bene, perché esiste il male?»",
      question: "Perché esiste la sofferenza?",
      why: { q: "Perché i filosofi si chiedono perché esiste il male?", a: "Perché è una delle domande più antiche: se c’è un Dio buono, perché permette il dolore innocente? Alcuni rispondono che l’uomo è libero e può scegliere il male; altri che il dolore resta un mistero da non giustificare mai. La domanda resta il compito più difficile della ragione." },
      options: [
        { text: "Dico: «Non so spiegarlo, ma posso fare qualcosa per chi soffre».", feedback: "Riconoscere di non avere una spiegazione e agire può fare più che una teoria. Resta la domanda: perché proprio gli innocenti?" },
        { text: "Dico: «Se esiste tutto questo dolore, allora il mondo non può essere stato creato bene».", feedback: "È la domanda che i filosofi chiamano «problema del male». Chi risponde parla di libertà umana; altri dicono che il dolore resta un mistero." },
        { text: "Dico: «La sofferenza ha sempre un senso, anche se non lo vediamo».", feedback: "Cercare un senso nel dolore può aiutare a sopportarlo. Per chi soffre, però, una spiegazione non sempre basta." }
      ]
    },
    {
      id: "fede", icon: "🪔", theme: "Fede", title: "Credere e dubitare",
      situation: "Un amico crede in Dio, un altro dice di non credere. Ognuno chiede a te: «Tu che cosa pensi?» Tu non hai una risposta sicura.",
      question: "Si può dubitare e avere fede?",
      why: { q: "Si può dubitare e avere fede?", a: "Credere senza mai porsi domande può essere abitudine, non fede. Agostino e Tommaso d’Aquino cercavano di capire ciò in cui credevano, e il dubbio li spingeva a studiare. Rispettare chi crede e chi non crede è la base della convivenza. C’è chi pensa che il dubbio allontani dalla fede e chi pensa che la rafforzi. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Ci penso ancora, e rispetto chi crede e chi non crede».", feedback: "Portare la domanda con sé è una posizione onesta. Alcuni dicono che, senza una risposta, non si può scegliere." },
        { text: "Dico: «Credo, e mi fido di chi mi ha insegnato a credere».", feedback: "Affidarsi a una tradizione e a persone care è un modo di credere. Agostino e Tommaso cercavano di capire ciò in cui credevano: credere e domandare possono convivere?" },
        { text: "Dico: «Non lo so e non me lo chiedo: ci sono cose più importanti».", feedback: "Lasciare aperta la domanda è una scelta. Il dubbio, per altri, non è mancanza di fede ma una strada per capirla meglio." }
      ]
    },
    {
      id: "identita", icon: "🪞", theme: "Identità", title: "Chi sono io?",
      situation: "Ti chiedono di descriverti in tre parole. Scrivi: «studente, figlio, amico». Poi pensi: «Ma se cambio scuola e amici? Chi sono davvero?»",
      question: "Che cosa mi rende me stesso nel tempo?",
      why: { q: "Che cosa mi rende me stesso nel tempo?", a: "I ruoli cambiano: la scuola, gli amici, le abitudini. Resta la memoria di quello che abbiamo vissuto, i valori che scegliamo, il modo in cui pensiamo. Locke diceva che l’identità è la continuità della coscienza; Hume, che siamo un flusso di esperienze. C’è anche chi pensa che le nostre scelte ci cambino così tanto da diventare altre persone. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Sono le mie scelte e le persone che amo a rendermi me stesso».", feedback: "L’identità come storia che si costruisce è una risposta antica. Locke la legava alla memoria; Hume diceva che siamo un flusso di esperienze." },
        { text: "Dico: «Sono i miei ruoli: studente, figlio, amico».", feedback: "I ruoli ci dicono dove stiamo nel mondo. Se cambiano tutti insieme, la domanda «chi sono io?» torna a farsi sentire." },
        { text: "Dico: «Sono come mi vedono gli altri».", feedback: "Lo sguardo degli altri costruisce una parte di noi. Che cosa resta se gli altri cambiano idea?" }
      ]
    },
    {
      id: "apparenza", icon: "📷", theme: "Bellezza", title: "I filtri e lo specchio",
      situation: "Sui social tutti sembrano perfetti: luci, filtri, sorrisi. Tu ti guardi allo specchio e pensi: «Perché non sono come loro?»",
      question: "Che cosa rende bella una persona?",
      why: { q: "Che cosa rende bella una persona?", a: "Le immagini perfette dei social mostrano solo un istante scelto e ritoccato. Dietro ogni foto «perfetta» c’è una vita normale, con insicurezze e giornate difficili. C’è chi pensa che la vera bellezza non sia una maschera, ma l’armonia tra ciò che siamo e ciò che mostriamo. Però una bella foto può anche essere un modo di giocare con la propria immagine. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Le foto perfette sono solo un momento scelto: io valgo per quello che sono».", feedback: "Smontare l’inganno della perfezione aiuta a non misurarsi con immagini ritoccate. Resta il bisogno di piacere, che non si spegne con una frase." },
        { text: "Ritocco le mie foto con i filtri: così mi piaccio di più.", feedback: "Il filtro può essere un gioco o una maschera. La domanda è se serve per mostrare un lato di te o per nascondere una parte che non ami." },
        { text: "Dico: «Mi importa piacere: l’aspetto è il primo modo in cui gli altri mi conoscono».", feedback: "Curarsi dell’aspetto è normale e dice qualcosa di sé. Quanto conta il giudizio di chi guarda più di come ti senti tu?" }
      ]
    },
    {
      id: "compromesso", icon: "🚋", theme: "Etica", title: "Il dilemma del carrello",
      situation: "Immagina un carrello che rotola senza freni verso cinque persone. Puoi azionare una leva per deviarlo su un altro binario, dove c’è una sola persona. Che cosa fai?",
      question: "Si può fare un male per evitare un male più grande?",
      why: { q: "Perché il dilemma del carrello divide i filosofi?", a: "Perché mette in tensione due principi: «non fare mai del male a un innocente» e «salva il maggior numero di persone». Un approccio utilitarista tende a privilegiare la scelta che salva più vite; per Kant, invece, non si deve trattare mai una persona soltanto come mezzo. Non c’è una risposta facile: il valore del dilemma è obbligarci a pensare." },
      options: [
        { text: "Dico: «Tiro la leva: salvare cinque vite vale più di una».", feedback: "Un approccio utilitarista guarda alle conseguenze: salvare cinque vite vale più di una. Resta da chiedere se una persona innocente possa essere trattata come strumento per un fine più grande." },
        { text: "Dico: «Non tiro la leva: non posso usare una persona come mezzo».", feedback: "Un approccio kantiano chiede di non trattare mai una persona soltanto come mezzo, nemmeno per salvarne altre. Si può obiettare che non scegliere lascia morire cinque persone." },
        { text: "Dico: «Non tiro la leva: non sono stato io a legare quelle persone ai binari».", feedback: "C’è chi sostiene che senza un’azione non ci sia colpa. Altri rispondono che anche non agire ha conseguenze: non scegliere è ancora una scelta." }
      ]
    },
    {
      id: "promessa_verita", icon: "🤫", theme: "Lealtà", title: "La promessa e la verità",
      situation: "Hai promesso al tuo migliore amico di non raccontare un suo segreto. Scopri però che quel segreto potrebbe mettere in difficoltà un’altra persona.",
      question: "Che cosa si fa quando la lealtà e la verità vanno in conflitto?",
      why: { q: "Perché alcuni dilemmi non hanno una risposta facile?", a: "Perché qui entrano in gioco valori diversi: la lealtà verso un amico, la responsabilità verso chi potrebbe essere danneggiato, la verità e le conseguenze delle nostre azioni. Kant direbbe che non si mente mai; l’utilitarismo guarderebbe alle conseguenze. Il dilemma non serve a indovinare la risposta giusta: serve a imparare a pesare i valori e a cercare soluzioni che non tradiscano nessuno." },
      options: [
        { text: "Mantengo la promessa, ma cerco di convincere l’amico a dire la verità lui stesso.", feedback: "Una via che rispetta lealtà e responsabilità, quando funziona. L’altra persona, però, potrebbe non essere d’accordo." },
        { text: "Racconto tutto, perché la verità viene prima di ogni promessa.", feedback: "Mettere la verità e la responsabilità verso gli altri al primo posto è una scelta tra valori in conflitto. Kant direbbe che non si mente mai; l’utilitarismo guarderebbe alle conseguenze." },
        { text: "Cerco un’altra soluzione: parlo con un adulto di fiducia senza tradire nessuno.", feedback: "Una terza via: non rompere il legame e non voltare le spalle a chi è in difficoltà. Anche questo è un modo di ragionare." }
      ]
    },
    {
      id: "sapere", icon: "📚", theme: "Sapere", title: "A che serve studiare?",
      situation: "Un giorno ti chiedi: «Perché devo studiare cose che poi magari non userò? A che cosa serve la scuola?»",
      question: "Che cosa impariamo a scuola, oltre alle materie?",
      why: { q: "Che cosa impariamo a scuola?", a: "Studiare allena il pensiero: a leggere, a discutere, a riconoscere un errore, a capire il mondo. Socrate diceva che una vita senza ricerca non vale la pena di essere vissuta. Le nozioni cambiano, ma la capacità di pensare resta per sempre. C’è chi pensa che a scuola si imparino soprattutto regole e abitudini. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Studio anche per imparare a pensare e a capire il mondo, non solo per i voti».", feedback: "La scuola allena il pensiero: leggere, discutere, riconoscere un errore. Le nozioni cambiano, la capacità di pensare resta; ma anche i voti aprono porte." },
        { text: "Dico: «Studio per avere un buon lavoro: il resto è tempo perso».", feedback: "Vedere la scuola come un passaggio verso il lavoro è realistico. Il lavoro cambia, e il mondo con lui: quanto dura una qualifica presa senza capire?" },
        { text: "Dico: «Studio perché devo: senza scuola non si va da nessuna parte».", feedback: "Riconoscere un obbligo è onesto. Socrate diceva che una vita senza ricerca non vale la pena di essere vissuta: che cosa resta dello studio quando l’obbligo finisce?" }
      ]
    },
    {
      id: "famiglia", icon: "🏠", theme: "Famiglia", title: "Il litigio con i genitori",
      situation: "Vuoi andare a una festa, ma i tuoi genitori dicono no. Discutete e alzi la voce. Poi vai in camera e sbatti la porta.",
      question: "Che cosa si fa quando si è in conflitto con chi ci vuole bene?",
      why: { q: "Che cosa si fa quando si è in conflitto con chi ci vuole bene?", a: "Dove ci sono persone diverse, ci sono anche opinioni diverse. Il conflitto può essere utile: il problema è non saperlo affrontare. Ascoltare le ragioni dell’altro e spiegare le proprie con calma si chiama «dialogo», ed è la base della vita comune. Ma a volte litigare lascia ferite. Tu che cosa ne pensi?" },
      options: [
        { text: "Dopo essermi calmato, vado a parlarne con calma.", feedback: "Trasformare un litigio in dialogo richiede tempo. Non sempre l’altra parte è pronta ad ascoltare." },
        { text: "Sto in camera mia: adesso parlargli mi farebbe solo urlare di nuovo.", feedback: "Prendere tempo protegge dal peggio. Il silenzio, però, può diventare un’arma: l’altro non sa che cosa pensi." },
        { text: "Dico: «Non mi capite mai!» e sbatto la porta.", feedback: "La frase accusa, non spiega: lascia l’altro a difendersi e non dice che cosa vuoi. Provare a dire che cosa vuoi e che cosa temi è più difficile, e può cambiare il litigio." }
      ]
    },
    {
      id: "futuro", icon: "🔭", theme: "Futuro", title: "E dopo?",
      situation: "Si avvicina la scelta della scuola superiore. Tutti hanno un’opinione: i genitori, gli amici, gli insegnanti. Tu hai paura di sbagliare.",
      question: "Come si affronta l’incertezza del futuro?",
      why: { q: "Perché non possiamo sapere tutto in anticipo?", a: "Perché il futuro non è scritto: si costruisce con le scelte di oggi. Non esiste una scelta perfetta che garantisca tutto; esiste la scelta che, ragionando, ci somiglia di più. Kierkegaard diceva: «La vita si comprende guardando indietro, ma si deve vivere guardando avanti»." },
      options: [
        { text: "Raccolgo le informazioni, ascolto i consigli e poi scelgo quello che mi somiglia di più.", feedback: "Informarsi e scegliere è una strada solida. Non esiste una scelta perfetta: esiste quella che, ragionando, ci somiglia di più." },
        { text: "Lascio scegliere ai miei genitori: conoscono il mondo meglio di me.", feedback: "Fidarsi di chi ha più esperienza è ragionevole. La domanda è se quella scelta la sentirai tua tra cinque anni." },
        { text: "Scelgo la stessa scuola dei miei amici: stare insieme è importante.", feedback: "Stare con gli amici è bello, ma la scuola superiore dura anni: chiedersi se sia giusta per te è un’altra domanda." }
      ]
    },
    {
      id: "soldi", icon: "💳", theme: "Consumo", title: "Comprare per essere felici",
      situation: "La pubblicità dice: «Compralo! Sarai felice». Hai visto un paio di scarpe «firmate» che tutti vogliono. Costano tantissimo.",
      question: "Le cose ci fanno felici?",
      why: { q: "Le cose ci fanno felici?", a: "Spesso la pubblicità non propone soltanto un oggetto: associa l’acquisto a un’immagine di felicità, successo o appartenenza. Zygmunt Bauman ha analizzato una società in cui il consumo contribuisce a costruire identità e desideri. Questo non significa che comprare sia sempre sbagliato: la domanda è se stiamo scegliendo noi o seguendo un desiderio costruito da altri. A volte un acquisto rende davvero felici. Tu che cosa ne pensi?" },
      options: [
        { text: "Le compro: mi piacciono davvero e ho messo da parte per questo.", feedback: "Un desiderio scelto e un risparmio sono una ragione valida. Chiedersi se ti piace la scarpa o l’idea di averla fa parte della scelta." },
        { text: "Non le compro: se le voglio solo perché ce l’hanno tutti, sto comprando un’immagine.", feedback: "Distinguere ciò che vuoi da ciò che vogliono farti desiderare è una forma di libertà. A volte un oggetto desiderato è anche un modo di stare con gli altri." },
        { text: "Le compro a rate: la pubblicità dice che sarò felice e non voglio aspettare.", feedback: "Le rate diluiscono il costo e chiedono mesi di pagamenti. Bauman parla di una società in cui il consumo costruisce l’identità: la domanda è chi decide che cosa ti serve." }
      ]
    }
  ];
})();
