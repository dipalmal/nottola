/* Gufo Perché — italiano, sentiero Famiglia: 10 domande da giocare con un adulto. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands.famiglia.cards = [
    {
      id: "cena", icon: "🍽️", theme: "Ascolto", title: "La cena senza schermi",
      situation: "A cena ognuno guarda il proprio telefono. Qualcuno racconta una cosa successa oggi, ma nessuno alza lo sguardo.",
      question: "Che cosa si guadagna a spegnere lo schermo a tavola?",
      why: { q: "Perché ascoltare è come aprire una porta?", a: "Perché chi ascolta apre una porta: l’altro può entrare con la sua storia. Socrate passava le giornate a fare domande e ad ascoltare le risposte. A tavola, senza schermi, succede lo stesso: si scoprono cose che non sapevi." },
      options: [
        { text: "Propongo: mettiamo i telefoni in una cesta per tutta la cena.", feedback: "Una regola proposta insieme dà a ognuno il suo momento per parlare. Che cosa cambia a tavola quando qualcuno racconta e trova occhi che lo guardano?" },
        { text: "Tengo il telefono vicino, ma rispondo a chi parla.", feedback: "Si può seguire la conversazione anche con il telefono in mano. Chi parla, però, si accorge se lo sguardo è altrove: che cosa vede?" },
        { text: "Lascio le cose come stanno: ognuno fa come vuole.", feedback: "Ognuno è libero di scegliere. Che cosa si perde, però, quando nessuno alza lo sguardo? E che cosa si guadagna?" }
      ]
    },
    {
      id: "orari", icon: "🏠", theme: "Regole", title: "Le regole di casa",
      situation: "In casa c’è una regola: il telefono si lascia fuori dalla camera la sera. Tu pensi che sia troppo severa.",
      question: "A che cosa servono le regole di casa?",
      why: { q: "A che cosa servono le regole di casa?", a: "Una casa è come una piccola comunità: senza regole comuni ognuno farebbe come vuole e nascerebbero litigi. Le regole possono essere un accordo, non catene. Anche Aristotele diceva che l’uomo è un animale che vive insieme agli altri. C’è però chi pensa che a casa servano meno regole. Che cosa ne pensate insieme?" },
      options: [
        { text: "Chiedo di parlarne con calma: «Perché questa regola?».", feedback: "Chiedere il perché non è disobbedire: è provare a capire e a migliorare l’accordo. Che cosa risponderesti se fossi tu a doverla spiegare?" },
        { text: "La rispetto, ma continuo a pensare che sia troppo severa.", feedback: "Rispettare una regola e non condividerla può convivere. Che cosa potrebbe farti cambiare idea? E che cosa pensa chi l’ha scritta?" },
        { text: "Propongo di provarla per una settimana e poi parlarne.", feedback: "Provare una regola e valutarla insieme è un modo per decidere senza litigare. Che cosa bisognerebbe guardare per capire se funziona?" }
      ]
    },
    {
      id: "parola", icon: "💬", theme: "Perdono", title: "La parola dura",
      situation: "Litighi con tuo fratello e gli dici una parola molto dura. Lui si chiude in camera.",
      question: "Si può aggiustare una parola che ha fatto male?",
      why: { q: "Che cosa cambia quando chiediamo scusa?", a: "C’è chi pensa che avere ragione serva a vincere, mentre chiedere scusa serva a restare insieme. Le parole non si cancellano, ma si possono accompagnare con un gesto: un «mi dispiace» detto davvero può cambiare il clima di tutta la casa. A volte però chiedere scusa è difficile, e a volte una parola da sola non basta. Che cosa ne pensate?" },
      options: [
        { text: "Busso alla porta e dico: «Scusa, quella parola è stata ingiusta».", feedback: "Un «scusa» sincero non ti fa perdere: ti fa ritrovare tuo fratello. La parola resta, ma il gesto cambia il clima di casa." },
        { text: "Gli scrivo un biglietto con «mi dispiace» e aspetto che lo legga.", feedback: "Un biglietto lascia all’altro lo spazio per rispondere quando vuole. È un modo per dire «ci sono» senza forzare la porta." },
        { text: "Aspetto: magari il tempo aggiusta le cose da solo.", feedback: "Il tempo aiuta, ma il silenzio a volte pesa più delle parole. Che cosa può servire a riaprire la conversazione?" }
      ]
    },
    {
      id: "grazie", icon: "🌻", theme: "Gratitudine", title: "Grazie per cosa?",
      situation: "Ogni giorno qualcuno prepara la cena, lava i piatti, ti aiuta con i compiti. Non lo noti quasi mai.",
      question: "Che cosa cambia a dire «grazie»?",
      why: { q: "Che cosa cambia a dire «grazie»?", a: "Chi dice «grazie» si accorge di ciò che riceve. Non è una formula vuota: è dire all’altro «ho visto quello che fai per me». Il grazie può essere un dono che si fa ogni giorno. C’è però chi pensa che il grazie si debba dire solo quando serve. Che cosa ne pensate?" },
      options: [
        { text: "Dico «grazie» e racconto che cosa ha significato per me.", feedback: "Un grazie che dice che cosa hai notato fa capire all’altro che il suo gesto è arrivato. Che cosa cambia per chi lo riceve?" },
        { text: "Dico «grazie», ma distratto, mentre penso ad altro.", feedback: "Il grazie detto con il cuore ha bisogno degli occhi. Prova a guardare chi ti aiuta: la stessa frase può suonare diversa." },
        { text: "Non lo dico: in famiglia è normale, e non ci faccio caso.", feedback: "È vero che è normale, ma proprio per questo può essere prezioso. Come ti sentiresti se qualcuno te lo dicesse?" }
      ]
    },
    {
      id: "amico", icon: "🌧️", theme: "Ascolto", title: "Il pomeriggio grigio",
      situation: "Un tuo amico è triste e non vuole parlare. Gli altri dicono: «Lascialo stare, gli passa».",
      question: "Come si sta vicini a chi è triste?",
      why: { q: "Come si sta vicini a chi è triste?", a: "La tristezza a volte non chiede soluzioni, chiede compagnia. Restare lì, senza insistere, può dire all’altro: «non sei solo». È quello che gli antichi chiamavano amicizia: un bene che si condivide anche nel silenzio. A volte però bisogna anche saper dire una parola. Che cosa ne pensate?" },
      options: [
        { text: "Mi siedo accanto a lui e dico: «Ci sono».", feedback: "Offri una porta aperta senza forzare: è un modo gentile per stare vicino. Anche il silenzio, accanto, può dire qualcosa." },
        { text: "Gli dico qualcosa di allegro per distrarlo.", feedback: "Cambiare aria può aiutare a respirare. A volte, però, dire «non è niente» spegne quello che sente: chiedergli che cosa gli serve è un’altra strada." },
        { text: "Lo lascio solo e gli scrivo più tardi.", feedback: "Un po’ di spazio può servire. Che cosa gli dice un messaggio più tardi? E che cosa gli dice il silenzio di adesso?" }
      ]
    },
    {
      id: "dieci", icon: "⏳", theme: "Tempo", title: "Dieci minuti",
      situation: "Tuo fratello più piccolo ti chiede di giocare. Tu rispondi: «Adesso no, ho da fare». Lui torna tre volte.",
      question: "Quanto vale il tempo che dedichi agli altri?",
      why: { q: "Quanto vale il tempo che dedichi agli altri?", a: "Non si può fabbricare né comprare: quando lo dai a qualcuno, gli dai un pezzo della tua vita. Per questo dieci minuti attenti possono valere più di un’ora distratti. C’è chi pensa però che il tempo per gli altri debba essere più lungo. Che cosa ne pensate?" },
      options: [
        { text: "Gli dico: «Tra dieci minuti giochiamo insieme: promesso».", feedback: "Gli dai un tempo preciso e lo mantieni: così si sente importante. Un tempo breve ma vero vale più di un tempo lungo promesso e non dato." },
        { text: "Gli dico di sì, ma intanto continuo a fare altro.", feedback: "Si può essere presenti anche facendo altro? Lui però se ne accorge, e rischia di restare deluso." },
        { text: "Gli dico «adesso no» e torno alle mie cose, come sempre.", feedback: "Un «no» chiuso lascia l’altro senza sapere quando. Aggiungere un tempo lo trasforma in un appuntamento." }
      ]
    },
    {
      id: "promessa", icon: "🔑", theme: "Fiducia", title: "La promessa",
      situation: "Avevi promesso a tuo cugino di andare al parco oggi. Poi ti propongono un’altra cosa più divertente.",
      question: "Che cosa tiene insieme una promessa?",
      why: { q: "Perché la fiducia è come un vaso di vetro?", a: "Perché si costruisce piano piano e si rompe in un attimo. Chi mantiene una promessa dice all’altro: «puoi contare su di me». La fiducia non si compra: si guadagna giorno per giorno." },
      options: [
        { text: "Vado al parco come promesso e propongo all’altro di venire anche lui.", feedback: "Tieni la parola data e cerchi una soluzione per tutti. Che cosa cambia per tuo cugino?" },
        { text: "Vado con l’altra proposta e avviso mio cugino all’ultimo momento.", feedback: "Avvisare evita di sparire: resta il fatto che il tempo che lui aspettava è perso. Che valore ha la parola data?" },
        { text: "Chiedo a mio cugino se possiamo spostare il parco a domani.", feedback: "Spostare un impegno si può, se c’è un accordo. Dipende da come lo dici e da quanto ci tieni a mantenerlo." }
      ]
    },
    {
      id: "muro", icon: "🎨", theme: "Verità", title: "Il disegno sul muro",
      situation: "Hai fatto un disegno con i pennarelli proprio sul muro del corridoio. Nessuno ti ha visto.",
      question: "Perché dire la verità a casa è così importante?",
      why: { q: "Perché dire la verità a casa è così importante?", a: "Chi nasconde una cosa deve continuare a nasconderla, e resta in ansia. Chi dice la verità, anche quando è difficile, torna libero: può essere aiutato e può sistemare il danno. C’è però chi pensa che a volte una piccola bugia eviti un dolore. Che cosa ne pensate?" },
      options: [
        { text: "Lo dico subito a un adulto e mi offro di ripulire.", feedback: "Dire la verità e offrirsi di riparare aiuta a rimediare. Che cosa cambia se la scoprono dopo?" },
        { text: "Lo racconto più tardi, quando trovo il momento giusto.", feedback: "Rimandare si può, ma la cosa resta lì. Che cosa pesa di più: il disegno o il silenzio?" },
        { text: "Provo a cancellarlo prima che qualcuno lo veda.", feedback: "Provare a riparare da soli è già un gesto. Cancellarlo del tutto, però, può renderlo invisibile." }
      ]
    },
    {
      id: "opinione", icon: "🦁", theme: "Coraggio", title: "Dire la mia",
      situation: "In famiglia si decide che cosa fare domenica. Tutti vogliono una cosa che a te non piace, e nessuno ti chiede niente.",
      question: "Come si dice la propria opinione senza litigare?",
      why: { q: "Come si dice la propria opinione senza litigare?", a: "Il coraggio vero può essere dire quello che pensi con calma, senza zittire gli altri. Chi alza la voce vuole vincere; chi parla con rispetto vuole capirsi. Chi tace per paura lascia decidere sempre gli altri. A volte però urlare è il modo in cui qualcuno esprime una rabbia. Che cosa ne pensate?" },
      options: [
        { text: "Chiedo: «Posso dire la mia?» e spiego che cosa preferirei.", feedback: "Dire la tua idea con rispetto: così gli altri possono ascoltarla davvero." },
        { text: "Aspetto un altro momento per dirla, quando siamo più tranquilli.", feedback: "Scegliere il momento giusto può aiutare a essere ascoltati. Che cosa cambia a dirlo a mente fredda?" },
        { text: "Faccio notare che nessuno mi ha chiesto niente, con calma.", feedback: "Far notare di essere stato escluso è un modo per dire la tua. Come lo dici cambia molto l’effetto." }
      ]
    },
    {
      id: "giorno", icon: "🤝", theme: "Cura", title: "Un giorno difficile",
      situation: "Un adulto di casa torna stanco dal lavoro, non ha voglia di parlare e si siede sul divano.",
      question: "Come si prende cura di qualcuno che è stanco?",
      why: { q: "Come si prende cura di qualcuno che è stanco?", a: "Non serve fare cose grandi per volere bene: basta accorgersi dell’altro. Un bicchiere d’acqua, un abbraccio silenzioso, un gioco messo a posto. Sono gesti piccoli, ma possono dire: «ti vedo». C’è chi pensa che i piccoli gesti non bastino. Che cosa ne pensate?" },
      options: [
        { text: "Gli porto un bicchiere d’acqua e gli dico: «Se vuoi, dopo giochiamo».", feedback: "Ti sei accorto di lui e gli hai offerto compagnia senza mettergli fretta." },
        { text: "Gli chiedo di giocare: ho aspettato tutto il giorno.", feedback: "Capita di volere attenzione, ma in questo momento lui ha bisogno di calma. Un po’ di attesa è un regalo." },
        { text: "Lo lascio stare sul divano e torno in camera mia, senza dire niente.", feedback: "Anche stare in silenzio può essere un modo di rispettare la stanchezza. Lui sa che ci sei?" }
      ]
    }
  ];
})();
