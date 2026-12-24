/* Gufo Perché — contenuti in italiano. */
window.GUFO_I18N = window.GUFO_I18N || {};
window.GUFO_I18N.it = {
  ui: {
    skip: "Vai al gioco",
    tagline: "Piccoli filosofi crescono",
    installTitle: "Installa il gioco",
    install: "Installa",
    soundTitle: "Suoni",
    soundOn: "Suoni accesi",
    soundOff: "Suoni spenti",
    aboutTitle: "Per genitori e insegnanti",
    whyLabel: "Il perché del gufo",
    eyebrow: "Filosofia ed etica per la scuola primaria",
    heroTitle: "Ciao, sono Gufo Perché!",
    heroText: "Ti accompagno lungo un sentiero di domande. Non ci sono risposte da imparare a memoria: si vince quando si pensa bene!",
    statStars: "stelle",
    statDone: "tappe fatte",
    start: "Inizia il sentiero",
    continue: "Continua il sentiero",
    restart: "Ricomincia da capo",
    homeHint: "Adatto dai 6 ai 10 anni · Funziona anche senza internet · Si installa come app",
    map: "Mappa",
    next: "Avanti",
    finish: "Vedi il finale",
    finaleEyebrow: "Sentiero completato",
    finaleTitle: "Che filosofo sei diventato!",
    replay: "Rigioca",
    toMap: "Torna alla mappa",
    footer: "Ispirato ad Atena, dea della sapienza, e alla civetta di Minerva di Hegel.",
    bestChoice: "Pensiero profondo!",
    goodChoice: "Buon pensiero!",
    confirmReset: "Vuoi davvero ricominciare da capo? Le stelle verranno azzerate.",
    resetDone: "Sentiero azzerato. Si ricomincia!",
    installed: "Gufo Perché è installato! Lo trovi tra le app.",
    installHint: "Per installarlo, usa il menu del browser: «Installa app» o «Aggiungi alla schermata Home».",
    offlineReady: "Pronto! Il gioco funziona anche senza internet."
  },
  about: {
    p1: "Gufo Perché è un gioco educativo di filosofia ed etica per i bambini della scuola primaria (6–10 anni). Dieci tappe conducono il bambino a ragionare su amicizia, verità, giustizia, regole, coraggio, diversità, natura, promesse, conoscenza e felicità.",
    p2: "Non ci sono risposte da imparare a memoria. In ogni tappa il bambino sceglie tra più possibilità e riceve una spiegazione che apre una nuova domanda. Poi il gufo aggiunge «Il perché del gufo»: la filosofia spiegata a partire da una domanda. Così allena l’ascolto, l’empatia e il pensiero critico.",
    whysTitle: "Filosofia, etica, morale: tre perché",
    whys: [
      { q: "Perché la filosofia?", a: "Perché tutti, anche i bambini, si fanno domande grandi: perché si nasce, perché si muore, che cosa è giusto. La filosofia è l’arte di non zittire queste domande e di cercare buone ragioni. Nasce dallo stupore, come diceva Platone." },
      { q: "Perché l’etica?", a: "Perché viviamo con altre persone. L’etica è la riflessione su come stare bene insieme: chiede «perché è giusto fare così?» e cerca risposte che valgano per tutti. Non è un elenco di buone maniere: è una domanda." },
      { q: "Perché la morale?", a: "Perché ognuno sente dentro di sé una voce che dice «questo si fa» o «questo non si fa». La morale è insieme le regole che una comunità si dà e il modo in cui le viviamo. La filosofia ci insegna a chiederci perché quelle regole esistono e se sono davvero giuste." }
    ],
    p3: "Il gioco non raccoglie dati, non ha pubblicità e funziona anche senza internet. I progressi restano solo sul dispositivo. Si può installare come app sul telefono, sul tablet o sul computer.",
    tips: [
      "Giocate insieme: chiedete al bambino «perché?» prima di scegliere.",
      "Non esiste una risposta sbagliata: ogni scelta riceve una spiegazione.",
      "Riprendete i dilemmi a scuola o a cena per allenare il confronto."
    ],
    credit: "Il nome nasce da Atena, dea greca della sapienza, e dalla civetta di Minerva di Hegel, simbolo del pensiero che spicca il volo. Ispirato alla Philosophy for Children di Matthew Lipman."
  },
  ranks: [
    { min: 0, name: "Gufo curioso", text: "Hai iniziato il sentiero dei perché. Ogni domanda è un passo avanti: continua a esplorare!", quote: "«La filosofia comincia con la meraviglia.» — Platone" },
    { min: 0.4, name: "Gufo pensatore", text: "Stai imparando che pensare è un po’ come camminare: un passo alla volta, con calma.", quote: "«So di non sapere.» — Socrate" },
    { min: 0.7, name: "Gufo saggio", text: "Le tue risposte mostrano che pensi alle conseguenze e agli altri. Brava, bravo!", quote: "«Penso, dunque sono.» — Cartesio" },
    { min: 0.9, name: "Grande filosofo", text: "Hai ascoltato, riflettuto e scelto con il cuore e con la testa. Il sentiero è tuo: ora costruiscine altri!", quote: "«La nottola di Minerva spicca il volo sul far della sera.» — Hegel" }
  ],
  cards: [
    {
      id: "segreto", icon: "🤝", theme: "Amicizia", title: "Il segreto dell’amica",
      situation: "Giulia ti confida un segreto. Poi ti chiede: «Promettimi di non dirlo a nessuno». Il giorno dopo, un’altra compagna ti chiede se è vero quello che ha sentito su Giulia.",
      question: "Una promessa vale più di una curiosità?",
      why: { q: "Perché una promessa è come un ponte?", a: "Perché un ponte unisce due rive che, senza di lui, restano separate. La fiducia funziona così: io ti confido una cosa importante e tu mi dici «mi fido di te». Se il ponte cade, si resta lontani. Per questo la lealtà è una delle prime forme di giustizia." },
      options: [
        { text: "Non rispondo e cambio discorso. Una promessa fatta a un’amica è un tesoro: se lo perdi, lei non si fida più di te.", stars: 2, feedback: "Hai protetto la fiducia di Giulia. La lealtà è una delle prime forme di giustizia: io mi fido di te, tu ti fidi di me." },
        { text: "Racconto tutto: magari non è un segreto così importante.", stars: 1, feedback: "La curiosità è una bella qualità! Ma chiediti: se fossi tu al posto di Giulia, come ti sentiresti? A volte pensare al posto dell’altro aiuta a scegliere." },
        { text: "Rispondo: «Non posso parlare di Giulia. Se vuoi, ti racconto una cosa mia».", stars: 2, feedback: "Ottima idea! Così proteggi il segreto e non lasci l’altra compagna a mani vuote. Si chiama lealtà." }
      ]
    },
    {
      id: "vaso", icon: "🔍", theme: "Verità", title: "Il vaso rotto",
      situation: "Giochi a palla in salotto. La palla colpisce il vaso preferito della nonna e il vaso cade. Nessuno ti ha visto. La mamma chiede: «Chi ha rotto il vaso?»",
      question: "Dire la verità è sempre la scelta migliore?",
      why: { q: "Perché la verità sta in piedi da sola?", a: "Perché la verità è una sola, mentre una bugia ha bisogno di altre bugie per reggersi. Socrate diceva che chi mente si allontana dagli altri e anche da sé stesso. Dire la verità, anche quando è difficile, ci tiene vicini." },
      options: [
        { text: "Dico: «Sono stato io, mi dispiace».", stars: 2, feedback: "Dire la verità è difficile, e proprio per questo è coraggioso. Chi è sincero può essere perdonato più facilmente." },
        { text: "Dico che è stato il gatto.", stars: 1, feedback: "Un po’ come Pinocchio! Le bugie però pesano e, quando si scoprono, fanno perdere la fiducia. Prova a immaginare come ti sentirai dopo." },
        { text: "Non rispondo e vado in camera mia.", stars: 1, feedback: "Il silenzio è comodo, ma il problema resta lì. A volte una frase difficile detta con calma risolve più di cento scuse." }
      ]
    },
    {
      id: "torta", icon: "⚖️", theme: "Giustizia", title: "L’ultima fetta di torta",
      situation: "A merenda c’è una sola fetta di torta e siete in tre. Tutti la vorrebbero. Non c’è nessuna regola.",
      question: "Come si decide in modo giusto?",
      why: { q: "Perché la giustizia è dare a ciascuno la sua parte?", a: "Perché viviamo insieme ad altre persone, e ognuna ha gli stessi diritti. Platone immaginava la giustizia come un’armonia: ogni parte al suo posto, nessuno che prende tutto. Se una persona sola prende la torta, gli altri restano senza e l’armonia si rompe." },
      options: [
        { text: "Propongo di dividerla in tre pezzi uguali.", stars: 2, feedback: "Dividere in parti uguali è un’idea antica e saggia. Si chiama giustizia: dare a ognuno la sua parte." },
        { text: "La prendo io: tanto sono arrivato prima.", stars: 1, feedback: "«Arrivo prima, tocca a me» è una regola… ma è giusta per tutti? Chi resta senza, cosa pensa di te?" },
        { text: "Propongo: la divide uno di noi, ma sceglie per ultimo.", stars: 2, feedback: "Geniale! Se chi taglia sceglie per ultimo, farà i pezzi più uguali possibile. È un trucco di giustizia che si usa davvero." }
      ]
    },
    {
      id: "regole", icon: "📜", theme: "Regole", title: "La regola che non capisco",
      situation: "A scuola c’è una regola: «Non si corre in corridoio». Oggi però hai tanta voglia di correre e il corridoio è vuoto.",
      question: "Perché seguire una regola anche quando nessuno guarda?",
      why: { q: "Perché una regola vale anche quando nessuno ci guarda?", a: "Perché una regola giusta non serve a chi controlla: serve a chi ci vive dentro. Se la rispetti solo quando c’è la maestra, la regola diventa una paura. Se ne capisci il senso, diventa una scelta tua: ed è questa la libertà." },
      options: [
        { text: "Non corro. La regola serve anche a me: se tutti corressero, qualcuno si farebbe male.", stars: 2, feedback: "Hai trovato il senso della regola! Leibniz diceva che una regola giusta vale per tutti, come una legge della matematica." },
        { text: "Corro piano piano, così non faccio male a nessuno.", stars: 1, feedback: "Cerchi un compromesso, furbo! Ma attenzione: se ognuno decide da solo quando rompere la regola, la regola non esiste più." },
        { text: "Non corro solo perché c’è la maestra.", stars: 1, feedback: "Così la regola diventa una paura, non una scelta. Il vero filosofo segue la regola perché ha capito a cosa serve." }
      ]
    },
    {
      id: "coraggio", icon: "🦁", theme: "Coraggio", title: "La presa in giro",
      situation: "In cortile due tuoi amici ridono di un compagno e gli danno un nomignolo brutto. Ti guardano per capire se ridi anche tu.",
      question: "Che cosa fa un amico coraggioso?",
      why: { q: "Perché dire «smettetela» è un atto di coraggio?", a: "Perché il coraggio non è non avere paura: è fare la cosa giusta anche quando si ha paura. Aristotele diceva che il coraggio sta nel mezzo, tra la troppa paura e la troppa sicurezza. Difendere chi viene preso in giro è coraggio vero." },
      options: [
        { text: "Non rido e dico: «Smettetela, non è divertente».", stars: 2, feedback: "Fermare una presa in giro è difficile, perché rischi di restare solo. Ma proprio così si diventa un punto di riferimento per gli altri." },
        { text: "Rido un pochino, solo per non restare fuori dal gruppo.", stars: 1, feedback: "Vuoi essere accettato, ed è normale. Ma chiediti: è più importante ridere con loro o stare bene con te stesso?" },
        { text: "Non dico niente e mi allontano.", stars: 1, feedback: "Allontanarsi è già meglio che ridere. Ma il compagno resta solo. A volte basta una frase gentile per cambiare la giornata di qualcuno." }
      ]
    },
    {
      id: "diversita", icon: "🌍", theme: "Diversità", title: "La compagna nuova",
      situation: "Arriva in classe una compagna che viene da lontano. Parla la tua lingua con fatica e mangia cose che non conosci.",
      question: "Che cosa vuol dire conoscere qualcuno?",
      why: { q: "Perché conoscere qualcuno fa sparire la parola «diverso»?", a: "Perché la paura dell’altro nasce spesso da ciò che non conosciamo. Quando chiedi, assaggi e ascolti, l’estraneo diventa una persona. Socrate diceva «so di non sapere»: chi sa di non sapere ha voglia di imparare." },
      options: [
        { text: "Mi avvicino e le chiedo di farmi assaggiare il suo cibo e di insegnarmi una parola della sua lingua.", stars: 2, feedback: "Che bella idea! Conoscere è come viaggiare senza spostarsi. Socrate diceva: «So di non sapere»: chi sa di non sapere ha voglia di imparare." },
        { text: "Sto con i miei amici di sempre e aspetto che si faccia avanti lei.", stars: 1, feedback: "Aspettare non è sbagliato, ma il primo passo è il più difficile. E spesso chi arriva nuovo ha più paura di te." },
        { text: "La guardo da lontano: è troppo diversa da me.", stars: 1, feedback: "«Diversa» è una parola che esiste solo se non conosci. Appena la conosci, la diversità diventa una scoperta." }
      ]
    },
    {
      id: "natura", icon: "🌳", theme: "Natura", title: "La carta per terra",
      situation: "Al parco trovi una cartaccia per terra e un albero grande con un ramo che sembra malato. I tuoi amici stanno già andando verso le altalene.",
      question: "Di chi è il mondo in cui viviamo?",
      why: { q: "Perché il mondo è di tutti e di nessuno?", a: "Perché nessuno ha costruito gli alberi, il mare o il cielo: li abbiamo ricevuti in dono. I filosofi chiamano la Terra «casa comune», perché ci viviamo tutti, anche quelli che verranno dopo di noi. Averne cura è una forma di giustizia." },
      options: [
        { text: "Raccolgo la cartaccia e avviso un adulto del ramo malato.", stars: 2, feedback: "Il pianeta non ha padroni: è di tutti e anche un po’ tuo. Prendersene cura è una forma di giustizia verso chi verrà dopo di noi." },
        { text: "Lascio stare: la cartaccia non è mia.", stars: 1, feedback: "Hai ragione, non l’hai messa tu. Ma se nessuno la raccoglie, il parco diventa di tutti e di nessuno. A volte «non è mia» è solo una scusa comoda." },
        { text: "Raccolgo la cartaccia, ma non dico niente del ramo.", stars: 1, feedback: "Fai già molto! Però il ramo malato può cadere: parlare con un adulto protegge te e gli altri." }
      ]
    },
    {
      id: "promesse", icon: "🤞", theme: "Promesse", title: "La festa e la promessa",
      situation: "Avevi promesso a Marco di giocare da lui oggi. Poi ti invitano alla festa più bella dell’anno, proprio alla stessa ora.",
      question: "Una promessa si può rompere?",
      why: { q: "Perché mantenere una promessa è un patto?", a: "Perché una promessa è una parola che diventa un legame. Io ti do la mia parola e tu mi dai la tua fiducia: è un patto. Chi mantiene la parola costruisce fiducia e può essere creduto." },
      options: [
        { text: "Vado da Marco e gli chiedo di venire insieme alla festa dopo.", stars: 2, feedback: "Mantieni la parola e cerchi una soluzione per tutti. Una promessa è un ponte tra te e l’altro: se lo togli, si resta separati." },
        { text: "Vado alla festa. Marco capirà.", stars: 1, feedback: "Forse capirà, ma forse si sentirà poco importante. Chiedersi «e se fosse lui a farlo a me?» è un ottimo modo per scegliere." },
        { text: "Vado alla festa solo se prima avviso Marco e gli propongo un altro giorno.", stars: 2, feedback: "Hai ragione: a volte non si può fare tutto. Ma dire la verità in anticipo è molto diverso dallo sparire." }
      ]
    },
    {
      id: "domanda", icon: "💡", theme: "Conoscenza", title: "La domanda difficile",
      situation: "La maestra fa una domanda e tu non sai la risposta. Un compagno ti sussurra una soluzione sbagliata, ma sembra sicuro.",
      question: "Chi è più sapiente: chi sa o chi vuole imparare?",
      why: { q: "Perché «non lo so» può essere una risposta saggia?", a: "Perché riconoscere di non sapere apre la porta a imparare. Socrate stupiva tutti dicendo «so di non sapere»: per lui il vero sapere comincia da una domanda. Chi finge di sapere, invece, chiude quella porta." },
      options: [
        { text: "Alzo la mano e dico: «Non lo so, ma mi piacerebbe scoprirlo».", stars: 2, feedback: "Meraviglioso! Socrate diceva di essere sapiente solo perché sapeva di non sapere. La curiosità è il motore della conoscenza." },
        { text: "Rispondo quello che mi ha detto il compagno, per non stare zitto.", stars: 1, feedback: "Restare zitti a volte è imbarazzante, è vero. Però ripetere una cosa senza capirla non ti fa crescere. Il coraggio di dire «non lo so» si impara." },
        { text: "Non rispondo e spero che la maestra scelga un altro.", stars: 1, feedback: "Sperare che la domanda passi funziona… per un minuto. Le domande non fatte, però, restano dentro di noi." }
      ]
    },
    {
      id: "portafoglio", icon: "💛", theme: "Felicità", title: "Il portafoglio trovato",
      situation: "Sul marciapiede trovi un portafoglio con dei soldi e un documento. Nessuno ti ha visto. Pensi a una cosa che vorresti comprare da tanto tempo.",
      question: "Le cose hanno un valore, ma anche una storia. Quale conta di più?",
      why: { q: "Perché essere giusti ci fa stare bene?", a: "Perché dentro di noi sentiamo quando facciamo del bene. Epicuro cercava la felicità nelle cose semplici e serene, e i filosofi chiamano «coscienza» quella voce che ci dice che cosa è giusto. Ascoltarla ci fa stare bene con noi stessi." },
      options: [
        { text: "Lo porto a un adulto o dai carabinieri. Qualcuno forse ci ha perso molto più dei soldi.", stars: 2, feedback: "Hai pensato alla persona a cui manca quel portafoglio. L’empatia, cioè sentire quello che sente l’altro, è il cuore dell’etica." },
        { text: "Mi tengo i soldi: chi trova, tiene.", stars: 1, feedback: "È un detto antico: «chi trova, tiene». Ma un detto non è una risposta giusta. Chiediti chi, forse, sta piangendo per quel portafoglio." },
        { text: "Lo lascio lì: non voglio problemi.", stars: 1, feedback: "Evitare i problemi è comprensibile. Però hai tra le mani una possibilità: con un piccolo gesto puoi aiutare qualcuno che non conosci." }
      ]
    }
  ]
};
