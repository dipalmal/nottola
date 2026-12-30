/* Gufo Perché — italiano, fascia 5–7 anni: 30 domande semplici e vicine alla vita di ogni giorno. */
(function () {
  var L = window.GUFO_I18N.it;
  L.bands["5-7"].cards = [
    {
      id: "gioco", icon: "🧸", theme: "Condividere", title: "Il camioncino",
      situation: "Stai giocando con il tuo camioncino. Un bambino si avvicina e dice: «Posso giocare anch’io?»",
      question: "Si può giocare insieme con un solo giocattolo?",
      why: { q: "Perché condividere fa stare bene in due?", a: "Perché un gioco condiviso si moltiplica: la gioia non si divide, cresce. Aristotele diceva che l’amico è «un altro noi stessi»: non significa essere identici, ma riconoscere nell’altro una parte di sé. Per questo l’amicizia è, per lui, uno dei beni più importanti della vita buona." },
      options: [
        { text: "Sì, giochiamo insieme.", stars: 2, feedback: "Bravissimo! Così il gioco è più bello: si sta bene in due e nessuno resta con le mani vuote." },
        { text: "No, è mio: gioco solo io e non voglio prestarlo.", stars: 1, feedback: "Chi gioca sempre da solo si diverte... ma si stanca presto. Prova a immaginare come si sente il bambino che resta lì." },
        { text: "Ti presto il camioncino per un po’, poi me lo ridai.", stars: 2, feedback: "Prestare è un bel gesto! La prossima volta provate a giocare insieme: il camion ha bisogno di due autisti." }
      ]
    }
  ];
})();
