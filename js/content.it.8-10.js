/* Gufo Perché — italiano, fascia 8–10 anni: 30 domande su amicizia, giustizia, regole, coraggio, natura e felicità. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["8-10"].cards = [
    {
      id: "segreto", icon: "🤝", theme: "Amicizia", title: "Il segreto dell’amica",
      situation: "Giulia ti confida un segreto. Poi ti chiede: «Promettimi di non dirlo a nessuno». Il giorno dopo, un’altra compagna ti chiede se è vero quello che ha sentito su Giulia.",
      question: "Una promessa vale più di una curiosità?",
      why: { q: "Che cosa tiene insieme una promessa?", a: "Un ponte unisce due rive che, senza di lui, restano separate. La fiducia funziona così: io ti confido una cosa importante e tu mi dici «mi fido di te». Se il ponte cade, si resta lontani. Però a volte mantenere una promessa entra in conflitto con altre cose importanti. Che cosa ne pensi?" },
      options: [
        { text: "Non rispondo e cambio discorso: una promessa è un tesoro.", feedback: "Proteggere il segreto di Giulia vuol dire custodire la fiducia: io mi fido di te, tu ti fidi di me." },
        { text: "Rispondo: «So qualcosa, ma non posso parlare: chiedi a lei».", feedback: "Mandare l’altra compagna da Giulia protegge il segreto e non alimenta le voci: la fiducia resta intera." },
        { text: "Rispondo: «Non posso parlare di Giulia. Se vuoi, ti racconto una cosa mia».", feedback: "Così proteggi il segreto e non lasci l’altra compagna a mani vuote. Si chiama lealtà." }
      ]
    },
    {
      id: "vaso", icon: "🔍", theme: "Verità", title: "Il vaso rotto",
      situation: "Giochi a palla in salotto. La palla colpisce il vaso preferito della nonna e il vaso cade. Nessuno ti ha visto. La mamma chiede: «Chi ha rotto il vaso?»",
      question: "Dire la verità è sempre la scelta migliore?",
      why: { q: "Che cosa succede quando diciamo la verità?", a: "Dire la verità permette agli altri di capire che cosa è successo e di fidarsi di noi. Ma essere sinceri non significa dire qualsiasi cosa in qualsiasi modo: contano anche il rispetto, la sicurezza e le conseguenze. Vale la pena chiedersi come rimediare al danno. A volte dire la verità può far male: che cosa ne pensi?" },
      options: [
        { text: "Dico: «Sono stato io, mi dispiace» e chiedo come posso rimediare.", feedback: "Dire la verità è difficile: chi mente deve ricordare le proprie bugie, chi è sincero ha una sola storia da raccontare." },
        { text: "Dico che il vaso è caduto mentre giocavo, senza dire altro.", feedback: "Dici una parte di verità. Chiediti se basta: la mamma potrebbe volere sapere di più, e la nonna tenere a quel vaso." },
        { text: "Lo dico alla nonna per prima: il vaso era il suo.", feedback: "Parlare con chi il vaso lo amava è un gesto di rispetto. Anche la mamma, però, merita di sapere che cosa è successo." }
      ]
    },
    {
      id: "torta", icon: "⚖️", theme: "Giustizia", title: "L’ultima fetta di torta",
      situation: "A merenda c’è una sola fetta di torta e siete in tre. Tutti la vorrebbero. Non c’è nessuna regola.",
      question: "Come si decide in modo giusto?",
      why: { q: "Come si decide in modo giusto?", a: "Decidere insieme significa considerare tutti, non soltanto chi arriva prima o parla più forte. Dividere in parti uguali è una possibilità; ma se qualcuno ha più fame o ci sono altre circostanze, può essere giusto discuterne. Platone collegava la giustizia all’armonia tra le parti: non è una formula per tagliare le torte, ma un invito a pensare al bene comune. Per te, qual è il modo più giusto?" },
      options: [
        { text: "Propongo di dividerla in tre pezzi uguali.", feedback: "Dividere in parti uguali è un’idea antica. Si chiama giustizia: dare a ognuno la sua parte." },
        { text: "Propongo che la prenda chi ha più fame, perché per lui conta di più.", feedback: "La giustizia può guardare ai bisogni, non solo alle parti uguali: chi ha più fame ha una ragione in più. Ma gli altri restano senza: è giusto?" },
        { text: "Propongo: la divide uno di noi, ma sceglie per ultimo.", feedback: "Se chi taglia sceglie per ultimo, farà i pezzi più uguali possibile. È un trucco di giustizia che si usa davvero." }
      ]
    },
    {
      id: "regole", icon: "📜", theme: "Regole", title: "La regola che non capisco",
      situation: "A scuola c’è una regola: «Non si corre in corridoio». Oggi però hai tanta voglia di correre e il corridoio è vuoto.",
      question: "Perché seguire una regola anche quando nessuno guarda?",
      why: { q: "Si segue una regola anche quando nessuno guarda? Perché?", a: "Una regola può proteggerci anche quando nessuno controlla. Leibniz pensava che il mondo sia ordinato da una ragione profonda: per lui le regole giuste non sono arbitrarie, ma riflettono un ordine razionale che vale per tutti. Però è ragionevole domandarsi se una regola sia utile e giusta: obbedire senza capire non è la stessa cosa che riconoscerne il senso. Una regola condivisa dovrebbe poter essere spiegata e, se necessario, discussa. Tu come ti comporti quando nessuno ti vede?" },
      options: [
        { text: "Non corro: la regola serve anche a me.", feedback: "Seguire la regola anche quando il corridoio è vuoto vuol dire riconoscerne il senso: non è obbedire per paura, è scegliere." },
        { text: "Corro lo stesso: il corridoio è vuoto e nessuno si fa male.", feedback: "A volte la regola sembra più grande del pericolo reale. Chiediti però che cosa succede se ognuno decide da solo quando vale e quando no." },
        { text: "Chiedo alla maestra perché esiste questa regola: forse c’è un motivo che non conosco.", feedback: "Chiedere il senso di una regola non è ribellarsi: è il primo modo per capirla e, se serve, migliorarla." }
      ]
    },
    {
      id: "coraggio", icon: "🦁", theme: "Coraggio", title: "La presa in giro",
      situation: "In cortile due tuoi amici ridono di un compagno e gli danno un nomignolo brutto. Ti guardano per capire se ridi anche tu.",
      question: "Che cosa fa un amico coraggioso?",
      why: { q: "Che cosa vuol dire essere coraggiosi?", a: "Possiamo avere paura di essere esclusi o presi di mira. Aristotele descriveva il coraggio come una virtù che trova una misura tra paura e temerarietà: non vuol dire buttarsi in ogni situazione, ma scegliere con giudizio come affrontarla. Però a volte si ha paura e si sceglie di non intervenire. Che cosa pensi?" },
      options: [
        { text: "Non rido e dico: «Smettetela, non è divertente».", feedback: "Fermare una presa in giro è difficile: rischi di restare solo. Ma la persona presa in giro non è più sola." },
        { text: "Rido un pochino, solo per non restare fuori dal gruppo.", feedback: "Vuoi essere accettato, ed è normale. Ma chiediti: è più importante ridere con loro o stare bene con te stesso?" },
        { text: "Non rido, mi allontano e dopo vado a parlare con il compagno.", feedback: "Allontanarsi evita di ridere e avvicinarsi dopo è un gesto concreto: il compagno scopre di non essere solo." }
      ]
    },
    {
      id: "diversita", icon: "🌍", theme: "Diversità", title: "La compagna nuova",
      situation: "Arriva in classe una compagna che viene da lontano. Parla la tua lingua con fatica e mangia cose che non conosci.",
      question: "Che cosa vuol dire conoscere qualcuno?",
      why: { q: "Che cosa cambia quando conosciamo qualcuno?", a: "La paura dell’altro nasce spesso da ciò che non conosciamo. Quando chiedi, assaggi e ascolti, l’estraneo diventa una persona. Socrate diceva «so di non sapere»: chi sa di non sapere ha voglia di imparare. A volte, però, anche conoscere qualcuno non basta a capirsi. Che cosa ne pensi?" },
      options: [
        { text: "Mi avvicino e le chiedo di farmi assaggiare il suo cibo.", feedback: "Conoscere è come viaggiare senza spostarsi: ogni domanda apre un pezzo di mondo." },
        { text: "La saluto e le sorrido, ma aspetto che si faccia avanti lei quando si sente pronta.", feedback: "Aspettare è una scelta rispettosa: il primo passo però è il più difficile, e spesso chi arriva nuovo ha più paura di te." },
        { text: "Le chiedo come si dice «ciao» nella sua lingua e provo a dirlo.", feedback: "Fare il primo passo con una parola è semplice e coraggioso: le mostri che ti interessa conoscerla." }
      ]
    },
    {
      id: "natura", icon: "🌳", theme: "Natura", title: "La carta per terra",
      situation: "Al parco trovi una cartaccia per terra e un albero grande con un ramo che sembra malato. I tuoi amici stanno già andando verso le altalene.",
      question: "Di chi è il mondo in cui viviamo?",
      why: { q: "Di chi è il mondo in cui viviamo?", a: "Nessuno ha costruito gli alberi, il mare o il cielo: li abbiamo ricevuti in dono. I filosofi chiamano la Terra «casa comune», perché ci viviamo tutti, anche quelli che verranno dopo di noi. Averne cura è una forma di giustizia. Ma chi deve occuparsene per primo? Che cosa pensi?" },
      options: [
        { text: "Raccolgo la cartaccia e avviso un adulto del ramo malato.", feedback: "Il pianeta non ha padroni: è di tutti e anche un po’ tuo. Prendersene cura è una forma di giustizia verso chi verrà dopo di noi." },
        { text: "Raccolgo la cartaccia al volo e raggiungo gli amici.", feedback: "Un gesto piccolo fatto in fretta è già un gesto. Il ramo malato, però, può cadere: dirlo a un adulto protegge te e gli altri." },
        { text: "Raccolgo la cartaccia, ma non dico niente del ramo.", feedback: "Raccogliere la cartaccia aiuta. Il ramo malato può cadere: parlare con un adulto protegge te e gli altri." }
      ]
    },
    {
      id: "promesse", icon: "🤞", theme: "Promesse", title: "La festa e la promessa",
      situation: "Avevi promesso a Marco di giocare da lui oggi. Poi ti invitano alla festa più bella dell’anno, proprio alla stessa ora.",
      question: "Una promessa si può rompere?",
      why: { q: "Che cosa succede quando una promessa si rompe?", a: "Una promessa è una parola che diventa un legame. Io ti do la mia parola e tu mi dai la tua fiducia: è un patto. Chi mantiene la parola costruisce fiducia e può essere creduto. A volte però mantenere una promessa è difficile o fa male a qualcuno. Che cosa faresti?" },
      options: [
        { text: "Vado da Marco e gli chiedo di venire insieme alla festa dopo.", feedback: "Mantieni la parola e cerchi una soluzione per tutti. Una promessa è un ponte tra te e l’altro: se lo togli, si resta separati." },
        { text: "Vado alla festa e glielo spiego dopo, chiedendogli scusa.", feedback: "Forse capirà, ma forse si sentirà poco importante. Chiedersi «e se fosse lui a farlo a me?» aiuta a capire che cosa conta." },
        { text: "Vado alla festa solo se prima avviso Marco e gli propongo un altro giorno.", feedback: "A volte non si può fare tutto. Dire la verità in anticipo è molto diverso dallo sparire." }
      ]
    },
    {
      id: "domanda", icon: "💡", theme: "Conoscenza", title: "La domanda difficile",
      situation: "La maestra fa una domanda e tu non sai la risposta. Un compagno ti sussurra una soluzione sbagliata, ma sembra sicuro.",
      question: "Chi è più sapiente: chi sa o chi vuole imparare?",
      why: { q: "Che cosa vuol dire sapere?", a: "Riconoscere di non sapere apre la porta a imparare. Socrate stupiva tutti dicendo «so di non sapere»: per lui il vero sapere comincia da una domanda. Chi finge di sapere, invece, chiude quella porta. Ma a volte una risposta serve subito: che cosa ne pensi?" },
      options: [
        { text: "Alzo la mano e dico: «Non lo so, ma mi piacerebbe scoprirlo».", feedback: "Dire «non lo so» non è una sconfitta: è il punto da cui parte ogni scoperta." },
        { text: "Chiedo aiuto al compagno: «Come hai fatto a trovare la tua risposta?»", feedback: "Chiedere come si arriva a una risposta è già imparare: il metodo conta più della soluzione." },
        { text: "Non rispondo: mi serve tempo per pensarci.", feedback: "Prendersi tempo è una scelta legittima: puoi dire «ci penso e te lo dico dopo»." }
      ]
    },
    {
      id: "portafoglio", icon: "💛", theme: "Felicità", title: "Il portafoglio trovato",
      situation: "Sul marciapiede trovi un portafoglio con dei soldi e un documento. Nessuno ti ha visto. Pensi a una cosa che vorresti comprare da tanto tempo.",
      question: "Le cose hanno un valore, ma anche una storia. Quale conta di più?",
      why: { q: "Essere giusti fa stare bene? Sempre?", a: "Dentro di noi possiamo sentire quando facciamo del bene. Epicuro cercava la felicità nella serenità e nell’assenza di timori: tenere per sé ciò che manca a un altro può portare con sé un’ombra. I filosofi chiamano «coscienza» quella voce che ci dice che cosa è giusto: ascoltarla può far stare bene con noi stessi. Ma a volte essere giusti costa fatica. Che cosa ne pensi?" },
      options: [
        { text: "Lo porto a un adulto o dai carabinieri.", feedback: "Pensare alla persona a cui manca quel portafoglio è empatia: sentire quello che sente l’altro. È il cuore dell’etica." },
        { text: "Mi tengo i soldi: chi trova, tiene, dicono tutti.", feedback: "È un detto antico: «chi trova, tiene». Chiediti però chi, forse, sta piangendo per quel portafoglio: il detto non lo dice." },
        { text: "Lo lascio lì: non voglio problemi, e non è affar mio.", feedback: "Evitare i problemi è comprensibile. Però hai tra le mani una possibilità: con un piccolo gesto puoi aiutare qualcuno che non conosci." }
      ]
    },
    {
      id: "compito", icon: "📓", theme: "Onestà", title: "Il compito copiato",
      situation: "Hai dimenticato di fare i compiti. Il tuo compagno ti passa il suo quaderno e dice: «Copia, tanto la maestra non se ne accorge».",
      question: "Copiare è un aiuto o un inganno?",
      why: { q: "Copiare aiuta a imparare?", a: "Il compito serve a te, a far crescere la tua testa. Copiare è come mangiare la cena di un altro: ti senti sazio... ma tu non sei cresciuto. La conoscenza vera passa dalle domande e dagli errori. Però a volte si copia per paura di sbagliare: che cosa pensi?" },
      options: [
        { text: "Non copio: dico alla maestra che non l’ho fatto e lo faccio oggi.", feedback: "Dire la verità e fare il compito da solo: così scopri che cosa sai fare davvero." },
        { text: "Copio, ma poi chiedo al compagno di spiegarmi il compito.", feedback: "Cerchi di non restare indietro. Chiedere una spiegazione è già un passo: capire da soli è un altro." },
        { text: "Copio tutto: oggi non avevo tempo, lo ripasso nel fine settimana.", feedback: "Rimandare lo studio al fine settimana può funzionare. Chiediti però che cosa resta in testa quando il compito è già stato consegnato." }
      ]
    },
    {
      id: "esclusione", icon: "🚪", theme: "Inclusione", title: "Il gioco senza di lui",
      situation: "Nel gruppo decidete chi gioca a palla. Un compagno chiede di giocare, ma uno dice: «Con lui perdiamo sempre».",
      question: "Chi deve decidere chi resta fuori?",
      why: { q: "Che cosa vuol dire restare fuori da un gruppo?", a: "Escludere può far sentire una persona «di troppo». Il gioco è di tutti o di chi arriva primo? Una comunità può lasciare una porta aperta a tutti, anche a chi è meno bravo. Ma a volte un gruppo sceglie chi sta dentro e chi sta fuori. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Giochiamo tutti: facciamo due squadre miste».", feedback: "Così nessuno resta fuori e il gioco diventa di tutti." },
        { text: "Propongo: «Lo facciamo giocare come portiere, così nessuno resta fuori».", feedback: "Cerchi un posto per tutti senza rinunciare al gioco: a volte l’inclusione chiede una soluzione in più." },
        { text: "Non dico niente e lascio decidere agli altri.", feedback: "Restare in silenzio lascia decidere chi parla più forte. La tua voce può cambiare le cose." }
      ]
    },
    {
      id: "paghetta", icon: "💶", theme: "Generosità", title: "La paghetta",
      situation: "Hai ricevuto 10 euro. Nel negozio vedi una cosa che vuoi da tempo. Fuori, un bambino raccoglie monete per comprare un regalo alla mamma.",
      question: "A che cosa serve il denaro?",
      why: { q: "A che cosa serve il denaro?", a: "I soldi sono come un attrezzo: puoi usarli per te o per fare del bene. Aristotele diceva che la ricchezza ha senso solo se aiuta a vivere bene, insieme agli altri. Ma c’è chi pensa che il denaro valga per quello che permette di fare e chi lo mette da parte. Tu che cosa ne fai?" },
      options: [
        { text: "Compro la cosa che voglio, ma metto da parte qualcosa per aiutare.", feedback: "Tenere per sé e dare agli altri: si possono fare tutte e due le cose." },
        { text: "Compro subito la cosa che voglio e non penso ad altro.", feedback: "Hai tutto il diritto di comprarla. Ma il denaro si può usare anche per fare una piccola cosa grande per qualcun altro." },
        { text: "Do tutto al bambino e resto senza niente.", feedback: "Anche tu hai dei desideri. Si può trovare un equilibrio: un po’ a te, un po’ agli altri." }
      ]
    },
    {
      id: "chat", icon: "📱", theme: "Privacy", title: "La chat altrui",
      situation: "Il telefono di un amico è sul tavolo e lo schermo si accende: c’è una chat privata tra lui e un’altra persona. Nessuno ti vede.",
      question: "Si può leggere quello che non è per noi?",
      why: { q: "Che cosa vuol dire rispettare lo spazio di qualcuno?", a: "Ognuno ha un posto tutto suo, dentro e fuori: pensieri, parole, cose segrete. Entrare senza chiedere è come aprire la porta della camera di qualcuno senza bussare. La privacy protegge la fiducia. A volte, però, sapere una cosa può aiutare a proteggere una persona: dove metti il confine?" },
      options: [
        { text: "Sposto lo sguardo e non leggo.", feedback: "Rispettare lo spazio degli altri è un segno di fiducia e di rispetto." },
        { text: "Do un’occhiata, tanto lui non lo saprà mai.", feedback: "Forse non lo saprà, ma la fiducia funziona lo stesso: se fosse lui a leggere le tue cose, come ti sentiresti?" },
        { text: "Gli dico: «La tua chat è rimasta aperta» e non guardo.", feedback: "Avvisare è un gesto di fiducia: lo aiuti a proteggere le sue cose." }
      ]
    },
    {
      id: "morte", icon: "🕯️", theme: "Morte", title: "Il pesce rosso",
      situation: "Il tuo pesce rosso, che avevi da tanto, è morto. Chiedi alla mamma: «Perché le cose vivono e poi muoiono?»",
      question: "Perché si muore?",
      why: { q: "Che cosa pensi quando pensi alla morte?", a: "Tutto ciò che vive ha un inizio e una fine: le piante, gli animali, le persone. Alcuni filosofi dicono che sapere di morire ci insegna ad avere cura del tempo e di chi amiamo. La tristezza può essere il segno di quanto abbiamo voluto bene. Ci sono anche culture che parlano della morte in modo diverso. Tu che cosa ne pensi?" },
      options: [
        { text: "Chiedo alla mamma di aiutarmi a salutarlo e lo ricordo con un disegno.", feedback: "Salutare chi abbiamo amato aiuta il cuore a guarire. Ricordarlo con un disegno è un modo per farlo." },
        { text: "Chiedo alla mamma se possiamo seppellirlo in giardino.", feedback: "Dare un saluto al pesce rosso aiuta a dire addio: un rito semplice può fare bene." },
        { text: "Dico: «Non voglio parlarne, mi fa paura».", feedback: "La paura è normale, e parlarne con un adulto ti aiuta. Le domande sulla morte si fanno piano piano, insieme." }
      ]
    },
    {
      id: "schermo", icon: "🎮", theme: "Tempo", title: "Lo schermo e il pallone",
      situation: "Dopo scuola vuoi giocare ai videogiochi. Fuori c’è il sole e gli amici ti chiamano per una partita.",
      question: "Come si sceglie il modo migliore di passare il tempo?",
      why: { q: "Come si sceglie il modo migliore di passare il tempo?", a: "Il tempo scorre e non torna indietro. Seneca diceva di non sciuparlo, perché è la cosa più preziosa che abbiamo. C’è chi sta bene davanti a uno schermo e chi preferisce l’aria aperta o gli amici: entrambe le cose possono avere valore. Che cosa ti fa sentire bene?" },
      options: [
        { text: "Esco a giocare: lo schermo lo uso dopo.", feedback: "Il pallone e gli amici sono lì fuori, e lo schermo ti aspetta a casa." },
        { text: "Resto a giocare: oggi gli amici possono giocare anche senza di me.", feedback: "Un pomeriggio di gioco non è un male. Quello che conta è chiederti che cosa perdi e che cosa scegli." },
        { text: "Propongo agli amici di giocare un po’ a casa mia dopo il pallone.", feedback: "Unire le due cose è una soluzione: stai con gli amici e trovi tempo anche per la partita." }
      ]
    },
    {
      id: "foto", icon: "📸", theme: "Consenso", title: "La foto buffa",
      situation: "Hai fatto una foto buffa a un compagno. Vorresti metterla nel gruppo della classe. Lui dice: «No, non mi piace!»",
      question: "Chi decide che cosa si condivide di una persona?",
      why: { q: "Chi decide che cosa si condivide di una persona?", a: "Il viso, il corpo e le foto di una persona sono suoi. Mostrarli senza permesso è come prendere una cosa sua. Chiedere «posso?» è un modo di rispettare la sua dignità. A volte però una foto può raccontare qualcosa di importante. Che cosa ne pensi?" },
      options: [
        { text: "Non la pubblico e la cancello: lui ha detto no.", feedback: "La sua immagine appartiene a lui: rispettare il suo «no» è un segno di dignità." },
        { text: "La pubblico lo stesso: è solo una foto buffa.", feedback: "«Solo una foto» può ferire. Lui ha detto no: pubblicarla comunque vuol dire non ascoltarlo." },
        { text: "La tengo per me: non la pubblico, e gliela mostro per riderne insieme.", feedback: "Tenerla privata rispetta il suo no. Mostrargliela è un modo per stare insieme senza esporlo." }
      ]
    },
    {
      id: "aspetto", icon: "🪞", theme: "Aspetto", title: "Lo specchio e gli altri",
      situation: "Un compagno ti prende in giro per come sei: per i tuoi capelli o il tuo modo di vestire. Ti senti insicuro.",
      question: "Conta di più come siamo o come appariamo?",
      why: { q: "Quanto conta come appariamo?", a: "Una persona è molto più del suo viso: è le sue idee, i suoi gesti, il modo in cui tratta gli altri. C’è chi pensa che la bellezza più grande sia quella che si vede dal di dentro. Ma l’aspetto conta anche: ci fa sentire bene o in imbarazzo. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Prendere in giro non è divertente. Io sono fatto anche di altro».", feedback: "Vali più del tuo aspetto: ricordarlo aiuta a non dare a una presa in giro il potere di definirti." },
        { text: "Rispondo: «Il mio aspetto non si tocca» e mi allontano.", feedback: "Mettere un confine è legittimo. Allontanarsi protegge, anche se la ferita resta: parlarne con qualcuno ti aiuta." },
        { text: "Gli rispondo con un’altra presa in giro.", feedback: "La presa in giro chiama altra presa in giro. Fermare la catena: «Basta, non è divertente»." }
      ]
    },
    {
      id: "amico", icon: "🫂", theme: "Lealtà", title: "L’amico e la verità",
      situation: "Il tuo migliore amico ha rotto una cosa a scuola e ti chiede: «Non dire che sono stato io». La maestra interroga la classe.",
      question: "Aiutare un amico vuol dire mentire per lui?",
      why: { q: "Che cosa vuol dire essere leali?", a: "C’è chi pensa che un amico vero non ti chieda di tradire la verità e che la lealtà voglia dire stargli vicino anche quando ha sbagliato: lo aiuti a dire la verità, non a nasconderla. Socrate diceva che essere giusti vale più di compiacere gli altri. Ma a volte mentire per un amico sembra più gentile. Tu che cosa faresti?" },
      options: [
        { text: "Gli dico: «Ti voglio bene, ma devi dirlo tu. Ti sto vicino».", feedback: "Aiuti l’amico a essere onesto, senza abbandonarlo: stargli vicino così è una forma di lealtà." },
        { text: "Dico che non è stato lui.", feedback: "Lo proteggi, ma dici una bugia e l’amico non impara a rimediare. La lealtà non va contro la verità." },
        { text: "Dico alla maestra che è stato lui.", feedback: "Dici la verità, anche se costa all’amicizia. Forse prima puoi parlare con lui: «Vieni con me dalla maestra»." }
      ]
    },
    {
      id: "ingiustizia", icon: "🧑‍⚖️", theme: "Giustizia", title: "La punizione sbagliata",
      situation: "In classe succede un gran chiasso. La maestra pensa che sia stata una compagna, ma non è vero. Tu hai visto chi è stato.",
      question: "Che cosa si fa quando si vede un’ingiustizia?",
      why: { q: "Che cosa si può fare davanti a un’ingiustizia?", a: "Chi è accusato ingiustamente può restare solo. Dire la verità può proteggere una persona innocente. La giustizia è dare a ciascuno ciò che gli spetta: anche il diritto di non essere accusati a torto. Ma parlare può fare paura. Tu che cosa faresti?" },
      options: [
        { text: "Dico alla maestra: «Non è stata lei, ho visto io».", feedback: "Il tuo gesto protegge una compagna innocente: questa è giustizia." },
        { text: "Non dico niente: non voglio problemi.", feedback: "La compagna resta nei guai e tu ci pensi tutto il giorno. Parlare con la maestra in disparte è più facile di quanto sembri." },
        { text: "Dico alla compagna: «Parla tu con la maestra».", feedback: "Le dai una buona idea, ma lei ha paura. Potresti andare con lei: insieme è più facile." }
      ]
    },
    {
      id: "segreto-pesante", icon: "🆘", theme: "Fiducia", title: "Il segreto pesante",
      situation: "Un amico ti confida: «Nessuno a casa mi ascolta e sto male. Ma non dirlo a nessuno, per favore». Tu sei preoccupato per lui.",
      question: "Quando un segreto va detto a un adulto?",
      why: { q: "Quando un segreto va detto a un adulto?", a: "Un segreto che fa soffrire può essere una richiesta d’aiuto. Chiedere aiuto a un adulto può proteggere un amico, non tradirlo. Un vero amico cerca aiuto per l’altro, non lo lascia solo con un peso troppo grande. Però a volte si ha paura di far arrabbiare l’amico. Che cosa pensi?" },
      options: [
        { text: "Gli dico: «Ti voglio bene. Parliamone con un adulto insieme».", feedback: "Prendere sul serio la sua sofferenza e cercare aiuto insieme: è un modo di volergli bene." },
        { text: "Prometto di non dire niente, e non faccio altro, anche se mi pesa.", feedback: "Mantenere la promessa sembra giusto, ma l’amico resta solo con il suo dolore. A volte chiedere aiuto è più importante della promessa." },
        { text: "Lo dico a un adulto di cui mi fido, chiedendogli di non dire a nessuno che me l’ha raccontato.", feedback: "Cercare aiuto è giusto: spiegando la situazione a un adulto fidato proteggi anche lui." }
      ]
    },
    {
      id: "errore", icon: "📝", theme: "Errore", title: "Il compito con il sei",
      situation: "Hai preso un brutto voto in una verifica. Avevi studiato, ma qualcosa non è andato. Il tuo compagno ha preso dieci.",
      question: "Che cosa impariamo dagli errori?",
      why: { q: "Che cosa impariamo dagli errori?", a: "L’errore non dice quanto vali: dice dove puoi crescere. I filosofi sono quelli che sbagliano domanda dopo domanda, e proprio così scoprono qualcosa di nuovo. C’è però chi ha paura di sbagliare e resta fermo. A te che cosa insegna un errore?" },
      options: [
        { text: "Chiedo alla maestra di spiegarmi dove ho sbagliato e riprovo.", feedback: "Sbagliare è il primo passo per imparare: chiedere di capire l’errore aiuta a crescere." },
        { text: "Chiedo al compagno che ha preso dieci come si è preparato.", feedback: "Chiedere a chi è andato bene è un modo per imparare: ognuno trova la sua strada." },
        { text: "Metto il compito nello zaino: ci penserò un altro giorno.", feedback: "Rimandare è umano: serve tempo per digerire un brutto voto. Quando torni a guardarlo, chiediti dove hai sbagliato." }
      ]
    },
    {
      id: "ascolto", icon: "👂", theme: "Empatia", title: "L’amico che parla",
      situation: "Il tuo amico vuole raccontarti una cosa che gli è successa. Tu vorresti raccontare la tua, che è più emozionante.",
      question: "Che cosa vuol dire ascoltare?",
      why: { q: "Che cosa vuol dire ascoltare?", a: "Ascoltare vuol dire fare spazio all’altro: mettere da parte le proprie parole per capire le sue. Il dialogo comincia dall’ascolto, non da chi parla più forte. A volte ascoltare è difficile o fa male. Che cosa ne pensi?" },
      options: [
        { text: "Lascio parlare lui e faccio domande: «E poi? Come ti sei sentito?»", feedback: "Ascoltare con calma è un dono: l’amico si sente capito." },
        { text: "Lo interrompo e racconto la mia storia, che è più bella.", feedback: "La tua storia è bella, ma lui si sente lasciato fuori. Prima ascolta lui, poi racconterai la tua." },
        { text: "Lo ascolto, ma guardo il telefonino intanto.", feedback: "Con il telefono in mano l’ascolto è a metà. Alza gli occhi: vede che ci sei davvero." }
      ]
    },
    {
      id: "liberta", icon: "🕊️", theme: "Libertà", title: "La libertà di scegliere",
      situation: "I tuoi genitori dicono: «Domenica si va in montagna tutti insieme». Tu vorresti restare a casa a finire un progetto.",
      question: "Fin dove si è liberi di scegliere?",
      why: { q: "Si è liberi senza regole?", a: "Essere liberi non vuol dire fare tutto quello che si vuole: vuol dire scegliere sapendo che si vive con gli altri. Si chiama «responsabilità»: la libertà cresce insieme alla capacità di dire di sì e di no con le buone ragioni. C’è chi pensa che le regole tolgono libertà e chi pensa che la proteggano. Tu che cosa ne pensi?" },
      options: [
        { text: "Ne parlo con calma: «Posso restare? Mi impegno a finire il progetto».", feedback: "Parlare con calma e proporre un accordo è un modo di essere liberi restando responsabili." },
        { text: "Spiego che il progetto è importante per me e chiedo un’altra domenica per la montagna.", feedback: "Dire che cosa vorresti è più forte che sbattere la porta. A volte gli adulti accettano di trattare." },
        { text: "Vado in montagna: il progetto può aspettare, e stare con i miei genitori mi piace.", feedback: "Può essere una scelta serena. Chiediti solo se il progetto ti resta in testa tutto il giorno." }
      ]
    },
    {
      id: "animale", icon: "🐕", theme: "Cura", title: "Il cane in auto",
      situation: "Giorno di sole. In un parcheggio vedi un cane chiuso in auto, che abbaia e respira forte. Il padrone non si vede.",
      question: "Che cosa si fa quando qualcuno ha bisogno di aiuto?",
      why: { q: "Perché il cane in auto al sole è in pericolo?", a: "Perché in poco tempo l’auto diventa un forno e il cane non può scendere. Aspettare il padrone può essere fatale: un adulto deve chiamare subito il 112." },
      options: [
        { text: "Cerco subito un adulto: il cane in auto al sole rischia di morire.", feedback: "Un adulto chiama subito il 112: il cane in auto al sole può morire in pochi minuti." },
        { text: "Chiedo in giro di chi è l’auto e cerco il padrone.", feedback: "Cercare il padrone è utile, ma il tempo conta: un adulto che chiama il 112 può salvare il cane prima." },
        { text: "Non è un mio problema: vado via, e non ci penso più.", feedback: "Forse non è il tuo cane, ma è una vita che soffre. Un adulto avvisato può salvarlo." }
      ]
    },
    {
      id: "rifiuti", icon: "♻️", theme: "Ambiente", title: "I rifiuti e il riciclo",
      situation: "Devi buttare la merenda. Il cestino è lontano; accanto a te ci sono i bidoni della raccolta differenziata.",
      question: "Perché si devono differenziare i rifiuti?",
      why: { q: "Che cosa possiamo fare per il mondo in cui viviamo?", a: "Il mondo è la casa di tutti. Differenziando, i rifiuti diventano qualcosa di nuovo invece di diventare spazzatura. È un piccolo gesto che, ripetuto da milioni di persone, può cambiare il pianeta. Ma un gesto piccolo fa davvero la differenza? Che cosa ne pensi?" },
      options: [
        { text: "Metto ogni cosa nel bidone giusto.", feedback: "Piccolo gesto, grande effetto: il pianeta è la casa di tutti e tu te ne prendi cura." },
        { text: "Metto tutto nel primo cestino che trovo.", feedback: "Fai presto, ma i rifiuti mescolati non si possono riciclare. Un secondo in più fa bene al pianeta." },
        { text: "Metto tutto nel cestino sotto casa mia, dove non c’è la differenziata.", feedback: "Il gesto è onesto, ma l’occasione è persa: qui i bidoni giusti sono a portata di mano." }
      ]
    },
    {
      id: "bellezza", icon: "🌅", theme: "Bellezza", title: "La cosa più bella",
      situation: "La maestra chiede: «Che cosa è bello?» Uno dice: «Un tramonto». Un altro: «Una canzone». Un altro ancora: «Un gesto gentile».",
      question: "Che cosa rende bella una cosa?",
      why: { q: "Che cosa rende bella una cosa?", a: "Gli antichi dicevano che il bello è armonia: quando le parti stanno bene insieme. Ma la bellezza è anche quello che sentiamo noi: un gesto gentile può essere più bello di un tramonto. C’è chi dice che il bello è negli occhi di chi guarda e chi dice che è nelle cose. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Anche un gesto gentile è bello, forse il più bello di tutti».", feedback: "La bellezza non è solo quello che si vede: è anche quello che si sente nel cuore." },
        { text: "Dico: «È bello solo quello che piace a me».", feedback: "Ognuno ha i suoi gusti. Ma il bello ci sorprende: a volte è proprio quello che non conosciamo." },
        { text: "Dico: «La bellezza è una cosa che non si può spiegare».", feedback: "Anche il mistero fa parte del bello. Ma provare a dire perché una cosa ci piace è già un buon allenamento." }
      ]
    },
    {
      id: "disabilita", icon: "♿", theme: "Inclusione", title: "Il compagno in carrozzina",
      situation: "In classe arriva un compagno in carrozzina. Alcune attività sono più difficili per lui, ma lui sorride e vuole partecipare.",
      question: "Che cosa vuol dire stare bene insieme?",
      why: { q: "Che cosa vuol dire stare bene insieme?", a: "Tutti hanno il diritto di giocare e di imparare. Si chiama «inclusione»: non fare le cose per gli altri, ma trovare il modo perché tutti possano farle. La diversità può arricchire. A volte, però, includere richiede fatica e cambiamenti. Che cosa ne pensi?" },
      options: [
        { text: "Gli chiedo: «Come possiamo giocare insieme? Tu che cosa preferisci?»", feedback: "Chiedere a lui come si sente e che cosa gli piace è il primo passo per stare bene insieme." },
        { text: "Propongo ai compagni di organizzare i giochi in modo che lui possa fare l’arbitro o il capitano.", feedback: "Trovare un ruolo per tutti è inclusione: chiedere prima a lui che cosa preferisce rende la proposta ancora più giusta." },
        { text: "Gli faccio tutto io, senza chiedergli niente.", feedback: "Vuoi aiutarlo. Ma chiediglielo prima: a volte vuole fare da solo, e chiedere è già rispetto." }
      ]
    },
    {
      id: "merenda", icon: "🥪", theme: "Condivisione", title: "La merenda divisa",
      situation: "A ricreazione tutti mangiano la merenda. Un compagno ha perso la sua e non ha nulla. Tu hai un panino grande.",
      question: "Davanti a chi ha meno di noi, che cosa si può fare?",
      why: { q: "Che cosa vuol dire condividere?", a: "Condividere può dire all’altro: «ci sono anch’io». Un pezzo di pane fa passare la fame, ma il gesto fa passare la solitudine. La giustizia comincia dalle piccole cose di ogni giorno. A volte però si ha poco e si vuole tenere per sé. Tu che cosa faresti?" },
      options: [
        { text: "Lo divido con lui e mangiamo insieme.", feedback: "Condividere il pane vuol dire far passare la fame ma anche la solitudine." },
        { text: "Mangio il mio panino: ognuno pensi al suo.", feedback: "Hai fame anche tu. Ma un compagno senza merenda può sentire anche di essere solo: un pezzo di panino cambia la giornata." },
        { text: "Ne parlo con un adulto: forse a scuola c’è una merenda in più per chi la dimentica.", feedback: "Cercare una soluzione insieme a un adulto è un buon passo: intanto un pezzo di panino non costa niente." }
      ]
    },
    {
      id: "sogno", icon: "🚀", theme: "Sogni", title: "Che cosa farai da grande?",
      situation: "A scuola ognuno dice che cosa vuole fare da grande: il medico, il calciatore, l’astronauta, la maestra. Tu non sai ancora.",
      question: "Perché è bello avere un sogno?",
      why: { q: "A che cosa servono i sogni?", a: "Un sogno può dare una direzione ai passi: anche se cambierà, ti fa scoprire che cosa ami. Il desiderio è la forza che ci spinge a diventare chi siamo. C’è chi pensa che i sogni aiutino a crescere e chi preferisce i progetti concreti. Tu che cosa ne pensi?" },
      options: [
        { text: "Dico: «Ancora non lo so, ma mi piace scoprire le cose».", feedback: "Non sapere ancora è una porta aperta: la curiosità ti porterà lontano." },
        { text: "Dico che non mi interessa niente del futuro.", feedback: "Il futuro sembra lontano, ma si costruisce un giorno alla volta. Anche una piccola cosa che ti piace può essere un inizio." },
        { text: "Dico: «Il lavoro non conta: basta essere felici».", feedback: "La felicità conta, sì. Chiediti però che cosa ti rende felice: spesso si nasconde dentro quello che ti piace fare." }
      ]
    }
  ];
})();
