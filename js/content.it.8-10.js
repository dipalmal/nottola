/* Gufo Perché — italiano, fascia 8–10 anni: 30 domande su amicizia, giustizia, regole, coraggio, natura e felicità. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["8-10"].cards = [
    {
      id: "segreto", icon: "🤝", theme: "Amicizia", title: "Il segreto dell’amica",
      situation: "Giulia ti confida un segreto. Poi ti chiede: «Promettimi di non dirlo a nessuno». Il giorno dopo, un’altra compagna ti chiede se è vero quello che ha sentito su Giulia.",
      question: "Una promessa vale più di una curiosità?",
      why: { q: "Perché una promessa è come un ponte?", a: "Perché un ponte unisce due rive che, senza di lui, restano separate. La fiducia funziona così: io ti confido una cosa importante e tu mi dici «mi fido di te». Se il ponte cade, si resta lontani. Per questo la lealtà è una delle prime forme di giustizia." },
      options: [
        { text: "Non rispondo e cambio discorso: una promessa è un tesoro.", stars: 2, feedback: "Hai protetto la fiducia di Giulia. La lealtà è una delle prime forme di giustizia: io mi fido di te, tu ti fidi di me." },
        { text: "Racconto tutto: magari non è un segreto così importante, e poi mi scuso.", stars: 1, feedback: "La curiosità è una bella qualità! Ma chiediti: se fossi tu al posto di Giulia, come ti sentiresti? A volte pensare al posto dell’altro aiuta a scegliere." },
        { text: "Rispondo: «Non posso parlare di Giulia. Se vuoi, ti racconto una cosa mia».", stars: 2, feedback: "Ottima idea! Così proteggi il segreto e non lasci l’altra compagna a mani vuote. Si chiama lealtà." }
      ]
    },
    {
      id: "vaso", icon: "🔍", theme: "Verità", title: "Il vaso rotto",
      situation: "Giochi a palla in salotto. La palla colpisce il vaso preferito della nonna e il vaso cade. Nessuno ti ha visto. La mamma chiede: «Chi ha rotto il vaso?»",
      question: "Dire la verità è sempre la scelta migliore?",
      why: { q: "Perché la verità sta in piedi da sola?", a: "Perché dire la verità permette agli altri di capire che cosa è successo e di fidarsi di noi. Ma essere sinceri non significa dire qualsiasi cosa in qualsiasi modo: contano anche il rispetto, la sicurezza e le conseguenze. Vale la pena chiedersi come rimediare al danno." },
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
      why: { q: "Perché la giustizia è dare a ciascuno la sua parte?", a: "Perché decidere insieme significa considerare tutti, non soltanto chi arriva prima o parla più forte. Dividere in parti uguali è una possibilità; ma se qualcuno ha più fame o ci sono altre circostanze, può essere giusto discuterne. Platone collegava la giustizia all’armonia tra le parti: non è una formula per tagliare le torte, ma un invito a pensare al bene comune." },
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
      why: { q: "Perché una regola vale anche quando nessuno ci guarda?", a: "Perché una regola può proteggerci anche quando nessuno controlla. Però è ragionevole domandarsi se sia utile e giusta: obbedire senza capire non è la stessa cosa che riconoscerne il senso. Una regola condivisa dovrebbe poter essere spiegata e, se necessario, discussa." },
      options: [
        { text: "Non corro: la regola serve anche a me.", stars: 2, feedback: "Hai trovato il senso della regola! Una regola può avere una buona ragione: per esempio, evitare che qualcuno si faccia male. Prima di seguirla o contestarla, prova a capire quale problema vuole risolvere. Non tutte le regole, però, sono automaticamente giuste solo perché esistono." },
        { text: "Corro piano piano, tanto non faccio male a nessuno.", stars: 1, feedback: "Cerchi un compromesso, furbo! Ma attenzione: se ognuno decide da solo quando rompere la regola, la regola non esiste più." },
        { text: "Non corro solo perché c’è la maestra, ma appena esce corro.", stars: 1, feedback: "Così la regola diventa una paura, non una scelta. Il vero filosofo segue la regola perché ha capito a cosa serve." }
      ]
    },
    {
      id: "coraggio", icon: "🦁", theme: "Coraggio", title: "La presa in giro",
      situation: "In cortile due tuoi amici ridono di un compagno e gli danno un nomignolo brutto. Ti guardano per capire se ridi anche tu.",
      question: "Che cosa fa un amico coraggioso?",
      why: { q: "Perché dire «smettetela» è un atto di coraggio?", a: "Perché possiamo avere paura di essere esclusi o presi di mira. Aristotele descriveva il coraggio come una virtù che trova una misura tra paura e temerarietà: non vuol dire buttarsi in ogni situazione, ma scegliere con giudizio come affrontarla." },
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
        { text: "Mi avvicino e le chiedo di farmi assaggiare il suo cibo.", stars: 2, feedback: "Che bella idea! Conoscere è come viaggiare senza spostarsi. Socrate diceva: «So di non sapere»: chi sa di non sapere ha voglia di imparare." },
        { text: "Sto con i miei amici di sempre e aspetto che si faccia avanti lei, anche se è sola.", stars: 1, feedback: "Aspettare non è sbagliato, ma il primo passo è il più difficile. E spesso chi arriva nuovo ha più paura di te." },
        { text: "La guardo da lontano: è troppo diversa da me, e non so che dire.", stars: 1, feedback: "«Diversa» è una parola che esiste solo se non conosci. Appena la conosci, la diversità diventa una scoperta." }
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
        { text: "Vado alla festa: Marco capirà, e glielo spiego dopo.", stars: 1, feedback: "Forse capirà, ma forse si sentirà poco importante. Chiedersi «e se fosse lui a farlo a me?» è un ottimo modo per scegliere." },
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
        { text: "Lo porto a un adulto o dai carabinieri.", stars: 2, feedback: "Hai pensato alla persona a cui manca quel portafoglio. L’empatia, cioè sentire quello che sente l’altro, è il cuore dell’etica." },
        { text: "Mi tengo i soldi: chi trova, tiene, dicono tutti.", stars: 1, feedback: "È un detto antico: «chi trova, tiene». Ma un detto non è una risposta giusta. Chiediti chi, forse, sta piangendo per quel portafoglio." },
        { text: "Lo lascio lì: non voglio problemi, e non è affar mio.", stars: 1, feedback: "Evitare i problemi è comprensibile. Però hai tra le mani una possibilità: con un piccolo gesto puoi aiutare qualcuno che non conosci." }
      ]
    },
    {
      id: "compito", icon: "📓", theme: "Onestà", title: "Il compito copiato",
      situation: "Hai dimenticato di fare i compiti. Il tuo compagno ti passa il suo quaderno e dice: «Copia, tanto la maestra non se ne accorge».",
      question: "Copiare è un aiuto o un inganno?",
      why: { q: "Perché copiare è come mangiare la cena di un altro?", a: "Perché il compito serve a te, a far crescere la tua testa. Copiare è come mangiare la cena di un altro: ti senti sazio... ma tu non sei cresciuto. La conoscenza vera passa dalle domande e dagli errori." },
      options: [
        { text: "Non copio: dico alla maestra che non l’ho fatto e lo faccio oggi.", stars: 2, feedback: "Coraggioso! Dire la verità e fare il compito da solo ti fa crescere davvero." },
        { text: "Copio tutto, ma poi lo ripeto a voce mia.", stars: 1, feedback: "Cerchi un compromesso, furbo! Ma copiare non insegna: chiedi piuttosto al compagno di spiegarti il compito." },
        { text: "Copio: la maestra non se ne accorgerà mai.", stars: 1, feedback: "Forse non se ne accorge, ma la verifica arriva! E lì si vede chi ha capito davvero." }
      ]
    },
    {
      id: "esclusione", icon: "🚪", theme: "Inclusione", title: "Il gioco senza di lui",
      situation: "Nel gruppo decidete chi gioca a palla. Un compagno chiede di giocare, ma uno dice: «Con lui perdiamo sempre».",
      question: "Chi deve decidere chi resta fuori?",
      why: { q: "Perché escludere qualcuno è una piccola ingiustizia?", a: "Perché escludere fa sentire una persona «di troppo». Il gioco è di tutti, non di chi arriva primo. Una comunità è giusta quando lascia una porta aperta a tutti, anche a chi è meno bravo." },
      options: [
        { text: "Dico: «Giochiamo tutti: facciamo due squadre miste».", stars: 2, feedback: "Bella idea! Così nessuno resta fuori e il gioco è di tutti." },
        { text: "Sono d’accordo con quello che lo esclude.", stars: 1, feedback: "Capiamo: vuoi vincere. Ma perdere una partita pesa meno di escludere un compagno. Pensa a come si sentirebbe lui." },
        { text: "Non dico niente e lascio decidere agli altri.", stars: 1, feedback: "Restare in silenzio a volte vuol dire dare ragione a chi parla più forte. La tua voce può cambiare le cose." }
      ]
    },
    {
      id: "paghetta", icon: "💶", theme: "Generosità", title: "La paghetta",
      situation: "Hai ricevuto 10 euro. Nel negozio vedi una cosa che vuoi da tempo. Fuori, un bambino raccoglie monete per comprare un regalo alla mamma.",
      question: "A che cosa serve il denaro?",
      why: { q: "Perché il denaro vale per quello che ci fai?", a: "Perché i soldi sono come un attrezzo: puoi usarli per te o per fare del bene. Aristotele diceva che la ricchezza ha senso solo se aiuta a vivere bene, insieme agli altri." },
      options: [
        { text: "Compro la cosa che voglio, ma metto da parte qualcosa per aiutare.", stars: 2, feedback: "Bella idea! Tenere per sé e dare agli altri: così il denaro sta al suo posto." },
        { text: "Compro subito la cosa che voglio e non penso ad altro.", stars: 1, feedback: "Hai tutto il diritto di comprarla. Ma il denaro si può usare anche per fare una piccola cosa grande per qualcun altro." },
        { text: "Do tutto al bambino e resto senza niente.", stars: 1, feedback: "Generoso, davvero! Ma anche tu hai dei desideri. Si può trovare un equilibrio: un po’ a te, un po’ agli altri." }
      ]
    },
    {
      id: "chat", icon: "📱", theme: "Privacy", title: "La chat altrui",
      situation: "Il telefono di un amico è sul tavolo e lo schermo si accende: c’è una chat privata tra lui e un’altra persona. Nessuno ti vede.",
      question: "Si può leggere quello che non è per noi?",
      why: { q: "Perché la privacy è una forma di rispetto?", a: "Perché ognuno ha un posto tutto suo, dentro e fuori: pensieri, parole, cose segrete. Entrare senza chiedere è come aprire la porta della camera di qualcuno senza bussare. La privacy protegge la fiducia." },
      options: [
        { text: "Sposto lo sguardo e non leggo.", stars: 2, feedback: "Bravissimo! Rispettare lo spazio degli altri è un segno di fiducia e di rispetto." },
        { text: "Do un’occhiata, tanto lui non lo saprà mai.", stars: 1, feedback: "Forse non lo saprà, ma la fiducia funziona lo stesso: se fosse lui a leggere le tue cose, come ti sentiresti?" },
        { text: "Prendo il telefono e gli chiedo: «Posso leggere?»", stars: 1, feedback: "Chiedere è meglio che sbirciare! Ma una chat privata tra due persone resta un posto loro: la risposta giusta di solito è lasciarla stare." }
      ]
    },
    {
      id: "morte", icon: "🕯️", theme: "Morte", title: "Il pesce rosso",
      situation: "Il tuo pesce rosso, che avevi da tanto, è morto. Chiedi alla mamma: «Perché le cose vivono e poi muoiono?»",
      question: "Perché si muore?",
      why: { q: "Perché la morte fa parte della vita?", a: "Perché tutto ciò che vive ha un inizio e una fine: le piante, gli animali, le persone. I filosofi dicono che sapere di morire ci insegna ad avere cura del tempo e di chi amiamo. La tristezza è il segno di quanto abbiamo voluto bene." },
      options: [
        { text: "Chiedo alla mamma di aiutarmi a salutarlo e lo ricordo con un disegno.", stars: 2, feedback: "Salutare chi abbiamo amato è importante. Ricordarlo con un disegno aiuta il cuore a guarire." },
        { text: "Dico: «Non mi importa niente» e vado a giocare.", stars: 1, feedback: "A volte facciamo finta di niente perché fa male. Ma la tristezza è normale: significa che gli volevi bene." },
        { text: "Dico: «Non voglio parlarne, mi fa paura».", stars: 1, feedback: "La paura è normale, e parlarne con un adulto ti aiuta. Le domande sulla morte si fanno piano piano, insieme." }
      ]
    },
    {
      id: "schermo", icon: "🎮", theme: "Tempo", title: "Lo schermo e il pallone",
      situation: "Dopo scuola vuoi giocare ai videogiochi. Fuori c’è il sole e gli amici ti chiamano per una partita.",
      question: "Come si sceglie il modo migliore di passare il tempo?",
      why: { q: "Perché il tempo è come un fiume?", a: "Perché scorre e non torna indietro. Seneca diceva di non sciuparlo, perché è la cosa più preziosa che abbiamo. Un po’ di schermo va bene; il tempo all’aria aperta e con gli amici lascia ricordi." },
      options: [
        { text: "Esco a giocare: lo schermo lo uso dopo.", stars: 2, feedback: "Ottima scelta! Il pallone e gli amici ti fanno crescere, e lo schermo ti aspetta a casa." },
        { text: "Resto davanti allo schermo per tutto il pomeriggio.", stars: 1, feedback: "Un po’ di gioco va bene, ma tutto il pomeriggio... Fuori il sole ti aspetta e gli amici si stancheranno di chiamarti." },
        { text: "Esco, ma brontolo perché preferivo lo schermo.", stars: 1, feedback: "Sei uscito, bravo! Prova a giocare davvero: spesso ci si diverte più di quanto si pensasse." }
      ]
    },
    {
      id: "foto", icon: "📸", theme: "Consenso", title: "La foto buffa",
      situation: "Hai fatto una foto buffa a un compagno. Vorresti metterla nel gruppo della classe. Lui dice: «No, non mi piace!»",
      question: "Chi decide che cosa si condivide di una persona?",
      why: { q: "Perché l’immagine di una persona le appartiene?", a: "Perché il viso, il corpo e le foto di una persona sono suoi. Mostrarli senza permesso è come prendere una cosa sua. Chiedere «posso?» è un modo di rispettare la sua dignità." },
      options: [
        { text: "Non la pubblico e la cancello: lui ha detto no.", stars: 2, feedback: "Bravissimo! La sua immagine appartiene a lui: rispettare il suo «no» è un grande segno di dignità." },
        { text: "La pubblico lo stesso: è solo una foto buffa.", stars: 1, feedback: "«Solo una foto» può ferire. Lui ha detto no: pubblicarla comunque vuol dire non ascoltarlo." },
        { text: "La pubblico, ma poi la cancello se si arrabbia.", stars: 1, feedback: "Ormai l’hanno vista tutti. Meglio chiedere prima: la fiducia si costruisce un po’ alla volta." }
      ]
    },
    {
      id: "aspetto", icon: "🪞", theme: "Aspetto", title: "Lo specchio e gli altri",
      situation: "Un compagno ti prende in giro per come sei: per i tuoi capelli o il tuo modo di vestire. Ti senti insicuro.",
      question: "Conta di più come siamo o come appariamo?",
      why: { q: "Perché l’aspetto non è tutto di una persona?", a: "Perché una persona è molto più del suo viso: è le sue idee, i suoi gesti, il modo in cui tratta gli altri. La bellezza più grande è quella che si vede dal di dentro." },
      options: [
        { text: "Dico: «Prendere in giro non è divertente. Io sono fatto anche di altro».", stars: 2, feedback: "Fortissimo! Ricordare che vali più del tuo aspetto è una grande verità." },
        { text: "Mi vergogno e voglio cambiare subito come sono.", stars: 1, feedback: "L’insicurezza arriva a tutti, ma non devi cambiare per colpa di una presa in giro. Il problema è chi deride, non tu." },
        { text: "Gli rispondo con un’altra presa in giro.", stars: 1, feedback: "La presa in giro chiama altra presa in giro. Meglio fermare la catena: «Basta, non è divertente»." }
      ]
    },
    {
      id: "amico", icon: "🫂", theme: "Lealtà", title: "L’amico e la verità",
      situation: "Il tuo migliore amico ha rotto una cosa a scuola e ti chiede: «Non dire che sono stato io». La maestra interroga la classe.",
      question: "Aiutare un amico vuol dire mentire per lui?",
      why: { q: "Perché la vera lealtà non chiede di mentire?", a: "Perché un amico vero non ti chiede di tradire la verità. La lealtà vuol dire stargli vicino anche quando ha sbagliato: lo aiuti a dire la verità, non a nasconderla. Socrate diceva che essere giusti vale più di compiacere gli altri." },
      options: [
        { text: "Gli dico: «Ti voglio bene, ma devi dirlo tu. Ti sto vicino».", stars: 2, feedback: "Questa è lealtà vera! Aiuti l’amico a essere onesto, senza abbandonarlo." },
        { text: "Dico che non è stato lui.", stars: 1, feedback: "Lo proteggi, ma dici una bugia e l’amico non impara a rimediare. La lealtà non va contro la verità." },
        { text: "Dico alla maestra che è stato lui.", stars: 2, feedback: "Hai scelto la verità, anche se costa all’amicizia. È una scelta difendibile, ma forse prima puoi parlare con lui: «Vieni con me dalla maestra»." }
      ]
    },
    {
      id: "ingiustizia", icon: "🧑‍⚖️", theme: "Giustizia", title: "La punizione sbagliata",
      situation: "In classe succede un gran chiasso. La maestra pensa che sia stata una compagna, ma non è vero. Tu hai visto chi è stato.",
      question: "Che cosa si fa quando si vede un’ingiustizia?",
      why: { q: "Perché tacere davanti a un’ingiustizia aiuta chi sbaglia?", a: "Perché chi è accusato ingiustamente resta solo. Dire la verità protegge una persona innocente. La giustizia è dare a ciascuno ciò che gli spetta: anche il diritto di non essere accusati a torto." },
      options: [
        { text: "Dico alla maestra: «Non è stata lei, ho visto io».", stars: 2, feedback: "Coraggioso! Il tuo gesto protegge una compagna innocente: questa è giustizia." },
        { text: "Non dico niente: non voglio problemi.", stars: 1, feedback: "La compagna resta nei guai e tu ci pensi tutto il giorno. Parlare con la maestra in disparte è più facile di quanto sembri." },
        { text: "Dico alla compagna: «Parla tu con la maestra».", stars: 1, feedback: "Le dai una buona idea, ma lei ha paura. Potresti andare con lei: insieme è più facile." }
      ]
    },
    {
      id: "segreto-pesante", icon: "🆘", theme: "Fiducia", title: "Il segreto pesante",
      situation: "Un amico ti confida: «Nessuno a casa mi ascolta e sto male. Ma non dirlo a nessuno, per favore». Tu sei preoccupato per lui.",
      question: "Quando un segreto va detto a un adulto?",
      why: { q: "Perché chiedere aiuto a un adulto non è tradire un amico?", a: "Perché un segreto che fa soffrire non è un segreto da tenere: è una richiesta d’aiuto. Un vero amico cerca aiuto per l’altro, non lo lascia solo con un peso troppo grande." },
      options: [
        { text: "Gli dico: «Ti voglio bene. Parliamone con un adulto insieme».", stars: 2, feedback: "Bravissimo! Prendere sul serio la sua sofferenza e cercare aiuto insieme è il vero modo di volergli bene." },
        { text: "Prometto di non dire niente, e non faccio altro, anche se mi pesa.", stars: 1, feedback: "Mantenere la promessa sembra giusto, ma l’amico resta solo con il suo dolore. A volte chiedere aiuto è più importante della promessa." },
        { text: "Lo racconto a tutti per trovare aiuto.", stars: 1, feedback: "C’è un modo migliore: parlarne con lui e con un adulto fidato, senza spargere la voce." }
      ]
    },
    {
      id: "errore", icon: "📝", theme: "Errore", title: "Il compito con il sei",
      situation: "Hai preso un brutto voto in una verifica. Avevi studiato, ma qualcosa non è andato. Il tuo compagno ha preso dieci.",
      question: "Che cosa impariamo dagli errori?",
      why: { q: "Perché sbagliare non è la fine del mondo?", a: "Perché l’errore non dice quanto vali: dice dove puoi crescere. I filosofi sono quelli che sbagliano domanda dopo domanda, e proprio così scoprono qualcosa di nuovo." },
      options: [
        { text: "Chiedo alla maestra di spiegarmi dove ho sbagliato e riprovo.", stars: 2, feedback: "Esatto! Sbagliare è il primo passo per imparare: chiedere di capire l’errore è da veri studiosi." },
        { text: "Straccio il compito e dico: «Non sono capace».", stars: 1, feedback: "Un voto basso non dice chi sei. Chi impara a chiedere «dove ho sbagliato?» cresce ogni giorno." },
        { text: "Dico che la maestra ha sbagliato a correggere.", stars: 1, feedback: "A volte capita anche ai grandi di sbagliare! Ma prima di dire che è colpa della maestra, chiedile di spiegarti." }
      ]
    },
    {
      id: "ascolto", icon: "👂", theme: "Empatia", title: "L’amico che parla",
      situation: "Il tuo amico vuole raccontarti una cosa che gli è successa. Tu vorresti raccontare la tua, che è più emozionante.",
      question: "Che cosa vuol dire ascoltare?",
      why: { q: "Perché ascoltare è un dono?", a: "Perché ascoltare vuol dire fare spazio all’altro: mettere da parte le proprie parole per capire le sue. Il dialogo comincia dall’ascolto, non da chi parla più forte." },
      options: [
        { text: "Lascio parlare lui e faccio domande: «E poi? Come ti sei sentito?»", stars: 2, feedback: "Bravissimo! Ascoltare con calma è un dono: l’amico si sente capito." },
        { text: "Lo interrompo e racconto la mia storia, che è più bella.", stars: 1, feedback: "La tua storia è bella, ma lui si sente lasciato fuori. Prima ascolta lui, poi racconterai la tua." },
        { text: "Lo ascolto, ma guardo il telefonino intanto.", stars: 1, feedback: "Con il telefono in mano l’ascolto è a metà. Alza gli occhi: vede che ci sei davvero." }
      ]
    },
    {
      id: "liberta", icon: "🕊️", theme: "Libertà", title: "La libertà di scegliere",
      situation: "I tuoi genitori dicono: «Domenica si va in montagna tutti insieme». Tu vorresti restare a casa a finire un progetto.",
      question: "Fin dove si è liberi di scegliere?",
      why: { q: "Perché la libertà ha bisogno di regole?", a: "Perché essere liberi non vuol dire fare tutto quello che si vuole: vuol dire scegliere sapendo che si vive con gli altri. Si chiama «responsabilità»: la libertà cresce insieme alla capacità di dire di sì e di no con le buone ragioni." },
      options: [
        { text: "Ne parlo con calma: «Posso restare? Mi impegno a finire il progetto».", stars: 2, feedback: "Bravissimo! Parlare con calma e proporre un accordo è un modo maturo di essere liberi." },
        { text: "Dico: «Faccio come voglio io!» e sbatto la porta, tanto non mi ascolta nessuno.", stars: 1, feedback: "Dire «faccio come voglio» fa sentire liberi... per un minuto. Poi si resta soli. La libertà vera si spiega con calma." },
        { text: "Non dico niente e vado in montagna con il muso, e non mi diverto.", stars: 1, feedback: "Vai con loro, ma dentro sei arrabbiato. Provare a dire che cosa vorresti è un passo avanti." }
      ]
    },
    {
      id: "animale", icon: "🐕", theme: "Cura", title: "Il cane in auto",
      situation: "Giorno di sole. In un parcheggio vedi un cane chiuso in auto, che abbaia e respira forte. Il padrone non si vede.",
      question: "Che cosa si fa quando qualcuno ha bisogno di aiuto?",
      why: { q: "Perché il cane in auto al sole è in pericolo?", a: "Perché in poco tempo l’auto diventa un forno e il cane non può scendere. Aspettare il padrone può essere fatale: un adulto deve chiamare subito il 112." },
      options: [
        { text: "Cerco subito un adulto: il cane in auto al sole rischia di morire.", stars: 2, feedback: "Bravissimo! Un adulto chiama subito il 112: il cane in auto al sole può morire in pochi minuti." },
        { text: "Picchio sul vetro per farlo smettere di abbaiare, ma non serve a niente.", stars: 1, feedback: "Il cane abbaia perché sta male. Picchiare sul vetro non lo aiuta: serve un adulto che apra l’auto." },
        { text: "Non è un mio problema: vado via, e non ci penso più.", stars: 1, feedback: "Forse non è il tuo cane, ma è una vita che soffre. Un adulto avvisato può salvarlo." }
      ]
    },
    {
      id: "rifiuti", icon: "♻️", theme: "Ambiente", title: "I rifiuti e il riciclo",
      situation: "Devi buttare la merenda. Il cestino è lontano; accanto a te ci sono i bidoni della raccolta differenziata.",
      question: "Perché si devono differenziare i rifiuti?",
      why: { q: "Perché differenziare è come rimettere in ordine la casa del mondo?", a: "Perché il mondo è la casa di tutti. Differenziando, i rifiuti diventano qualcosa di nuovo invece di diventare spazzatura. È un piccolo gesto che, ripetuto da milioni di persone, cambia il pianeta." },
      options: [
        { text: "Metto ogni cosa nel bidone giusto.", stars: 2, feedback: "Piccolo gesto, grande effetto: il pianeta è la casa di tutti e tu te ne prendi cura." },
        { text: "Metto tutto nel primo cestino che trovo.", stars: 1, feedback: "Fai presto, ma i rifiuti mescolati non si possono riciclare. Un secondo in più fa bene al pianeta." },
        { text: "Lascio la carta per terra: tanto la puliscono.", stars: 1, feedback: "Qualcuno la pulirà... per te e per tutti gli altri. Meglio non lasciare il proprio peso sulle spalle degli altri." }
      ]
    },
    {
      id: "bellezza", icon: "🌅", theme: "Bellezza", title: "La cosa più bella",
      situation: "La maestra chiede: «Che cosa è bello?» Uno dice: «Un tramonto». Un altro: «Una canzone». Un altro ancora: «Un gesto gentile».",
      question: "Che cosa rende bella una cosa?",
      why: { q: "Perché il bello è negli occhi di chi guarda?", a: "Perché gli antichi dicevano che il bello è armonia: quando le parti stanno bene insieme. Ma la bellezza è anche quello che sentiamo noi: un gesto gentile può essere più bello di un tramonto." },
      options: [
        { text: "Dico: «Anche un gesto gentile è bello, forse il più bello di tutti».", stars: 2, feedback: "Bellissima risposta! La bellezza non è solo quello che si vede: è anche quello che si sente nel cuore." },
        { text: "Dico: «È bello solo quello che piace a me».", stars: 1, feedback: "Ognuno ha i suoi gusti, giusto! Ma il bello ci sorprende: a volte è proprio quello che non conosciamo." },
        { text: "Dico: «La bellezza non esiste, è una cosa da grandi».", stars: 1, feedback: "Invece la bellezza esiste, eccome! Guarda un cielo stellato o un bambino che ride: ti accorgi che è bello." }
      ]
    },
    {
      id: "disabilita", icon: "♿", theme: "Inclusione", title: "Il compagno in carrozzina",
      situation: "In classe arriva un compagno in carrozzina. Alcune attività sono più difficili per lui, ma lui sorride e vuole partecipare.",
      question: "Che cosa vuol dire stare bene insieme?",
      why: { q: "Perché ognuno deve poter partecipare?", a: "Perché tutti hanno il diritto di giocare e di imparare. Si chiama «inclusione»: non fare le cose per gli altri, ma trovare il modo perché tutti possano farle. La diversità non è un problema: arricchisce." },
      options: [
        { text: "Gli chiedo: «Come possiamo giocare insieme? Tu che cosa preferisci?»", stars: 2, feedback: "Bravissimo! Chiedere a lui come si sente e che cosa gli piace è il primo passo per stare bene insieme." },
        { text: "Penso: «Lui non può, quindi lo lasciamo stare».", stars: 1, feedback: "Magari alcune cose sono difficili, ma insieme si trova sempre un modo. Escluderlo vuol dire perdere un amico." },
        { text: "Gli faccio tutto io, senza chiedergli niente.", stars: 1, feedback: "Vuoi aiutarlo, e va bene! Ma chiedigli prima: a volte vuole fare da solo, e chiedere è già rispetto." }
      ]
    },
    {
      id: "merenda", icon: "🥪", theme: "Condivisione", title: "La merenda divisa",
      situation: "A ricreazione tutti mangiano la merenda. Un compagno ha perso la sua e non ha nulla. Tu hai un panino grande.",
      question: "Davanti a chi ha meno di noi, che cosa si può fare?",
      why: { q: "Perché condividere è più di dare un pezzo di pane?", a: "Perché condividere dice all’altro: «ci sono anch’io». Un pezzo di pane fa passare la fame, ma il gesto fa passare la solitudine. La giustizia comincia dalle piccole cose di ogni giorno." },
      options: [
        { text: "Lo divido con lui e mangiamo insieme.", stars: 2, feedback: "Bellissimo! Hai diviso il pane e anche la solitudine." },
        { text: "Mangio il mio panino: ognuno pensi al suo.", stars: 1, feedback: "Hai fame anche tu. Ma un compagno senza merenda può sentire anche di essere solo: un pezzo di panino cambia la giornata." },
        { text: "Gli dico: «La prossima volta portala anche tu».", stars: 1, feedback: "È vero che conviene ricordarsela! Ma oggi lui non ha niente: una parola gentile vale più di un rimprovero." }
      ]
    },
    {
      id: "sogno", icon: "🚀", theme: "Sogni", title: "Che cosa farai da grande?",
      situation: "A scuola ognuno dice che cosa vuole fare da grande: il medico, il calciatore, l’astronauta, la maestra. Tu non sai ancora.",
      question: "Perché è bello avere un sogno?",
      why: { q: "Perché i sogni aiutano a crescere?", a: "Perché un sogno dà una direzione ai passi: anche se cambierà, ti fa scoprire che cosa ami. Il desiderio è la forza che ci spinge a diventare chi siamo." },
      options: [
        { text: "Dico: «Ancora non lo so, ma mi piace scoprire le cose».", stars: 2, feedback: "Bellissimo! Non sapere ancora è una porta aperta: la curiosità ti porterà lontano." },
        { text: "Dico che non mi interessa niente del futuro.", stars: 1, feedback: "Il futuro sembra lontano, ma si costruisce un giorno alla volta. Anche una piccola cosa che ti piace può essere un inizio." },
        { text: "Scelgo quello che dice il mio amico, tanto sono uguale a lui.", stars: 1, feedback: "Sei libero di sognare quello che vuoi tu, non quello degli altri. Prova a chiederti: che cosa mi piace davvero?" }
      ]
    }
  ];
})();
