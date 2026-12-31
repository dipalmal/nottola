/* Gufo Perché — italiano, fascia 5–7 anni: 30 domande vicine alla vita di ogni giorno e domande filosofiche accessibili. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["5-7"].cards = [
    {
      id: "gioco", icon: "🧸", theme: "Condividere", title: "Il camioncino",
      situation: "Stai giocando con il tuo camioncino. Un bambino si avvicina e dice: «Posso giocare anch’io?»",
      question: "Si può giocare insieme con un solo giocattolo?",
      why: { q: "Perché condividere fa stare bene in due?", a: "A volte giocare insieme rende il gioco più divertente; altre volte si può avere voglia di giocare da soli. Aristotele pensava che l’amicizia fosse importante perché con un amico condividiamo esperienze e impariamo a conoscerci. Ma anche rispettare il desiderio dell’altro fa parte dell’amicizia." },
      options: [
        { text: "Sì, giochiamo insieme.", feedback: "Giocare insieme è una scelta: si sta in due e il gioco può diventare un altro gioco. Che cosa cambia per te?" },
        { text: "No, è mio: gioco solo io e non voglio prestarlo.", feedback: "Il camioncino è tuo, e puoi dirlo. Che cosa fa il bambino che resta lì? Come si sente?" },
        { text: "Ti presto il camioncino per un po’, poi me lo ridai.", feedback: "Prestare vuol dire fidarsi e aspettare. In due si può inventare anche un gioco nuovo: che regole gli dai?" }
      ]
    },
    {
      id: "scusa", icon: "🩹", theme: "Scusa", title: "Senza volere",
      situation: "Correndo in cortile spingi Marco senza volere. Marco cade e si fa male al ginocchio.",
      question: "Che cosa fa un buon amico quando sbaglia?",
      why: { q: "Perché dire «scusa» aggiusta le cose?", a: "Perché «scusa» dice all’altro: «mi dispiace per te». Non cancella il male, ma fa sapere che ci tieni. Una ferita guarisce meglio se qualcuno si ferma accanto." },
      options: [
        { text: "Vado da Marco, lo aiuto ad alzarsi e dico: «Scusa, non volevo».", feedback: "Fermarsi, aiutare e dire «scusa»: Marco capisce che ti dispiace. La parola ripara un pezzo del male." },
        { text: "Gli dico: «Non è colpa mia, sei stato tu a metterti in mezzo».", feedback: "Forse non volevi spingerlo. Ma dire «scusa» non è ammettere una colpa: è dire che ti dispiace per lui." },
        { text: "Scappo via: tanto non mi ha visto nessuno.", feedback: "Scappare è facile, ma il ginocchio di Marco fa male lo stesso. E tu ci penseresti tutto il giorno." }
      ]
    },
    {
      id: "verita", icon: "🍵", theme: "Verità", title: "La tazza rotta",
      situation: "Sei in cucina e la tazza preferita della nonna cade dal tavolo. Si rompe. Nessuno ti ha visto.",
      question: "Si può dire sempre la verità?",
      why: { q: "Perché dire la verità è come aprire una finestra?", a: "Perché una finestra aperta fa entrare la luce: tutti vedono chiaro. Una bugia è come una tenda tirata: sembra comodo, ma dentro resta buio. Chi dice la verità può essere aiutato." },
      options: [
        { text: "Vado dalla nonna e dico: «Scusa, ho rotto io la tazza».", feedback: "Dire la verità è coraggioso. La nonna sarà triste per la tazza, ma saprà che può fidarsi di te." },
        { text: "Nascondo i pezzi sotto il tappeto.", feedback: "La tazza rotta è ancora lì. E la nonna la troverà. Che cosa succede quando si scopre una bugia?" },
        { text: "Dico che è stato il gatto.", feedback: "Accusare il gatto è ingiusto: lui non può nemmeno spiegarsi. Dire la verità è più difficile, ma ti fa sentire leggero." }
      ]
    },
    {
      id: "fila", icon: "🛝", theme: "Pazienza", title: "La fila all’altalena",
      situation: "C’è una fila per l’altalena. Tu sei l’ultimo e vorresti tanto andare per primo. Un amico ti dice: «Passa davanti, tanto non ti vede nessuno».",
      question: "Perché si deve aspettare il proprio turno?",
      why: { q: "Perché la fila è come una piccola regola di giustizia?", a: "Perché la fila dà a tutti lo stesso tempo: chi arriva prima passa prima. Se tutti passassero davanti, nessuno arriverebbe mai. Aspettare è un modo di voler bene agli altri." },
      options: [
        { text: "Rispetto la fila e aspetto il mio turno.", feedback: "Aspettare è difficile, ma la fila dà a tutti lo stesso tempo. Quando tocca a te, l’altalena è ancora più bella." },
        { text: "Passo davanti: ho tanta voglia di giocare.", feedback: "La voglia è tanta. Ma chi aspetta dietro di te, come si sente? Anche lui aveva voglia." },
        { text: "Resto in fila, ma spingo chi è davanti a me.", feedback: "Resti in fila, va bene. Ma spingere non è gentile: si può aspettare con calma, parlando con chi è vicino a te." }
      ]
    },
    {
      id: "buio", icon: "🌙", theme: "Coraggio", title: "La luce accesa",
      situation: "È sera e devi andare in camera tua. Il corridoio è buio e tu hai un po’ paura.",
      question: "Che cosa aiuta a essere coraggiosi?",
      why: { q: "Perché la paura si vince piano piano?", a: "Perché avere coraggio non significa non provare paura. A volte significa affrontarla; altre volte significa chiedere aiuto o fermarsi perché c’è un pericolo. Il coraggio non è fare finta di niente: è capire che cosa vale la pena fare." },
      options: [
        { text: "Chiedo: «Mamma, puoi lasciare la luce del corridoio accesa?»", feedback: "Chiedere aiuto non toglie il coraggio: è un modo di affrontare la paura. Così il buio fa meno paura." },
        { text: "Vado nel buio e non dico niente a nessuno.", feedback: "Andare nel buio senza dirlo è un piccolo atto di coraggio. Ma tenere la paura dentro non è bello: parlarne aiuta." },
        { text: "Dico: «Non vado a dormire, ho paura!» e scappo.", feedback: "Tutti abbiamo paura del buio, anche i grandi. A volte basta dirlo con calma: «Ho paura, mi accompagni?»" }
      ]
    },
    {
      id: "gattino", icon: "🐱", theme: "Cura", title: "Il gattino al parco",
      situation: "Al parco trovi un gattino piccolo, solo, che miagola. Non si vede nessuno intorno.",
      question: "Che cosa si fa per un animale solo?",
      why: { q: "Perché gli animali piccoli hanno bisogno di noi?", a: "Perché un gattino solo non sa trovare da mangiare e ha paura. Prendersi cura di chi è più piccolo si chiama «cura». Anche gli animali provano sentimenti, come noi." },
      options: [
        { text: "Chiamo un adulto e resto vicino al gattino finché arriva.", feedback: "Chiamare un adulto aiuta il gattino e protegge anche te. Restare vicini gli fa sentire che non è solo." },
        { text: "Lo porto a casa senza dire niente.", feedback: "Vuoi bene al gattino, si vede. Ma un gattino ha bisogno di cure e di cibo: parla con i tuoi genitori." },
        { text: "Lo accarezzo e poi vado via.", feedback: "Un po’ di coccole gli fanno bene. Ma se il gattino è solo, ha bisogno di qualcuno che lo aiuti davvero." }
      ]
    },
    {
      id: "fiore", icon: "🌷", theme: "Natura", title: "Il fiore del giardino",
      situation: "Passeggi in un giardino pieno di fiori bellissimi. Vorresti portarne uno a casa.",
      question: "I fiori del giardino si possono cogliere?",
      why: { q: "Perché i fiori del giardino sono di tutti?", a: "Perché un giardino pubblico è un regalo per tutti: chi lo cura e chi lo guarda. Se ognuno cogliesse un fiore, in un giorno il giardino sarebbe vuoto. Anche le piante sono vive." },
      options: [
        { text: "Lascio il fiore: è bello lì, e tutti possono vederlo.", feedback: "Un fiore lasciato lì fa felici tutte le persone che passano. Che cosa sarebbe il giardino se ognuno cogliesse il suo?" },
        { text: "Lo colgo di nascosto.", feedback: "Un fiore colto appassisce in un giorno. Lì nel giardino, invece, resta bello per tante persone." },
        { text: "Lo colgo per la mamma, tanto è un regalo.", feedback: "Un regalo fatto con il cuore è bello. Ma la mamma sarebbe felice anche di un disegno del fiore, senza rovinare il giardino." }
      ]
    },
    {
      id: "aiutare", icon: "👟", theme: "Rispetto", title: "La compagna che vuole fare da sola",
      situation: "Una compagna ha un piede fasciato e sta provando ad allacciarsi le scarpe. Ci mette tanto. Tu potresti farlo in un attimo.",
      question: "Si può aiutare qualcuno senza chiedergli se vuole?",
      why: { q: "Perché chiedere «vuoi una mano?» è diverso dall’aiutare subito?", a: "Perché aiutare può essere gentile, ma decidere al posto dell’altro è diverso. Chiedere lascia all’altro la scelta di dire sì o no: questa si chiama «autonomia». La gentilezza aiuta, il rispetto chiede prima." },
      options: [
        { text: "Le allaccio subito le scarpe, senza dire niente.", feedback: "Farlo in un attimo aiuta, ma decidere per lei non è la stessa cosa che chiedere. Forse lei vuole provare da sola." },
        { text: "Aspetto e le chiedo: «Vuoi una mano?»", feedback: "Chiedere prima lascia a lei la scelta: se dice sì la aiuti, se dice no rispetti la sua voglia di fare da sola." },
        { text: "La spingo a fare in fretta: ci sta mettendo troppo.", feedback: "La fretta mette ansia. Lei sta imparando: guardarla senza premere è già un modo di starle vicino." }
      ]
    },
    {
      id: "piccolo", icon: "🚲", theme: "Solidarietà", title: "Il bambino al parco",
      situation: "Un bambino più piccolo di te cade dalla bicicletta e piange. I tuoi amici ridono.",
      question: "Che cosa fai quando qualcuno più piccolo ha bisogno?",
      why: { q: "Perché si aiuta chi è più piccolo?", a: "Perché chi è più piccolo ha bisogno di più aiuto. Prendersi cura dei più piccoli si chiama «solidarietà». Una comunità è giusta quando protegge i più deboli." },
      options: [
        { text: "Mi avvicino, lo aiuto ad alzarsi e chiedo se sta bene.", feedback: "Avvicinarsi e chiedere se sta bene: il bambino capisce di non essere solo. Ed è un gesto che puoi fare anche quando i tuoi amici ridono." },
        { text: "Rido insieme ai miei amici.", feedback: "Ridere di chi è caduto fa male: come ti sentiresti tu al posto suo?" },
        { text: "Vado via e faccio finta di non vedere.", feedback: "Non ridi, e va già bene. Ma il bambino è ancora a terra: basta una mano per fare la differenza." }
      ]
    },
    {
      id: "nuovo", icon: "👋", theme: "Accogliere", title: "Il bambino nuovo",
      situation: "In classe arriva un bambino che parla un po’ diversamente e non conosce nessuno.",
      question: "Che cosa fa nascere un’amicizia nuova?",
      why: { q: "Perché è bello avere un amico nuovo?", a: "Perché ogni persona porta un mondo: parole, giochi, sapori che non conosci. Chi arriva nuovo ha un po’ di paura. Un sorriso è il primo passo per diventare amici." },
      options: [
        { text: "Gli vado vicino e gli dico: «Ciao, giochiamo insieme?»", feedback: "Con un sorriso il bambino nuovo si sente meno solo. Un invito è una piccola porta aperta." },
        { text: "Lo guardo da lontano, senza dire niente.", feedback: "Aspettare va bene. Il primo passo però è il più importante: il bambino nuovo ha più paura di te." },
        { text: "Rido perché parla in modo strano.", feedback: "Parlare in modo diverso non è strano: è un’altra lingua. Chiedigli come si dice «ciao» nella sua lingua." }
      ]
    },
    {
      id: "regalo", icon: "🎁", theme: "Generosità", title: "Il disegno per la nonna",
      situation: "Hai fatto un disegno bellissimo. È il tuo preferito, e domani è il compleanno della nonna.",
      question: "Che cosa rende bello un regalo?",
      why: { q: "Perché regalare fa stare bene?", a: "Perché un regalo dice all’altro: «ho pensato a te». Non conta quanto costa: conta il cuore. I filosofi chiamano «generosità» la gioia di dare qualcosa di proprio." },
      options: [
        { text: "Lo regalo alla nonna: le farà tanta festa!", feedback: "Regalare una cosa che ami è un gesto grande: la nonna lo metterà in un posto speciale." },
        { text: "Lo tengo per me: è troppo bello per darlo via.", feedback: "Ti piace tanto, si capisce. A volte regalare una cosa che ci piace fa ancora più felici." },
        { text: "Lo regalo, ma prima lo straccio un po’ perché mi dispiace.", feedback: "Il dispiacere si capisce. Prova a farne un altro per te: così il disegno è per la nonna e tu ne hai uno tutto tuo." }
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
        { text: "Spingo tutto sotto il letto e vado.", feedback: "Il letto è pieno, ma la mamma se ne accorge. Meglio riordinare davvero, anche in fretta." }
      ]
    },
    {
      id: "torta", icon: "🍬", theme: "Giustizia", title: "La caramella divisa",
      situation: "Hai una caramella grande e un amico ne vorrebbe un pezzo. Non ce n’è un’altra.",
      question: "Come si divide una cosa buona?",
      why: { q: "Perché si divide in parti uguali?", a: "Dividere a metà è un modo semplice per trattare entrambi allo stesso modo. Ma la giustizia non è sempre soltanto fare parti uguali: a volte bisogna capire che cosa serve a ciascuno." },
      options: [
        { text: "La divido a metà con l’amico.", feedback: "Dividere a metà è la prima regola di giustizia che si impara da piccoli: per me e per te lo stesso." },
        { text: "Me la mangio tutta davanti a lui.", feedback: "Ti piace, si capisce. Ma mangiarla davanti a lui senza dargli niente non è gentile: come si sente?" },
        { text: "Gliela do tutta e resto senza.", feedback: "Sei generoso. Ma non serve restare senza: basta dividerla a metà e sono contenti tutti e due." }
      ]
    },
    {
      id: "nonso", icon: "🙋", theme: "Imparare", title: "La domanda della maestra",
      situation: "La maestra chiede: «Che cosa vuol dire questa parola?» Tu non lo sai. Un compagno ti sussurra la risposta, ma tu non sei sicuro che sia giusta.",
      question: "È una vergogna dire «non lo so»?",
      why: { q: "Perché dire «non lo so» non è una vergogna?", a: "Perché nessuno sa tutto. Chi dice «non lo so» può imparare; chi finge di sapere resta fermo. Anche il filosofo Socrate diceva: «So di non sapere»." },
      options: [
        { text: "Alzo la mano e dico: «Non lo so, ma voglio impararlo».", feedback: "Chi dice «non lo so» può imparare. È il segreto dei piccoli filosofi!" },
        { text: "Ripeto la risposta del compagno, anche se non la capisco.", feedback: "Rispondere senza capire non ti fa crescere. La prossima volta chiedi: «Me lo spieghi?»" },
        { text: "Sto zitto e spero che la maestra scelga un altro.", feedback: "Stare zitto è comodo, ma la domanda resta nella tua testa. Alzare la mano è un piccolo atto di coraggio." }
      ]
    },
    {
      id: "squadra", icon: "⚽", theme: "Squadra", title: "Passare la palla",
      situation: "State giocando a calcio. Il compagno di squadra è libero e tu hai la palla. Se tiri tu, forse fai gol.",
      question: "Perché si passa la palla ai compagni?",
      why: { q: "Perché vincere insieme è più bello?", a: "Perché una squadra vince insieme: nessuno è più importante degli altri. Passare la palla vuol dire fidarsi degli altri." },
      options: [
        { text: "Passo la palla al compagno che è libero.", feedback: "Passare la palla vuol dire fidarsi: l’amico ricorderà che ti sei fidato di lui." },
        { text: "Tiro io: voglio fare gol!", feedback: "Ti piace segnare, è normale. A volte però un gol fatto in due è ancora più bello." },
        { text: "Tengo la palla e non la passo a nessuno.", feedback: "La palla è tua, ma anche gli altri sono in campo per giocare. Che cosa succede se nessuno passa mai?" }
      ]
    },
    {
      id: "triste", icon: "🤗", theme: "Empatia", title: "L’amico triste",
      situation: "Il tuo amico è seduto da solo, con la testa bassa. Oggi non vuole giocare.",
      question: "Che cosa può aiutare un amico triste?",
      why: { q: "Perché chiedere «come stai?» può aiutare?", a: "Perché a volte basta qualcuno che si accorga di noi. Ascoltare è un dono: non serve risolvere il problema, basta stare vicini. I filosofi chiamano «empatia» il sentire quello che sente l’altro." },
      options: [
        { text: "Mi siedo vicino a lui e chiedo: «Come stai? Ti va di parlarne?»", feedback: "A volte basta stare vicini e ascoltare: l’amico sente di non essere solo." },
        { text: "Lo lascio solo: non è un mio problema.", feedback: "Forse non è un tuo problema, ma è un tuo amico. Un po’ di compagnia può cambiare la sua giornata." },
        { text: "Gli dico: «Su, sorridi!» e vado a giocare.", feedback: "Vuoi tirarlo su, e va bene. Ma prima di giocare, prova a chiedergli che cosa ha." }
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
      why: { q: "Perché si chiede il permesso prima di accarezzare un cane?", a: "Perché ogni cane ha il suo carattere, e sta a chi lo conosce decidere. Chiedere «posso?» è un segno di rispetto: per il cane, per il padrone e anche per te." },
      options: [
        { text: "Chiedo al padrone: «Posso accarezzarlo?»", feedback: "Chiedere il permesso è un segno di rispetto per il cane, per il padrone e anche per te." },
        { text: "Corro ad abbracciarlo senza dire niente.", feedback: "Un abbraccio improvviso può spaventare un cane. Meglio chiedere prima: si fa amicizia con calma." },
        { text: "Non lo tocco e scappo via.", feedback: "Non devi scappare: basta chiedere al padrone. Anche i cani timidi possono diventare amici." }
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
        { text: "Gli rispondo con una parola ancora più brutta.", feedback: "La rabbia ti fa dire cose che non pensi. Rispondere con un’altra parola brutta fa solo crescere il litigio." },
        { text: "Non dico niente e vado via con il muso.", feedback: "Andare via va bene per calmarsi. Ma poi, con calma, puoi dirgli: «Quella parola mi ha ferito»." }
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
      why: { q: "Perché sincerità, gentilezza e rispetto possono andare d’accordo?", a: "Perché dire la verità non vuol dire dirla nel modo più duro. La sincerità dice quello che pensi; la gentilezza sceglie come dirlo; il rispetto guarda l’altra persona. Kant diceva di trattare ogni persona come un fine, non come un mezzo: avere cura di chi ascolta, anche quando la verità è scomoda." },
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
      why: { q: "Perché aiutare chi è in difficoltà?", a: "Perché un giorno anche noi avremo bisogno di aiuto. Aiutare è un gesto di gentilezza che fa bene a chi riceve e a chi dona. I filosofi la chiamano «solidarietà»." },
      options: [
        { text: "Mi fermo e chiedo a mamma o papà di aiutarla a portare la busta.", feedback: "Un bambino da solo non deve aiutare un estraneo: chiamare un adulto è il modo sicuro per fare una cosa gentile." },
        { text: "Passo avanti: ho fretta di andare al parco.", feedback: "Il parco ti aspetta, è vero. Ma la signora riposa lì: un minuto del tuo tempo le farebbe molto bene." },
        { text: "La guardo e continuo per la mia strada.", feedback: "Magari è stanca e non chiede aiuto per timidezza. Provare a offrirlo è un bel gesto." }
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
      why: { q: "Perché si può cambiare una regola senza romperla?", a: "Perché le regole servono a organizzare la vita insieme, ma non per questo sono tutte perfette. Possiamo chiederci a che cosa servono, chi proteggono e se trattano tutti in modo giusto. Discutere una regola è diverso dal ignorarla di nascosto." },
      options: [
        { text: "Rispetti la regola e disegni in classe, più tardi.", feedback: "Rispettare la regola aiuta tutti a giocare. Ma ti sei chiesto perché quella regola esiste?" },
        { text: "Non rispetti la regola e disegni lo stesso.", feedback: "Fare come ti pare è più veloce, ma la regola c’è per tutti. Se ognuno la salta, il cortile diventa un caos." },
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
        { text: "Gli dico: «Il tuo giocattolo è brutto!»", feedback: "La tristezza a volte fa dire cose che non pensi. Il giocattolo è bello: prova a giocarci insieme." },
        { text: "Prendo il giocattolo senza chiedere e lo porto a casa.", feedback: "Prendere senza chiedere non è giusto: il giocattolo è del tuo amico. Chiedere «posso?» è più semplice e più bello." }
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
      why: { q: "Perché vincere in modo onesto è più importante che vincere?", a: "Perché una vittoria ingiusta lascia un sapore amaro: non è vera. La lealtà e l’onestà sono due valori: a volte si scontrano, e bisogna scegliere. Proprio questo è un dilemma." },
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
      why: { q: "Perché la rabbia si può imparare a gestire?", a: "Perché la rabbia è un’emozione forte che arriva a tutti. Non è sbagliata: può dirci che qualcosa ci dà fastidio. Ma si può esprimere con le parole invece che con le mani." },
      options: [
        { text: "Respiro e dico: «Mi è dispiaciuto».", feedback: "Respirare e dire la rabbia con le parole: è un modo di farla uscire senza fare male a nessuno." },
        { text: "Spingo l’amico e gli urlo contro: mi ha rovinato il lavoro.", feedback: "La rabbia è forte. Ma spingere fa male all’amico e non ricostruisce il castello. Prova a dirlo con le parole." },
        { text: "Sto zitto e tengo la rabbia dentro, ma poi mi passa.", feedback: "Tenere la rabbia dentro fa stare male. Meglio dirla con parole, o chiedere aiuto a un grande." }
      ]
    },
    {
      id: "perche", icon: "✨", theme: "Curiosità", title: "I perché",
      situation: "Stai guardando il cielo e chiedi: «Perché il cielo è azzurro? Perché le stelle si vedono di notte? Perché si muore?» Un adulto ti dice: «Basta domande!»",
      question: "Perché le domande sono così importanti?",
      why: { q: "Perché chiedere «perché?» fa crescere?", a: "Perché una domanda apre una strada: possiamo cercare una risposta, scoprire che non basta e fare un’altra domanda. Non dobbiamo sapere tutto; possiamo essere curiosi e imparare insieme." },
      options: [
        { text: "Chiedo ancora: «Perché le stelle si vedono solo di notte?»", feedback: "Continua a chiedere! Il filosofo è chi non smette mai di farsi domande." },
        { text: "Smetto di chiedere: l’adulto si è arrabbiato.", feedback: "L’adulto era stanco, non cattivo. Le domande sono importanti: prova a farle in un altro momento, o a cercare in un libro." },
        { text: "Dico: «Va bene, tanto non è importante sapere».", feedback: "Invece è importante! Ogni «perché» ti fa scoprire qualcosa di nuovo." }
      ]
    }
  ];
})();
