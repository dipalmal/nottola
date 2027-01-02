# Il Gufo Perché

Gioco online educativo di **filosofia ed etica** per la scuola. Tre sentieri per fasce d’età — **5–7 anni**, **8–10 anni** e **scuola media** — con **30 domande ciascuno** (90 in tutto), più il sentiero **Famiglia** con **10 domande** da giocare con un adulto. Ogni domanda ha tre possibilità, una spiegazione e «Il perché del gufo». Installabile come **PWA** (app sul telefono, sul tablet o sul computer) e funziona anche senza internet. Lingua: italiano.

C’è anche la sezione **I miti della filosofia**: dodici miti antichi da leggere, ognuno con un’idea, «Il perché del gufo» e una domanda per pensare.

Il nome nasce da **Atena**, dea greca della sapienza, e dalla **civetta di Minerva** di Hegel, simbolo del pensiero che spicca il volo.

Il gioco è online, gratis e senza pubblicità, su **https://dipalmal.github.io/nottola/**. Non ha scopi di lucro. I nomi dei filosofi nei testi aprono la voce corrispondente di Wikipedia in italiano in una nuova scheda: vale nel gioco, nelle schede stampabili e nei miti. Ann Margaret Sharp non ha una voce propria e rimanda alla pagina sulla Philosophy for Children.

## Traduzione in inglese e cambio di lingua

Il gioco ha ora una **traduzione completa in inglese** di interfaccia, descrizione dei percorsi, domande, spiegazioni, «Il perché del gufo» e sezione Miti. È stato di seguito il principio della neutralità: le domande, i commenti e i perché sono tradotti con la stessa attenzione, senza aggiungere voti, lodi o verdetti che non c’erano in italiano.

**Come passare dall’italiano all’inglese e viceversa.** In alto a destra del gioco c’è un interruttore IT/EN. Lo stato (italiano o inglese) viene salvato nel browser del dispositivo e rimane ripristinato alla successiva apertura; per cambiare lingua basta usare di nuovo l’interruttore.

**Cosa cambia.** In inglese si leggono lo stesso insieme di domande e miti, con i loro temi, icone, commenti e spiegazioni. I nomi dei filosofi e i miti aprono ancora i link di Wikipedia: per un contenuto in italiano si apre la voce di `it.wikipedia.org`, per un contenuto in inglese la voce di `en.wikipedia.org`. Ann Margaret Sharp, che non ha voce propria, rimanda in entrambi i casi a `Philosophy_for_Children`.

**Lingua di default.** Di default il gioco parte in italiano. L’interruttore serve a passare a volontà; non c’è una lingua impostata da remoto né una preferenza dell’account (non esiste account).

**Cosa non cambia.** La struttura del gioco, il numero di domande per fascia (30, più 10 per Famiglia), le icone, i temi, le schede stampabili e la regola della neutralità restano gli stessi in entrambe le lingue. In inglese vale la stessa regola: nessuna risposta è bocciata, almeno due possibilità sono sostenibili, «Il perché del gufo» non chiude la domanda.

**Verifica del contenuto.** Il progetto include un controllo in `check-content.js` che legge sia l’italiano che l’inglese, verifica che ogni filosofo citato abbia un link su Wikipedia (it per il contenuto in italiano, en per il contenuto in inglese), controlla la corrispondenza delle chiavi dell’interfaccia tra le due lingue e segnala le domande generiche finali. Il controllo stampa `CONTENT CHECK PASSED` quando tutto è coerente.

I file del contenuto inglese sono nelle stesse cartelle dei file italiani, con nome `content.en.*`: `js/content.en.js` (interfaccia, informativa e descrizione dei percorsi), `js/content.en.5-7.js`, `js/content.en.8-10.js`, `js/content.en.media.js`, `js/content.en.famiglia.js` e `js/content.en.miti.js`.

## Far pensare, non dare voti

I contenuti sono scritti per far riflettere e per esercitare il pensiero, non per verificare risposte. **Che cosa vuol dire «neutro».** La neutralità del gioco è una regola di scrittura, non la promessa che tutte le posizioni si equivalgano. Riguarda il modo in cui il gufo commenta e rilancia: non dà voti, non loda e non boccia. Dove «Il perché del gufo» espone l’idea di un filosofo, la attribuisce e non la presenta come risposta definitiva. La domanda del perché resta aperta e la spiegazione presenta più di una lettura: anche quando un’idea è condivisa da molti, dice che altri la pensano diversamente e lascia l’ultima parola a chi legge. Anche l’idea di un mito è una lettura possibile, non l’unica. Per questo:

- **Nessuna risposta è bocciata.** Ogni possibilità riceve un commento neutro (`feedback`): spiega un punto di vista, fa notare una conseguenza o apre una domanda. Non ci sono lodi, rimproveri né verdetti.
- **Almeno due possibilità sono sostenibili.** Nei dilemmi importanti almeno due opzioni sono posizioni difendibili, di lunghezza simile; nessuna è scritta come caricatura da scartare subito. «Il perché del gufo» resta aperto e non chiude la domanda.
- **I miti seguono la stessa regola.** L’idea e «Il perché del gufo» propongono una lettura del mito e le domande che apre, senza verdetto; la domanda per pensare resta aperta.
- **Nessun punteggio sulle scelte.** Le opzioni non hanno stelle e non hanno il campo `stars`: scegliere non dà punti e non toglie punti. La stella compare solo quando la tappa è stata fatta e dice soltanto che hai partecipato.
- **Dopo il commento arriva «Il perché del gufo»**: la domanda del perché e l’idea di un filosofo, raccontata con parole adatte all’età. Ogni filosofo citato serve al ragionamento: non è un nome messo lì per fare scena.
- **Il gufo rilancia con una domanda aperta.** Dopo «Il perché del gufo» compare una domanda della fascia («E tu che cosa ne pensi? C’è una risposta diversa dalla mia?», «Sei d’accordo? Prova a dire una ragione diversa.», «Che cosa pensi di questa risposta? Sapresti sostenerne un’altra?», «Che cosa ne pensate insieme? C’è un’altra risposta possibile?»): la spiegazione apre, non chiude.
- **Poi il gufo chiede una riflessione personale.** La domanda cambia con la fascia d’età: «E se il bambino fossi tu? Che cosa proveresti?» (5–7 anni), «Hai pensato anche all’altro punto di vista? Quale?» (8–10 anni), «Quale valore hai messo al primo posto, e perché?» (scuola media), «Che cosa hai imparato di te e degli altri?» (Famiglia). Il testo scritto resta nel dispositivo.
- **Una stella per ogni tappa fatta**: la stella (★) segna solo che la tappa è stata fatta, cioè la partecipazione. Non ci sono stelle per la riflessione e non ci sono ranghi: il finale del sentiero è un messaggio di partecipazione, senza voti né misure della profondità del pensiero. La riflessione si può scrivere anche a mano sulla scheda stampabile.

Le domande di riflessione stanno in `js/content.it.js`, in `bands.<fascia>.reflection`; la domanda aperta che il gufo rilancia dopo il perché sta in `bands.<fascia>.whyOpen`, e la citazione finale in `bands.<fascia>.quote`.

## Verso la Philosophy for Children

La finestra «Per genitori e insegnanti» (pulsante «i» in alto) presenta il progetto. All’inizio, dopo la descrizione del gioco, c’è la parte **«Verso la Philosophy for Children»**, ispirata al lavoro di **Matthew Lipman** e **Ann Margaret Sharp** (il nome di Lipman apre la voce di Wikipedia in italiano). Spiega il metodo in sei passi:

1. si parte da una situazione concreta;
2. si individua un problema;
3. si formulano ipotesi;
4. si confrontano punti di vista;
5. si cercano ragioni;
6. si impara a rivedere la propria posizione.

La sezione ricorda che il bambino non deve necessariamente cambiare idea: deve imparare a capire perché la pensa in un certo modo. Poi dice qual è il valore principale del progetto: non insegnare ai bambini la filosofia, ma renderli consapevoli che stanno già facendo filosofia quando si fermano a chiedersi perché. La meraviglia (*thauma* in greco) è il punto di partenza della filosofia: il momento in cui smetti di dare per scontato ciò che ti circonda e ti fermi a chiederti «perché?».

In questa cornice il pensiero filosofico non è solo critico: è anche creativo e «curante» (*caring thinking*), cioè attento a emozioni, valori e persone. È un aspetto su cui Ann Margaret Sharp ha lavorato in modo particolare. I testi stanno in `js/content.it.js`, in `about.pfcTitle`, `about.pfcIntro`, `about.pfcSteps`, `about.pfcOutro` e `about.pfcValue`; `js/app.js` li mostra in `renderAbout()`.

### Guida per l’insegnante: una tappa in classe

Sempre nella finestra «Per genitori e insegnanti» c’è una traccia breve per condurre una tappa in classe, di circa 30 minuti: leggere la situazione ad alta voce (5 min), scegliere e leggere il commento e «Il perché del gufo» (5 min), discutere con le domande per il gruppo (15 min), chiudere con una domanda aperta o con la riflessione sulla scheda (5 min). La guida aggiunge sei domande per il gruppo e cinque regole del dialogo (una persona alla volta, ascoltare fino in fondo, chiedere «perché?», poter cambiare idea, cercare ragioni). Dice anche, in apertura, che il Gufo Perché **non è** una comunità di ricerca secondo il metodo Philosophy for Children: è uno stimolo da cui partire, e l’insegnante conduce la discussione senza dire quale risposta è giusta. I testi stanno in `js/content.it.js`, in `about.teacherGuide` (`title`, `intro`, `steps`, `questionsTitle`, `questions`, `rulesTitle`, `rules`, `note`); `js/app.js` li mostra in `renderAbout()` subito dopo la presentazione del gioco. Con la finestra aperta, la stampa del browser riporta tutto il testo della finestra, senza tagli (regole di stampa in `css/style.css`, sotto `@media print`).

### Cosa il Gufo Perché riprende dalla P4C e cosa no

La P4C è il metodo messo a punto da Lipman e Sharp: la classe diventa una «comunità di ricerca». Si parte da una storia, gli alunni formulano le loro domande, ne scelgono una e ne discutono insieme. L’insegnante è un facilitatore, non spiega la filosofia. Lo scopo è ragionare meglio, non imparare le idee dei filosofi. Il Gufo Perché è ispirato a questo metodo, ma non è una comunità di ricerca: lo schema seguente aiuta a usarlo in modo corretto.

| Cosa il gioco riprende | Cosa non riprende |
|---|---|
| **Lo stimolo concreto.** Si parte da situazioni e dilemmi vicini alla vita dei bambini, non da definizioni astratte. | **L’agenda degli alunni.** Le 30 domande di ogni sentiero sono scritte dagli autori e si scelgono per tema. Il bambino non formula la sua domanda filosofica. |
| **La filosofia come domanda.** «Non ci sono risposte da imparare a memoria»; al centro ci sono il «perché?» e le buone ragioni. Ogni scelta riceve una spiegazione. | **La ricerca aperta.** Si sceglie tra tre opzioni: la struttura resta da quiz. La domanda è già data. |
| **Le dimensioni del pensare.** Il gioco tocca il pensiero critico (ragioni, punti di vista) e quello «curante» (empatia, rispetto, cura); i miti aggiungono un po’ di immaginazione. | **La comunità di ricerca.** Si gioca da soli su un dispositivo: nessun dialogo tra pari, nessuno costruisce sulle idee dell’altro, nessuna regola del dialogo costruita insieme. «Ascolto» ed «empatia» sono temi, non esperienze vissute. |
| **La progressione per età** (5–7, 8–10, media) e l’uso di storie (i miti), come nei materiali P4C. | **Il ruolo del facilitatore.** L’adulto ha solo una traccia breve (tempi, domande per il gruppo, regole del dialogo), non una formazione né una guida completa per condurre la discussione. Nessun romanzo con personaggi che dialogano, nessun esercizio di logica (esempi e controesempi). |
| **Il bambino al centro.** La riflessione personale finale («E tu, cosa ne pensi adesso?») e la consegna di non dover cambiare idea. Il sentiero «Insieme» e i consigli a genitori e insegnanti suggeriscono l’adulto come compagno di ricerca. | **Il pensiero che nasce dal gruppo.** «Il perché del gufo» porta l’idea di un filosofo dall’alto; in P4C i concetti nascono dalla discussione. La stella di partecipazione e il finale sono un piccolo premio estraneo alla P4C. La riflessione resta privata e non c’è autovalutazione del percorso. |

**In una frase.** Il Gufo Perché riprende dalla P4C lo spirito — partire dai casi concreti, allenare il perché e le ragioni, far pensare il bambino per sé — ma non la sua pratica centrale, la comunità di ricerca. Per la scuola conviene presentarlo come «stimolo ispirato alla P4C», da usare in classe con l’insegnante che apre il dialogo, non come «metodo P4C».

## Salvare i progressi in un file

Nella pagina iniziale, sotto i sentieri e vicino a «Azzera i progressi», ci sono due pulsanti:

- **Salva i progressi in un file** scarica `gufo-perche-progressi-AAAA-MM-GG.json`. Il file contiene risposte di tutti i sentieri, riflessioni scritte, ultima fascia e ultimo tema scelti, impostazione del suono e miti già letti.
- **Carica i progressi da un file** apre la scelta del file, chiede conferma e sostituisce i progressi del dispositivo, compresi i miti già letti. Il gioco si riapre al punto salvato. Un file non valido o illeggibile viene rifiutato con un messaggio e i progressi restano come prima. Se il salvataggio nella memoria del dispositivo fallisce, il gioco ripristina i dati di prima e avvisa; se non riesce a ripristinarli, chiede di ricaricare la pagina e controllare i progressi.

«Azzera i progressi» cancella risposte e riflessioni dei quattro sentieri, ma non i miti già letti: per cancellare anche quelli bisogna svuotare i dati del sito dal browser. Il file salvato, invece, contiene anche i miti già letti.

Il file si crea e si legge solo nel browser del dispositivo: il gioco non lo invia a nessuno. Contiene le riflessioni scritte, quindi va conservato come un appunto personale. Il formato è JSON, con `app: "il-gufo-perche"`, `kind: "progressi"`, `format: 1`, `exportedAt`, `progress` e `myths`. La logica sta in `js/progress-file.js`.

## Struttura del progetto

```
index.html                    pagina unica del gioco (con interruttore IT/EN)
css/style.css                 stile
js/content.js                 registro della lingua (it di default, en disponibile) e delle tre fasce d’età
js/content.it.js              interfaccia, informativa e descrizione dei percorsi (italiano)
js/content.it.5-7.js          30 domande per 5–7 anni
js/content.it.8-10.js         30 domande per 8–10 anni
js/content.it.media.js        30 domande per la scuola media
js/content.it.famiglia.js     10 domande del sentiero Famiglia
js/content.it.miti.js         12 miti della filosofia (racconto, idea, perché, domanda)
js/content.en.js              interfaccia, informativa e descrizione dei percorsi (inglese)
js/content.en.5-7.js          30 domande per 5–7 anni (inglese)
js/content.en.8-10.js         30 domande per 8–10 anni (inglese)
js/content.en.media.js        30 domande per la scuola media (inglese)
js/content.en.famiglia.js     10 domande del sentiero Famiglia (inglese)
js/content.en.miti.js         12 miti della filosofia (inglese)
js/app.js                     logica del gioco, temi, suoni, PWA, mappa dei filosofi e link Wikipedia (it/en)
js/progress-file.js           salvataggio e caricamento dei progressi su file
miti.html                     sezione «I miti della filosofia» (ha script inglesi e interruttore lingua)
js/miti.js                    costruisce la sezione dei miti e ricorda i miti letti (con mappa filosofi it/en)
scheda.html                   scheda didattica stampabile (una per sentiero, più i miti; ha script inglesi)
js/scheda.js                  costruisce la scheda didattica da stampare (con mappa filosofi it/en)
manifest.webmanifest          manifest PWA
sw.js                         service worker (funzionamento offline)
icons/                        icone dell’app
.github/workflows/pages.yml   pubblicazione automatica su GitHub Pages
licenza.html                  licenze del progetto (CC BY-NC-SA 4.0 per i contenuti, MIT per il codice)
privacy.html                  nota sui dati e sulla privacy (nessun dato personale, nessun cookie, statistiche con GoatCounter)
LICENSE.md                    testo delle licenze in formato Markdown (copia per il repository)
PRIVACY.md                    nota privacy in formato Markdown (copia per il repository)
check-content.js              controllo automatico: contenuto italiano/inglese, mappe filosofi, chiavi UI, domande generiche finali
```

Non ci sono dipendenze né passaggi di build: è un sito statico puro.

## Schede didattiche stampabili

Per ogni sentiero c’è una scheda pronta da stampare che segue il metodo del gioco:

- la situazione, la domanda e le tre possibilità (tutte sostenibili), mescolate a ogni apertura come nel gioco;
- per ogni possibilità il **commento neutro del gufo**: spiega un punto di vista e non dà verdetti, e nessuna scelta viene bocciata;
- **«Il perché del gufo»** con la domanda del perché e l’idea del filosofo;
- un riquadro **«La mia riflessione»** con la domanda di riflessione della fascia e tre righe per scrivere il proprio pensiero.

Si apre dalla finestra «Per genitori e insegnanti» oppure da `scheda.html` (per esempio `scheda.html?band=8-10`, `scheda.html?band=famiglia`). C’è anche la scheda dei miti in `scheda.html?band=miti`: ogni mito ha il riquadro «La mia riflessione» con la domanda aperta e tre righe per scrivere. La pagina ha il pulsante «Stampa questa scheda» e uno stile di stampa dedicato.

## I miti della filosofia

La pagina `miti.html` raccoglie dodici miti antichi: Pandora, il labirinto e il filo di Arianna, Icaro e Dedalo, Prometeo, Narciso, il carro alato, il mito della caverna, l’anello di Gige, la nave di Teseo, Cassandra, il mito di Er e Sisifo. Er e Sisifo sono consigliati per la scuola media. Ogni mito ha un racconto, l’idea in una riga, «Il perché del gufo» e una domanda aperta, con il tema e la fascia d’età consigliata. Si apre dalla home o dalla finestra «Per genitori e insegnanti». Nel browser si può segnare ogni mito come letto; la scheda stampabile è in `scheda.html?band=miti`.

I miti stanno in `js/content.it.miti.js` (italiano) e `js/content.en.miti.js` (inglese): ogni voce ha `id`, `icon`, `theme`, `band` (fascia consigliata), `source`, `title`, `story`, `idea`, `why` (`{ q, a }`) e `question`.

## Modificare le domande

Le domande stanno nei file `js/content.it.<fascia>.js` e `js/content.en.<fascia>.js`. Ogni domanda ha:

- `id` (unico nella fascia), `icon`, `theme`, `title`, `situation`, `question`;
- `why`: `{ q, a }`, la domanda del perché e la sua spiegazione: la domanda è aperta e non contiene già la risposta; la spiegazione non chiude la questione;
- `options`: tre voci con `text` e `feedback` (senza campo `stars`).

Regole per i testi:

- Ogni `feedback` resta neutro: spiega un punto di vista, fa notare una conseguenza o apra una domanda. Non mettere lodi, rimproveri, verdetti né «giusto»/«sbagliato», e non bocciare una scelta.
- In ogni dilemma almeno due possibilità devono essere davvero difendibili: niente opzioni scritte per essere scartate subito.
- «Il perché del gufo» non favorisce una risposta: la domanda del perché resta aperta e la spiegazione presenta più di una lettura, senza verdetto. Se un’idea è condivisa da molti, dillo e aggiungi che altri la pensano diversamente.
- Ogni filosofo citato in `why.a` o in un `feedback` deve contribuire al ragionamento con la sua idea: se il nome si può togliere senza cambiare nulla, va tolto.
- **Ogni filosofo o pensatore citato nei testi deve avere un link a Wikipedia.** In italiano il link è `it.wikipedia.org`, in inglese `en.wikipedia.org`. I nomi sono nella mappa `PHILOSOPHERS` (it) e `PHILOSOPHERS_EN` (en) di `js/app.js` (gioco e finestra informativa), di `js/miti.js` (sezione Miti) e di `js/scheda.js` (schede stampabili). Se aggiungi un nome, aggiungilo in tutte e tre le mappe e in entrambe le lingue, e controlla che le voci su `it.wikipedia.org` e `en.wikipedia.org` esistano. Ann Margaret Sharp rimanda a `Philosophy_for_Children` perché non ha voce propria. I personaggi dei miti (Teseo, Arianna, Icaro, Dedalo, Pandora, Narciso, Cassandra, Sisifo, Gige) e i titoli delle opere non si linkano.
- Non aggiungere a un’opzione il campo `stars`: la stella segna solo che la tappa è stata fatta e la assegna il gioco. Non ci sono stelle per la riflessione né ranghi.
- Ogni fascia ha 30 domande (10 per Famiglia). Se ne aggiungi o togli, aggiorna il numero nei testi e nella scheda.
- La domanda di riflessione della fascia sta in `bands.<fascia>.reflection` in `js/content.it.js`.

Se cambi i file, aumenta `VERSION` in `sw.js` e aggiorna `ui.version` in `js/content.it.js` (è la versione mostrata nella finestra «Per genitori e insegnanti»).

## Pubblicazione online (hosting gratuito)

### GitHub Pages (in uso)

Il sito è online su **https://dipalmal.github.io/nottola/**. Il repository è pubblico e GitHub Pages è attivo con sorgente **GitHub Actions**.

Il workflow `.github/workflows/pages.yml` pubblica il sito a ogni push sul branch `main`: preleva i file, crea l’artefatto e lo mette online. Non serve altro.

Per aggiornare il gioco: modifica i file, aumenta `VERSION` in `sw.js` (per far aggiornare la cache ai browser), aggiorna `ui.version` in `js/content.it.js` (versione mostrata nelle informazioni) e fai push su `main`. Poi controlla il workflow in **Actions** e la nuova versione su <https://dipalmal.github.io/nottola/>.

Se GitHub Pages risulta disattivato: **Settings → Pages → Build and deployment → Source = GitHub Actions**, poi rilancia il workflow.

### Alternativa: Cloudflare Pages

Offre traffico statico sul piano gratuito, HTTPS e dominio personalizzato.

1. Crea un account su Cloudflare e vai in **Workers & Pages → Create → Pages → Connect to Git**.
2. Scegli il repository `dipalmal/nottola`.
3. Impostazioni di build: *Framework preset* = **None**, *Build command* = vuoto, *Build output directory* = `/`.
4. Fai clic su **Save and Deploy**.

## Privacy

Il gioco **non raccoglie dati personali e non usa cookie**: niente account, niente pubblicità, niente profilazione. Per contare le visite usa **GoatCounter**, che salva solo conteggi aggregati senza cookie né identificativi. Stelle, tappe, risposte e riflessioni restano solo nel browser del dispositivo (`localStorage`, voci `gufo-perche-v2` e `gufo-perche-miti-v1`). «Azzera i progressi» cancella risposte e riflessioni dei quattro sentieri (`gufo-perche-v2`) ma non i miti già letti (`gufo-perche-miti-v1`), che si cancellano svuotando i dati del sito dal browser. Le riflessioni sono testi liberi scritti da chi gioca: restano sul dispositivo, non vengono inviate a nessuno e finiscono nel file JSON solo se si sceglie di salvarlo. I progressi si possono anche esportare in un file JSON dalla pagina iniziale: il file nasce sul dispositivo, contiene le riflessioni scritte e resta dove lo salvi tu; il caricamento legge il file in locale senza inviarlo a nessuno. Dove sono i dati e come cancellarli è spiegato in [`privacy.html`](privacy.html).

La nota completa è in [`privacy.html`](privacy.html) (e in [`PRIVACY.md`](PRIVACY.md)).

## Licenza

Progetto educativo gratuito, senza pubblicità e senza scopo di lucro. I testi delle domande, delle spiegazioni e dei «perché del gufo» sono originali. Le idee dei filosofi sono raccontate con parole adatte all’età.

Il progetto usa due licenze, secondo il tipo di materiale:

- **Contenuti e immagini** — Creative Commons Attribuzione - Non commerciale - Condividi allo stesso modo 4.0 Internazionale (**CC BY-NC-SA 4.0**): <https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it>. Si possono copiare e adattare per scuola, casa e divulgazione, citando l’autore, senza uso commerciale e con la stessa licenza per le opere derivate.
- **Codice sorgente** — licenza **MIT** (permissiva, standard per il software libero).

I nomi dei filosofi aprono voci di Wikipedia in italiano e in inglese: quei testi restano degli autori di Wikipedia e sono sotto licenza CC BY-SA 4.0.

Il testo completo delle licenze è in [`licenza.html`](licenza.html) (e in [`LICENSE.md`](LICENSE.md)).
