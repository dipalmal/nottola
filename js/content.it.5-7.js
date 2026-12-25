/* Gufo Perché — italiano, fascia 5–7 anni: 30 domande semplici e vicine alla vita di ogni giorno. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["5-7"].cards = [
    {
      id: "gioco", icon: "🧸", theme: "Condividere", title: "Il camioncino",
      situation: "Stai giocando con il tuo camioncino. Un bambino si avvicina e dice: «Posso giocare anch’io?»",
      question: "Si può giocare insieme con un solo giocattolo?",
      why: { q: "Perché condividere fa stare bene in due?", a: "Perché un gioco condiviso si moltiplica: la gioia non si divide, cresce. Anche Aristotele diceva che un amico è un altro noi stessi." },
      options: [
        { text: "Sì, giochiamo insieme: tu spingi il camion e io faccio la strada.", stars: 2, feedback: "Bravissimo! Così il gioco è più bello: si sta bene in due e nessuno resta con le mani vuote." },
        { text: "No, è mio e gioco solo io.", stars: 1, feedback: "Chi gioca sempre da solo si diverte... ma si stanca presto. Prova a immaginare come si sente il bambino che resta lì." },
        { text: "Ti presto il camioncino per un po’, poi me lo ridai.", stars: 2, feedback: "Prestare è un bel gesto! La prossima volta provate a giocare insieme: il camion ha bisogno di due autisti." }
      ]
    },
    {
      id: "scusa", icon: "🩹", theme: "Scusa", title: "Senza volere",
      situation: "Correndo in cortile spingi Marco senza volere. Marco cade e si fa male al ginocchio.",
      question: "Che cosa fa un buon amico quando sbaglia?",
      why: { q: "Perché dire «scusa» aggiusta le cose?", a: "Perché «scusa» dice all’altro: «mi dispiace per te». Non cancella il male, ma fa sapere che ci tieni. Una ferita guarisce meglio se qualcuno si ferma accanto." },
      options: [
        { text: "Vado da Marco, lo aiuto ad alzarsi e dico: «Scusa, non volevo».", stars: 2, feedback: "Hai fatto la cosa più importante: ti sei fermato e hai detto scusa. Così Marco capisce che gli vuoi bene." },
        { text: "Gli dico: «Non è colpa mia, sei stato tu a metterti in mezzo».", stars: 1, feedback: "Forse è vero che non volevi spingerlo. Ma dire «scusa» non è ammettere una colpa: è dire che ti dispiace." },
        { text: "Scappo via: tanto non mi ha visto nessuno.", stars: 1, feedback: "Scappare è facile, ma il ginocchio di Marco fa male lo stesso. E tu ci penseresti tutto il giorno." }
      ]
    },
    {
      id: "verita", icon: "🍵", theme: "Verità", title: "La tazza rotta",
      situation: "Sei in cucina e la tazza preferita della nonna cade dal tavolo. Si rompe. Nessuno ti ha visto.",
      question: "Si può dire sempre la verità?",
      why: { q: "Perché dire la verità è come aprire una finestra?", a: "Perché una finestra aperta fa entrare la luce: tutti vedono chiaro. Una bugia è come una tenda tirata: sembra comodo, ma dentro resta buio. Chi dice la verità può essere aiutato." },
      options: [
        { text: "Vado dalla nonna e dico: «Scusa, ho rotto io la tazza».", stars: 2, feedback: "Dire la verità è coraggioso. La nonna sarà triste per la tazza, ma fiera di te." },
        { text: "Nascondo i pezzi sotto il tappeto.", stars: 1, feedback: "La tazza rotta... è ancora lì! E la nonna la troverà. Le bugie si scoprono sempre, prima o poi." },
        { text: "Dico che è stato il gatto.", stars: 1, feedback: "Accusare il gatto è ingiusto: lui non può nemmeno spiegarsi! Dire la verità è più difficile, ma ti fa sentire leggero." }
      ]
    },
    {
      id: "fila", icon: "🛝", theme: "Pazienza", title: "La fila all’altalena",
      situation: "C’è una fila per l’altalena. Tu sei l’ultimo e vorresti tanto andare per primo. Un amico ti dice: «Passa davanti, tanto non ti vede nessuno».",
      question: "Perché si deve aspettare il proprio turno?",
      why: { q: "Perché la fila è come una piccola regola di giustizia?", a: "Perché la fila dà a tutti lo stesso tempo: chi arriva prima passa prima. Se tutti passassero davanti, nessuno arriverebbe mai. Aspettare è un modo di voler bene agli altri." },
      options: [
        { text: "Rispetto la fila e aspetto il mio turno.", stars: 2, feedback: "Bravissimo! Aspettare è difficile, ma la fila è giusta per tutti. E quando tocca a te, l’altalena è ancora più bella." },
        { text: "Passo davanti: ho tanta voglia di giocare.", stars: 1, feedback: "La voglia è tanta, lo capiamo! Ma chi aspetta dietro di te, come si sente? Anche lui aveva voglia." },
        { text: "Resto in fila, ma spingo chi è davanti a me.", stars: 1, feedback: "Resti in fila, va bene. Ma spingere non è gentile: si può aspettare con calma, parlando con chi è vicino a te." }
      ]
    },
    {
      id: "buio", icon: "🌙", theme: "Coraggio", title: "La luce accesa",
      situation: "È sera e devi andare in camera tua. Il corridoio è buio e tu hai un po’ paura.",
      question: "Che cosa aiuta a essere coraggiosi?",
      why: { q: "Perché la paura si vince piano piano?", a: "Perché il coraggio non è non avere paura: è fare un piccolo passo anche quando si ha paura. Anche i grandi hanno paura. Il coraggio cresce ogni volta che lo usi." },
      options: [
        { text: "Chiedo: «Mamma, puoi lasciare la luce del corridoio accesa?»", stars: 2, feedback: "Ottima idea! Chiedere aiuto non è da fifoni: è da furbi. Così il buio fa meno paura." },
        { text: "Vado nel buio e non dico niente a nessuno.", stars: 1, feedback: "Sei coraggioso a non dire niente, ma tenere la paura dentro non è bello. Parlarne con un adulto ti fa stare più tranquillo." },
        { text: "Dico: «Non vado a dormire, ho paura!» e scappo.", stars: 1, feedback: "Tutti abbiamo paura del buio, anche i grandi! Prova a immaginare il buio come un mantello morbido: non fa male a nessuno." }
      ]
    },
    {
      id: "gattino", icon: "🐱", theme: "Cura", title: "Il gattino al parco",
      situation: "Al parco trovi un gattino piccolo, solo, che miagola. Non si vede nessuno intorno.",
      question: "Che cosa si fa per un animale solo?",
      why: { q: "Perché gli animali piccoli hanno bisogno di noi?", a: "Perché un gattino solo non sa trovare da mangiare e ha paura. Prendersi cura di chi è più piccolo si chiama «cura». Anche gli animali provano sentimenti, come noi." },
      options: [
        { text: "Chiamo un adulto e resto vicino al gattino finché arriva.", stars: 2, feedback: "Bravissimo! Chiamare un adulto aiuta il gattino e protegge anche te. Restare vicini gli fa sentire che non è solo." },
        { text: "Lo porto a casa senza dire niente.", stars: 1, feedback: "Vuoi bene al gattino, si vede! Ma un gattino ha bisogno di cure e di cibo: parla con i tuoi genitori." },
        { text: "Lo accarezzo e poi vado via.", stars: 1, feedback: "Un po’ di coccole gli fanno bene. Ma se il gattino è solo, ha bisogno di qualcuno che lo aiuti davvero." }
      ]
    },
    {
      id: "fiore", icon: "🌷", theme: "Natura", title: "Il fiore del giardino",
      situation: "Passeggi in un giardino pieno di fiori bellissimi. Vorresti portarne uno a casa.",
      question: "I fiori del giardino si possono cogliere?",
      why: { q: "Perché i fiori del giardino sono di tutti?", a: "Perché un giardino pubblico è un regalo per tutti: chi lo cura e chi lo guarda. Se ognuno cogliesse un fiore, in un giorno il giardino sarebbe vuoto. Anche le piante sono vive." },
      options: [
        { text: "Lascio il fiore: è bello lì, e tutti possono vederlo.", stars: 2, feedback: "Che bel pensiero! Un fiore lasciato lì fa felici tutte le persone che passano." },
        { text: "Lo colgo di nascosto.", stars: 1, feedback: "Un fiore colto appassisce in un giorno. Lì nel giardino, invece, resta bello per tante persone." },
        { text: "Lo colgo per la mamma, tanto è un regalo.", stars: 1, feedback: "Un regalo fatto con il cuore è bello! Ma la mamma sarebbe più felice di ricevere un disegno del fiore, senza rovinare il giardino." }
      ]
    },
    {
      id: "aiuto", icon: "🍽️", theme: "Aiutare", title: "Il letto disfatto",
      situation: "La mamma ti chiede: «Mi aiuti ad apparecchiare?» Tu stai guardando il tuo cartone preferito.",
      question: "Perché in casa si aiutano tutti?",
      why: { q: "Perché in casa si aiutano tutti?", a: "Perché una casa è come una squadra: ognuno fa un pezzo. Aiutare non è un castigo: è dire «sono parte di questa famiglia». Le cose fatte insieme pesano meno." },
      options: [
        { text: "Metto in pausa il cartone: apparecchio con la mamma e poi lo riprendo.", stars: 2, feedback: "Bravo! Così aiuti la mamma e il cartone lo vedi dopo. In casa ognuno dà una mano." },
        { text: "Dico: «Dopo, dopo!» e continuo a guardare la TV.", stars: 1, feedback: "«Dopo» a volte diventa «mai»! Un minuto di aiuto fa felice la mamma e la casa va più veloce." },
        { text: "Dico: «Non è un mio compito!»", stars: 1, feedback: "In una famiglia i compiti si dividono: oggi a te, domani a un altro. Aiutare è un gesto d’amore, non un dovere noioso." }
      ]
    },
    {
      id: "piccolo", icon: "🚲", theme: "Solidarietà", title: "Il bambino al parco",
      situation: "Un bambino più piccolo di te cade dalla bicicletta e piange. I tuoi amici ridono.",
      question: "Che cosa fai quando qualcuno più piccolo ha bisogno?",
      why: { q: "Perché si aiuta chi è più piccolo?", a: "Perché chi è più piccolo ha bisogno di più aiuto. Prendersi cura dei più piccoli si chiama «solidarietà». Una comunità è giusta quando protegge i più deboli." },
      options: [
        { text: "Mi avvicino, lo aiuto ad alzarsi e chiedo se sta bene.", stars: 2, feedback: "Sei un vero amico! Aiutare chi è più piccolo è un grande gesto di cuore." },
        { text: "Rido insieme ai miei amici.", stars: 1, feedback: "Ridere fa ridere anche chi cade. Ma quella risata fa male: prova a pensare come ti sentiresti tu al posto suo." },
        { text: "Vado via e faccio finta di non vedere.", stars: 1, feedback: "Non ridi, e va già bene. Ma il bambino è ancora a terra: basta una mano per fare la differenza." }
      ]
    },
    {
      id: "nuovo", icon: "👋", theme: "Accogliere", title: "Il bambino nuovo",
      situation: "In classe arriva un bambino che parla un po’ diversamente e non conosce nessuno.",
      question: "Che cosa fa nascere un’amicizia nuova?",
      why: { q: "Perché è bello avere un amico nuovo?", a: "Perché ogni persona porta un mondo: parole, giochi, sapori che non conosci. Chi arriva nuovo ha un po’ di paura. Un sorriso è il primo passo per diventare amici." },
      options: [
        { text: "Gli vado vicino e gli dico: «Ciao, giochiamo insieme?»", stars: 2, feedback: "Che bella idea! Con un sorriso il bambino nuovo si sente meno solo." },
        { text: "Lo guardo da lontano, senza dire niente.", stars: 1, feedback: "Aspettare va bene, ma il primo passo è il più importante. Il bambino nuovo ha più paura di te." },
        { text: "Rido perché parla in modo strano.", stars: 1, feedback: "Parlare in modo diverso non è strano: è un’altra lingua! Chiedigli come si dice «ciao» nella sua lingua." }
      ]
    },
    {
      id: "regalo", icon: "🎁", theme: "Generosità", title: "Il disegno per la nonna",
      situation: "Hai fatto un disegno bellissimo. È il tuo preferito, e domani è il compleanno della nonna.",
      question: "Che cosa rende bello un regalo?",
      why: { q: "Perché regalare fa stare bene?", a: "Perché un regalo dice all’altro: «ho pensato a te». Non conta quanto costa: conta il cuore. I filosofi chiamano «generosità» la gioia di dare qualcosa di proprio." },
      options: [
        { text: "Lo regalo alla nonna: le farà tanta festa!", stars: 2, feedback: "Che bel regalo! La nonna lo metterà in un posto speciale. Regalare una cosa che ami è un gesto davvero grande." },
        { text: "Lo tengo per me: è troppo bello per darlo via.", stars: 1, feedback: "Ti piace tanto, si capisce! Ma a volte regalare una cosa che ci piace fa ancora più felici." },
        { text: "Lo regalo, ma prima lo straccio un po’ perché mi dispiace.", stars: 1, feedback: "Capiamo il dispiacere! Prova a farne un altro per te: così il disegno è per la nonna e tu ne hai uno tutto tuo." }
      ]
    },
    {
      id: "promessa", icon: "🤞", theme: "Promesse", title: "La promessa della merenda",
      situation: "Hai promesso alla mamma: «Dopo la merenda riordino i giochi». Poi il tuo amico ti chiama a giocare fuori.",
      question: "Perché mantenere una promessa è importante?",
      why: { q: "Perché mantenere una promessa è importante?", a: "Perché una promessa è una parola data. Se la mantieni, gli altri sanno che possono fidarsi di te. La fiducia è come un castello di sabbia: si costruisce piano e si può rovinare in un attimo." },
      options: [
        { text: "Prima riordino, poi vado a giocare.", stars: 2, feedback: "Bravissimo! Mantieni la promessa e l’amico ti aspetta: le promesse servono proprio a questo." },
        { text: "Vado a giocare: i giochi li riordino stasera.", stars: 1, feedback: "L’amico ti aspetta, ma la promessa? Mantenere la parola è ciò che fa crescere la fiducia." },
        { text: "Spingo tutto sotto il letto e vado.", stars: 1, feedback: "Il letto è pieno... ma la mamma se ne accorge! Meglio riordinare davvero, anche in fretta." }
      ]
    },
    {
      id: "torta", icon: "🍬", theme: "Giustizia", title: "La caramella divisa",
      situation: "Hai una caramella grande e un amico ne vorrebbe un pezzo. Non ce n’è un’altra.",
      question: "Come si divide una cosa buona?",
      why: { q: "Perché si divide in parti uguali?", a: "Perché dividere è un modo di dire: «per me sei importante come me stesso». Fin da piccoli impariamo che la giustizia comincia dividendo la merenda." },
      options: [
        { text: "La divido a metà con l’amico.", stars: 2, feedback: "Che bel gesto! Dividere a metà è la prima regola di giustizia che si impara da piccoli." },
        { text: "Me la mangio tutta davanti a lui.", stars: 1, feedback: "Ti piace, si capisce! Ma mangiarla davanti a lui senza dargli niente non è gentile. Dividere fa stare bene in due." },
        { text: "Gliela do tutta e resto senza.", stars: 1, feedback: "Sei generoso! Ma non serve restare senza: basta dividerla a metà e sono contenti tutti e due." }
      ]
    },
    {
      id: "nonso", icon: "🙋", theme: "Imparare", title: "La domanda della maestra",
      situation: "La maestra chiede: «Che cosa vuol dire questa parola?» Tu non lo sai. Un compagno ti sussurra la risposta, ma tu non sei sicuro che sia giusta.",
      question: "È una vergogna dire «non lo so»?",
      why: { q: "Perché dire «non lo so» non è una vergogna?", a: "Perché nessuno sa tutto. Chi dice «non lo so» può imparare; chi finge di sapere resta fermo. Anche il filosofo Socrate diceva: «So di non sapere»." },
      options: [
        { text: "Alzo la mano e dico: «Non lo so, ma voglio impararlo».", stars: 2, feedback: "Bravissimo! Chi dice «non lo so» ha voglia di imparare: è il segreto dei piccoli filosofi!" },
        { text: "Ripeto la risposta del compagno, anche se non la capisco.", stars: 1, feedback: "Rispondere senza capire non ti fa crescere. La prossima volta chiedi: «Me lo spieghi?»" },
        { text: "Sto zitto e spero che la maestra scelga un altro.", stars: 1, feedback: "Stare zitti è comodo, ma la domanda resta nella tua testa. Alzare la mano è un piccolo atto di coraggio." }
      ]
    },
    {
      id: "squadra", icon: "⚽", theme: "Squadra", title: "Passare la palla",
      situation: "State giocando a calcio. Il compagno di squadra è libero e tu hai la palla. Se tiri tu, forse fai gol.",
      question: "Perché si passa la palla ai compagni?",
      why: { q: "Perché si passa la palla ai compagni?", a: "Perché una squadra vince insieme: nessuno è più importante degli altri. Passare la palla vuol dire fidarsi degli altri. E fidarsi è una delle cose più belle dell’amicizia." },
      options: [
        { text: "Passo la palla al compagno che è libero.", stars: 2, feedback: "Bel passaggio! In una squadra si vince insieme, e l’amico ricorderà che ti sei fidato di lui." },
        { text: "Tiro io: voglio fare gol!", stars: 1, feedback: "Ti piace segnare, è normale! Ma se passi la palla, a volte nasce un gol ancora più bello, fatto in due." },
        { text: "Tengo la palla e non la passo a nessuno.", stars: 1, feedback: "La palla è tua... ma anche gli altri sono in campo per giocare. Prova a passarla: il gioco diventa più divertente." }
      ]
    },
    {
      id: "triste", icon: "🤗", theme: "Empatia", title: "L’amico triste",
      situation: "Il tuo amico è seduto da solo, con la testa bassa. Oggi non vuole giocare.",
      question: "Che cosa può aiutare un amico triste?",
      why: { q: "Perché chiedere «come stai?» può aiutare?", a: "Perché a volte basta qualcuno che si accorga di noi. Ascoltare è un dono: non serve risolvere il problema, basta stare vicini. I filosofi chiamano «empatia» il sentire quello che sente l’altro." },
      options: [
        { text: "Mi siedo vicino a lui e chiedo: «Come stai? Ti va di parlarne?»", stars: 2, feedback: "Che bel gesto! A volte basta stare vicini e ascoltare per far sentire meglio qualcuno." },
        { text: "Lo lascio solo: non è un mio problema.", stars: 1, feedback: "Forse non è un tuo problema, ma è un tuo amico. Un po’ di compagnia può cambiare la sua giornata." },
        { text: "Gli dico: «Su, sorridi!» e vado a giocare.", stars: 1, feedback: "Vuoi tirarlo su, e va bene! Ma prima di giocare, prova a chiedergli che cosa ha." }
      ]
    },
    {
      id: "solitudine", icon: "🧱", theme: "Accoglienza", title: "Il bambino seduto",
      situation: "In cortile tutti giocano a rincorrersi. Un bambino è seduto sul muretto e guarda. Nessuno lo ha invitato.",
      question: "Che cosa fa un gruppo accogliente?",
      why: { q: "Perché invitare qualcuno a giocare è un gesto importante?", a: "Perché nessuno dovrebbe restare fuori. Invitare è come aprire una porta: chi è fuori può entrare. Un gruppo che accoglie è più bello di un gruppo che esclude." },
      options: [
        { text: "Gli vado vicino e gli dico: «Vuoi giocare con noi?»", stars: 2, feedback: "Che bel gesto! Con quelle parole il bambino non è più solo." },
        { text: "Continuo a giocare con i miei amici: lui non si è fatto avanti.", stars: 1, feedback: "Magari è timido e non sa come chiedere. Un invito è una piccola porta aperta." },
        { text: "Lo guardo e rido con gli altri.", stars: 1, feedback: "Ridere di chi è solo fa male. Prova a pensare a come ti sentiresti tu, seduto sul muretto." }
      ]
    },
    {
      id: "cane", icon: "🐶", theme: "Rispetto", title: "Il cane al guinzaglio",
      situation: "Al parco vedi un cane con il guinzaglio. È tanto carino e vorresti accarezzarlo, ma il padrone è lontano.",
      question: "Si può accarezzare un cane senza chiedere?",
      why: { q: "Perché si chiede il permesso prima di accarezzare un cane?", a: "Perché ogni cane ha il suo carattere, e sta a chi lo conosce decidere. Chiedere «posso?» è un segno di rispetto: per il cane, per il padrone e anche per te." },
      options: [
        { text: "Chiedo al padrone: «Posso accarezzarlo?»", stars: 2, feedback: "Bravissimo! Chiedere il permesso è un segno di rispetto per il cane e per il padrone." },
        { text: "Corro ad abbracciarlo senza dire niente.", stars: 1, feedback: "Un abbraccio improvviso può spaventare un cane. Meglio chiedere prima: si fa amicizia con calma." },
        { text: "Non lo tocco e scappo via.", stars: 1, feedback: "Non devi scappare: basta chiedere al padrone. Anche i cani timidi possono diventare amici." }
      ]
    },
    {
      id: "acqua", icon: "💧", theme: "Ambiente", title: "Il rubinetto",
      situation: "Ti lavi le mani e l’acqua continua a scorrere. Fuori c’è il sole e vuoi andare a giocare.",
      question: "Perché non si deve lasciare l’acqua aperta?",
      why: { q: "Perché non si deve lasciare l’acqua aperta?", a: "Perché l’acqua è un bene prezioso: in alcuni posti del mondo non c’è. Chiudere il rubinetto è un piccolo gesto per il pianeta, che è la casa di tutti." },
      options: [
        { text: "Chiudo il rubinetto e vado a giocare.", stars: 2, feedback: "Piccolo gesto, grande risultato! Così l’acqua resta per tutti e per il pianeta." },
        { text: "Lascio aperto: tanto l’acqua è tanta.", stars: 1, feedback: "L’acqua sembra tanta, ma non è infinita. In alcuni posti i bambini non ne hanno: chiuderla è un gesto di rispetto." },
        { text: "Lo chiudo solo quando la mamma mi vede.", stars: 1, feedback: "Il rubinetto non serve alla mamma: serve al pianeta. Chiuderlo è una scelta tua, anche quando nessuno guarda." }
      ]
    },
    {
      id: "parole", icon: "💬", theme: "Rispetto", title: "Le parole che fanno male",
      situation: "Stai giocando e un amico ti dice: «Sei un pasticcione!» Ti senti triste. Poco dopo ti scappa di dire una parola brutta a lui.",
      question: "Perché le parole possono far male?",
      why: { q: "Perché le parole possono far male come un urto?", a: "Perché le parole entrano dentro e restano. Un livido guarisce in pochi giorni, una parola detta con rabbia può restare molto più a lungo. Possiamo scegliere parole che costruiscono invece di ferire." },
      options: [
        { text: "Mi fermo, respiro e dico: «Mi ha fatto male quello che hai detto».", stars: 2, feedback: "Bravissimo! Dire cosa ti fa male, senza urlare, è un modo maturo di risolvere." },
        { text: "Gli rispondo con una parola ancora più brutta.", stars: 1, feedback: "La rabbia ti fa dire cose che non pensi. Rispondere con un’altra parola brutta fa solo crescere il litigio." },
        { text: "Non dico niente e vado via con il muso.", stars: 1, feedback: "Andare via va bene per calmarsi. Ma poi, con calma, puoi dirgli: «Quella parola mi ha ferito»." }
      ]
    },
    {
      id: "perdere", icon: "🎲", theme: "Giocare", title: "Il gioco perso",
      situation: "State giocando a un gioco da tavolo e perdi. Il tuo amico vince e ride. Tu sei arrabbiato.",
      question: "Si può perdere e restare amici?",
      why: { q: "Perché si può perdere e restare amici?", a: "Perché un gioco è un gioco: conta divertirsi, non solo vincere. Chi impara a perdere senza arrabbiarsi diventa un vero campione di amicizia." },
      options: [
        { text: "Faccio un respiro e dico: «Bravissimo, hai vinto tu! Giochiamo ancora?»", stars: 2, feedback: "Che campione! Chi sa perdere con il sorriso è un vero amico e un vero giocatore." },
        { text: "Spazzo via la pedina e urlo: «Non gioco più!»", stars: 1, feedback: "La rabbia ti fa passare la voglia. Ma respira: il gioco è bello anche quando si perde." },
        { text: "Dico che il gioco era noioso e che non mi piaceva.", stars: 1, feedback: "Il gioco ti piaceva! Dire che era noioso nasconde solo un po’ di delusione." }
      ]
    },
    {
      id: "succo", icon: "🥤", theme: "Onestà", title: "Il succo versato",
      situation: "Mentre corri verso il tavolo, urti il bicchiere e il succo cade sul pavimento. La mamma arriva.",
      question: "Che cosa si fa quando si combina un pasticcio?",
      why: { q: "Perché dire «sono stato io» aiuta a rimediare?", a: "Perché chi ammette il proprio errore può sistemarlo. Dire «sono stato io» è un atto di onestà e apre la porta a un aiuto: insieme si pulisce prima." },
      options: [
        { text: "Dico: «Scusa mamma, sono stato io. Ti aiuto a pulire».", stars: 2, feedback: "Bravissimo! Ammettere l’errore e aiutare a pulire è da persona onesta e responsabile." },
        { text: "Dico: «È stato il gatto!»", stars: 1, feedback: "Il gatto non ha il bicchiere... e non può nemmeno scusarsi. Dire la verità è sempre la scelta migliore." },
        { text: "Scappo in camera e aspetto che pulisca la mamma.", stars: 1, feedback: "Il succo resta per terra e la mamma lo pulisce da sola. Prendersi la propria responsabilità fa crescere." }
      ]
    },
    {
      id: "spesa", icon: "🛍️", theme: "Gentilezza", title: "La busta della signora",
      situation: "Una signora anziana cammina con una busta pesante della spesa e si ferma a riposare. Tu stai andando al parco.",
      question: "Che cosa si fa quando qualcuno è in difficoltà?",
      why: { q: "Perché aiutare chi è in difficoltà?", a: "Perché un giorno anche noi avremo bisogno di aiuto. Aiutare è un gesto di gentilezza che fa bene a chi riceve e a chi dona. I filosofi la chiamano «solidarietà»." },
      options: [
        { text: "Mi fermo e le chiedo: «Signora, la aiuto a portare la busta?»", stars: 2, feedback: "Che bel cuore! Un piccolo aiuto può rendere bellissima la giornata di una persona." },
        { text: "Passo avanti: ho fretta di andare al parco.", stars: 1, feedback: "Il parco ti aspetta, è vero. Ma la signora riposa lì: un minuto del tuo tempo le farebbe molto bene." },
        { text: "La guardo e continuo per la mia strada.", stars: 1, feedback: "Magari è stanca e non chiede aiuto per timidezza. Provare a offrirlo è un bel gesto." }
      ]
    },
    {
      id: "dolce", icon: "🍭", theme: "Temperanza", title: "Le caramelle",
      situation: "Hai trovato un sacchetto di caramelle e vorresti mangiarle tutte. La mamma dice: «Troppe caramelle fanno male ai denti».",
      question: "Si può fare sempre quello che si vuole?",
      why: { q: "Perché non si può fare sempre quello che si vuole?", a: "Perché il nostro corpo ha bisogno di cure e di limiti. Dire «no» a una voglia, a volte, è un modo di voler bene a sé stessi. Si chiama «temperanza»: godere delle cose senza esagerare." },
      options: [
        { text: "Ne mangio due e lascio le altre per un altro giorno.", stars: 2, feedback: "Ottima scelta! Godersi un dolce senza esagerare si chiama «temperanza»: i denti ringraziano." },
        { text: "Le mangio tutte di nascosto.", stars: 1, feedback: "I denti non lo sanno... ma lo scopriranno! Imparare a dire «basta» a volte è un modo di voler bene a sé stessi." },
        { text: "Le mangio tutte e dico che non le ho viste.", stars: 1, feedback: "Due cose sbagliate insieme: troppo dolce e una bugia. Meglio poche caramelle e la verità." }
      ]
    },
    {
      id: "nanna", icon: "🛏️", theme: "Regole", title: "A letto!",
      situation: "È l’ora di andare a letto. Tu stai giocando e dici: «Ancora cinque minuti!» La mamma dice di no.",
      question: "Perché i genitori a volte dicono «no»?",
      why: { q: "Perché i genitori dicono «no» a volte?", a: "Perché un «no» detto con amore ti protegge: il sonno fa crescere, il corpo e la mente hanno bisogno di riposo. Anche i «no» possono essere un modo di volerti bene." },
      options: [
        { text: "Metto via il gioco e vado a letto: domani si riprende.", stars: 2, feedback: "Bravissimo! Andare a letto aiuta a crescere: il corpo e la mente si ricaricano come una batteria." },
        { text: "Continuo a giocare di nascosto sotto le coperte.", stars: 1, feedback: "Giocare sotto le coperte ti fa stare al buio e sveglio. Domani sarai stanco... e il gioco lo puoi fare con la luce del giorno." },
        { text: "Faccio i capricci finché la mamma cede.", stars: 1, feedback: "I capricci a volte funzionano, ma stasera chi resta stanco sarai tu. Prova a chiedere: «Posso finire questa partita e poi vado?»" }
      ]
    },
    {
      id: "gelosia", icon: "🚗", theme: "Gelosia", title: "Il giocattolo di Marco",
      situation: "Il tuo amico ha un giocattolo nuovo che piace tanto anche a te. Vorresti averlo e ti senti un po’ triste.",
      question: "Che cosa si fa quando si è un po’ gelosi?",
      why: { q: "Perché a volte si è gelosi di un amico?", a: "Perché vedere qualcosa che desideriamo fa nascere un pizzico di invidia. È normale! I filosofi ci insegnano a guardare quello che abbiamo di nostro, invece di desiderare solo quello degli altri." },
      options: [
        { text: "Gli dico: «Che bel giocattolo! Posso giocarci con te?»", stars: 2, feedback: "Bella idea! Insieme il giocattolo è ancora più bello, e la gelosia se ne va." },
        { text: "Gli dico: «Il tuo giocattolo è brutto!»", stars: 1, feedback: "La tristezza a volte fa dire cose che non pensi. Il giocattolo è bello: provaci a giocarci insieme." },
        { text: "Prendo il giocattolo senza chiedere e lo porto a casa.", stars: 1, feedback: "Prendere senza chiedere non è giusto: il giocattolo è del tuo amico. Chiedere «posso?» è più semplice e più bello." }
      ]
    },
    {
      id: "nonno", icon: "👴", theme: "Memoria", title: "La storia del nonno",
      situation: "Il nonno vuole raccontarti una storia di quando era piccolo. Tu vorresti guardare i cartoni.",
      question: "Che cosa ci regalano le storie dei nonni?",
      why: { q: "Perché ascoltare le storie dei nonni è un regalo?", a: "Perché i nonni conservano la memoria: storie, giochi e sapori di tanto tempo fa. Ascoltarli è come aprire un libro magico. E fargli compagnia fa bene a loro." },
      options: [
        { text: "Spengo i cartoni e ascolto la storia del nonno.", stars: 2, feedback: "Che bel regalo per il nonno! Le sue storie sono un tesoro che nessun cartone può dare." },
        { text: "Dico: «Nonno, dopo!» e continuo a guardare i cartoni.", stars: 1, feedback: "I cartoni aspettano, il nonno no: ogni storia ha il suo momento. Prova ad ascoltare anche solo un pezzetto." },
        { text: "Gli dico: «Le storie di una volta sono noiose».", stars: 1, feedback: "Le storie del nonno non sono noiose: sono un pezzo di storia vera! Prova a chiedergli com’era lui da piccolo." }
      ]
    },
    {
      id: "domani", icon: "🖍️", theme: "Impegno", title: "Il compito di domani",
      situation: "La maestra ha detto: «Per domani colorate questo disegno». Tu vuoi andare a giocare. Pensi: «Lo faccio dopo».",
      question: "Perché non serve rimandare sempre?",
      why: { q: "Perché «dopo» a volte diventa «mai»?", a: "Perché rimandare fa sembrare tutto più leggero... ma domani il lavoro è ancora lì, e più grande. Fare le cose al momento giusto è come annaffiare una piantina: un po’ ogni giorno." },
      options: [
        { text: "Faccio il disegno adesso, poi gioco tutto il pomeriggio tranquillo.", stars: 2, feedback: "Bravissimo! Così il compito è fatto e il gioco è ancora più bello, senza pensieri." },
        { text: "Gioco adesso e il disegno lo faccio domani mattina di corsa.", stars: 1, feedback: "La mattina di corsa si fa male: il disegno verrà male e tu sarai nervoso. Meglio un po’ oggi." },
        { text: "Non lo faccio: domani dico che non ho avuto tempo.", stars: 1, feedback: "La maestra aspetta il disegno. Una bugia si scopre... e il disegno resta da fare. Prova: dieci minuti e via!" }
      ]
    },
    {
      id: "rabbia", icon: "🧱", theme: "Emozioni", title: "La rabbia",
      situation: "Il tuo castello di mattoncini crolla perché un amico lo tocca. Ti senti esplodere dalla rabbia.",
      question: "Che cosa si può fare quando arriva la rabbia?",
      why: { q: "Perché la rabbia si può imparare a gestire?", a: "Perché la rabbia è un’emozione forte che arriva a tutti. Non è sbagliata: può dirci che qualcosa ci dà fastidio. Ma si può esprimere con le parole invece che con le mani." },
      options: [
        { text: "Respiro piano, conto fino a dieci e dico: «Mi è dispiaciuto, ci avevo lavorato tanto».", stars: 2, feedback: "Bravissimo! Respirare e dire la rabbia con le parole è da veri saggi." },
        { text: "Spingo l’amico e gli urlo contro.", stars: 1, feedback: "La rabbia è forte, lo sappiamo. Ma spingere fa male all’amico e non ricostruisce il castello. Prova a dirlo con le parole." },
        { text: "Sto zitto e tengo la rabbia dentro.", stars: 1, feedback: "Tenere la rabbia dentro fa stare male. Meglio dirla con parole, o chiedere aiuto a un grande." }
      ]
    },
    {
      id: "perche", icon: "✨", theme: "Curiosità", title: "I perché",
      situation: "Stai guardando il cielo e chiedi: «Perché il cielo è azzurro? Perché le stelle si vedono di notte? Perché si muore?» Un adulto ti dice: «Basta domande!»",
      question: "Perché le domande sono così importanti?",
      why: { q: "Perché le domande sono così importanti?", a: "Perché le domande aprono il mondo: chi chiede impara, chi non chiede resta fermo. I grandi filosofi erano persone che facevano tantissime domande. Chiedere «perché?» è il primo passo per pensare con la propria testa." },
      options: [
        { text: "Chiedo ancora: «Perché le stelle si vedono solo di notte?»", stars: 2, feedback: "Continua a chiedere! Il filosofo è chi non smette mai di farsi domande." },
        { text: "Smetto di chiedere: l’adulto si è arrabbiato.", stars: 1, feedback: "L’adulto era stanco, non cattivo. Le domande sono importanti: prova a farle in un altro momento, o a cercare in un libro." },
        { text: "Dico: «Va bene, tanto non è importante sapere».", stars: 1, feedback: "Invece è importante! Ogni «perché» ti fa scoprire qualcosa di nuovo." }
      ]
    }
  ];
})();
