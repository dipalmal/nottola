# Nota sui dati e sulla privacy

**Il Gufo Perché** è un gioco educativo per bambini e ragazzi. Non raccoglie dati personali e non usa cookie. Per sapere quante visite ricevono le pagine usa **GoatCounter**, un servizio di statistiche che conta le visite in forma aggregata, senza cookie e senza tracciare le persone.

## In breve

- **Nessun dato personale**: non chiediamo nome, email, età, posizione o altri dati. Non ci sono account né accesso.
- **Nessun cookie**: il gioco non usa cookie. Nemmeno GoatCounter ne usa sul sito.
- **Nessuna pubblicità e nessuna profilazione**: non ci sono annunci e non costruiamo profili delle persone.
- **Statistiche di visita con GoatCounter**: per contare le visite il sito carica un piccolo script di GoatCounter. I conteggi sono aggregati e non permettono di identificare chi visita il sito. I dettagli sono più sotto.
- **Altri servizi esterni**: a parte GoatCounter, il gioco non carica font, immagini o script di altri fornitori. L’unico altro collegamento esterno è Wikipedia, e parte solo se tocchi il nome di un filosofo.

## Statistiche di visita (GoatCounter)

Quando c’è internet, la pagina carica lo script `https://gc.zgo.at/count.js` e invia il conteggio della visita a `ilgufoperche.goatcounter.com`. Senza internet il gioco funziona lo stesso e nessun conteggio parte.

- GoatCounter **non usa cookie** e non salva nulla nel browser (né `localStorage` né cache).
- GoatCounter **non salva l’indirizzo IP** né il browser completo (intestazione `User-Agent`). Li usa solo in memoria, per non contare più volte la stessa visita entro 8 ore, e poi li dimentica.
- GoatCounter salva **solo dati aggregati**: pagina, giorno o ora, tipo di browser e di sistema, Paese, lingua, larghezza dello schermo e sito di provenienza. Questi dati non si possono collegare tra loro e non permettono di risalire a una persona.
- Nella nostra configurazione non è attiva la raccolta delle singole visualizzazioni.
- I dati sono su server di Hetzner Online GmbH (Finlandia e Germania), per conto di Martin Tournoij (Irlanda). Per i dettagli vedi l’informativa privacy di GoatCounter: <https://goatcounter.com/privacy>.
- Se blocchi lo script con un’estensione del browser, il gioco funziona comunque.

## Cosa resta sul dispositivo

Le stelle, le tappe fatte e le riflessioni scritte si salvano **solo nel browser del dispositivo** (memoria locale del browser, `localStorage`), per farti ritrovare i progressi quando torni. Il gioco usa due voci:

- `gufo-perche-v2` — lingua, suono, fascia d’età, tema scelto, risposte date, stelle, tappe e riflessioni scritte;
- `gufo-perche-miti-v1` — quali miti della filosofia sono già stati letti.

**Riflessioni scritte.** Le riflessioni sono testi liberi che scegli tu di scrivere: possono contenere dati personali. Restano solo nella memoria locale del dispositivo, non vengono inviate a nessuno e non compaiono nelle statistiche. Finiscono nel file JSON solo se scegli di salvare i progressi. Si cancellano con «Azzera i progressi» (che azzera risposte e riflessioni dei sentieri), con il pulsante «Rigioca» del singolo sentiero oppure svuotando i dati del sito dal browser.

Queste voci non sono file separati e non stanno nella cache: sono chiavi dentro il database della memoria locale del browser. Per vederle, per esempio in Chrome o Edge, apri gli strumenti per sviluppatori (F12) → **Applicazione** → **Local Storage** → `dipalmal.github.io/nottola`. Questi dati:

- non escono dal dispositivo e non arrivano a nessuno;
- si possono cancellare con «Azzera i progressi» nel gioco: cancella `gufo-perche-v2`, cioè risposte e riflessioni dei quattro sentieri, ma **non** `gufo-perche-miti-v1` (i miti già letti). Per cancellare anche i miti già letti bisogna svuotare i dati del sito dal browser, che cancella entrambe le voci.

Per svuotare i dati del sito dal browser:

- **Chrome / Edge su computer**: apri il sito, fai clic sull’icona a sinistra dell’indirizzo (lucchetto o «Controlli sito») → **Dati dei siti** → **Elimina dati**. Oppure Impostazioni → Privacy e sicurezza → Dati dei siti → cerca `dipalmal.github.io` → Elimina.
- **Firefox**: icona del lucchetto nella barra dell’indirizzo → **Cancella dati del sito** (oppure Impostazioni → Privacy e sicurezza → Gestisci dati → cerca il sito → Rimuovi).
- **Safari su Mac**: menu Safari → Impostazioni → Privacy → Gestisci dati sito web → seleziona il sito → Rimuovi.
- **Chrome su Android**: tocca l’icona accanto all’indirizzo → **Info sito** → **Elimina dati**.
- **Safari su iPhone**: Impostazioni → Safari → Avanzate → Dati siti web → cerca il sito → Elimina.

Svuotare i dati del sito cancella anche la copia dei file del gioco per l’uso senza internet (cache del service worker). Svuotare solo la cache del browser, invece, non cancella i progressi.

## Salvataggio dei progressi su file

Nella pagina iniziale, vicino a «Azzera i progressi», si possono salvare i progressi in un file JSON («Salva i progressi in un file»). Il file viene creato dal browser sul dispositivo e contiene risposte, stelle, riflessioni scritte, fascia e tema scelti, impostazione del suono e miti già letti. Non viene inviato a nessuno: resta dove lo salvi tu. Con «Carica i progressi da un file» il browser legge il file in locale e scrive i dati nella memoria locale del dispositivo, dopo una richiesta di conferma: sostituisce sia i progressi dei sentieri sia i miti già letti. Un file non valido o illeggibile viene rifiutato e i progressi presenti non cambiano. Se il salvataggio nella memoria del dispositivo fallisce, il gioco ripristina i dati di prima e avvisa; se non riesce a ripristinarli, chiede di ricaricare la pagina e controllare i progressi. Cancellare il file dai tuoi documenti non cancella i progressi nel browser, e viceversa.

## Uso senza internet

Il funzionamento senza internet salva nel browser una copia dei file del gioco (cache del service worker). Anche questa copia resta sul dispositivo e si cancella svuotando i dati del sito dal browser.

## Link a Wikipedia

I nomi dei filosofi aprono le voci di Wikipedia in italiano. Il collegamento parte solo se tocchi il link: in quel momento vale l’informativa privacy di Wikipedia. Finché non tocchi un link, nessun dato va a Wikipedia.

## Sito di pubblicazione

Il gioco è pubblicato con GitHub Pages. Come ogni sito web, GitHub può registrare dati tecnici delle richieste (per esempio l’indirizzo IP e il tipo di browser) per il funzionamento e la sicurezza del servizio. Non abbiamo accesso alle statistiche di GitHub: le uniche statistiche di visita che vediamo sono i conteggi aggregati di GoatCounter.

## Contatti

Per domande sulla privacy puoi scrivere all’autore aprendo una segnalazione sul repository GitHub del progetto: <https://github.com/dipalmal/nottola>.

Ultimo aggiornamento: 1 gennaio 2027.
