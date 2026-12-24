/* Gufo Perché — English content. */
window.GUFO_I18N = window.GUFO_I18N || {};
window.GUFO_I18N.en = {
  ui: {
    skip: "Go to the game",
    tagline: "Little philosophers grow here",
    installTitle: "Install the game",
    install: "Install",
    soundTitle: "Sound",
    soundOn: "Sound on",
    soundOff: "Sound off",
    aboutTitle: "For parents and teachers",
    whyLabel: "The owl’s why",
    eyebrow: "Philosophy and ethics for primary school",
    heroTitle: "Hi, I am Why Owl!",
    heroText: "I will walk with you along a path of questions. There are no answers to learn by heart: you win when you think well!",
    statStars: "stars",
    statDone: "steps done",
    start: "Start the path",
    continue: "Continue the path",
    restart: "Start again",
    homeHint: "For ages 6 to 10 · Works without internet · Installs as an app",
    map: "Map",
    next: "Next",
    finish: "See the ending",
    finaleEyebrow: "Path completed",
    finaleTitle: "What a philosopher you have become!",
    replay: "Play again",
    toMap: "Back to the map",
    footer: "Inspired by Athena, goddess of wisdom, and by Hegel’s owl of Minerva.",
    bestChoice: "Deep thought!",
    goodChoice: "Good thought!",
    confirmReset: "Do you really want to start again? Your stars will go back to zero.",
    resetDone: "Path cleared. Here we go again!",
    installed: "Why Owl is installed! You can find it with your apps.",
    installHint: "To install it, use the browser menu: “Install app” or “Add to Home Screen”.",
    offlineReady: "Ready! The game works without internet too."
  },
  about: {
    p1: "Why Owl is an educational game about philosophy and ethics for primary school children (ages 6–10). Ten steps guide the child to reason about friendship, truth, fairness, rules, courage, difference, nature, promises, knowledge and happiness.",
    p2: "There are no answers to learn by heart. At each step the child chooses between several options and gets an explanation that opens a new question. Then the owl adds “The owl’s why”: philosophy explained starting from a question. In this way the child trains listening, empathy and critical thinking.",
    whysTitle: "Philosophy, ethics, morality: three whys",
    whys: [
      { q: "Why philosophy?", a: "Because everyone, children too, asks big questions: why are we born, why do we die, what is right. Philosophy is the art of not silencing these questions and of looking for good reasons. It begins with wonder, as Plato said." },
      { q: "Why ethics?", a: "Because we live with other people. Ethics is thinking about how to live well together: it asks “why is it right to do this?” and looks for answers that count for everyone. It is not a list of good manners: it is a question." },
      { q: "Why morality?", a: "Because each of us hears inside a voice that says “this is done” or “this is not done”. Morality is both the rules a community gives itself and the way we live them. Philosophy teaches us to ask why those rules exist and whether they are really fair." }
    ],
    p3: "The game collects no data, has no ads and works without internet. Progress stays on the device only. You can install it as an app on a phone, a tablet or a computer.",
    tips: [
      "Play together: ask the child “why?” before choosing.",
      "There is no wrong answer: every choice gets an explanation.",
      "Talk about the dilemmas again at school or at dinner to practise listening to each other."
    ],
    credit: "The name comes from Athena, the Greek goddess of wisdom, and from Hegel’s owl of Minerva, a symbol of thought taking flight. Inspired by Matthew Lipman’s Philosophy for Children."
  },
  ranks: [
    { min: 0, name: "Curious Owl", text: "You have started the path of whys. Every question is a step forward: keep exploring!", quote: "“Philosophy begins with wonder.” — Plato" },
    { min: 0.4, name: "Thinking Owl", text: "You are learning that thinking is a bit like walking: one step at a time, calmly.", quote: "“I know that I know nothing.” — Socrates" },
    { min: 0.7, name: "Wise Owl", text: "Your answers show that you think about consequences and about other people. Well done!", quote: "“I think, therefore I am.” — Descartes" },
    { min: 0.9, name: "Great Philosopher", text: "You listened, reflected and chose with your heart and your head. The path is yours: now build new ones!", quote: "“The owl of Minerva spreads its wings only with the falling of the dusk.” — Hegel" }
  ],
  cards: [
    {
      id: "segreto", icon: "🤝", theme: "Friendship", title: "The friend’s secret",
      situation: "Giulia tells you a secret. Then she says: “Promise you won’t tell anyone.” The next day, another classmate asks you if what she heard about Giulia is true.",
      question: "Is a promise worth more than curiosity?",
      why: { q: "Why is a promise like a bridge?", a: "Because a bridge joins two banks that would stay apart without it. Trust works like this: I tell you something important and you say “I trust you”. If the bridge falls, you stay far apart. That is why loyalty is one of the first forms of fairness." },
      options: [
        { text: "I do not answer and I change the subject. A promise to a friend is a treasure: if you lose it, she will not trust you again.", stars: 2, feedback: "You protected Giulia’s trust. Loyalty is one of the first forms of fairness: I trust you, you trust me." },
        { text: "I tell everything: maybe it is not such a big secret.", stars: 1, feedback: "Curiosity is a good quality! But ask yourself: if you were Giulia, how would you feel? Sometimes thinking for the other person helps you choose." },
        { text: "I say: “I cannot talk about Giulia. But I can tell you something about me.”", stars: 2, feedback: "Great idea! This way you keep the secret safe and you do not leave the other classmate empty-handed. That is loyalty." }
      ]
    },
    {
      id: "vaso", icon: "🔍", theme: "Truth", title: "The broken vase",
      situation: "You are playing ball in the living room. The ball hits Grandma’s favourite vase and the vase falls. Nobody saw you. Mum asks: “Who broke the vase?”",
      question: "Is telling the truth always the best choice?",
      why: { q: "Why does the truth stand on its own?", a: "Because the truth is one, while a lie needs other lies to stand up. Socrates said that a person who lies moves away from others and from themselves. Telling the truth, even when it is hard, keeps us close." },
      options: [
        { text: "I say: “It was me. I am sorry.”", stars: 2, feedback: "Telling the truth is hard, and that is exactly why it is brave. A person who is honest can be forgiven more easily." },
        { text: "I say the cat did it.", stars: 1, feedback: "A bit like Pinocchio! Lies are heavy, though, and when people find out, trust is lost. Imagine how you will feel later." },
        { text: "I say nothing and go to my room.", stars: 1, feedback: "Silence is easy, but the problem stays there. Sometimes one hard sentence said calmly solves more than a hundred excuses." }
      ]
    },
    {
      id: "torta", icon: "⚖️", theme: "Fairness", title: "The last slice of cake",
      situation: "For snack there is only one slice of cake and there are three of you. Everyone wants it. There is no rule.",
      question: "How do we decide in a fair way?",
      why: { q: "Why is fairness giving each person their share?", a: "Because we live together with other people, and everyone has the same rights. Plato imagined fairness as harmony: every part in its place, nobody taking everything. If one person alone takes the cake, the others get nothing and the harmony breaks." },
      options: [
        { text: "I suggest cutting it into three equal pieces.", stars: 2, feedback: "Cutting into equal parts is an old and wise idea. It is called fairness: giving each person their share." },
        { text: "I take it: I got here first.", stars: 1, feedback: "“I got here first, so it is mine” is a rule… but is it fair for everyone? What does the person with no cake think of you?" },
        { text: "I suggest: one of us cuts it, but chooses last.", stars: 2, feedback: "Brilliant! If the person who cuts chooses last, they will make the pieces as equal as possible. It is a fairness trick that people really use." }
      ]
    },
    {
      id: "regole", icon: "📜", theme: "Rules", title: "The rule I do not understand",
      situation: "At school there is a rule: “No running in the corridor.” But today you really want to run, and the corridor is empty.",
      question: "Why follow a rule even when nobody is watching?",
      why: { q: "Why does a rule count even when nobody is watching?", a: "Because a fair rule is not for the person who checks: it is for the people who live with it. If you follow it only when the teacher is there, the rule becomes a fear. If you understand what it is for, it becomes your own choice: that is freedom." },
      options: [
        { text: "I do not run. The rule helps me too: if everyone ran, someone would get hurt.", stars: 2, feedback: "You found the meaning of the rule! Leibniz said that a fair rule is valid for everyone, like a law of mathematics." },
        { text: "I run very slowly, so I will not hurt anyone.", stars: 1, feedback: "You are looking for a compromise, clever! But be careful: if each person decides alone when to break the rule, the rule no longer exists." },
        { text: "I do not run only because the teacher is there.", stars: 1, feedback: "Then the rule becomes a fear, not a choice. A real philosopher follows a rule because they understand what it is for." }
      ]
    },
    {
      id: "coraggio", icon: "🦁", theme: "Courage", title: "The teasing",
      situation: "In the playground, two of your friends laugh at a classmate and call him a mean name. They look at you to see if you laugh too.",
      question: "What does a brave friend do?",
      why: { q: "Why is saying “stop it” an act of courage?", a: "Because courage is not having no fear: it is doing the right thing even when you are afraid. Aristotle said that courage is in the middle, between too much fear and too much confidence. Defending someone who is being teased is real courage." },
      options: [
        { text: "I do not laugh and I say: “Stop it, it is not funny.”", stars: 2, feedback: "Stopping teasing is hard, because you may end up alone. But this is exactly how you become a reference point for others." },
        { text: "I laugh a little, just so I do not get left out of the group.", stars: 1, feedback: "You want to be accepted, and that is normal. But ask yourself: is it more important to laugh with them or to feel good about yourself?" },
        { text: "I say nothing and walk away.", stars: 1, feedback: "Walking away is already better than laughing. But your classmate is still alone. Sometimes one kind sentence can change someone’s whole day." }
      ]
    },
    {
      id: "diversita", icon: "🌍", theme: "Difference", title: "The new classmate",
      situation: "A new classmate arrives from far away. She speaks your language with difficulty and eats food you do not know.",
      question: "What does it mean to get to know someone?",
      why: { q: "Why does getting to know someone make the word “different” disappear?", a: "Because fear of the other often comes from what we do not know. When you ask, taste and listen, the stranger becomes a person. Socrates said “I know that I know nothing”: someone who knows they do not know wants to learn." },
      options: [
        { text: "I go over, ask to taste her food and ask her to teach me a word in her language.", stars: 2, feedback: "What a lovely idea! Getting to know people is like travelling without moving. Socrates said: “I know that I know nothing”: someone who knows they do not know wants to learn." },
        { text: "I stay with my usual friends and wait for her to come over.", stars: 1, feedback: "Waiting is not wrong, but the first step is the hardest. And often the new person is more scared than you." },
        { text: "I watch her from far away: she is too different from me.", stars: 1, feedback: "“Different” is a word that exists only as long as you do not know someone. As soon as you know her, difference becomes a discovery." }
      ]
    },
    {
      id: "natura", icon: "🌳", theme: "Nature", title: "The paper on the ground",
      situation: "In the park you find a piece of litter on the ground and a big tree with a branch that looks sick. Your friends are already heading to the swings.",
      question: "Whose is the world we live in?",
      why: { q: "Why does the world belong to everyone and to no one?", a: "Because nobody built the trees, the sea or the sky: we received them as a gift. Philosophers call the Earth our “common home”, because we all live here, including those who come after us. Taking care of it is a form of fairness." },
      options: [
        { text: "I pick up the litter and tell an adult about the sick branch.", stars: 2, feedback: "The planet has no owners: it belongs to everyone, and a little to you too. Taking care of it is a form of fairness towards those who come after us." },
        { text: "I leave it: the litter is not mine.", stars: 1, feedback: "You are right, you did not drop it. But if nobody picks it up, the park belongs to everyone and to no one. Sometimes “it is not mine” is just a handy excuse." },
        { text: "I pick up the litter, but I say nothing about the branch.", stars: 1, feedback: "You are already doing a lot! But a sick branch can fall: talking to an adult protects you and other people." }
      ]
    },
    {
      id: "promesse", icon: "🤞", theme: "Promises", title: "The party and the promise",
      situation: "You promised Marco you would play at his house today. Then you are invited to the best party of the year, at the very same time.",
      question: "Can a promise be broken?",
      why: { q: "Why is keeping a promise a pact?", a: "Because a promise is a word that becomes a bond. I give you my word and you give me your trust: it is a pact. Someone who keeps their word builds trust and can be believed." },
      options: [
        { text: "I go to Marco’s and ask him to come to the party with me later.", stars: 2, feedback: "You keep your word and look for a solution for everyone. A promise is a bridge between you and the other person: if you remove it, you stay apart." },
        { text: "I go to the party. Marco will understand.", stars: 1, feedback: "Maybe he will understand, but maybe he will feel unimportant. Asking “what if he did this to me?” is a very good way to choose." },
        { text: "I go to the party only if I tell Marco first and suggest another day.", stars: 2, feedback: "You are right: sometimes you cannot do everything. But telling the truth in advance is very different from simply disappearing." }
      ]
    },
    {
      id: "domanda", icon: "💡", theme: "Knowledge", title: "The hard question",
      situation: "The teacher asks a question and you do not know the answer. A classmate whispers a wrong answer, but looks sure.",
      question: "Who is wiser: the one who knows or the one who wants to learn?",
      why: { q: "Why can “I do not know” be a wise answer?", a: "Because admitting that you do not know opens the door to learning. Socrates amazed everyone by saying “I know that I know nothing”: for him real knowledge starts with a question. Someone who pretends to know closes that door." },
      options: [
        { text: "I raise my hand and say: “I do not know, but I would love to find out.”", stars: 2, feedback: "Wonderful! Socrates said he was wise only because he knew that he did not know. Curiosity is the engine of knowledge." },
        { text: "I answer what my classmate told me, so I do not stay silent.", stars: 1, feedback: "Staying silent can be embarrassing, that is true. But repeating something without understanding it does not help you grow. The courage to say “I do not know” can be learned." },
        { text: "I do not answer and hope the teacher picks someone else.", stars: 1, feedback: "Hoping the question will pass works… for a minute. Questions you never ask, though, stay inside you." }
      ]
    },
    {
      id: "portafoglio", icon: "💛", theme: "Happiness", title: "The wallet I found",
      situation: "On the pavement you find a wallet with some money and an ID card. Nobody saw you. You think of something you have wanted to buy for a long time.",
      question: "Things have a price, but they also have a story. Which one matters more?",
      why: { q: "Why does being fair make us feel good?", a: "Because inside we feel when we do good. Epicurus looked for happiness in simple, calm things, and philosophers call “conscience” the voice that tells us what is right. Listening to it makes us feel at peace with ourselves." },
      options: [
        { text: "I take it to an adult or to the police. Someone may have lost much more than money.", stars: 2, feedback: "You thought about the person who is missing that wallet. Empathy, that is feeling what the other person feels, is the heart of ethics." },
        { text: "I keep the money: finders keepers.", stars: 1, feedback: "It is an old saying: “finders keepers”. But a saying is not a right answer. Ask yourself who might be crying over that wallet." },
        { text: "I leave it there: I do not want trouble.", stars: 1, feedback: "Avoiding trouble is understandable. But you are holding a chance: with one small gesture you can help someone you do not know." }
      ]
    }
  ]
};
