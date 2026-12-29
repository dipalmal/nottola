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

Le stelle e le tappe fatte si salvano **solo nel browser del dispositivo** (memoria locale del browser, `localStorage`), per farti ritrovare i progressi quando torni. Questi dati:

- non escono dal dispositivo e non arrivano a nessuno;
- si possono cancellare con «Azzera i progressi» nel gioco, oppure cancellando i dati del sito dal browser.

Anche il funzionamento senza internet salva nel browser una copia dei file del gioco (cache del service worker). Anche questa copia resta sul dispositivo.

## Link a Wikipedia

I nomi dei filosofi aprono le voci di Wikipedia in italiano. Il collegamento parte solo se tocchi il link: in quel momento vale l’informativa privacy di Wikipedia. Finché non tocchi un link, nessun dato va a Wikipedia.

## Sito di pubblicazione

Il gioco è pubblicato con GitHub Pages. Come ogni sito web, GitHub può registrare dati tecnici delle richieste (per esempio l’indirizzo IP e il tipo di browser) per il funzionamento e la sicurezza del servizio. Non abbiamo accesso alle statistiche di GitHub: le uniche statistiche di visita che vediamo sono i conteggi aggregati di GoatCounter.

## Contatti

Per domande sulla privacy puoi scrivere all’autore aprendo una segnalazione sul repository GitHub del progetto: <https://github.com/dipalmal/nottola>.

Ultimo aggiornamento: 29 dicembre 2026.
