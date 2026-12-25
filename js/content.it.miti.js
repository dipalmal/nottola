/* Gufo Perché — italiano, sezione «I miti della filosofia»: 12 miti antichi da leggere e commentare. */
(function () {
  var L = window.GUFO_I18N.it;
  L.miti = {
    title: "I miti della filosofia",
    lead: "Dodici storie antiche per imparare a pensare: leggile con calma, poi fermati sulla domanda.",
    legend: "Ogni mito ha un racconto, l’idea in una riga, «Il perché del gufo» e una domanda aperta da farsi a voce alta, a casa o in classe. Non ci sono risposte giuste o sbagliate: conta quello che pensate insieme.",
    ideaLabel: "L’idea",
    questionLabel: "Domanda per pensare",
    read: "Segna come letto",
    readDone: "✓ Letto",
    readCount: "miti letti",
    sheetLink: "Scheda stampabile dei miti",
    sourceLabel: "Da",
    cards: [
      {
        id: "pandora", icon: "🏺", theme: "Speranza", band: "5-7", source: "Esiodo, Le opere e i giorni",
        title: "La scatola di Pandora",
        story: "Tanto tempo fa, sulla Terra, gli uomini non conoscevano il fuoco. Prometeo lo rubò agli dèi per donarlo a loro. Zeus, il re degli dèi, si arrabbiò e mandò sulla Terra Pandora, una ragazza curiosa, con un vaso chiuso. «Non aprirlo mai», le disse. Pandora resistette a lungo, ma un giorno la curiosità vinse: sollevò il coperchio. Fuori uscirono mille mali: la malattia, la fame, la paura. Pandora richiuse il vaso di scatto, ma dentro era rimasta una sola cosa: la speranza.",
        idea: "Anche quando tutto sembra perduto, la speranza resta.",
        why: { q: "Perché la speranza è l’ultima cosa che resta?", a: "Perché aiuta a non smettere di provare. Esiodo, il poeta greco che raccontò questo mito, immagina che nel vaso di Pandora ci fosse anche la speranza: non per finta, ma perché senza di lei i mali sarebbero troppo pesanti. La speranza non cancella i problemi: dà la forza di affrontarli un giorno alla volta." },
        question: "Che cosa ti dà la forza quando qualcosa va storto?"
      },
      {
        id: "labirinto", icon: "🧵", theme: "Ingegno", band: "5-7", source: "Mito greco, Teseo e il Minotauro",
        title: "Il labirinto e il filo di Arianna",
        story: "Sull’isola di Creta c’era un labirinto pieno di strade che non portavano a nulla. Dentro viveva il Minotauro, una creatura con il corpo di uomo e la testa di toro. Teseo, un giovane eroe, volle entrare per liberare il paese. Arianna, la figlia del re, gli diede un gomitolo di filo: «Legalo all’entrata e srotolalo mentre cammini». Teseo entrò, trovò il Minotauro e poi, seguendo il filo, ritrovò l’uscita. Da allora, quando un problema sembra un labirinto, qualcuno si ricorda del filo: una domanda alla volta, si trova la strada.",
        idea: "Un buon pensiero è come un filo: ti aiuta a non perderti.",
        why: { q: "Perché ragionare è come seguire un filo?", a: "Perché pensare bene significa andare un passo alla volta, ricordando da dove siamo partiti. Arianna non ha risolto il problema al posto di Teseo: gli ha dato un metodo. Anche la filosofia fa così: non ci porta fuori dal labirinto, ma ci insegna a chiederci «da dove sono arrivato?» e «che cosa sto cercando?»." },
        question: "Racconta un problema che hai risolto passo dopo passo."
      },
      {
        id: "icaro", icon: "🪶", theme: "Limiti", band: "8-10", source: "Mito greco, Icaro e Dedalo",
        title: "Icaro e Dedalo",
        story: "Dedalo era un grande inventore, chiuso con il figlio Icaro in un labirinto altissimo. Per fuggire costruì due paia di ali fatte di penne e cera. Prima del volo avvertì il figlio: «Non volare troppo basso, vicino al mare, né troppo alto, vicino al sole». Icaro partì leggero, ma l’ebbrezza del volo lo spinse sempre più in alto. Il calore del sole sciolse la cera: le ali si ruppero e Icaro cadde in mare. Il mare, da allora, porta il suo nome: Icaro, il ragazzo che voleva toccare il cielo.",
        idea: "Volare è bello, ma bisogna conoscere i propri limiti.",
        why: { q: "Perché i limiti non sono sempre una gabbia?", a: "Perché ci dicono fin dove possiamo arrivare senza farci male. Dedalo non aveva paura del volo: conosceva il punto in cui la cera si scioglie. I limiti non spengono il desiderio: lo aiutano a durare. Anche oggi, chi impara a conoscere i propri limiti può andare lontano senza perdere se stesso." },
        question: "Qual è un limite che ti aiuta? E uno che vorresti superare?"
      },
      {
        id: "prometeo", icon: "🔥", theme: "Giustizia", band: "8-10", source: "Platone, Protagora",
        title: "Prometeo",
        story: "Quando gli uomini e gli animali furono creati, Prometeo e suo fratello Epimeteo si divisero il compito di dar loro i doni per vivere. Epimeteo diede agli animali la forza, le ali, la pelliccia… e agli uomini non restò niente. Allora Prometeo rubò il fuoco e la sapienza delle arti agli dèi e li portò agli uomini. Ma gli uomini, senza rispetto gli uni per gli altri, cominciarono a farsi guerra. Allora Zeus mandò loro il pudore e la giustizia, perché potessero vivere insieme.",
        idea: "La giustizia è un dono che si riceve per vivere insieme agli altri.",
        why: { q: "Perché senza giustizia non si può vivere insieme?", a: "Perché il fuoco e le tecniche ci fanno forti, ma da soli non ci insegnano a rispettarci. Il mito raccontato da Platone dice che gli uomini hanno ricevuto anche il pudore e il senso di giustizia: sono quelli che ci fermano prima di fare male a qualcuno. Una città, una classe, una famiglia stanno insieme solo se qualcuno si prende cura di ciò che è giusto per tutti." },
        question: "Che cosa succederebbe nella tua classe se nessuno rispettasse le regole?"
      },
      {
        id: "narciso", icon: "🪞", theme: "Immagine", band: "8-10", source: "Mito greco, raccontato anche da Ovidio",
        title: "Narciso",
        story: "Narciso era un ragazzo bellissimo, ma non ascoltava nessuno e trattava male chi gli voleva bene. Un giorno si chinò su una fonte per bere e vide la propria immagine riflessa nell’acqua. Se ne innamorò perdutamente: non capiva che quella figura era solo un riflesso. Rimase lì a guardarla, senza mangiare né dormire, fino a consumarsi. Al suo posto nacque un fiore bianco e giallo, il narciso, che ancora si china sull’acqua. Chi si ferma a guardare solo il proprio riflesso, dice il mito, dimentica di vivere.",
        idea: "Non si può vivere guardando solo la propria immagine.",
        why: { q: "Perché guardarsi troppo allo specchio ci allontana dagli altri?", a: "Perché lo specchio ci mostra solo noi stessi e dimentica tutto il resto. Narciso non era cattivo: era così preso dal suo riflesso da non accorgersi più delle persone intorno a lui. Oggi lo specchio può essere anche uno schermo, con i «mi piace» e i selfie. Il mito ci ricorda che l’immagine non è tutto: si è felici quando si guarda anche fuori di sé." },
        question: "Che cosa di te non si vede in una foto?"
      },
      {
        id: "carro-alato", icon: "🐎", theme: "Equilibrio", band: "8-10", source: "Platone, Fedro",
        title: "Il carro alato",
        story: "Platone racconta che l’anima è come una biga trainata da due cavalli e guidata da un auriga. Un cavallo è bianco, nobile e ubbidiente: vuole salire verso il cielo. L’altro è nero, ribelle e impetuoso: tira in basso, verso terra. L’auriga deve tenere entrambe le redini e guidarli insieme, altrimenti il carro si rovescia. Così l’anima, dice Platone, è fragile e preziosa: il suo compito è far volare la biga senza perdere il controllo. Il carro, allora, vola davvero: non perché uno dei due cavalli vince, ma perché l’auriga sa ascoltarli entrambi.",
        idea: "La ragione è un buon auriga: ascolta le emozioni e le guida.",
        why: { q: "Perché non bisogna spegnere le emozioni, ma guidarle?", a: "Perché i cavalli rappresentano le passioni: senza di loro il carro non si muove. Chi vuole solo la ragione, senza sentimenti, è come un auriga con i cavalli fermi. Chi lascia galoppare tutto senza guida rischia di cadere. Platone immagina la ragione come un buon guidatore: ascolta, tiene le redini e sceglie la direzione." },
        question: "Quando è difficile guidare le tue emozioni? Che cosa ti aiuta?"
      },
      {
        id: "caverna", icon: "🕳️", theme: "Verità", band: "media", source: "Platone, La Repubblica",
        title: "Il mito della caverna",
        story: "Immagina degli uomini chiusi fin da bambini in una caverna sotterranea, incatenati in modo da guardare solo la parete di fondo. Alle loro spalle arde un fuoco e passano delle persone con oggetti sulla testa. Gli oggetti proiettano sulla parete delle ombre, e i prigionieri credono che quelle ombre siano la realtà. Un giorno uno di loro si libera: scopre il fuoco, poi esce e vede il sole. All’inizio è accecato, poi capisce che il mondo vero è molto più grande. Torna nella caverna per dirlo agli altri, che però non gli credono.",
        idea: "Le apparenze possono ingannare: la verità chiede coraggio e ricerca.",
        why: { q: "Perché non dobbiamo fidarci delle prime impressioni?", a: "Perché le ombre sembrano vere finché non ci voltiamo a guardare. Platone racconta questo mito per dire che spesso prendiamo per realtà ciò che ci dicono gli altri o ciò che vediamo di fretta. Cercare la verità costa fatica — abituarsi alla luce fa male agli occhi — ma ci rende liberi. Il mito fa anche una domanda: che cosa fai quando scopri una cosa vera che gli altri non vogliono sentire?" },
        question: "Ti è capitato di scoprire che una cosa non era come sembrava?"
      },
      {
        id: "gige", icon: "💍", theme: "Onestà", band: "media", source: "Platone, La Repubblica",
        title: "L’anello di Gige",
        story: "Gige era un pastore che trovò per caso un anello magico. Scoprì che girando la pietra diventava invisibile. Allora fece cose che prima non avrebbe mai fatto: si avvicinò alla reggia, sedusse la regina e uccise il re, prendendone il posto. Platone racconta questa storia e chiede: se tutti avessero un anello così, si comporterebbero ancora in modo giusto? Chi fa il bene lo fa perché è giusto, o solo per paura di essere visto? Il pastore divenne re, ma nessuno si fidò mai di lui: chi sa di essere invisibile, dice Platone, non può vivere in pace.",
        idea: "Conta davvero chi fa il bene anche quando nessuno lo vede.",
        why: { q: "Perché l’onestà si vede quando nessuno ci guarda?", a: "Perché se rispettiamo le regole solo per paura, non siamo davvero giusti: aspettiamo solo l’occasione per non essere scoperti. Platone risponde che la giustizia è un bene per chi la pratica: chi vive facendo il male, anche invisibile, si rovina dentro e non può fidarsi di nessuno. L’onestà vera è quella che resta uguale davanti a tutti." },
        question: "Che cosa fai quando sai che nessuno può scoprirlo?"
      },
      {
        id: "nave", icon: "🚢", theme: "Identità", band: "media", source: "Plutarco, Vite parallele",
        title: "La nave di Teseo",
        story: "Teseo tornò da Creta su una nave di legno. Gli ateniesi la conservarono per secoli come ricordo, sostituendo via via le assi che si rovinavano. Alla fine non restava più nessun pezzo del legno originale. Un giorno il filosofo Plutarco si chiese: è ancora la nave di Teseo, anche se tutte le parti sono cambiate? E se qualcuno rimettesse insieme le assi vecchie, quale delle due sarebbe la vera nave? Forse, conclude Plutarco, la nave resta la stessa perché qualcuno ha continuato a prendersene cura.",
        idea: "Che cosa ci rende noi stessi, se tutto cambia?",
        why: { q: "Perché siamo sempre noi stessi anche se cambiamo?", a: "Perché il corpo cresce e cambia, le idee si trasformano, gli amici vanno e vengono. Anche i nostri ricordi si modificano. Plutarco usa la nave per farci pensare: forse non siamo fatti di pezzi, ma di una storia che continua. Si può cambiare opinione, aspetto, modo di parlare, e restare se stessi: è la coscienza di sé a tenere insieme le parti." },
        question: "Sei la stessa persona di tre anni fa? Che cosa è rimasto uguale?"
      },
      {
        id: "cassandra", icon: "🔮", theme: "Fiducia", band: "media", source: "Mito greco, Omero, Iliade",
        title: "Cassandra",
        story: "Cassandra era la figlia del re di Troia, e il dio Apollo si innamorò di lei. Le promise il dono di vedere il futuro se lei avesse ricambiato. Cassandra accettò, ricevette il dono, ma poi rifiutò l’amore del dio. Apollo, offeso, le lasciò la capacità di prevedere, ma la condannò a non essere mai creduta. Così Cassandra previde la rovina di Troia e lo disse a tutti, gridando: nessuno le credette, la presero per pazza, e la città cadde. Ancora oggi, quando qualcuno porta una notizia scomoda e nessuno lo ascolta, si dice: «è una Cassandra».",
        idea: "Dire la verità non basta: serve qualcuno disposto ad ascoltare.",
        why: { q: "Perché essere creduti è difficile quanto dire la verità?", a: "Perché chi dice qualcosa di scomodo disturba: è più facile dargli del matto che dargli ascolto. Cassandra non aveva torto, ma nessuno si fidava di lei. Anche oggi, davanti a una notizia o a un allarme, si può scegliere se ascoltare o respingere. La fiducia non si comanda: si costruisce ascoltando con attenzione, anche chi ci dice cose che non ci piacciono." },
        question: "Ti è capitato di dire una cosa giusta e non essere creduto? Che cosa hai fatto?"
      },
      {
        id: "er", icon: "🌌", theme: "Scelta", band: "media", source: "Platone, La Repubblica",
        title: "Il mito di Er",
        story: "Er, un soldato morto in battaglia, racconta Platone, si risvegliò sul rogo e vide ciò che accade alle anime dopo la morte. Per mille anni le anime vengono giudicate, poi si radunano in una grande pianura. Lì ricevono un sorteggio: ognuna deve scegliere la vita che vivrà. Ci sono vite di re e di mendicanti, di uomini e di animali, di saggi e di tiranni. Prima di scegliere, ognuna beve l’acqua del fiume Lete, che cancella la memoria. Er non la beve: torna tra i vivi e racconta che la vita dipende anche dalle nostre scelte.",
        idea: "Siamo responsabili delle scelte che facciamo.",
        why: { q: "Perché le nostre scelte costruiscono la nostra vita?", a: "Perché non possiamo scegliere tutto — il paese, la famiglia, il corpo — ma possiamo scegliere che cosa fare con quello che abbiamo. Platone racconta che le anime scelgono la propria vita e poi la dimenticano: per questo conta imparare a scegliere bene. Ogni scelta apre alcuni sentieri e ne chiude altri: la libertà non è fare quello che capita, è pensare a lungo a che cosa vogliamo davvero." },
        question: "Se potessi scegliere una cosa della tua vita futura, che cosa sceglieresti e perché?"
      },
      {
        id: "sisifo", icon: "🪨", theme: "Costanza", band: "media", source: "Mito greco, raccontato da Albert Camus",
        title: "Sisifo",
        story: "Sisifo, re di Corinto, ingannò persino gli dèi due volte, e per punizione fu condannato da Zeus a spingere un enorme masso su per una montagna. Ogni volta che arrivava in cima, il masso rotolava di nuovo a valle. E Sisifo doveva ricominciare. Il filosofo Albert Camus, nel Novecento, ha raccontato di nuovo questo mito: mentre Sisifo scende a riprendere il suo masso, il suo volto è sereno. «Bisogna immaginare Sisifo felice», scrive: perché il senso non sta nell’arrivare in cima, ma nello scegliere di continuare.",
        idea: "Il senso della fatica non sta nella vetta, ma in come la affrontiamo.",
        why: { q: "Perché continuare a spingere il masso può avere un senso?", a: "Perché a volte la vita ci mette davanti fatiche che non dipendono da noi: una materia difficile, una delusione, un problema che torna. Camus immagina Sisifo felice non perché la sua punizione sia bella, ma perché sceglie di non arrendersi e di guardare in faccia la sua giornata. Anche studiare ogni giorno per un sogno lontano è un po’ come spingere un masso: conta il gesto, non solo la cima." },
        question: "C’è qualcosa che fai ogni giorno con fatica? Che cosa ti fa continuare?"
      }
    ]
  };
})();
