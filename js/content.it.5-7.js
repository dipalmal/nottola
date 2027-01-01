/* Gufo Perché — italiano, fascia 5–7 anni: 30 domande vicine alla vita di ogni giorno e domande filosofiche accessibili. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["5-7"].cards = [
    {
      id: "gioco", icon: "🧸", theme: "Condividere", title: "Il camioncino",
      situation: "Stai giocando con il tuo camioncino. Un bambino si avvicina e dice: «Posso giocare anch’io?»",
      question: "Si può giocare insieme con un solo giocattolo?",
      why: { q: "Che cosa vuol dire condividere?", a: "A volte giocare insieme rende il gioco più divertente; altre volte si può avere voglia di giocare da soli. Aristotele pensava che l’amicizia fosse importante perché con un amico condividiamo esperienze e impariamo a conoscerci. Anche rispettare il desiderio dell’altro può far parte dell’amicizia. Che cosa cambia per te?" },
      options: [
        { text: "Sì, giochiamo insieme.", feedback: "Giocare insieme è una scelta: si sta in due e il gioco può diventare un altro gioco. Che cosa cambia per te?" },
        { text: "No, adesso gioco da solo: il camioncino è mio.", feedback: "Il camioncino è tuo, e puoi dirlo. Che cosa fa il bambino che resta lì? Come si sente?" },
        { text: "Ti presto il camioncino per un po’, poi me lo ridai.", feedback: "Prestare vuol dire fidarsi e aspettare. In due si può inventare anche un gioco nuovo: che regole gli dai?" }
      ]
    },
    {
      id: "scusa", icon: "🩹", theme: "Scusa", title: "Senza volere",
      situation: "Correndo in cortile spingi Marco senza volere. Marco cade e si fa male al ginocchio.",
      question: "Che cosa fa un buon amico quando sbaglia?",
      why: { q: "Che cosa cambia quando diciamo «scusa»?", a: "Dire «scusa» può dire all’altro: «mi dispiace per te». Non cancella il male, ma fa sapere che ci tieni. Una ferita può guarire meglio se qualcuno si ferma accanto. A volte, però, una parola da sola non basta: contano anche i gesti. Che cosa pensi?" },
      options: [
        { text: "Vado da Marco, lo aiuto ad alzarsi e dico: «Scusa, non volevo».", feedback: "Fermarsi, aiutare e dire «scusa»: Marco capisce che ti dispiace. La parola ripara un pezzo del male." },
        { text: "Lo aiuto ad alzarsi, ma non dico «scusa»: non l’ho fatto apposta.", feedback: "Aiutarlo è già un gesto. Dire «scusa» non è ammettere una colpa: è dire che ti dispiace per lui." },
        { text: "Vado a chiamare un adulto: non so che cosa fare.", feedback: "Chiamare un adulto è un buon istinto. Marco, però, aspetta anche una parola da te: «scusa»." }
      ]
    },
    {
      id: "verita", icon: "🍵", theme: "Verità", title: "La tazza rotta",
      situation: "Sei in cucina e la tazza preferita della nonna cade dal tavolo. Si rompe. Nessuno ti ha visto.",
      question: "Si può dire sempre la verità?",
      why: { q: "Che cosa succede quando si dice la verità?", a: "Chi dice la verità può aiutare gli altri a vedere chiaro. Una bugia è come una tenda tirata: sembra comoda, ma dentro resta buio. Però dire la verità può essere difficile, e a volte si ha paura delle conseguenze. Che cosa faresti tu?" },
      options: [
        { text: "Vado dalla nonna e dico: «Scusa, ho rotto io la tazza».", feedback: "Dire la verità è coraggioso. La nonna sarà triste per la tazza, ma saprà che può fidarsi di te." },
        { text: "Metto i pezzi in un cassetto: non lo dico e aspetto.", feedback: "La tazza rotta resta un segreto. Che cosa succede quando la nonna la cerca?" },
        { text: "Dico: «La tazza è caduta»: è vero, ma non dico chi l’ha fatta cadere.", feedback: "Dici una parte di verità. La nonna penserà che sia caduta da sola: vuoi che lo creda?" }
      ]
    },
    {
      id: "fila", icon: "🛝", theme: "Pazienza", title: "La fila all’altalena",
      situation: "C’è una fila per l’altalena. Tu sei l’ultimo e vorresti tanto andare per primo. Un amico ti dice: «Passa davanti, tanto non ti vede nessuno».",
      question: "Perché si deve aspettare il proprio turno?",
      why: { q: "La fila è giusta? Per chi?", a: "La fila dà a tutti lo stesso tempo: chi arriva prima passa prima. Se tutti passassero davanti, nessuno arriverebbe mai. Per qualcuno, però, aspettare è più difficile che per altri. Aspettare può essere un modo di pensare anche agli altri. Che cosa ne pensi?" },
      options: [
        { text: "Rispetto la fila e aspetto il mio turno.", feedback: "Aspettare è difficile, ma la fila dà a tutti lo stesso tempo. Quando tocca a te, l’altalena è ancora più bella." },
        { text: "Chiedo a chi è davanti: «Posso passare un attimo? Poi torno al mio posto».", feedback: "Chiedere è diverso dal passare di nascosto. Forse ti dicono sì, forse no: la risposta fa parte del gioco." },
        { text: "Passo davanti: ho tanta voglia di giocare.", feedback: "La voglia è tanta. Ma chi aspetta dietro di te, come si sente? Anche lui aveva voglia." }
      ]
    },
    {
      id: "buio", icon: "🌙", theme: "Coraggio", title: "La luce accesa",
      situation: "È sera e devi andare in camera tua. Il corridoio è buio e tu hai un po’ paura.",
      question: "Che cosa aiuta a essere coraggiosi?",
      why: { q: "Che cosa aiuta ad affrontare la paura?", a: "Avere coraggio non significa non provare paura. A volte significa affrontarla; altre volte significa chiedere aiuto o fermarsi perché c’è un pericolo. Il coraggio non è fare finta di niente: è capire che cosa vale la pena fare. Per te, che cosa aiuta?" },
      options: [
        { text: "Chiedo: «Mamma, puoi lasciare la luce del corridoio accesa?»", feedback: "Chiedere aiuto non toglie il coraggio: è un modo di affrontare la paura. Così il buio fa meno paura." },
        { text: "Vado nel buio e non dico niente a nessuno.", feedback: "Andare nel buio senza dirlo è un piccolo atto di coraggio. Ma tenere la paura dentro non è bello: parlarne aiuta." },
        { text: "Chiedo alla mamma: «Mi accompagni e resti un minuto?»", feedback: "Farsi accompagnare è una buona idea: piano piano il corridoio fa meno paura." }
      ]
    },
    {
      id: "gattino", icon: "🐱", theme: "Cura", title: "Il gattino al parco",
      situation: "Al parco trovi un gattino piccolo, solo, che miagola. Non si vede nessuno intorno.",
      question: "Che cosa si fa per un animale solo?",
      why: { q: "Che cosa serve a un animale piccolo?", a: "Un gattino solo non sa trovare da mangiare e ha paura. Prendersi cura di chi è più piccolo si chiama «cura». Anche gli animali provano sentimenti, come noi. C’è chi pensa che occuparsene sia un dovere e chi lo fa per affetto: tu che cosa pensi?" },
      options: [
        { text: "Chiamo un adulto e resto vicino al gattino finché arriva.", feedback: "Chiamare un adulto aiuta il gattino e protegge anche te. Restare vicini gli fa sentire che non è solo." },
        { text: "Lo porto a casa senza dire niente.", feedback: "Vuoi bene al gattino, si vede. Ma un gattino ha bisogno di cure e di cibo: parla con i tuoi genitori." },
        { text: "Mi siedo vicino al gattino e aspetto: magari arriva qualcuno.", feedback: "Aspettare vicino al gattino è già stare con lui. Se non arriva nessuno, però, serve un adulto." }
      ]
    },
    {
      id: "fiore", icon: "🌷", theme: "Natura", title: "Il fiore del giardino",
      situation: "Passeggi in un giardino pieno di fiori bellissimi. Vorresti portarne uno a casa.",
      question: "I fiori del giardino si possono cogliere?",
      why: { q: "Di chi sono i fiori di un giardino?", a: "Un giardino pubblico è un regalo per tutti: chi lo cura e chi lo guarda. Se ognuno cogliesse un fiore, in un giorno il giardino sarebbe vuoto. Ma c’è chi pensa che un fiore colto possa fare piacere a qualcuno. Anche le piante sono vive. Tu che cosa faresti?" },
      options: [
        { text: "Lascio il fiore: è bello lì, e tutti possono vederlo.", feedback: "Un fiore lasciato lì fa felici tutte le persone che passano. Che cosa sarebbe il giardino se ognuno cogliesse il suo?" },
        { text: "Chiedo alla mamma: «Posso coglierne uno per lei?»", feedback: "Chiedere è meglio che nascondersi. Ma il giardino è di tutti: la risposta può essere no." },
        { text: "Lo colgo: è per la mamma, e sarà un regalo bellissimo.", feedback: "Un regalo fatto con il cuore è bello. Ma la mamma sarebbe felice anche di un disegno del fiore, senza rovinare il giardino." }
      ]
    },
    {
      id: "aiutare", icon: "👟", theme: "Rispetto", title: "La compagna che vuole fare da sola",
      situation: "Una compagna ha un piede fasciato e sta provando ad allacciarsi le scarpe. Ci mette tanto. Tu potresti farlo in un attimo.",
      question: "Si può aiutare qualcuno senza chiedergli se vuole?",
      why: { q: "Aiutare subito o chiedere prima? Che cosa cambia?", a: "Aiutare può essere gentile, ma decidere al posto dell’altro è diverso. Chiedere lascia all’altro la scelta di dire sì o no: questa si chiama «autonomia». La gentilezza aiuta, il rispetto chiede prima. A volte, però, l’altro ha fretta o non può rispondere: che cosa fai allora?" },
      options: [
        { text: "Le allaccio subito le scarpe, senza dire niente.", feedback: "Farlo in un attimo aiuta, ma decidere per lei non è la stessa cosa che chiedere. Forse lei vuole provare da sola." },
        { text: "Aspetto e le chiedo: «Vuoi una mano?»", feedback: "Chiedere prima lascia a lei la scelta: se dice sì la aiuti, se dice no rispetti la sua voglia di fare da sola." },
        { text: "Resto vicino e aspetto che finisca: poi le sorrido.", feedback: "Stare vicino senza premere è rispettoso. Chiedere «vuoi una mano?» lascia a lei l’ultima parola." }
      ]
    },
    {
      id: "piccolo", icon: "🚲", theme: "Solidarietà", title: "Il bambino al parco",
      situation: "Un bambino più piccolo di te cade dalla bicicletta e piange. I tuoi amici ridono.",
      question: "Che cosa fai quando qualcuno più piccolo ha bisogno?",
      why: { q: "Che cosa vuol dire prendersi cura di chi è più piccolo?", a: "Chi è più piccolo ha bisogno di più aiuto. Prendersi cura dei più piccoli si chiama «solidarietà». Una comunità può essere giusta quando protegge i più deboli, ma anche chiedere aiuto a volte è difficile. Che cosa pensi?" },
      options: [
        { text: "Mi avvicino, lo aiuto ad alzarsi e chiedo se sta bene.", feedback: "Avvicinarsi e chiedere se sta bene: il bambino capisce di non essere solo. Ed è un gesto che puoi fare anche quando i tuoi amici ridono." },
        { text: "Resto con i miei amici: non rido, ma non mi muovo.", feedback: "Non ridere è già qualcosa. Il bambino però è a terra: basta una mano per fare la differenza." },
        { text: "Vado a chiamare un adulto e torno dal bambino.", feedback: "Chiamare un adulto è utile, e tornare dal bambino gli mostra che non è solo." }
      ]
    },
    {
      id: "nuovo", icon: "👋", theme: "Accogliere", title: "Il bambino nuovo",
      situation: "In classe arriva un bambino che parla un po’ diversamente e non conosce nessuno.",
      question: "Che cosa fa nascere un’amicizia nuova?",
      why: { q: "Che cosa porta un amico nuovo?", a: "Ogni persona porta un mondo: parole, giochi, sapori che non conosci. Chi arriva nuovo ha un po’ di paura. Un sorriso è il primo passo per diventare amici. A volte anche stare da soli va bene: che cosa ne pensi tu?" },
      options: [
        { text: "Gli vado vicino e gli dico: «Ciao, giochiamo insieme?»", feedback: "Con un sorriso il bambino nuovo si sente meno solo. Un invito è una piccola porta aperta." },
        { text: "Lo guardo da lontano, senza dire niente.", feedback: "Aspettare va bene. Il primo passo però è il più importante: il bambino nuovo ha più paura di te." },
        { text: "Non rido, ma resto con i miei amici: non so che cosa dirgli.", feedback: "Anche la timidezza è normale. Un sorriso o un «ciao» costa poco e apre una porta." }
      ]
    },
    {
      id: "regalo", icon: "🎁", theme: "Generosità", title: "Il disegno per la nonna",
      situation: "Hai fatto un disegno bellissimo. È il tuo preferito, e domani è il compleanno della nonna.",
      question: "Che cosa rende bello un regalo?",
      why: { q: "Che cosa rende speciale un regalo?", a: "Un regalo può dire all’altro: «ho pensato a te». Non conta quanto costa: conta il cuore. I filosofi chiamano «generosità» la gioia di dare qualcosa di proprio. Ma a volte un regalo fatto in fretta dice meno di un gesto semplice. Che cosa ne pensi?" },
      options: [
        { text: "Lo regalo alla nonna: le farà tanta festa!", feedback: "Regalare una cosa che ami è un gesto grande: la nonna lo metterà in un posto speciale." },
        { text: "Lo tengo per me: è troppo bello per darlo via.", feedback: "Ti piace tanto, si capisce. A volte regalare una cosa che ci piace fa ancora più felici." },
        { text: "Ne faccio una copia per me e regalo l’originale.", feedback: "Così il disegno resta alla nonna e tu ne hai uno tuo. Si può fare anche con un altro foglio e un po’ di tempo." }
      ]
    },
    {
      id: "promessa", icon: "🤞", theme: "Promesse", title: "La promessa della merenda",
      situation: "Hai promesso alla mamma: «Dopo la merenda riordino i giochi». Poi il tuo amico ti chiama a giocare fuori.",
      question: "Perché mantenere una promessa è importante?",
      why: { q: "Perché una promessa è una parola data?", a: "Perché se la mantieni, gli altri sanno che possono fidarsi di te. La fiducia si costruisce piano e si può rovinare in un attimo." },
      options: [
        { text: "Prima riordino, poi vado a giocare.", feedback: "Mantieni la parola data: l’amico ti aspetta e sa di potersi fidare di te." },
        { text: "Vado a giocare: i giochi li riordino stasera.", feedback: "L’amico ti aspetta, ma la promessa? Mantenere la parola è ciò che fa crescere la fiducia." },
        { text: "Chiedo all’amico di aspettarmi cinque minuti: intanto riordino di corsa.", feedback: "Chiedere cinque minuti è un modo per tenere insieme amico e promessa. Purché i giochi si riordinino davvero!" }
      ]
    },
    {
      id: "torta", icon: "🍬", theme: "Giustizia", title: "La caramella divisa",
      situation: "Hai una caramella grande e un amico ne vorrebbe un pezzo. Non ce n’è un’altra.",
      question: "Come si divide una cosa buona?",
      why: { q: "Come si divide una cosa buona?", a: "Dividere a metà è un modo semplice per trattare entrambi allo stesso modo. Ma la giustizia non è sempre soltanto fare parti uguali: a volte bisogna capire che cosa serve a ciascuno. Per te qual è il modo migliore?" },
      options: [
        { text: "La divido a metà con l’amico.", feedback: "Dividere a metà è la prima regola di giustizia che si impara da piccoli: per me e per te lo stesso." },
        { text: "Me la mangio tutta: è la mia caramella.", feedback: "La caramella è tua, puoi mangiarla. Mangiarla davanti a lui senza dire niente, però, può farlo sentire poco importante." },
        { text: "Gliela do tutta e resto senza.", feedback: "Sei generoso. Ma non serve restare senza: basta dividerla a metà e sono contenti tutti e due." }
      ]
    },
    {
      id: "nonso", icon: "🙋", theme: "Imparare", title: "La domanda della maestra",
      situation: "La maestra chiede: «Che cosa vuol dire questa parola?» Tu non lo sai. Un compagno ti sussurra una risposta, ma tu non sei sicuro che sia giusta.",
      question: "È una vergogna dire «non lo so»?",
      why: { q: "Che cosa succede quando diciamo «non lo so»?", a: "Nessuno sa tutto. Chi dice «non lo so» può imparare; chi finge di sapere resta fermo. Anche il filosofo Socrate diceva: «So di non sapere». Però a volte dire «non lo so» può imbarazzare. A te che cosa fa sentire?" },
      options: [
        { text: "Alzo la mano e dico: «Non lo so, ma voglio impararlo».", feedback: "Chi dice «non lo so» può imparare. È il segreto dei piccoli filosofi!" },
        { text: "Rispondo: «Forse è così» e ripeto quello che ha detto il compagno.", feedback: "Rispondere senza capire non ti fa crescere. La prossima volta chiedi: «Me lo spieghi?»" },
        { text: "Dico: «Non lo so ancora, ci penso».", feedback: "Dire che non lo sai ancora è già una risposta onesta. Il prossimo passo è chiedere come si può scoprire." }
      ]
    },
    {
      id: "squadra", icon: "⚽", theme: "Squadra", title: "Passare la palla",
      situation: "State giocando a calcio. Il compagno di squadra è libero e tu hai la palla. Se tiri tu, forse fai gol.",
      question: "Perché si passa la palla ai compagni?",
      why: { q: "Perché si passa la palla ai compagni?", a: "In una squadra si vince insieme: nessuno è più importante degli altri. Passare la palla vuol dire fidarsi degli altri. Ma a volte si vuole fare da soli per essere protagonisti. Che cosa pensi?" },
      options: [
        { text: "Passo la palla al compagno che è libero.", feedback: "Passare la palla vuol dire fidarsi: l’amico ricorderà che ti sei fidato di lui." },
        { text: "Tiro io: voglio fare gol!", feedback: "Ti piace segnare, è normale. A volte però un gol fatto in due è ancora più bello." },
        { text: "Chiedo al compagno: «Ti va se tiro io? Ti passo dopo».", feedback: "Chiedere è meglio che decidere da soli. A volte lui dirà sì, altre no: anche questo è giocare in squadra." }
      ]
    },
    {
      id: "triste", icon: "🤗", theme: "Empatia", title: "L’amico triste",
      situation: "Il tuo amico è seduto da solo, con la testa bassa. Oggi non vuole giocare.",
      question: "Che cosa può aiutare un amico triste?",
      why: { q: "Perché chiedere «come stai?» può aiutare?", a: "Perché a volte basta qualcuno che si accorga di noi. Ascoltare è un dono: non serve risolvere il problema, basta stare vicini. I filosofi chiamano «empatia» il sentire quello che sente l’altro." },
      options: [
        { text: "Mi siedo vicino a lui e chiedo: «Come stai? Ti va di parlarne?»", feedback: "A volte basta stare vicini e ascoltare: l’amico sente di non essere solo." },
        { text: "Gli porto un bicchiere d’acqua e mi siedo vicino, senza parlare.", feedback: "Stare vicini in silenzio può aiutare. A volte basta esserci: e se vuole, poi parlerà." },
        { text: "Chiedo a un adulto che cosa posso fare per lui.", feedback: "Chiedere aiuto a un adulto è una buona idea. Anche tu, però, puoi stargli vicino: a volte basta la compagnia." }
      ]
    },
    {
      id: "bambola", icon: "🧵", theme: "Identità", title: "La bambola con il vestito nuovo",
      situation: "La tua bambola preferita ha un vestito vecchio. La nonna gliene cuce uno nuovo. La bambola ora è diversa… oppure no?",
      question: "Se una cosa cambia, è ancora la stessa cosa?",
      why: { q: "Perché le cose possono cambiare e restare le stesse?", a: "Perché possiamo riconoscere una cosa anche quando alcune sue caratteristiche cambiano. Ma quali cambiamenti sono importanti? Eraclito invitava a pensare a un mondo in continuo cambiamento: una domanda interessante è che cosa ci permette di dire che qualcosa è ancora la stessa." },
      options: [
        { text: "È la stessa bambola: ha solo un vestito nuovo.", feedback: "Guardi oltre il vestito: il corpo e il nome sono gli stessi." },
        { text: "No, è un’altra bambola: prima aveva un altro aspetto.", feedback: "Guardi quello che si vede da fuori: l’aspetto è cambiato davvero." },
        { text: "Dipende: il vestito è cambiato, la bambola è rimasta lei.", feedback: "Distingui due cose: una parte cambia, l’altra resta. Anche noi cresciamo e restiamo noi stessi." }
      ]
    },
    {
      id: "cane", icon: "🐶", theme: "Rispetto", title: "Il cane al guinzaglio",
      situation: "Al parco vedi un cane con il guinzaglio. È tanto carino e vorresti accarezzarlo, ma il padrone è lontano.",
      question: "Si può accarezzare un cane senza chiedere?",
      why: { q: "Che cosa serve per accarezzare un cane?", a: "Ogni cane ha il suo carattere, e sta a chi lo conosce decidere. Chiedere «posso?» è un segno di rispetto: per il cane, per il padrone e anche per te. A volte, però, un cane conosciuto è felice di una carezza senza tante domande. Che cosa ne pensi?" },
      options: [
        { text: "Chiedo al padrone: «Posso accarezzarlo?»", feedback: "Chiedere il permesso è un segno di rispetto per il cane, per il padrone e anche per te." },
        { text: "Mi avvicino piano e allungo la mano.", feedback: "Avvicinarsi piano è gentile, ma un cane che non conosci può avere paura. Chiedere al padrone è sempre il primo passo." },
        { text: "Non lo tocco, ma resto lì a guardarlo: chiedo al padrone appena torna.", feedback: "Aspettare il padrone è rispettoso. Se il cane è con il guinzaglio, forse il padrone non è lontano: puoi cercarlo." }
      ]
    },
    {
      id: "luna", icon: "🌕", theme: "Realtà", title: "La luna di giorno",
      situation: "È mattina e cerchi la luna nel cielo: non la vedi. La mamma dice: «La luna c’è anche se non la vedi».",
      question: "Le cose esistono anche quando non le guardiamo?",
      why: { q: "Come facciamo a sapere che una cosa esiste anche se non la vediamo?", a: "Perché possiamo ragionare: la luna ieri sera l’abbiamo vista, e le cose non spariscono senza motivo. I filosofi chiamano «realtà» quello che c’è anche quando nessuno lo guarda." },
      options: [
        { text: "Sì, la luna c’è sempre: la vedi di notte.", feedback: "Ti fidi di quello che sai: la luna non sparisce, si nasconde alla vista." },
        { text: "No: se non la vedo, non so se c’è.", feedback: "Ti fidi solo dei tuoi occhi: quello che non vedi, per te, non è certo." },
        { text: "Non la vedo, ma posso immaginarla e sapere che c’è.", feedback: "Distingui «vedere» e «sapere»: si può sapere una cosa anche senza vederla." }
      ]
    },
    {
      id: "parole", icon: "💬", theme: "Rispetto", title: "Le parole che fanno male",
      situation: "Stai giocando e un amico ti dice: «Sei un pasticcione!» Ti senti triste. Poco dopo ti scappa di dire una parola brutta a lui.",
      question: "Perché le parole possono far male?",
      why: { q: "Perché le parole possono far male come un urto?", a: "Perché le parole entrano dentro e restano. Un livido guarisce in pochi giorni, una parola detta con rabbia può restare molto più a lungo. Possiamo scegliere parole che costruiscono invece di ferire." },
      options: [
        { text: "Mi fermo, respiro e dico: «Mi ha fatto male quello che hai detto».", feedback: "Dire cosa ti fa male, senza urlare, è un modo chiaro di farsi capire." },
        { text: "Gli dico: «Anche tu mi hai ferito!» e mi allontano.", feedback: "Dire che sei ferito è giusto. Allontanarti aiuta a non rispondere con un’altra parola brutta: poi, con calma, potete parlarne." },
        { text: "Non dico niente e vado a giocare da solo.", feedback: "Allontanarsi per calmarsi va bene. Ma lui non sa che ti ha ferito: diglielo con calma, più tardi." }
      ]
    },
    {
      id: "sogni", icon: "💭", theme: "Sogno", title: "Il sogno di volare",
      situation: "Stanotte hai sognato di volare sopra i tetti. Ti sembrava vero. Poi ti sei svegliato nel tuo letto.",
      question: "I sogni sono veri?",
      why: { q: "Perché a volte non sappiamo se una cosa è vera?", a: "Perché durante il sogno il cervello vive davvero quelle immagini: sembrano reali. Solo dopo, svegliandoci, capiamo che era un sogno. Cartesio si chiedeva proprio questo: come possiamo essere sicuri di quello che viviamo?" },
      options: [
        { text: "Sì, nel sogno volavo davvero.", feedback: "Nel sogno il volo sembrava reale: hai provato una vera emozione." },
        { text: "No, era solo un sogno: non era vero.", feedback: "Appena sveglio capisci che era una fantasia: il letto era vero, il volo no." },
        { text: "Era vero dentro di me: il sogno mi ha fatto emozionare.", feedback: "Il sogno non è successo nel mondo, ma è successo dentro di te: un’emozione vera." }
      ]
    },
    {
      id: "disegno", icon: "🎨", theme: "Sincerità", title: "Il disegno dell’amico",
      situation: "Un tuo amico ti mostra un disegno a cui tiene molto. A te non piace.",
      question: "È sempre giusto dire quello che si pensa?",
      why: { q: "Sincerità e gentilezza vanno sempre d’accordo?", a: "Dire la verità non vuol dire dirla nel modo più duro. La sincerità dice quello che pensi; la gentilezza sceglie come dirlo; il rispetto guarda l’altra persona. Kant diceva di trattare ogni persona come un fine, non come un mezzo: avere cura di chi ascolta, anche quando la verità è scomoda. Per te, quando è meglio dire tutto e quando è meglio aspettare?" },
      options: [
        { text: "Gli dici: «È bellissimo!»", feedback: "Vuoi fargli piacere, e la gentilezza conta. Ma lui non sa che cosa pensi davvero: che cosa succede se lo scopre?" },
        { text: "Gli dici sinceramente che non ti piace.", feedback: "La sincerità è un valore: dici quello che pensi. A volte però la verità detta così fa male: come si sente lui?" },
        { text: "Gli dici che non è il tuo genere, ma che apprezzi il suo impegno.", feedback: "Qui ci sono tre cose insieme: la sincerità (non ti piace), la gentilezza (lo dici senza ferire), il rispetto (riconosci il suo impegno)." }
      ]
    },
    {
      id: "spesa", icon: "🛍️", theme: "Gentilezza", title: "La busta della signora",
      situation: "Una signora anziana cammina con una busta pesante della spesa e si ferma a riposare. Tu stai andando al parco.",
      question: "Che cosa si fa quando qualcuno è in difficoltà?",
      why: { q: "Che cosa spinge ad aiutare chi è in difficoltà?", a: "Aiutare è un gesto di gentilezza che può fare bene a chi riceve e a chi dona. Chi aiuta può pensare che un giorno anche noi avremo bisogno di aiuto. I filosofi chiamano «solidarietà» questo legame. Ma si può anche scegliere di non aiutare: che cosa pensi?" },
      options: [
        { text: "Mi fermo e chiedo a mamma o papà di aiutarla a portare la busta.", feedback: "Un bambino da solo non deve aiutare un estraneo: chiamare un adulto è il modo sicuro per fare una cosa gentile." },
        { text: "Le sorrido e continuo verso il parco.", feedback: "Un sorriso è gentile. La signora, però, è ferma con la busta pesante: chiedere a un adulto di aiutarla è un passo in più." },
        { text: "Mi fermo a farle compagnia mentre riposa.", feedback: "Starle vicino è gentile e sicuro: se la busta è troppo pesante, poi chiamate insieme un adulto." }
      ]
    },
    {
      id: "biscotti", icon: "🍪", theme: "Giustizia", title: "I biscotti della classe",
      situation: "A scuola ci sono cinque biscotti per cinque bambini. Ma un bambino ha già fatto merenda e un altro non ha mangiato niente.",
      question: "Tutti devono avere le stesse cose?",
      why: { q: "Che differenza c’è tra dare a tutti la stessa cosa e dare a ciascuno quello che gli serve?", a: "Dare a tutti lo stesso è «uguaglianza». Dare a ciascuno secondo il bisogno è «equità». Sono due modi di essere giusti. Aristotele diceva che la giustizia è dare a ciascuno il suo: per capirlo bisogna guardare le persone, non solo i numeri." },
      options: [
        { text: "Un biscotto a testa: per tutti è uguale.", feedback: "L’uguaglianza dà a tutti la stessa parte: è semplice e sembra giusta. Ma chi ha più fame resta con la stessa fame." },
        { text: "Due biscotti a chi ha più fame.", feedback: "Guardi il bisogno, non solo il numero: chi ha più fame riceve di più. Ma chi ha già mangiato resta senza." },
        { text: "Ognuno dice che cosa preferisce e decidete insieme.", feedback: "Si può decidere parlando e ascoltando i bisogni di tutti: forse nessuno resta senza e chi ha fame mangia di più." }
      ]
    },
    {
      id: "regola", icon: "🏫", theme: "Regole", title: "La regola del cortile",
      situation: "Nel cortile della scuola c’è una regola nuova: «Dopo il campanello si usano solo i palloni». Tu vorresti disegnare con il gesso.",
      question: "Le regole si possono cambiare?",
      why: { q: "Si può cambiare una regola? Come?", a: "Le regole servono a organizzare la vita insieme, ma non per questo sono tutte perfette. Possiamo chiederci a che cosa servono, chi proteggono e se trattano tutti in modo giusto. Discutere una regola è diverso dall’ignorarla di nascosto. Per te, quando una regola va cambiata?" },
      options: [
        { text: "Rispetti la regola e disegni in classe, più tardi.", feedback: "Rispettare la regola aiuta tutti a giocare. Ma ti sei chiesto perché quella regola esiste?" },
        { text: "Disegni lo stesso: nessuno si fa male con il gesso.", feedback: "Forse nessuno si fa male, ma la regola è per tutti. Se ognuno la salta, il cortile diventa un caos." },
        { text: "Chiedi alla maestra perché c’è questa regola e proponi un tempo per disegnare.", feedback: "Prima cerchi di capire, poi proponi un cambiamento: si può essere giusti anche cambiando una regola, parlando." }
      ]
    },
    {
      id: "gelosia", icon: "🚗", theme: "Gelosia", title: "Il giocattolo di Marco",
      situation: "Il tuo amico ha un giocattolo nuovo che piace tanto anche a te. Vorresti averlo e ti senti un po’ triste.",
      question: "Che cosa si fa quando si è un po’ gelosi?",
      why: { q: "Perché a volte si è gelosi di un amico?", a: "Perché vedere qualcosa che desideriamo fa nascere un pizzico di invidia. È normale! I filosofi ci insegnano a guardare quello che abbiamo di nostro, invece di desiderare solo quello degli altri." },
      options: [
        { text: "Gli dico: «Che bel giocattolo! Posso giocarci con te?»", feedback: "Chiedere di giocare insieme è un modo per stare vicino all’amico e per far passare la gelosia." },
        { text: "Gli chiedo: «Me lo presti per un po’?»", feedback: "Chiedere è giusto: il giocattolo è suo e può dirti sì o no. Se dice no, la gelosia passa lo stesso." },
        { text: "Non dico niente: mi allontano e gioco da solo.", feedback: "Allontanarti ti fa stare meglio? Forse l’amico non capisce perché te ne vai: digli che sei un po’ invidioso." }
      ]
    },
    {
      id: "canzone", icon: "🎵", theme: "Bellezza", title: "La canzone della mamma",
      situation: "Stai ascoltando una canzone che ami. La mamma la sente e dice: «Che brutta canzone!»",
      question: "Una cosa è bella perché piace a tutti?",
      why: { q: "Il bello è nelle cose o nei nostri occhi?", a: "I filosofi discutono da sempre: per alcuni il bello è nelle cose, per altri è in chi guarda e ascolta. Forse sono vere tutte e due: la canzone è fatta di note, ma la bellezza nasce quando qualcuno la ascolta." },
      options: [
        { text: "Se piace a me, è bella.", feedback: "Il tuo gusto è vero per te: quella canzone ti fa stare bene." },
        { text: "Se la mamma dice che è brutta, allora è brutta.", feedback: "La mamma ha il suo gusto, come te. Ma una persona sola non decide per tutti." },
        { text: "È bella per me, non per lei: ognuno ha il suo gusto.", feedback: "Il bello dipende anche da chi ascolta: può essere bello per uno e non per l’altro, e va bene così." }
      ]
    },
    {
      id: "gol", icon: "🥅", theme: "Lealtà", title: "Il gol dell’arbitro",
      situation: "Durante la partita l’arbitro sbaglia e dà un gol alla tua squadra, anche se il pallone non è entrato. I tuoi compagni esultano.",
      question: "Quando si vince ingiustamente, che cosa si fa?",
      why: { q: "Vincere in modo onesto: che cosa cambia?", a: "Una vittoria ingiusta può lasciare un sapore amaro: forse non è vera. La lealtà e l’onestà sono due valori: a volte si scontrano, e bisogna scegliere. Proprio questo è un dilemma. Tu che cosa faresti?" },
      options: [
        { text: "Lo dici all’arbitro: il gol non c’è.", feedback: "Dici la verità e rinunci a un vantaggio: sei onesto. Forse perdi la partita, ma i compagni sanno che possono fidarsi di te." },
        { text: "Stai zitto: il gol è a nostro favore.", feedback: "Tieni il vantaggio per la squadra: la lealtà conta. Ma sai che quella vittoria non è vera." },
        { text: "Chiedi di parlare con i compagni e con l’allenatore.", feedback: "Non decidi da solo: porti il problema al gruppo. Insieme si può scegliere che cosa fare." }
      ]
    },
    {
      id: "rabbia", icon: "🧱", theme: "Emozioni", title: "La rabbia",
      situation: "Il tuo castello di mattoncini crolla perché un amico lo tocca. Ti senti esplodere dalla rabbia.",
      question: "Che cosa si può fare quando arriva la rabbia?",
      why: { q: "Che cosa si può fare quando arriva la rabbia?", a: "La rabbia è un’emozione forte che arriva a tutti. Non è sbagliata: può dirci che qualcosa ci dà fastidio. Si può esprimere con le parole invece che con le mani. C’è chi preferisce aspettare che passi e chi vuole parlarne subito: tu che cosa fai?" },
      options: [
        { text: "Respiro e dico: «Mi è dispiaciuto».", feedback: "Respirare e dire la rabbia con le parole: è un modo di farla uscire senza fare male a nessuno." },
        { text: "Gli urlo: «Mi hai rovinato il castello!» e vado via.", feedback: "Urlare fa uscire la rabbia, ma spaventa l’amico. Respirare e dirlo con calma aiuta a farsi capire." },
        { text: "Chiedo all’amico di aiutarmi a ricostruire il castello.", feedback: "Chiedere aiuto è un modo per usare le parole invece delle mani: insieme il castello può tornare in piedi." }
      ]
    },
    {
      id: "perche", icon: "✨", theme: "Curiosità", title: "I perché",
      situation: "Stai guardando il cielo e chiedi: «Perché il cielo è azzurro? Perché le stelle si vedono di notte? Perché si muore?» Un adulto ti dice: «Basta domande!»",
      question: "Perché le domande sono così importanti?",
      why: { q: "Che cosa succede quando facciamo una domanda?", a: "Una domanda apre una strada: possiamo cercare una risposta, scoprire che non basta e fare un’altra domanda. A volte le domande restano senza risposta, e va bene così. Non dobbiamo sapere tutto; possiamo essere curiosi e imparare insieme. Qual è una domanda che ti piace fare?" },
      options: [
        { text: "Chiedo ancora: «Perché le stelle si vedono solo di notte?»", feedback: "Continua a chiedere! Il filosofo è chi non smette mai di farsi domande." },
        { text: "Aspetto un momento migliore e poi chiedo di nuovo.", feedback: "L’adulto era stanco, non cattivo. Le domande sono importanti: scegliere il momento giusto è saggio." },
        { text: "Cerco le risposte in un libro o con un’amica.", feedback: "Cercare è già un bel passo! E le domande più grandi, come perché si muore, si fanno anche con un adulto di cui ti fidi." }
      ]
    }
  ];
})();
