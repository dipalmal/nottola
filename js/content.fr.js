/* Gufo Perché — contenus en français. */
window.GUFO_I18N = window.GUFO_I18N || {};
window.GUFO_I18N.fr = {
  ui: {
    skip: "Aller au jeu",
    tagline: "Ici grandissent les petits philosophes",
    installTitle: "Installer le jeu",
    install: "Installer",
    soundTitle: "Son",
    soundOn: "Son activé",
    soundOff: "Son désactivé",
    aboutTitle: "Pour les parents et les enseignants",
    whyLabel: "Le pourquoi du hibou",
    eyebrow: "Philosophie et éthique pour l’école primaire",
    heroTitle: "Bonjour, je suis Hibou Pourquoi !",
    heroText: "Je t’accompagne sur un sentier de questions. Il n’y a pas de réponses à apprendre par cœur : on gagne quand on pense bien !",
    statStars: "étoiles",
    statDone: "étapes faites",
    start: "Commencer le sentier",
    continue: "Continuer le sentier",
    restart: "Recommencer",
    homeHint: "De 6 à 10 ans · Fonctionne sans internet · S’installe comme une app",
    map: "Carte",
    next: "Suivant",
    finish: "Voir la fin",
    finaleEyebrow: "Sentier terminé",
    finaleTitle: "Quel philosophe tu es devenu !",
    replay: "Rejouer",
    toMap: "Retour à la carte",
    footer: "Inspiré d’Athéna, déesse de la sagesse, et de la chouette de Minerve de Hegel.",
    bestChoice: "Pensée profonde !",
    goodChoice: "Bonne pensée !",
    confirmReset: "Tu veux vraiment recommencer ? Les étoiles seront remises à zéro.",
    resetDone: "Sentier remis à zéro. On repart !",
    installed: "Hibou Pourquoi est installé ! Tu le trouveras avec tes applis.",
    installHint: "Pour l’installer, utilise le menu du navigateur : « Installer l’application » ou « Ajouter à l’écran d’accueil ».",
    offlineReady: "Prêt ! Le jeu fonctionne aussi sans internet."
  },
  about: {
    p1: "Hibou Pourquoi est un jeu éducatif de philosophie et d’éthique pour les enfants de l’école primaire (6–10 ans). Dix étapes amènent l’enfant à réfléchir sur l’amitié, la vérité, la justice, les règles, le courage, la différence, la nature, les promesses, le savoir et le bonheur.",
    p2: "Il n’y a pas de réponses à apprendre par cœur. À chaque étape, l’enfant choisit entre plusieurs possibilités et reçoit une explication qui ouvre une nouvelle question. Puis le hibou ajoute « Le pourquoi du hibou » : la philosophie expliquée à partir d’une question. Il entraîne ainsi l’écoute, l’empathie et la pensée critique.",
    whysTitle: "Philosophie, éthique, morale : trois pourquoi",
    whys: [
      { q: "Pourquoi la philosophie ?", a: "Parce que tout le monde, les enfants aussi, se pose de grandes questions : pourquoi on naît, pourquoi on meurt, qu’est-ce qui est juste. La philosophie est l’art de ne pas faire taire ces questions et de chercher de bonnes raisons. Elle naît de l’étonnement, comme le disait Platon." },
      { q: "Pourquoi l’éthique ?", a: "Parce que nous vivons avec d’autres personnes. L’éthique est la réflexion sur comment bien vivre ensemble : elle demande « pourquoi est-ce juste de faire cela ? » et cherche des réponses qui valent pour tous. Ce n’est pas une liste de bonnes manières : c’est une question." },
      { q: "Pourquoi la morale ?", a: "Parce que chacun entend en soi une voix qui dit « ça se fait » ou « ça ne se fait pas ». La morale, ce sont à la fois les règles qu’une communauté se donne et la façon dont nous les vivons. La philosophie nous apprend à nous demander pourquoi ces règles existent et si elles sont vraiment justes." }
    ],
    p3: "Le jeu ne collecte aucune donnée, ne contient pas de publicité et fonctionne sans internet. La progression reste sur l’appareil. On peut l’installer comme une app sur le téléphone, la tablette ou l’ordinateur.",
    tips: [
      "Jouez ensemble : demandez à l’enfant « pourquoi ? » avant de choisir.",
      "Il n’y a pas de mauvaise réponse : chaque choix reçoit une explication.",
      "Reprenez les dilemmes à l’école ou au dîner pour s’exercer à dialoguer."
    ],
    credit: "Le nom vient d’Athéna, déesse grecque de la sagesse, et de la chouette de Minerve de Hegel, symbole de la pensée qui prend son envol. Inspiré de la Philosophie pour les enfants de Matthew Lipman."
  },
  ranks: [
    { min: 0, name: "Hibou curieux", text: "Tu as commencé le sentier des pourquoi. Chaque question est un pas en avant : continue d’explorer !", quote: "« La philosophie commence par l’étonnement. » — Platon" },
    { min: 0.4, name: "Hibou penseur", text: "Tu apprends que penser, c’est un peu comme marcher : un pas à la fois, calmement.", quote: "« Je sais que je ne sais rien. » — Socrate" },
    { min: 0.7, name: "Hibou sage", text: "Tes réponses montrent que tu penses aux conséquences et aux autres. Bravo !", quote: "« Je pense, donc je suis. » — Descartes" },
    { min: 0.9, name: "Grand philosophe", text: "Tu as écouté, réfléchi et choisi avec ton cœur et ta tête. Le sentier est à toi : maintenant, construis-en d’autres !", quote: "« La chouette de Minerve prend son vol quand le soir tombe. » — Hegel" }
  ],
  cards: [
    {
      id: "segreto", icon: "🤝", theme: "Amitié", title: "Le secret de l’amie",
      situation: "Giulia te confie un secret. Puis elle te dit : « Promets-moi de ne le dire à personne. » Le lendemain, une autre copine te demande si ce qu’elle a entendu sur Giulia est vrai.",
      question: "Une promesse vaut-elle plus qu’une curiosité ?",
      why: { q: "Pourquoi une promesse est-elle comme un pont ?", a: "Parce qu’un pont relie deux rives qui, sans lui, restent séparées. La confiance fonctionne ainsi : je te confie une chose importante et tu me dis « je te fais confiance ». Si le pont tombe, on reste loin l’un de l’autre. C’est pourquoi la loyauté est l’une des premières formes de justice." },
      options: [
        { text: "Je ne réponds pas et je change de sujet. Une promesse faite à une amie est un trésor : si tu le perds, elle ne te fait plus confiance.", stars: 2, feedback: "Tu as protégé la confiance de Giulia. La loyauté est l’une des premières formes de justice : je te fais confiance, tu me fais confiance." },
        { text: "Je raconte tout : ce n’est peut-être pas un secret si important.", stars: 1, feedback: "La curiosité est une belle qualité ! Mais demande-toi : si tu étais à la place de Giulia, comment te sentirais-tu ? Parfois, penser à la place de l’autre aide à choisir." },
        { text: "Je réponds : « Je ne peux pas parler de Giulia. Si tu veux, je te raconte un truc sur moi. »", stars: 2, feedback: "Excellente idée ! Tu protèges le secret sans laisser l’autre copine les mains vides. Ça s’appelle la loyauté." }
      ]
    },
    {
      id: "vaso", icon: "🔍", theme: "Vérité", title: "Le vase cassé",
      situation: "Tu joues au ballon dans le salon. Le ballon touche le vase préféré de mamie et le vase tombe. Personne ne t’a vu. Maman demande : « Qui a cassé le vase ? »",
      question: "Dire la vérité est-il toujours le meilleur choix ?",
      why: { q: "Pourquoi la vérité tient-elle debout toute seule ?", a: "Parce que la vérité est une, alors qu’un mensonge a besoin d’autres mensonges pour tenir debout. Socrate disait que celui qui ment s’éloigne des autres et aussi de lui-même. Dire la vérité, même quand c’est difficile, nous garde proches." },
      options: [
        { text: "Je dis : « C’est moi, désolé. »", stars: 2, feedback: "Dire la vérité est difficile, et c’est justement pour cela que c’est courageux. Celui qui est sincère peut être pardonné plus facilement." },
        { text: "Je dis que c’est le chat.", stars: 1, feedback: "Un peu comme Pinocchio ! Mais les mensonges pèsent lourd et, quand on les découvre, on perd la confiance. Imagine comment tu te sentiras après." },
        { text: "Je ne réponds pas et je vais dans ma chambre.", stars: 1, feedback: "Le silence est confortable, mais le problème reste là. Parfois une phrase difficile dite calmement règle plus de choses que cent excuses." }
      ]
    },
    {
      id: "torta", icon: "⚖️", theme: "Justice", title: "La dernière part de gâteau",
      situation: "Au goûter, il n’y a qu’une seule part de gâteau et vous êtes trois. Tout le monde en veut. Il n’y a aucune règle.",
      question: "Comment décider de façon juste ?",
      why: { q: "Pourquoi la justice est-elle « donner à chacun sa part » ?", a: "Parce que nous vivons avec d’autres personnes, et chacune a les mêmes droits. Platon imaginait la justice comme une harmonie : chaque partie à sa place, personne qui prend tout. Si une seule personne prend le gâteau, les autres restent sans rien et l’harmonie se casse." },
      options: [
        { text: "Je propose de la couper en trois parts égales.", stars: 2, feedback: "Couper en parts égales est une idée ancienne et sage. Ça s’appelle la justice : donner à chacun sa part." },
        { text: "Je la prends : je suis arrivé le premier.", stars: 1, feedback: "« Je suis arrivé le premier, c’est à moi » est une règle… mais est-elle juste pour tout le monde ? Celui qui reste sans gâteau, que pense-t-il de toi ?" },
        { text: "Je propose : l’un de nous coupe, mais choisit en dernier.", stars: 2, feedback: "Génial ! Si celui qui coupe choisit en dernier, il fera les parts les plus égales possible. C’est une astuce de justice qui existe vraiment." }
      ]
    },
    {
      id: "regole", icon: "📜", theme: "Règles", title: "La règle que je ne comprends pas",
      situation: "À l’école, il y a une règle : « On ne court pas dans le couloir. » Mais aujourd’hui tu as très envie de courir, et le couloir est vide.",
      question: "Pourquoi suivre une règle même quand personne ne regarde ?",
      why: { q: "Pourquoi une règle compte-t-elle même quand personne ne regarde ?", a: "Parce qu’une règle juste n’est pas pour celui qui contrôle : elle est pour ceux qui vivent dedans. Si tu la respectes seulement quand la maîtresse est là, la règle devient une peur. Si tu en comprends le sens, elle devient ton propre choix : voilà la liberté." },
      options: [
        { text: "Je ne cours pas. La règle sert aussi à moi : si tout le monde courait, quelqu’un se ferait mal.", stars: 2, feedback: "Tu as trouvé le sens de la règle ! Leibniz disait qu’une règle juste vaut pour tous, comme une loi des mathématiques." },
        { text: "Je cours doucement, comme ça je ne fais de mal à personne.", stars: 1, feedback: "Tu cherches un compromis, malin ! Mais attention : si chacun décide seul quand enfreindre la règle, la règle n’existe plus." },
        { text: "Je ne cours pas seulement parce que la maîtresse est là.", stars: 1, feedback: "Ainsi la règle devient une peur, pas un choix. Le vrai philosophe suit la règle parce qu’il a compris à quoi elle sert." }
      ]
    },
    {
      id: "coraggio", icon: "🦁", theme: "Courage", title: "La moquerie",
      situation: "Dans la cour, deux de tes amis se moquent d’un camarade et lui donnent un vilain surnom. Ils te regardent pour voir si tu ris aussi.",
      question: "Que fait un ami courageux ?",
      why: { q: "Pourquoi dire « arrêtez » est-il un acte de courage ?", a: "Parce que le courage, ce n’est pas ne pas avoir peur : c’est faire ce qui est juste même quand on a peur. Aristote disait que le courage se tient au milieu, entre trop de peur et trop de confiance. Défendre celui dont on se moque, c’est un vrai courage." },
      options: [
        { text: "Je ne ris pas et je dis : « Arrêtez, ce n’est pas drôle ».", stars: 2, feedback: "Arrêter une moquerie est difficile, parce que tu risques de te retrouver seul. Mais c’est ainsi qu’on devient un repère pour les autres." },
        { text: "Je ris un tout petit peu, juste pour ne pas être exclu du groupe.", stars: 1, feedback: "Tu veux être accepté, et c’est normal. Mais demande-toi : est-ce plus important de rire avec eux ou de te sentir bien avec toi-même ?" },
        { text: "Je ne dis rien et je m’éloigne.", stars: 1, feedback: "S’éloigner est déjà mieux que rire. Mais ton camarade reste seul. Parfois une seule phrase gentille change la journée de quelqu’un." }
      ]
    },
    {
      id: "diversita", icon: "🌍", theme: "Différence", title: "La nouvelle camarade",
      situation: "Une nouvelle camarade arrive en classe. Elle vient de loin. Elle parle ta langue avec difficulté et mange des choses que tu ne connais pas.",
      question: "Que veut dire connaître quelqu’un ?",
      why: { q: "Pourquoi connaître quelqu’un fait-il disparaître le mot « différent » ?", a: "Parce que la peur de l’autre vient souvent de ce que nous ne connaissons pas. Quand tu demandes, goûtes et écoutes, l’inconnu devient une personne. Socrate disait « je sais que je ne sais rien » : celui qui sait qu’il ne sait pas a envie d’apprendre." },
      options: [
        { text: "Je vais vers elle, je lui demande de me faire goûter son plat et de m’apprendre un mot de sa langue.", stars: 2, feedback: "Quelle belle idée ! Connaître, c’est comme voyager sans bouger. Socrate disait : « Je sais que je ne sais rien » : celui qui sait qu’il ne sait pas a envie d’apprendre." },
        { text: "Je reste avec mes amis habituels et j’attends qu’elle vienne vers moi.", stars: 1, feedback: "Attendre n’est pas faux, mais le premier pas est le plus difficile. Et souvent, celui qui arrive a plus peur que toi." },
        { text: "Je la regarde de loin : elle est trop différente de moi.", stars: 1, feedback: "« Différente » est un mot qui n’existe que tant que tu ne connais pas. Dès que tu la connais, la différence devient une découverte." }
      ]
    },
    {
      id: "natura", icon: "🌳", theme: "Nature", title: "Le papier par terre",
      situation: "Au parc, tu trouves un papier par terre et un grand arbre avec une branche qui semble malade. Tes amis vont déjà vers les balançoires.",
      question: "À qui appartient le monde où nous vivons ?",
      why: { q: "Pourquoi le monde est-il à tous et à personne ?", a: "Parce que personne n’a construit les arbres, la mer ou le ciel : nous les avons reçus comme un cadeau. Les philosophes appellent la Terre « maison commune », parce que nous y vivons tous, y compris ceux qui viendront après nous. En prendre soin est une forme de justice." },
      options: [
        { text: "Je ramasse le papier et je préviens un adulte pour la branche malade.", stars: 2, feedback: "La planète n’a pas de propriétaire : elle est à tous et aussi un peu à toi. En prendre soin, c’est une forme de justice envers ceux qui viendront après nous." },
        { text: "Je laisse : le papier n’est pas à moi.", stars: 1, feedback: "Tu as raison, ce n’est pas toi qui l’as jeté. Mais si personne ne le ramasse, le parc est à tous et à personne. Parfois « ce n’est pas à moi » est juste une excuse pratique." },
        { text: "Je ramasse le papier, mais je ne dis rien pour la branche.", stars: 1, feedback: "Tu fais déjà beaucoup ! Mais une branche malade peut tomber : parler à un adulte te protège et protège les autres." }
      ]
    },
    {
      id: "promesse", icon: "🤞", theme: "Promesses", title: "La fête et la promesse",
      situation: "Tu as promis à Marco de jouer chez lui aujourd’hui. Puis on t’invite à la plus belle fête de l’année, à la même heure.",
      question: "Peut-on rompre une promesse ?",
      why: { q: "Pourquoi tenir une promesse est-il un pacte ?", a: "Parce qu’une promesse est une parole qui devient un lien. Je te donne ma parole et tu me donnes ta confiance : c’est un pacte. Celui qui tient sa parole construit la confiance et peut être cru." },
      options: [
        { text: "Je vais chez Marco et je lui demande de venir avec moi à la fête après.", stars: 2, feedback: "Tu tiens ta parole et tu cherches une solution pour tous. Une promesse est un pont entre toi et l’autre : si tu l’enlèves, vous restez séparés." },
        { text: "Je vais à la fête. Marco comprendra.", stars: 1, feedback: "Il comprendra peut-être, mais peut-être il se sentira peu important. Se demander « et s’il me faisait la même chose ? » est un très bon moyen de choisir." },
        { text: "Je vais à la fête seulement si je préviens Marco avant et que je lui propose un autre jour.", stars: 2, feedback: "Tu as raison : parfois on ne peut pas tout faire. Mais dire la vérité à l’avance est très différent que de disparaître." }
      ]
    },
    {
      id: "domanda", icon: "💡", theme: "Savoir", title: "La question difficile",
      situation: "La maîtresse pose une question et tu ne sais pas la réponse. Un camarade te souffle une réponse fausse, mais il a l’air sûr de lui.",
      question: "Qui est le plus sage : celui qui sait ou celui qui veut apprendre ?",
      why: { q: "Pourquoi « je ne sais pas » peut-il être une réponse sage ?", a: "Parce que reconnaître qu’on ne sait pas ouvre la porte à l’apprentissage. Socrate étonnait tout le monde en disant « je sais que je ne sais rien » : pour lui, le vrai savoir commence par une question. Celui qui fait semblant de savoir ferme cette porte." },
      options: [
        { text: "Je lève la main et je dis : « Je ne sais pas, mais j’aimerais bien le découvrir ».", stars: 2, feedback: "Merveilleux ! Socrate disait qu’il était sage seulement parce qu’il savait qu’il ne savait pas. La curiosité est le moteur du savoir." },
        { text: "Je réponds ce que mon camarade m’a dit, pour ne pas rester muet.", stars: 1, feedback: "Rester muet est parfois gênant, c’est vrai. Mais répéter une chose sans la comprendre ne te fait pas grandir. Le courage de dire « je ne sais pas » s’apprend." },
        { text: "Je ne réponds pas et j’espère que la maîtresse en choisisse un autre.", stars: 1, feedback: "Espérer que la question passe marche… une minute. Mais les questions qu’on ne pose pas restent à l’intérieur de nous." }
      ]
    },
    {
      id: "portafoglio", icon: "💛", theme: "Bonheur", title: "Le portefeuille trouvé",
      situation: "Sur le trottoir, tu trouves un portefeuille avec de l’argent et une carte d’identité. Personne ne t’a vu. Tu penses à une chose que tu voudrais t’acheter depuis longtemps.",
      question: "Les choses ont un prix, mais aussi une histoire. Laquelle compte le plus ?",
      why: { q: "Pourquoi être justes nous fait-il nous sentir bien ?", a: "Parce qu’au fond de nous, nous sentons quand nous faisons le bien. Épicure cherchait le bonheur dans les choses simples et sereines, et les philosophes appellent « conscience » la voix qui nous dit ce qui est juste. L’écouter nous fait être en paix avec nous-mêmes." },
      options: [
        { text: "Je l’apporte à un adulte ou à la police. Quelqu’un a peut-être perdu bien plus que l’argent.", stars: 2, feedback: "Tu as pensé à la personne à qui manque ce portefeuille. L’empathie, c’est-à-dire sentir ce que ressent l’autre, est le cœur de l’éthique." },
        { text: "Je garde l’argent : qui trouve, garde.", stars: 1, feedback: "C’est un vieux dicton : « qui trouve, garde ». Mais un dicton n’est pas une bonne réponse. Demande-toi qui, peut-être, pleure à cause de ce portefeuille." },
        { text: "Je le laisse là : je ne veux pas d’ennuis.", stars: 1, feedback: "Éviter les ennuis est compréhensible. Mais tu tiens une possibilité : avec un petit geste, tu peux aider quelqu’un que tu ne connais pas." }
      ]
    }
  ]
};
