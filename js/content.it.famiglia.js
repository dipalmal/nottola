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
        { text: "Propongo: «Mettiamo i telefoni in una cesta e raccontiamo com’è andata la giornata».", stars: 2, feedback: "Bel pensiero! Così ognuno ha il suo momento per parlare e per ascoltare." },
        { text: "Tengo il telefono, ma ogni tanto rispondo «sì, sì».", stars: 1, feedback: "Rispondere senza guardare non è ascoltare. Prova a immaginare chi parla e vede occhi abbassati." },
        { text: "Non dico niente: tanto lo fanno tutti.", stars: 1, feedback: "Anche una piccola idea può cambiare la tavola. Proporla è già un modo per prendersi cura degli altri." }
      ]
    },
    {
      id: "orari", icon: "🏠", theme: "Regole", title: "Le regole di casa",
      situation: "In casa c’è una regola: il telefono si lascia fuori dalla camera la sera. Tu pensi che sia troppo severa.",
      question: "A che cosa servono le regole di casa?",
      why: { q: "Perché le regole aiutano a stare insieme?", a: "Perché una casa è come una piccola comunità: senza regole comuni ognuno farebbe come vuole e nascerebbero litigi. Le regole non sono catene: sono un accordo. Anche Aristotele diceva che l’uomo è un animale che vive insieme agli altri." },
      options: [
        { text: "Chiedo di parlarne con calma: «Perché questa regola? Possiamo trovare un accordo?».", stars: 2, feedback: "Ottimo! Chiedere il perché non è disobbedire: è provare a capire e a migliorare l’accordo." },
        { text: "La rispetto solo quando mi controllano.", stars: 1, feedback: "Rispettare una regola solo per paura della punizione non la fa funzionare davvero." },
        { text: "Dico che è una regola stupida e non la seguo.", stars: 1, feedback: "Dire «stupida» chiude la discussione. Prova a dire che cosa non ti convince: forse puoi cambiarla." }
      ]
    },
    {
      id: "parola", icon: "💬", theme: "Perdono", title: "La parola dura",
      situation: "Litighi con tuo fratello e gli dici una parola molto dura. Lui si chiude in camera.",
      question: "Si può aggiustare una parola che ha fatto male?",
      why: { q: "Perché chiedere scusa è più forte che avere ragione?", a: "Perché avere ragione serve a vincere, mentre chiedere scusa serve a restare insieme. Le parole non si cancellano, ma si possono accompagnare con un gesto: un «mi dispiace» detto davvero cambia il clima di tutta la casa." },
      options: [
        { text: "Busso alla porta e dico: «Scusa, quella parola è stata ingiusta».", stars: 2, feedback: "Bravissimo! Un «scusa» sincero non ti fa perdere: ti fa ritrovare tuo fratello." },
        { text: "Lo dico solo perché mamma e papà me lo ordinano.", stars: 1, feedback: "Chiedere scusa per ordine è meglio di niente, ma non arriva al cuore di chi ha ricevuto il male." },
        { text: "Aspetto: tanto passa da solo.", stars: 1, feedback: "Il silenzio a volte pesa più delle parole. Il tempo aiuta, ma un passo lo devi fare tu." }
      ]
    },
    {
      id: "grazie", icon: "🌻", theme: "Gratitudine", title: "Grazie per cosa?",
      situation: "Ogni giorno qualcuno prepara la cena, lava i piatti, ti aiuta con i compiti. Non lo noti quasi mai.",
      question: "Che cosa cambia a dire «grazie»?",
      why: { q: "Perché la gratitudine rende più ricchi?", a: "Perché chi dice «grazie» si accorge di ciò che riceve. Non è una formula vuota: è dire all’altro «ho visto quello che fai per me». Seneca scriveva che nessuno ringrazia abbastanza: il grazie è un dono che si può fare ogni giorno." },
      options: [
        { text: "Dico «grazie» e aggiungo una cosa concreta: «Grazie, la cena era buona», oppure do una mano a sparecchiare.", stars: 2, feedback: "Bel pensiero! Un grazie accompagnato da un gesto vale doppio." },
        { text: "Dico «grazie» distratto, mentre guardo altro.", stars: 1, feedback: "Il grazie detto con il cuore ha bisogno degli occhi. Prova a guardare chi ti aiuta." },
        { text: "Non dico niente: in famiglia è normale.", stars: 1, feedback: "È vero che è normale, ma proprio per questo è prezioso. Anche le cose di ogni giorno meritano un grazie." }
      ]
    },
    {
      id: "amico", icon: "🌧️", theme: "Ascolto", title: "Il pomeriggio grigio",
      situation: "Un tuo amico è triste e non vuole parlare. Gli altri dicono: «Lascialo stare, gli passa».",
      question: "Come si sta vicini a chi è triste?",
      why: { q: "Perché a volte basta restare vicini?", a: "Perché la tristezza a volte non chiede soluzioni, chiede compagnia. Restare lì, senza insistere, dice all’altro: «non sei solo». È quello che gli antichi chiamavano amicizia: un bene che si condivide anche nel silenzio." },
      options: [
        { text: "Mi siedo accanto a lui e dico: «Se vuoi parlare ci sono; se no, sto qui lo stesso».", stars: 2, feedback: "Ottimo! Offri una porta aperta senza forzare: è il modo più gentile per stare vicino." },
        { text: "Gli dico: «Dai, non è niente!» e cambio argomento.", stars: 1, feedback: "Vuoi aiutarlo, ma dire «non è niente» spegne quello che sente. Prova ad ascoltarlo." },
        { text: "Lo lascio solo tutto il pomeriggio.", stars: 1, feedback: "A volte serve un po’ di spazio, ma non troppo. Un messaggio o uno sguardo sanno dire: «ci sono»." }
      ]
    },
    {
      id: "dieci", icon: "⏳", theme: "Tempo", title: "Dieci minuti",
      situation: "Tuo fratello più piccolo ti chiede di giocare. Tu rispondi: «Adesso no, ho da fare». Lui torna tre volte.",
      question: "Quanto vale il tempo che dedichi agli altri?",
      why: { q: "Perché il tempo è il regalo più grande?", a: "Perché non si può fabbricare né comprare: quando lo dai a qualcuno, gli dai un pezzo della tua vita. Per questo dieci minuti attenti valgono più di un’ora distratti." },
      options: [
        { text: "Gli dico: «Ora ho da fare, ma tra dieci minuti giochiamo insieme: promesso».", stars: 2, feedback: "Bel pensiero! Gli dai un tempo preciso e lo mantieni: così si sente importante." },
        { text: "Gli dico di sì, ma continuo a fare altro.", stars: 1, feedback: "Essere lì col corpo e con la testa altrove non è stare insieme. Lui rischia di restare deluso." },
        { text: "Gli dico solo «no» e non aggiungo altro.", stars: 1, feedback: "Un «no» senza spiegazione sembra un rifiuto. Aggiungere un tempo lo trasforma in un appuntamento." }
      ]
    },
    {
      id: "promessa", icon: "🔑", theme: "Fiducia", title: "La promessa",
      situation: "Avevi promesso a tuo cugino di andare al parco oggi. Poi ti propongono un’altra cosa più divertente.",
      question: "Che cosa tiene insieme una promessa?",
      why: { q: "Perché la fiducia è come un vaso di vetro?", a: "Perché si costruisce piano piano e si rompe in un attimo. Chi mantiene una promessa dice all’altro: «puoi contare su di me». La fiducia non si compra: si guadagna giorno per giorno." },
      options: [
        { text: "Vado al parco come promesso e propongo all’altro di venire anche lui.", stars: 2, feedback: "Ottimo! Hai tenuto la parola data e hai cercato una soluzione per tutti." },
        { text: "Vado con l’altra proposta e avviso mio cugino all’ultimo momento.", stars: 1, feedback: "Avvisare è meglio che sparire, ma il tempo che lui aspettava è perso. Una promessa pesa." },
        { text: "Non gli dico niente e spero che se ne dimentichi.", stars: 1, feedback: "Lui non se ne dimenticherà. Una promessa non mantenuta fa più male di un «no» detto subito." }
      ]
    },
    {
      id: "muro", icon: "🎨", theme: "Verità", title: "Il disegno sul muro",
      situation: "Hai fatto un disegno con i pennarelli proprio sul muro del corridoio. Nessuno ti ha visto.",
      question: "Perché dire la verità a casa è così importante?",
      why: { q: "Perché la verità rende liberi?", a: "Perché chi nasconde una cosa deve continuare a nasconderla, e resta in ansia. Chi dice la verità, anche quando è difficile, torna libero: può essere aiutato e può sistemare il danno." },
      options: [
        { text: "Chiamo un adulto di casa e dico: «Ho disegnato sul muro, scusa: come posso sistemare?».", stars: 2, feedback: "Molto coraggioso! Dire la verità e offrirsi di riparare è il modo migliore per rimediare." },
        { text: "Dico che è stato il gatto.", stars: 1, feedback: "Il gatto non può smentirti, ma la bugia resta lì. E la fiducia di chi ti crede si affievolisce." },
        { text: "Copro il disegno con un mobile.", stars: 1, feedback: "Prima o poi il mobile si sposta. Nascondere rimanda il problema e lo ingrandisce." }
      ]
    },
    {
      id: "opinione", icon: "🦁", theme: "Coraggio", title: "Dire la mia",
      situation: "In famiglia si decide che cosa fare domenica. Tutti vogliono una cosa che a te non piace, e nessuno ti chiede niente.",
      question: "Come si dice la propria opinione senza litigare?",
      why: { q: "Perché il coraggio non è urlare?", a: "Perché il coraggio vero è dire quello che pensi con calma, senza zittire gli altri. Chi alza la voce vuole vincere; chi parla con rispetto vuole capirsi. E chi tace per paura lascia decidere sempre gli altri." },
      options: [
        { text: "Chiedo la parola e dico con calma: «Posso dire la mia? Io preferirei... Ecco perché».", stars: 2, feedback: "Ottimo! Hai detto la tua idea con rispetto: così gli altri possono ascoltarla davvero." },
        { text: "Non dico niente e mi lamento dopo.", stars: 1, feedback: "Il lamento non cambia la decisione. La tua idea merita di essere ascoltata al momento giusto." },
        { text: "Dico che la loro idea è sbagliata e che non gioco.", stars: 1, feedback: "Dire «sbagliata» mette gli altri sulla difensiva. Prova a spiegare che cosa preferiresti tu." }
      ]
    },
    {
      id: "giorno", icon: "🤝", theme: "Cura", title: "Un giorno difficile",
      situation: "Un adulto di casa torna stanco dal lavoro, non ha voglia di parlare e si siede sul divano.",
      question: "Come si prende cura di qualcuno che è stanco?",
      why: { q: "Perché i piccoli gesti contano?", a: "Perché non serve fare cose grandi per volere bene: basta accorgersi dell’altro. Un bicchiere d’acqua, un abbraccio silenzioso, un gioco messo a posto. Sono gesti piccoli, ma dicono: «ti vedo»." },
      options: [
        { text: "Gli porto un bicchiere d’acqua senza chiedere niente e gli dico: «Se vuoi, dopo giochiamo».", stars: 2, feedback: "Bel pensiero! Ti sei accorto di lui e gli hai offerto compagnia senza mettergli fretta." },
        { text: "Gli chiedo insistentemente di giocare: ho aspettato tutto il giorno.", stars: 1, feedback: "Capita di volere attenzione, ma in questo momento lui ha bisogno di calma. Un po’ di attesa è un regalo." },
        { text: "Me ne vado in camera e non ci penso più.", stars: 1, feedback: "Non devi risolvere tu la sua stanchezza, ma un gesto piccolo può far sentire meno pesante la giornata." }
      ]
    }
  ];
})();
