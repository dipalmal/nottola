/* The Owl Why — English, 8-10 years: 30 questions on friendship, justice, rules, courage, nature and happiness. */
(function () {
  var L = window.GUFO_I18N.en;
  L.bands["8-10"].cards = [
    { id: "segreto", icon: "🤝", theme: "Friendship", title: "The friend's secret",
      situation: "Giulia confides a secret to you. Then she asks: «Promise me you won't tell anyone». The next day, another classmate asks you if what she heard about Giulia is true.",
      question: "Is a promise worth more than a curiosity?",
      why: { q: "What holds a promise together?", a: "A bridge joins two banks that, without it, stay separate. Trust works like that: I confide something important to you and you say «I trust you». If the bridge falls, you stay apart. But sometimes keeping a promise clashes with other important things." },
      options: [
        { text: "I don't answer and change the subject: a promise is a treasure.", feedback: "Protecting Giulia's secret means keeping trust: I trust you, you trust me." },
        { text: "I answer: «I know something, but I can't talk: ask her».", feedback: "Sending the other classmate to Giulia protects the secret and doesn't feed rumors: trust stays whole." },
        { text: "I answer: «I can't talk about Giulia. If you want, I'll tell you something of mine».", feedback: "This way you protect the secret and don't leave the other classmate empty-handed. It's called loyalty." }
      ] },
    { id: "vaso", icon: "🔍", theme: "Truth", title: "The broken vase",
      situation: "You are playing ball in the living room. The ball hits grandma's favorite vase and the vase falls. Nobody saw you. Mom asks: «Who broke the vase?»",
      question: "Is telling the truth always the best choice?",
      why: { q: "What happens when we tell the truth?", a: "Telling the truth lets others understand what happened and trust us. But being sincere doesn't mean saying anything in any way: respect, safety and consequences matter too. It's worth asking how to make up for the damage. Sometimes telling the truth can hurt." },
      options: [
        { text: "I say: «It was me, I'm sorry» and ask how I can make up for it.", feedback: "Telling the truth is hard: whoever lies must remember their lies, whoever is sincere has only one story to tell." },
        { text: "I say the vase fell while I was playing, without saying more.", feedback: "You say part of the truth. Ask yourself if it's enough: mom might want to know more, and grandma cares about that vase." },
        { text: "I tell grandma first: the vase was hers.", feedback: "Talking with whoever loved the vase is a gesture of respect. Mom, though, also deserves to know what happened." }
      ] },
    { id: "torta", icon: "⚖️", theme: "Justice", title: "The last slice of cake",
      situation: "At snack time there is only one slice of cake and there are three of you. Everyone wants it. There is no rule.",
      question: "How do you decide fairly?",
      why: { q: "How do you decide fairly?", a: "Deciding together means considering everyone, not only whoever arrives first or speaks louder. Dividing into equal parts is one possibility; but if someone is hungrier or there are other circumstances, it can be right to discuss it. Plato linked justice to harmony between parts: it's not a formula for cutting cakes, but an invitation to think of the common good." },
      options: [
        { text: "I propose to divide it into three equal pieces.", feedback: "Dividing into equal parts is an ancient idea. It's called justice: giving each their share." },
        { text: "I propose that whoever is hungrier takes it, because it matters more to them.", feedback: "Justice can look at needs, not only at equal parts: whoever is hungrier has more reason. But the others stay without: is that fair?" },
        { text: "I propose: one of us cuts, but chooses last.", feedback: "If whoever cuts chooses last, they'll make the pieces as equal as possible. It's a trick of justice that is really used." }
      ] },
    { id: "regole", icon: "📜", theme: "Rules", title: "The rule I don't understand",
      situation: "At school there is a rule: «Don't run in the corridor». Today though you really want to run and the corridor is empty.",
      question: "Why follow a rule even when nobody is watching?",
      why: { q: "Do you follow a rule even when nobody watches? Why?", a: "A rule can protect us even when nobody checks. Leibniz thought the world is ordered by a deep reason: for him just rules are not arbitrary, but reflect a rational order that holds for everyone. But it's reasonable to ask whether a rule is useful and just: obeying without understanding is not the same as recognizing its meaning. A shared rule should be explainable and, if needed, discussed." },
      options: [
        { text: "I don't run: the rule serves me too.", feedback: "Following the rule even when the corridor is empty means recognizing its meaning: it's not obeying out of fear, it's choosing." },
        { text: "I run anyway: the corridor is empty and nobody gets hurt.", feedback: "Sometimes the rule seems bigger than the real danger. Ask yourself though what happens if everyone decides alone when it holds and when it doesn't." },
        { text: "I ask the teacher why this rule exists: maybe there's a reason I don't know.", feedback: "Asking the meaning of a rule is not rebelling: it's the first way to understand it and, if needed, improve it." }
      ] },
    { id: "coraggio", icon: "🦁", theme: "Courage", title: "The teasing",
      situation: "In the yard two of your friends laugh at a classmate and give him a nasty nickname. They look at you to see if you laugh too.",
      question: "What does a brave friend do?",
      why: { q: "What does it mean to be brave?", a: "We can be afraid of being excluded or targeted. Aristotle described courage as a virtue that finds a measure between fear and recklessness: it doesn't mean throwing yourself into every situation, but choosing with judgment how to face it. But sometimes you are afraid and choose not to intervene." },
      options: [
        { text: "I don't laugh and say: «Stop, it's not funny».", feedback: "Stopping teasing is hard: you risk staying alone. But the person being teased is no longer alone." },
        { text: "I laugh a little, just to not be left out of the group.", feedback: "You want to be accepted, and that's normal. But ask yourself: is it more important to laugh with them or to feel good with yourself?" },
        { text: "I don't laugh, I walk away and then go talk with the classmate.", feedback: "Walking away avoids laughing and going closer afterwards is a concrete gesture: the classmate discovers they are not alone." }
      ] },
    { id: "diversita", icon: "🌍", theme: "Diversity", title: "The new classmate",
      situation: "A classmate arrives who comes from far away. She speaks your language with difficulty and eats things you don't know.",
      question: "What does it mean to know someone?",
      why: { q: "What changes when we know someone?", a: "Fear of the other often comes from what we don't know. When you ask, taste and listen, the stranger becomes a person. Socrates said «I know that I know nothing»: whoever knows they don't know wants to learn. Sometimes, though, even knowing someone isn't enough to understand each other." },
      options: [
        { text: "I go close and ask her to let me taste her food.", feedback: "Knowing is like traveling without moving: every question opens a piece of the world." },
        { text: "I greet her and smile, but wait for her to come forward when she feels ready.", feedback: "Waiting is a respectful choice: the first step though is the hardest, and whoever arrives new is often more afraid than you." },
        { text: "I ask her how to say «hi» in her language and try to say it.", feedback: "Making the first step with a word is simple and brave: you show her you're interested in knowing her." }
      ] },
    { id: "natura", icon: "🌳", theme: "Nature", title: "Paper on the ground",
      situation: "In the park you find a piece of paper on the ground and a big tree with a branch that seems sick. Your friends are already going toward the swings.",
      question: "Whose is the world we live in?",
      why: { q: "Whose is the world we live in?", a: "Nobody built the trees, the sea or the sky: we received them as a gift. Philosophers call the Earth «common home», because we all live in it, even those who will come after us. Taking care of it is a form of justice. But who must take care of it first?" },
      options: [
        { text: "I pick up the paper and tell an adult about the sick branch.", feedback: "The planet has no owners: it's everyone's and a little yours too. Taking care of it is a form of justice toward those who will come after us." },
        { text: "I pick up the paper on the fly and join my friends.", feedback: "A small gesture done in a hurry is already a gesture. The sick branch, though, can fall: telling an adult protects you and others." },
        { text: "I pick up the paper, but I don't say anything about the branch.", feedback: "Picking up the paper helps. The sick branch can fall: talking with an adult protects you and others." }
      ] },
    { id: "promesse", icon: "🤞", theme: "Promises", title: "The party and the promise",
      situation: "You had promised Marco you would play at his house today. Then you get invited to the best party of the year, right at the same time.",
      question: "Can a promise be broken?",
      why: { q: "What happens when a promise is broken?", a: "A promise is a word that becomes a bond. I give you my word and you give me your trust: it's a pact. Whoever keeps their word builds trust and can be believed. Sometimes though keeping a promise is hard or hurts someone." },
      options: [
        { text: "I go to Marco and ask him to come to the party together afterwards.", feedback: "You keep your word and look for a solution for everyone. A promise is a bridge between you and the other: if you remove it, you stay separate." },
        { text: "I go to the party and explain afterwards, asking for forgiveness.", feedback: "Maybe he'll understand, but maybe he'll feel unimportant. Asking yourself «and if he did it to me?» helps understand what counts." },
        { text: "I go to the party only if I first warn Marco and propose another day.", feedback: "Sometimes you can't do everything. Telling the truth in advance is very different from disappearing." }
      ] },
    { id: "domanda", icon: "💡", theme: "Knowledge", title: "The hard question",
      situation: "The teacher asks a question and you don't know the answer. A classmate whispers a wrong solution, but seems sure.",
      question: "Who is wiser: whoever knows or whoever wants to learn?",
      why: { q: "What does it mean to know?", a: "Recognizing you don't know opens the door to learning. Socrates amazed everyone by saying «I know that I know nothing»: for him true knowledge begins with a question. Whoever pretends to know, instead, closes that door. But sometimes an answer is needed right away." },
      options: [
        { text: "I raise my hand and say: «I don't know, but I'd like to find out».", feedback: "Saying «I don't know» is not a defeat: it's the point from which every discovery starts." },
        { text: "I ask for help from the classmate: «How did you find your answer?»", feedback: "Asking how you reach an answer is already learning: the method counts more than the solution." },
        { text: "I don't answer: I need time to think about it.", feedback: "Taking time is a legitimate choice: you can say «I'll think about it and tell you later»." }
      ] },
    { id: "portafoglio", icon: "💛", theme: "Happiness", title: "The found wallet",
      situation: "On the sidewalk you find a wallet with money and a document. Nobody saw you. You think of something you've wanted to buy for a long time.",
      question: "Things have a value, but also a story. Which counts more?",
      why: { q: "Does being just make you feel good? Always?", a: "Inside us we can feel when we do good. Epicurus sought happiness in serenity and in the absence of fear: keeping for yourself what someone else lacks can carry a shadow with it. Philosophers call «conscience» that voice that tells us what is right: listening to it can make us feel good with ourselves. But sometimes being just costs effort." },
      options: [
        { text: "I take it to an adult or to the police.", feedback: "Thinking of the person missing that wallet is empathy: feeling what the other feels. It's the heart of ethics." },
        { text: "I keep the money: finders keepers, everyone says.", feedback: "It's an old saying: «finders keepers». Ask yourself though who, maybe, is crying over that wallet: the saying doesn't say it." },
        { text: "I leave it there: I don't want problems, and it's not my business.", feedback: "Avoiding problems is understandable. But you have in your hands a possibility: with a small gesture you can help someone you don't know." }
      ] },
    { id: "compito", icon: "📓", theme: "Honesty", title: "The copied homework",
      situation: "You forgot to do your homework. Your classmate passes you their notebook and says: «Copy, the teacher won't notice».",
      question: "Is copying a help or a trick?",
      why: { q: "Does copying help you learn?", a: "Homework serves you, to grow your head. Copying is like eating someone else's dinner: you feel full... but you didn't grow. True knowledge passes through questions and mistakes. But sometimes you copy out of fear of being wrong." },
      options: [
        { text: "I don't copy: I tell the teacher I didn't do it and do it today.", feedback: "Telling the truth and doing the homework alone: this way you discover what you can really do." },
        { text: "I copy, but then I ask the classmate to explain the homework to me.", feedback: "You try not to fall behind. Asking for an explanation is already a step: understanding alone is another." },
        { text: "I copy everything: today I had no time, I'll review it at the weekend.", feedback: "Postponing study to the weekend can work. Ask yourself though what stays in your head when the homework has already been handed in." }
      ] },
    { id: "esclusione", icon: "🚪", theme: "Inclusion", title: "The game without him",
      situation: "The group decides who plays ball. A classmate asks to play, but one says: «With him we always lose».",
      question: "Who must decide who stays out?",
      why: { q: "What does it mean to stay out of a group?", a: "Excluding can make a person feel «extra». Is the game everyone's or whoever arrives first's? A community can leave a door open to everyone, even to whoever is less skilled. But sometimes a group chooses who is inside and who is outside." },
      options: [
        { text: "I say: «Let's all play: make two mixed teams».", feedback: "This way nobody stays out and the game becomes everyone's." },
        { text: "I propose: «Let him play as goalkeeper, so nobody stays out».", feedback: "Looking for a place for everyone without giving up the game: sometimes inclusion asks for an extra solution." },
        { text: "I say nothing and let the others decide.", feedback: "Staying silent leaves it to whoever speaks louder. Your voice can change things." }
      ] },
    { id: "paghetta", icon: "💶", theme: "Generosity", title: "The allowance",
      situation: "You received 10 euros. In the shop you see something you've wanted for a long time. Outside, a child is collecting coins to buy a gift for their mom.",
      question: "What is money for?",
      why: { q: "What is money for?", a: "Money is like a tool: you can use it for yourself or to do good. Aristotle said wealth makes sense only if it helps to live well, together with others. But there are those who think money is worth what it allows you to do, and those who put it aside." },
      options: [
        { text: "I buy the thing I want, but set aside something to help.", feedback: "Keeping for yourself and giving to others: you can do both." },
        { text: "I buy right away the thing I want and think of nothing else.", feedback: "You have every right to buy it. But money can also be used to do a small thing that is big for someone else." },
        { text: "I give everything to the child and stay with nothing.", feedback: "You have desires too. A balance can be found: a little for you, a little for others." }
      ] },
    { id: "chat", icon: "📱", theme: "Privacy", title: "Someone else's chat",
      situation: "Your friend's phone is on the table and the screen lights up: there's a private chat between them and another person. Nobody sees you.",
      question: "Can you read what isn't for you?",
      why: { q: "What does it mean to respect someone's space?", a: "Each person has a place all their own, inside and outside: thoughts, words, secrets. Entering without asking is like opening someone's bedroom door without knocking. Privacy protects trust. Sometimes, though, knowing something can help protect a person." },
      options: [
        { text: "I look away and don't read.", feedback: "Respecting others' space is a sign of trust and respect." },
        { text: "I take a peek, he'll never know.", feedback: "Maybe he won't know, but trust works anyway: if he read your things, how would you feel?" },
        { text: "I tell him: «Your chat stayed open» and don't look.", feedback: "Warning is a gesture of trust: you help him protect his things." }
      ] },
    { id: "morte", icon: "🕯️", theme: "Death", title: "The goldfish",
      situation: "Your goldfish, which you had for a long time, died. You ask mom: «Why do living things live and then die?»",
      question: "Why do we die?",
      why: { q: "What do you think when you think about death?", a: "Everything that lives has a beginning and an end: plants, animals, people. Some philosophers say that knowing we will die teaches us to take care of time and of those we love. Sadness can be the sign of how much we loved. There are also cultures that talk about death in different ways." },
      options: [
        { text: "I ask mom to help me say goodbye and remember it with a drawing.", feedback: "Saying goodbye to whoever we loved helps the heart heal. Remembering with a drawing is a way to do it." },
        { text: "I ask mom if we can bury it in the garden.", feedback: "Giving a goodbye to the goldfish helps say farewell: a simple rite can do good." },
        { text: "I say: «I don't want to talk about it, it scares me».", feedback: "Fear is normal, and talking about it with an adult helps you. Questions about death are made slowly, together." }
      ] },
    { id: "schermo", icon: "🎮", theme: "Time", title: "The screen and the ball",
      situation: "After school you want to play video games. Outside it's sunny and friends call you for a match.",
      question: "How do you choose the best way to spend time?",
      why: { q: "How do you choose the best way to spend time?", a: "Time passes and doesn't come back. Seneca said not to waste it, because it's the most precious thing we have. There are those who feel good in front of a screen and those who prefer the open air or friends: both things can have value." },
      options: [
        { text: "I go out to play: I'll use the screen afterwards.", feedback: "The ball and friends are out there, and the screen waits for you at home." },
        { text: "I stay to play: today friends can play without me too.", feedback: "An afternoon of play is not a bad thing. What counts is asking yourself what you lose and what you choose." },
        { text: "I propose to friends to play a bit at my house after the ball.", feedback: "Joining the two things is a solution: you're with friends and you find time for the match too." }
      ] },
    { id: "foto", icon: "📸", theme: "Consent", title: "The funny photo",
      situation: "You took a funny photo of a classmate. You'd like to post it in the class group. He says: «No, I don't like it!»",
      question: "Who decides what is shared about a person?",
      why: { q: "Who decides what is shared about a person?", a: "The face, the body and the photos of a person are theirs. Showing them without permission is like taking something of theirs. Asking «can I?» is a way of respecting their dignity. Sometimes though a photo can tell something important." },
      options: [
        { text: "I don't post it and delete it: he said no.", feedback: "His image belongs to him: respecting his «no» is a sign of dignity." },
        { text: "I post it anyway: it's just a funny photo.", feedback: "«Just a photo» can hurt. He said no: posting it anyway means not listening to him." },
        { text: "I keep it for myself: I don't post it, and I show it to him to laugh together.", feedback: "Keeping it private respects his no. Showing it to him is a way of being together without exposing him." }
      ] },
    { id: "aspetto", icon: "🪞", theme: "Appearance", title: "The mirror and others",
      situation: "A classmate teases you about how you are: about your hair or your way of dressing. You feel insecure.",
      question: "Does it count more how we are or how we appear?",
      why: { q: "How much does appearance count?", a: "A person is much more than their face: it's their ideas, their gestures, the way they treat others. There are those who think the greatest beauty is the one seen from inside. But appearance counts too: it makes us feel good or embarrassed." },
      options: [
        { text: "I say: «Teasing is not fun. I am made of more than that».", feedback: "You're worth more than your appearance: remembering it helps not to give teasing the power to define you." },
        { text: "I answer: «My appearance is off-limits» and walk away.", feedback: "Putting a boundary is legitimate. Walking away protects, even if the wound stays: talking about it with someone helps you." },
        { text: "I answer with another tease.", feedback: "Teasing calls for more teasing. Stop the chain: «Enough, it's not funny»." }
      ] },
    { id: "amico", icon: "🫂", theme: "Loyalty", title: "The friend and the truth",
      situation: "Your best friend broke something at school and asks you: «Don't say it was me». The teacher questions the class.",
      question: "Does helping a friend mean lying for them?",
      why: { q: "What does it mean to be loyal?", a: "Some think a true friend doesn't ask you to betray the truth and that loyalty means staying close even when they've made a mistake: you help them tell the truth, not hide it. Socrates said being just is worth more than pleasing others. But sometimes lying for a friend seems kinder." },
      options: [
        { text: "I tell him: «I love you, but you have to say it yourself. I'm with you».", feedback: "You help the friend be honest, without abandoning them: staying close like that is a form of loyalty." },
        { text: "I say it wasn't him.", feedback: "You protect him, but you tell a lie and the friend doesn't learn to make up for it. Loyalty doesn't go against truth." },
        { text: "I tell the teacher it was him.", feedback: "You tell the truth, even if it costs the friendship. Maybe first you can talk with him: «Come with me to the teacher»." }
      ] },
    { id: "ingiustizia", icon: "🧑‍⚖️", theme: "Justice", title: "The wrong punishment",
      situation: "In class a big noise happens. The teacher thinks it was a classmate, but it's not true. You saw who did it.",
      question: "What do you do when you see an injustice?",
      why: { q: "What can you do in front of an injustice?", a: "Whoever is accused unjustly can stay alone. Telling the truth can protect an innocent person. Justice is giving each their own: even the right not to be accused wrongly. But speaking can be scary." },
      options: [
        { text: "I tell the teacher: «It wasn't her, I saw».", feedback: "Your gesture protects an innocent classmate: that's justice." },
        { text: "I say nothing: I don't want problems.", feedback: "The classmate stays in trouble and you think about it all day. Talking with the teacher apart is easier than it seems." },
        { text: "I tell the classmate: «You talk to the teacher».", feedback: "You give her a good idea, but she's scared. You could go with her: together is easier." }
      ] },
    { id: "segreto-pesante", icon: "🆘", theme: "Trust", title: "The heavy secret",
      situation: "A friend confides: «Nobody at home listens to me and I feel bad. But don't tell anyone, please». You are worried about him.",
      question: "When should a secret be told to an adult?",
      why: { q: "When should a secret be told to an adult?", a: "A secret that makes you suffer can be a request for help. Asking an adult for help can protect a friend, not betray them. A true friend looks for help for the other, doesn't leave them alone with a weight too big. But sometimes you're afraid of making the friend angry." },
      options: [
        { text: "I tell him: «I love you. Let's talk about it with an adult together».", feedback: "Taking his suffering seriously and looking for help together: it's a way of loving him." },
        { text: "I promise not to say anything, and I do nothing else, even if it weighs on me.", feedback: "Keeping the promise seems right, but the friend stays alone with his pain. Sometimes asking for help is more important than the promise." },
        { text: "I tell an adult I trust, asking them not to say it was me who told.", feedback: "Looking for help is right: explaining the situation to a trusted adult protects him too." }
      ] },
    { id: "errore", icon: "📝", theme: "Mistake", title: "The homework with a six",
      situation: "You got a bad grade on a test. You studied, but something didn't go. Your classmate got a ten.",
      question: "What do we learn from mistakes?",
      why: { q: "What do we learn from mistakes?", a: "The mistake doesn't say how much you're worth: it says where you can grow. Philosophers are those who ask wrong questions one after another, and that's how they discover something new. But there are those who are afraid of being wrong and stay still." },
      options: [
        { text: "I ask the teacher to explain where I went wrong and try again.", feedback: "Being wrong is the first step to learning: asking to understand the mistake helps you grow." },
        { text: "I ask the classmate who got a ten how they prepared.", feedback: "Asking whoever did well is a way to learn: everyone finds their own path." },
        { text: "I put the homework in my backpack: I'll think about it another day.", feedback: "Postponing is human: you need time to digest a bad grade. When you look at it again, ask yourself where you went wrong." }
      ] },
    { id: "ascolto", icon: "👂", theme: "Empathy", title: "The friend who speaks",
      situation: "Your friend wants to tell you something that happened to him. You'd like to tell yours, which is more exciting.",
      question: "What does it mean to listen?",
      why: { q: "What does it mean to listen?", a: "Listening means making space for the other: setting aside your own words to understand theirs. Dialogue begins with listening, not with whoever speaks louder. Sometimes listening is hard or hurts." },
      options: [
        { text: "I let him speak and ask questions: «And then? How did you feel?»", feedback: "Listening calmly is a gift: the friend feels understood." },
        { text: "I interrupt and tell my story, which is nicer.", feedback: "Your story is nice, but he feels left out. First listen to him, then you'll tell yours." },
        { text: "I listen, but I look at my phone meanwhile.", feedback: "With the phone in hand listening is half. Raise your eyes: he sees you're really there." }
      ] },
    { id: "liberta", icon: "🕊️", theme: "Freedom", title: "The freedom to choose",
      situation: "Your parents say: «Sunday we all go to the mountains». You'd like to stay home to finish a project.",
      question: "How far are we free to choose?",
      why: { q: "Are we free without rules?", a: "Being free doesn't mean doing everything you want: it means choosing knowing that you live with others. It's called «responsibility»: freedom grows together with the ability to say yes and no with good reasons. There are those who think rules take freedom away and those who think they protect it." },
      options: [
        { text: "I talk calmly: «Can I stay? I commit to finishing the project».", feedback: "Talking calmly and proposing an agreement is a way of being free while staying responsible." },
        { text: "I explain that the project is important to me and ask for another Sunday for the mountains.", feedback: "Saying what you'd like is stronger than slamming the door. Sometimes adults accept to negotiate." },
        { text: "I go to the mountains: the project can wait, and being with my parents pleases me.", feedback: "It can be a calm choice. Ask yourself only if the project stays in your head all day." }
      ] },
    { id: "animale", icon: "🐕", theme: "Care", title: "The dog in the car",
      situation: "Sunny day. In a parking lot you see a dog locked in a car, barking and breathing hard. The owner isn't around.",
      question: "What do you do when someone needs help?",
      why: { q: "Why is the dog in the car in the sun in danger?", a: "Because in a short time the car becomes an oven and the dog can't get out. Waiting for the owner can be fatal: an adult must call 112 right away." },
      options: [
        { text: "I look for an adult right away: the dog in the car in the sun risks dying.", feedback: "An adult calls 112 right away: the dog in the car in the sun can die in a few minutes." },
        { text: "I ask around whose car it is and look for the owner.", feedback: "Looking for the owner is useful, but time counts: an adult who calls 112 can save the dog first." },
        { text: "It's not my problem: I go away, and don't think about it anymore.", feedback: "Maybe it's not your dog, but it's a life that suffers. An adult warned can save it." }
      ] },
    { id: "rifiuti", icon: "♻️", theme: "Environment", title: "Waste and recycling",
      situation: "You have to throw away your snack. The bin is far; next to you there are the bins for separate collection.",
      question: "Why must waste be sorted?",
      why: { q: "What can we do for the world we live in?", a: "The world is everyone's home. By sorting, waste becomes something new instead of becoming garbage. It's a small gesture that, repeated by millions of people, can change the planet. But does a small gesture really make a difference?" },
      options: [
        { text: "I put each thing in the right bin.", feedback: "Small gesture, big effect: the planet is everyone's home and you take care of it." },
        { text: "I put everything in the first bin I find.", feedback: "You do it fast, but mixed waste can't be recycled. One more second does good for the planet." },
        { text: "I put everything in the bin under my house, where there's no sorting.", feedback: "The gesture is honest, but the chance is lost: here the right bins are at hand." }
      ] },
    { id: "bellezza", icon: "🌅", theme: "Beauty", title: "The most beautiful thing",
      situation: "The teacher asks: «What is beautiful?» One says: «A sunset». Another: «A song». Another still: «A kind gesture».",
      question: "What makes a thing beautiful?",
      why: { q: "What makes a thing beautiful?", a: "The ancients said beauty is harmony: when the parts stand well together. But beauty is also what we feel: a kind gesture can be more beautiful than a sunset. There are those who say beauty is in the eyes of whoever looks and those who say it's in things." },
      options: [
        { text: "I say: «Even a kind gesture is beautiful, maybe the most beautiful of all».", feedback: "Beauty is not only what you see: it's also what you feel in your heart." },
        { text: "I say: «It's beautiful only what I like».", feedback: "Everyone has their tastes. But beauty surprises us: sometimes it's exactly what we don't know." },
        { text: "I say: «Beauty is a thing you can't explain».", feedback: "Mystery is part of beauty too. But trying to say why a thing pleases us is already good training." }
      ] },
    { id: "disabilita", icon: "♿", theme: "Inclusion", title: "The classmate in a wheelchair",
      situation: "A classmate in a wheelchair joins the class. Some activities are harder for him, but he smiles and wants to take part.",
      question: "What does it mean to feel good together?",
      why: { q: "What does it mean to feel good together?", a: "Everyone has the right to play and to learn. It's called «inclusion»: not doing things for others, but finding the way so everyone can do them. Diversity can enrich. Sometimes, though, including asks for effort and changes." },
      options: [
        { text: "I ask him: «How can we play together? What do you prefer?»", feedback: "Asking him how he feels and what he likes is the first step to feeling good together." },
        { text: "I propose to classmates to organize games so he can be referee or captain.", feedback: "Finding a role for everyone is inclusion: asking him first what he prefers makes the proposal even more right." },
        { text: "I do everything for him, without asking.", feedback: "You want to help him. But ask him first: sometimes he wants to do it alone, and asking is already respect." }
      ] },
    { id: "merenda", icon: "🥪", theme: "Sharing", title: "The shared snack",
      situation: "At recess everyone eats their snack. A classmate lost theirs and has nothing. You have a big sandwich.",
      question: "In front of whoever has less than us, what can be done?",
      why: { q: "What does it mean to share?", a: "Sharing can say to the other: «I'm here too». A piece of bread takes away hunger, but the gesture takes away loneliness. Justice begins with the small things of every day. Sometimes though you have little and want to keep it for yourself." },
      options: [
        { text: "I share it with him and we eat together.", feedback: "Sharing bread means taking away hunger but also loneliness." },
        { text: "I eat my sandwich: everyone think of their own.", feedback: "You're hungry too. But a classmate without a snack can also feel alone: a piece of sandwich changes the day." },
        { text: "I talk with an adult: maybe at school there's an extra snack for whoever forgets it.", feedback: "Looking for a solution together with an adult is a good step: meanwhile a piece of sandwich costs nothing." }
      ] },
    { id: "sogno", icon: "🚀", theme: "Dreams", title: "What will you do when you grow up?",
      situation: "At school everyone says what they want to do when they grow up: the doctor, the footballer, the astronaut, the teacher. You don't know yet.",
      question: "Why is it beautiful to have a dream?",
      why: { q: "What are dreams for?", a: "A dream can give a direction to your steps: even if it will change, it makes you discover what you love. Desire is the force that pushes us to become who we are. There are those who think dreams help you grow and those who prefer concrete projects." },
      options: [
        { text: "I say: «I don't know yet, but I like discovering things».", feedback: "Not knowing yet is an open door: curiosity will take you far." },
        { text: "I say that nothing about the future interests me.", feedback: "The future seems far, but it's built one day at a time. Even a small thing you like can be a beginning." },
        { text: "I say: «Work doesn't count: it's enough to be happy».", feedback: "Happiness counts, yes. Ask yourself though what makes you happy: often it's hidden inside what you like doing." }
      ] }
  ];
})();