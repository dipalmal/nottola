# Gufo Perché

Gioco online educativo di **filosofia ed etica** per i bambini della scuola primaria (6–10 anni).
Multilingua (italiano, English, Español, Français) e installabile come **PWA** (app sul telefono, sul tablet o sul computer). Funziona anche senza internet.

Il nome nasce da **Atena**, dea greca della sapienza, e dalla **civetta di Minerva** di Hegel, simbolo del pensiero che spicca il volo.

## Come si gioca

Il bambino percorre un sentiero di 10 tappe: amicizia, verità, giustizia, regole, coraggio, diversità, natura, promesse, conoscenza, felicità.
A ogni tappa legge un piccolo dilemma, sceglie tra tre possibilità e riceve una spiegazione che apre una nuova domanda. Poi il gufo aggiunge **«Il perché del gufo»**: la filosofia spiegata a partire da un perché, con un’idea dei grandi filosofi raccontata con parole semplici. Nella sezione «Per genitori e insegnanti» ci sono tre perché dedicati a filosofia, etica e morale. Non esistono risposte da imparare a memoria: si guadagnano stelle (1 o 2) per ogni riflessione. I progressi restano solo sul dispositivo (localStorage), senza account e senza raccolta dati.

## Struttura del progetto

```
index.html              pagina unica del gioco
css/style.css           stile
js/content.js           registro delle lingue
js/content.<xx>.js      testi e dilemmi per ogni lingua (it, en, es, fr)
js/app.js               logica del gioco, suoni, PWA
manifest.webmanifest    manifest PWA
sw.js                   service worker (funzionamento offline)
icons/                  icone dell'app
.github/workflows/pages.yml   pubblicazione automatica su GitHub Pages
```

Non ci sono dipendenze né passaggi di build: è un sito statico puro.

## Aggiungere una lingua

1. Copia `js/content.it.js` in `js/content.xx.js` e traduci testi e dilemmi.
2. Aggiungi `"xx"` in `window.GUFO_LANGS` dentro `js/content.js`.
3. Aggiungi lo script in `index.html`, il pulsante in `#langSwitch`, il file in `APP_SHELL` dentro `sw.js` e la voce `"xx"` in `js/app.js` (`detectLang` usa i primi due caratteri della lingua del browser).
4. Aumenta `VERSION` in `sw.js`.

## Pubblicare online (hosting gratuito)

### Consigliato: Cloudflare Pages

Offre traffico statico illimitato sul piano gratuito, HTTPS e dominio personalizzato, senza carte di credito.

1. Crea un account su Cloudflare e vai in **Workers & Pages → Create → Pages → Connect to Git**.
2. Scegli il repository `dipalmal/nottola`.
3. Impostazioni di build: *Framework preset* = **None**, *Build command* = vuoto, *Build output directory* = `/`.
4. Fai clic su **Save and Deploy**. Il gioco sarà online su `https://nottola.pages.dev` (o il nome che scegli).
5. Aggiungi il tuo dominio in **Custom domains** se vuoi un indirizzo tuo.

### Alternativa: GitHub Pages

Il repository include il workflow `.github/workflows/pages.yml`. Per attivarlo:

1. Vai in **Settings → Pages**.
2. In *Build and deployment → Source* scegli **GitHub Actions**.
3. Fai un push sul branch `main`: il sito sarà pubblicato su `https://dipalmal.github.io/nottola/`.

### Altre alternative gratuite

- **Netlify** (piano Free): deploy da Git, HTTPS e dominio personalizzato.
- **Vercel** (piano Hobby): solo per progetti personali e non commerciali.

## Licenza

Progetto educativo per bambini. I testi dei dilemmi sono originali.
