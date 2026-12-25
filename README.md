# Gufo Perché

Gioco online educativo di **filosofia ed etica** per la scuola. Tre sentieri per fasce d’età — **5–7 anni**, **8–10 anni** e **scuola media** — con **30 domande ciascuno** (90 in tutto). Ogni domanda ha tre possibilità, una spiegazione e «Il perché del gufo». Installabile come **PWA** (app sul telefono, sul tablet o sul computer) e funziona anche senza internet. Lingua: italiano.

Il nome nasce da **Atena**, dea greca della sapienza, e dalla **civetta di Minerva** di Hegel, simbolo del pensiero che spicca il volo.

## Come si gioca

Il giocatore sceglie il sentiero adatto alla sua età e percorre 30 tappe. Il tono, i dilemmi e le spiegazioni cambiano con l’età:

- **5–7 anni — «Primi perché»**: condividere, dire la verità, chiedere scusa, aspettare il proprio turno, avere coraggio, aiutare, prendersi cura. Frasi brevi e situazioni quotidiane.
- **8–10 anni — «Piccoli filosofi»**: amicizia, verità, giustizia, regole, coraggio, diversità, natura, promesse, conoscenza, felicità, privacy, errore, inclusione, sogni.
- **Scuola media — «Giovani pensatori»**: identità, social media, fake news, intelligenza artificiale, cyberbullismo, libertà, disobbedienza civile, punizione, guerra e pace, ambiente, diritti animali, felicità, potere, fede, dilemma del carrello, futuro.

A ogni tappa si legge una situazione, si sceglie tra tre possibilità e si riceve una spiegazione che apre una nuova domanda. Poi il gufo aggiunge **«Il perché del gufo»**: la filosofia spiegata a partire da un perché, con un’idea dei grandi filosofi raccontata con parole adatte all’età. Nella finestra «Per genitori e insegnanti» ci sono tre perché dedicati a filosofia, etica e morale. Non esistono risposte da imparare a memoria: si guadagnano stelle (1 o 2) per ogni riflessione. I progressi restano solo sul dispositivo (localStorage), senza account e senza raccolta dati.

## Struttura del progetto

```
index.html                    pagina unica del gioco
css/style.css                 stile
js/content.js                 registro della lingua e delle tre fasce d’età
js/content.it.js              interfaccia, informativa, ranghi e descrizione dei percorsi
js/content.it.5-7.js          30 domande per 5–7 anni
js/content.it.8-10.js         30 domande per 8–10 anni
js/content.it.media.js        30 domande per la scuola media
js/app.js                     logica del gioco, suoni, PWA
manifest.webmanifest          manifest PWA
sw.js                         service worker (funzionamento offline)
icons/                        icone dell’app
.github/workflows/pages.yml   pubblicazione automatica su GitHub Pages
```

Non ci sono dipendenze né passaggi di build: è un sito statico puro.

## Modificare le domande

Le domande stanno nei file `js/content.it.<fascia>.js`. Ogni domanda ha:

- `id` (unico nella fascia), `icon`, `theme`, `title`, `situation`, `question`;
- `why`: `{ q, a }`, la domanda del perché e la sua spiegazione (deve iniziare con «Perché»);
- `options`: tre voci con `text`, `stars` (1 o 2) e `feedback`.

Se cambi i file, aumenta `VERSION` in `sw.js`.

## Pubblicare online (hosting gratuito)

### Consigliato: Cloudflare Pages

Offre traffico statico illimitato sul piano gratuito, HTTPS e dominio personalizzato, senza carta di credito.

1. Crea un account su Cloudflare e vai in **Workers & Pages → Create → Pages → Connect to Git**.
2. Scegli il repository `dipalmal/nottola`.
3. Impostazioni di build: *Framework preset* = **None**, *Build command* = vuoto, *Build output directory* = `/`.
4. Fai clic su **Save and Deploy**. Il gioco sarà online su `https://nottola.pages.dev` (o il nome che scegli).

### Alternativa: GitHub Pages

Il repository include il workflow `.github/workflows/pages.yml`. Per attivarlo: **Settings → Pages → Source = GitHub Actions**, poi push sul branch `main`.

## Licenza

Progetto educativo per bambini e ragazzi. I testi dei dilemmi sono originali.
