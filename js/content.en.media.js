/* The Owl Why — English, middle school: 30 questions of our time. */
(function () {
  var L = window.GUFO_I18N.en;
  L.bands["media"].cards = [
    { id: "like", icon: "📱", theme: "Identity", title: "Likes and my photo",
      situation: "You post a photo. It gets few «likes» and someone comments with a joke. You delete the photo.",
      question: "How much does what others think of us count?",
      why: { q: "How much do «likes» count?", a: "A «like» records a reaction, it doesn't tell who you are. Hannah Arendt described thinking as a silent dialogue with oneself: a good occasion to ask whether we are choosing on the basis of what we consider important or only to get approval. But others' approval can also feel good." },
      options: [
        { text: "I try to understand why that comment hurt me: I liked the photo, and maybe that's enough.", feedback: "A «like» records a reaction, it doesn't tell who you are. Asking whether the photo represents you shifts attention from others' judgment to what you think." },
        { text: "I leave it deleted for now: I don't feel like being judged, and maybe that photo wasn't for this group.", feedback: "Removing a photo can protect from a judgment that hurts. Some do it to stay calm, others to understand what to share and with whom." },
        { text: "I repost it with a lighter caption, to show the joke doesn't touch me.", feedback: "Answering with irony can change the tone of a comment. It can also fuel the discussion: it depends on what you want to achieve." }
      ] },
    { id: "fake", icon: "📰", theme: "Truth", title: "The news to share",
      situation: "In the class group a scandalous piece of news arrives about a famous person. It seems true: there's a photo and many share it.",
      question: "How do you tell true news from false?",
      why: { q: "How do you recognize true news?", a: "Saying «it's true» because everyone says so is not a good reason. News must be verified: who says it? what evidence is there? If there is none, suspend judgment. Socrates called «wisdom» knowing that you don't know. Sometimes though asking for proof of everything can tire." },
      options: [
        { text: "I don't share it and look for the source: who says it? Is there evidence?", feedback: "Looking for the source is a way not to be guided by appearances. Checking takes time, and sometimes the news is really true." },
        { text: "I share it with a «they say that…»: so nobody can say I invented it.", feedback: "Writing «they say that» keeps distance, but the message arrives anyway. False news can do much harm to a person, even with a question mark." },
        { text: "I send it to friends as a joke: it's understood it's not true.", feedback: "A joke can seem harmless to whoever writes it. Whoever receives it can believe it and pass it on: the joking tone doesn't always travel with the message." }
      ] },
    { id: "ai", icon: "🤖", theme: "Technology", title: "The homework with artificial intelligence",
      situation: "You have to write a text for school. An AI app writes it in ten seconds. The teacher won't notice.",
      question: "What does it mean to really learn?",
      why: { q: "What does it mean to really learn?", a: "A tool can help you produce a text without guaranteeing that you understood what it contains. AI can be useful to find ideas, compare them, or review a draft; the responsibility to verify, understand, and declare how you used it stays yours. Socratic maieutics, the dialogue that helps ideas emerge, reminds us that learning is not only receiving an answer. But AI can also help you understand better." },
      options: [
        { text: "I write a draft of my own first, then I ask AI to suggest how to improve it.", feedback: "A draft of your own gives something to reason about. The tool's suggestions can be useful or off track: every change must be checked." },
        { text: "I ask AI for explanations and questions on the topic, then I write the text myself.", feedback: "AI can work like a classmate who questions you. Socratic maieutics reminds us that learning is not receiving an answer, but arriving at understanding it." },
        { text: "I have AI write a draft, then I rewrite it and check every sentence.", feedback: "A ready draft saves time, or takes away the moment when ideas are born. Homework often asks you to say how you worked: declaring the use of AI is part of the pact with the teacher." }
      ] },
    { id: "cyberbullismo", icon: "💻", theme: "Responsibility", title: "The group against one",
      situation: "In an online group some classmates tease a student. A friend adds a joke and invites you to do the same.",
      question: "What responsibility do I have for what happens online?",
      why: { q: "What can each of us do online?", a: "A message can reach many people and stay visible even after whoever wrote it stopped thinking about it. You are not responsible for everything others do, but you can choose not to feed the attack, support whoever is targeted, and ask an adult for help. Sometimes even a silence can weigh." },
      options: [
        { text: "I don't take part and write privately to the student: «I don't agree with them, I'm here».", feedback: "Writing privately to whoever is targeted offers concrete support. The doubt remains whether it's enough, or whether it's also needed to talk in the group or with an adult." },
        { text: "I talk with the classmates who write, one by one: maybe they stop without needing a scene.", feedback: "Talking one on one can change minds without putting anyone on display. It may also not be enough, if the group finds strength in complicity." },
        { text: "I leave the group without saying anything: I don't want to be part of this.", feedback: "Leaving declares that you don't share that way of being together. The person targeted, though, stays in the group alone." }
      ] },
    { id: "caverna", icon: "🕯️", theme: "Knowledge", title: "Plato's cave",
      situation: "Imagine people chained in a cave who see only shadows on the wall. They believe the shadows are the whole world. One of them manages to get out and sees the sun.",
      question: "What would you do if you got out of the cave?",
      why: { q: "Why does Plato tell the cave?", a: "In Plato's tale, the prisoners mistake shadows for reality because they have never seen anything else. Getting out of the cave represents a difficult path of knowledge and transformation. The myth also invites us to ask why, sometimes, we struggle to accept ideas that challenge what we believed." },
      options: [
        { text: "I'd go back to tell the others what I saw, without expecting them to believe me.", feedback: "In the myth, whoever gets out goes back among the others: knowledge is worth more if shared. Going back costs effort, because the others may not believe you." },
        { text: "I stay outside: whoever wants to know can take my same path.", feedback: "Staying outside is an understandable choice: whoever has learned something new may need time. Plato reads the return as a duty; others read the right to enjoy what you've understood." },
        { text: "I'd go back, but first I'd listen to what they think: maybe they've seen something I don't know.", feedback: "Listening before speaking turns the return into a dialogue. A question: can the others see something else, or in the end is it the same cave?" }
      ] },
    { id: "bullo", icon: "🛡️", theme: "Courage", title: "The bully in the corridor",
      situation: "A bigger boy makes a classmate's books fall and laughs. Others move away. You are nearby.",
      question: "What can be done in front of bullying?",
      why: { q: "What can be done in front of bullying?", a: "Fear is understandable, but it must not leave you without a way to act. You don't have to face the bully alone: you can stand beside the person hit, document what happens without spreading it, and ask an adult for help. Responsibility doesn't coincide with exposing yourself to danger. Some think intervening is always a duty." },
      options: [
        { text: "I help the classmate pick up the books and then talk with an adult.", feedback: "Standing beside whoever was hit and involving an adult breaks loneliness. It remains to see whether the adult intervenes without exposing the classmate." },
        { text: "I don't intervene at that moment, but afterwards I go to the classmate and ask how they are.", feedback: "Showing up afterwards can be a way of being there without exposing yourself. Whoever suffered the bullying, though, may have felt loneliness even in that moment." },
        { text: "I tell the bigger boy, in front of others: «It's not funny, stop».", feedback: "Taking a position in front of others can stop the bullying, or move it onto you. Fear is human: the question is what you want to risk." }
      ] },
    { id: "morte", icon: "🌌", theme: "Death", title: "Why do we die?",
      situation: "The father of a classmate has died. You don't know what to say to him. Inside you a question is born: «Why do we die?»",
      question: "What sense does death have in life?",
      why: { q: "What do philosophers think about death?", a: "Awareness of our finiteness can make us reflect on how we use time and on what counts. Epicurus tried to reduce the fear of death, but no phrase erases the pain of grief. In front of someone's loss, often the most important thing is being there, without pretending to find an explanation right away." },
      options: [
        { text: "I tell him: «I'm sorry. If you want, I'm here».", feedback: "A few sincere words can say more than many speeches. Not everyone, though, wants to talk about it right away." },
        { text: "I stay close without saying anything: maybe words now would make him feel worse.", feedback: "Silent presence is a way of being there. There's the risk the other takes it for indifference: a short phrase can dissolve the doubt." },
        { text: "I tell him: «Come on, don't think about it» and propose playing together.", feedback: "Proposing a game shows that life goes on. Some live it as care, others as escape: it depends on the moment and the person." }
      ] },
    { id: "amore", icon: "❤️", theme: "Love", title: "Jealousy and freedom",
      situation: "A person you care about a lot spends a lot of time with other friends. You feel jealous and would like them to be only with you.",
      question: "Does loving mean keeping the other for yourself?",
      why: { q: "What does it mean to love?", a: "Some think that whoever loves wants the other's freedom, not their cage. Simone de Beauvoir wrote that true love recognizes the other as a free person, not as a thing to possess. Jealousy speaks of fear, not affection. But there are those who think a little jealousy is part of love." },
      options: [
        { text: "I talk with sincerity: I tell them I feel insecure, without accusing them.", feedback: "Saying your fear without accusing opens a confrontation. The other person can listen, or still feel under examination." },
        { text: "I ask for a bit more time to spend together: I miss them.", feedback: "Asking for more time for yourself is a way of saying you care. A request can become a bill to pay: it depends whether it stays a desire or becomes a condition." },
        { text: "I check their phone when they step away: if there's nothing, I stop worrying.", feedback: "Looking for proof can give relief for a while. Trust that depends on continuous control asks to be repeated: the question is what really reassures you." }
      ] },
    { id: "liberta", icon: "🕊️", theme: "Freedom", title: "Are we really free?",
      situation: "You say: «I want to be free to do what I want». Your friend answers: «But if you do what you want, why do you complain about the consequences?»",
      question: "Does freedom mean doing what you want?",
      why: { q: "Does freedom mean doing what you want?", a: "Every choice we make tells who we are. Sartre wrote that «man is condemned to be free»: we cannot not choose, and every choice leaves a mark. There are those who say free is whoever has no limits and those who say free is whoever chooses knowing what they do." },
      options: [
        { text: "I say: «You're right: I'm free, so I'm also responsible for my choices».", feedback: "Linking freedom and responsibility means every choice leaves a mark. The problem remains of whoever didn't choose the conditions they live in." },
        { text: "I say: «If I do what I want, then I pay the consequences: it's my business».", feedback: "Taking your own consequences is a form of freedom. Sometimes, though, the consequences fall on others too." },
        { text: "I say: «Then we're not really free: we depend on rules and on others».", feedback: "Sartre would say that not choosing is also a choice. The environment and others' expectations weigh: how much, and can they be changed?" }
      ] },
    { id: "regole", icon: "🏛️", theme: "Justice", title: "An unjust rule",
      situation: "At school there's a rule that seems unjust to you: whoever arrives late stays out even if they had a good reason. You want to contest it.",
      question: "When a rule is unjust, what can be done?",
      why: { q: "When a law is unjust, what can be done?", a: "Civil disobedience, as Thoreau called it and as Gandhi practiced, is not violence: it's saying publicly «this law is wrong» and accepting the consequences to change it. Antigone, in Sophocles' tragedy, defies an unjust law in the name of a greater duty. But there are those who think laws must be respected anyway." },
      options: [
        { text: "I talk calmly with the representatives and the school, and propose a different rule.", feedback: "Proposing a change through dialogue takes time and listening. Someone may object that official channels are slow." },
        { text: "I don't respect the rule and say it openly, facing the consequences.", feedback: "Saying publicly that a rule is wrong and accepting the consequences is the path Thoreau and Gandhi called civil disobedience. The question is whether it opens change or breaks coexistence." },
        { text: "I organize a protest with classmates, with signs and speeches, without violence.", feedback: "Demonstrating is a right and makes the problem visible. To change a rule, though, you also need someone who listens to the reasons." }
      ] },
    { id: "pena", icon: "⚖️", theme: "Justice", title: "What is punishment for?",
      situation: "A classmate broke a school window playing ball. Some ask for an exemplary punishment, others say it's enough for him to repair the damage.",
      question: "Why do we punish?",
      why: { q: "What is punishment for?", a: "Revenge hurts to return hurt, while justice seeks to repair and prevent repetition. Cesare Beccaria, in the eighteenth century, held that punishments must be just and humane, not cruel. Punishing can serve to teach, not to make suffer. There are also those who ask for a harsher punishment." },
      options: [
        { text: "I propose: the classmate helps repair the damage and nobody humiliates him.", feedback: "Repairing the damage gives the chance to make up for it. Someone also asks for a clear consequence, so as not to send the message that breaking costs nothing." },
        { text: "I ask for an exemplary punishment: if nobody pays, others will think it can be done.", feedback: "An exemplary punishment scares whoever watches, but it can teach only fear. Beccaria asked for just and humane punishments: the question is what really helps you understand the mistake." },
        { text: "I propose not to punish him: it was a game, and he already apologized.", feedback: "Forgiving a mistake without guilt can help. A broken window, though, stays broken: who takes charge of the damage?" }
      ] },
    { id: "diversita", icon: "🌏", theme: "Prejudice", title: "The stereotype",
      situation: "In a discussion someone says: «People from that place are all like that». You know a person from that place who is completely different.",
      question: "What does «prejudice» mean?",
      why: { q: "What is a prejudice?", a: "A prejudice judges before knowing: it puts a label on millions of people. It's an idea without examination. An antidote is knowing, listening, and asking: «Who says so? On what evidence?» Sometimes though judging in a hurry helps to orient yourself." },
      options: [
        { text: "I say: «I know a person from that place and they're not like that».", feedback: "Telling a concrete person counters a label. A single example, though, can be taken as an exception." },
        { text: "I say nothing: arguing would reinforce whoever just wants to provoke me.", feedback: "Silence can avoid a fight. It leaves it to pass as an ordinary idea, though: what happens to whoever listens?" },
        { text: "I answer with a joke: «And I thought I was unique». Maybe they understand they're generalizing.", feedback: "Irony can make you think without attacking. It can also be misunderstood, or give the idea that prejudice is only a joke." }
      ] },
    { id: "mondo", icon: "🕊️", theme: "War and peace", title: "Can war be justified?",
      situation: "In class we talk about a country at war. A classmate says: «If they attack you, you must answer with force». Another: «War never solves anything».",
      question: "Can war be just?",
      why: { q: "Is peace harder than war?", a: "War seems like a quick solution, but it leaves rubble and hatred. Philosophers like Kant imagined a «perpetual peace» founded on right and dialogue. Building peace takes more courage than shooting. But there are those who think force is sometimes needed to defend yourself." },
      options: [
        { text: "I say: «War is always wrong: even answering with weapons makes violence grow».", feedback: "Pacifism puts nonviolence as a principle, not as a last resort. The question it poses is uncomfortable: can you stay pacifist in front of whoever attacks?" },
        { text: "I say: «If they attack us, we must answer with force: peace is defended that way too».", feedback: "Armed defense asks how to stop aggression without becoming aggressors. The question is where defense ends and war begins." },
        { text: "I say: «War must be avoided with dialogue and right; weapons are the last resort».", feedback: "Right and dialogue take time and have many failures. Kant imagined a «perpetual peace» founded on right: a difficult ideal." }
      ] },
    { id: "ambiente", icon: "🌡️", theme: "Environment", title: "The climate and my life",
      situation: "You hear about climate change: melting glaciers, strange seasons, extreme events. You think: «But what can I do?»",
      question: "Whose is the responsibility for the planet?",
      why: { q: "Do small gestures count for the climate?", a: "The climate is a «common good»: nobody owns it and everyone damages or cares for it. If everyone thinks «only I do it», in the end nobody does anything. Changing habits and asking for just laws are two sides of the same responsibility. But does a small gesture really make a difference?" },
      options: [
        { text: "I change my habits and take part in initiatives for the climate.", feedback: "Personal commitment and collective commitment together: the planet is everyone's home. A single gesture weighs little: the question is whether, repeated and asked by many, it changes the rules too." },
        { text: "I go on with my life as usual: my part is so small it changes nothing.", feedback: "If everyone thinks like that, the sum is zero. A single gesture, though, by itself doesn't stop the glaciers: just laws and collective choices are also needed." },
        { text: "I take part in a protest and ask for stricter laws, but I don't change my habits.", feedback: "Asking for just rules shifts the problem onto systems. The question is whether you can ask of others what you don't do." }
      ] },
    { id: "animali", icon: "🐄", theme: "Animal rights", title: "Animals and our plate",
      situation: "At the table someone says: «Animals are made to be eaten». You think of the animals we love, like dogs and cats.",
      question: "What relationship do we have with animals?",
      why: { q: "How do we treat animals?", a: "Animals feel pain, fear and affection. The philosopher Peter Singer, in the twentieth century, asked that animals' interests be considered, not only humans'. Eating meat is not a crime, but asking how we treat animals is a serious ethical question. There are those who choose not to eat them and those who think differently." },
      options: [
        { text: "I say: «We can eat meat, but we shouldn't make animals suffer needlessly».", feedback: "This position accepts farming and asks for limits. Singer asks to consider animals' interests: how much weight do they have compared to taste?" },
        { text: "I say: «Eating meat is normal: animals are raised for this».", feedback: "It's the position of whoever looks at an ancient practice. The question remains whether the fact that something has always been done makes it right." },
        { text: "I say: «If we know they suffer, we shouldn't eat them: animals are not food».", feedback: "Choosing not to eat meat is an ethical position with its own logic. Presenting it as a rule for everyone asks to explain why and to leave space for those who think differently." }
      ] },
    { id: "felicita", icon: "🌞", theme: "Happiness", title: "I want more",
      situation: "You just received a gift you wanted. You're happy. After two days you see something new and think: «I'd need that too».",
      question: "What is happiness?",
      why: { q: "What makes us happy?", a: "Desire lights up again and again: as soon as you get it, another is born. Epicurus distinguished natural desires, like food and friendship, from vain desires, like luxury and success. There are those who think happiness is not having everything, but enjoying what counts." },
      options: [
        { text: "I stop to enjoy what I have and ask myself: «What do I really need?»", feedback: "Distinguishing desire and need is one of the oldest lessons. Sometimes, though, the desire for something new pushes you to discover." },
        { text: "I start saving to buy it: a goal gives me the wish to act.", feedback: "A project can give energy and satisfaction. The question is whether happiness comes with the object or with the path." },
        { text: "I think happiness is having everything you desire.", feedback: "Desiring a lot can push you far. Does that mean whoever has little can't be happy? Epicurus distinguished natural needs from vain desires." }
      ] },
    { id: "successo", icon: "🏆", theme: "Success", title: "The highest grade",
      situation: "In class there's someone who always has the highest grade and is admired by all, and someone who studies a lot but gets low grades. You wonder what it means to «succeed».",
      question: "What does it mean to succeed?",
      why: { q: "What does it mean to succeed?", a: "A ranking measures one thing: a performance. A successful life can also include kindness, curiosity, honesty and relationships. Aristotle called «eudaimonia» the flourishing of the person: not winning against others, but becoming fully yourself. But success also counts for building your future." },
      options: [
        { text: "I say: «Succeeding means becoming the person I can be».", feedback: "The idea of flourishing as a person comes from Aristotle, who called it «eudaimonia». It doesn't say what to do when reality asks for grades and results." },
        { text: "I say: «Succeeding means being first in class: whoever is good shows it in grades».", feedback: "The ranking is a simple way to understand who understood. It measures a performance, not everything a person can do." },
        { text: "I say: «If I'm not first, for me it's a failure».", feedback: "This idea pushes you to commit and scares you. Asking whether the race is against others or against yourself changes the way you study." }
      ] },
    { id: "potere", icon: "👑", theme: "Power", title: "The group's boss",
      situation: "In the group there's a nice boy who decides everything: who takes part, what is done, who stays out. The others don't dare contradict him.",
      question: "What makes power legitimate?",
      why: { q: "What makes power legitimate?", a: "Whoever has power can use it for everyone's good or only for themselves. Plato and Aristotle said just power is the one that serves the community, not whoever holds it. Even the «boss» of a group of friends must listen, otherwise they command instead of leading. There are those who think a boss should decide alone, without too much discussion." },
      options: [
        { text: "I propose that decisions be taken together, also listening to whoever never speaks.", feedback: "Deciding together gives voice to everyone, but can be slow. Plato and Aristotle asked that power serve the community: how much time are you willing to give to listening?" },
        { text: "I stay silent: arguing with the boss would exclude me from the group.", feedback: "Staying in the group has value. Being silent, though, leaves all decisions to only one person." },
        { text: "I go away with those who think like me: maybe it's better in a smaller group.", feedback: "Leaving can protect you from an environment that doesn't work. It leaves the group as it was, though, and whoever stays without an alternative." }
      ] },
    { id: "consenso", icon: "🤝", theme: "Pressure", title: "Saying no to friends",
      situation: "Friends push you to do something you're not convinced of — breaking a rule, teasing someone, trying something risky. They say: «If you're our friend, you do it».",
      question: "How much do others count in my choices?",
      why: { q: "Can saying «no» be an act of freedom?", a: "Freedom is not doing what everyone does: it's choosing according to your own conscience. Kant said: «Have the courage to use your own understanding». Saying «no» to friends takes courage, but a friendship that blackmails is not true friendship. But there are those who think always saying no leads to staying alone." },
      options: [
        { text: "I say: «I love you, but I won't join on this».", feedback: "Saying «no» calmly leaves dialogue open. There's the risk of staying alone: the question is what a friendship really is." },
        { text: "I do what they say: for this once I don't want to argue.", feedback: "Giving in can keep the peace. Asking whether the price is only an evening or a part of yourself is already a way of choosing." },
        { text: "I say: «If you're my friends, you should understand» and I leave.", feedback: "The phrase tests the friendship and makes clear something isn't right. It can also close the door to an explanation." }
      ] },
    { id: "tempo", icon: "⏳", theme: "Time", title: "Boredom",
      situation: "You have nothing to do, the phone is dead and it's raining outside. You're bored. You start looking at the ceiling.",
      question: "Is boredom an evil or can it be useful?",
      why: { q: "Is boredom an evil or can it be useful?", a: "When there's nothing to do, the mind starts searching. Philosophers and artists often had their best ideas in empty moments. Pascal said man flees boredom so as not to think about important questions. But boredom can also weigh." },
      options: [
        { text: "I let boredom be for a while and then try to invent something: I write, draw, observe.", feedback: "Boredom can leave space for creativity. It doesn't happen to everyone right away: there are those who are only bored." },
        { text: "I watch videos until the phone charges: at least time passes.", feedback: "Filling the emptiness is easy, and sometimes that's exactly what's needed. The question is whether afterwards time passed or was consumed." },
        { text: "I call a friend to go out: boredom is beaten by seeking company.", feedback: "Seeking company is a way not to stay alone with the emptiness. Pascal said man flees boredom so as not to think about important questions." }
      ] },
    { id: "sofferenza", icon: "💔", theme: "Good and evil", title: "Why pain?",
      situation: "You see a report on children suffering from a war or an illness. You wonder: «If the world was created well, why does evil exist?»",
      question: "Why does suffering exist?",
      why: { q: "Why do philosophers ask why evil exists?", a: "Because it's one of the oldest questions: if there is a good God, why does innocent pain exist? Some answer that man is free and can choose evil; others that pain remains a mystery never to be justified. The question remains the hardest task of reason." },
      options: [
        { text: "I say: «I can't explain it, but I can do something for whoever suffers».", feedback: "Recognizing you have no explanation and acting can do more than a theory. The question remains: why precisely the innocent?" },
        { text: "I say: «If all this pain exists, then the world can't have been created well».", feedback: "It's the question philosophers call «the problem of evil». Whoever answers speaks of human freedom; others say pain remains a mystery." },
        { text: "I say: «Suffering always has a meaning, even if we don't see it».", feedback: "Looking for meaning in pain can help bear it. For whoever suffers, though, an explanation isn't always enough." }
      ] },
    { id: "fede", icon: "🪔", theme: "Faith", title: "Believing and doubting",
      situation: "A friend believes in God, another says they don't believe. Each asks you: «What do you think?» You don't have a sure answer.",
      question: "Can you doubt and have faith?",
      why: { q: "Can you doubt and have faith?", a: "Believing without ever asking yourself questions can be habit, not faith. Augustine and Thomas Aquinas tried to understand what they believed, and doubt pushed them to study. Respecting whoever believes and whoever doesn't is the basis of coexistence. There are those who think doubt distances you from faith and those who think it strengthens it." },
      options: [
        { text: "I say: «I'm still thinking about it, and I respect whoever believes and whoever doesn't».", feedback: "Carrying the question with you is an honest position. Some say that, without an answer, you can't choose." },
        { text: "I say: «I believe, and I trust whoever taught me to believe».", feedback: "Trusting a tradition and people you care about is a way of believing. Augustine and Thomas tried to understand what they believed: can believing and asking coexist?" },
        { text: "I say: «I don't know and I don't ask myself: there are more important things».", feedback: "Leaving the question open is a choice. Doubt, for others, is not lack of faith but a road to understand it better." }
      ] },
    { id: "identita", icon: "🪞", theme: "Identity", title: "Who am I?",
      situation: "They ask you to describe yourself in three words. You write: «student, child, friend». Then you think: «But if I change school and friends? Who am I really?»",
      question: "What makes me myself over time?",
      why: { q: "What makes me myself over time?", a: "Roles change: school, friends, habits. What remains is the memory of what we lived, the values we choose, the way we think. Locke said identity is the continuity of consciousness; Hume, that we are a stream of experiences. There are also those who think our choices change us so much that we become other people." },
      options: [
        { text: "I say: «It's my choices and the people I love that make me myself».", feedback: "Identity as a story you build is an ancient answer. Locke tied it to memory; Hume said we are a stream of experiences." },
        { text: "I say: «I'm my roles: student, child, friend».", feedback: "Roles tell us where we stand in the world. If they all change together, the question «who am I?» makes itself heard again." },
        { text: "I say: «I'm how others see me».", feedback: "Others' gaze builds part of us. What remains if others change their mind?" }
      ] },
    { id: "apparenza", icon: "📷", theme: "Beauty", title: "Filters and the mirror",
      situation: "On social media everyone seems perfect: lights, filters, smiles. You look in the mirror and think: «Why aren't I like them?»",
      question: "What makes a person beautiful?",
      why: { q: "What makes a person beautiful?", a: "The perfect images of social media show only a chosen and retouched instant. Behind every «perfect» photo there's an ordinary life, with insecurities and difficult days. There are those who think true beauty isn't a mask, but the harmony between what we are and what we show. But a beautiful photo can also be a way of playing with your own image." },
      options: [
        { text: "I say: «Perfect photos are only a chosen moment: I'm worth what I am».", feedback: "Dismantling the deception of perfection helps not to compare yourself with retouched images. The need to please, though, doesn't turn off with a phrase." },
        { text: "I retouch my photos with filters: that way I like myself more.", feedback: "The filter can be a game or a mask. The question is whether it serves to show a side of you or to hide a part you don't love." },
        { text: "I say: «It matters to me to please: appearance is the first way others know me».", feedback: "Taking care of your appearance is normal and says something about you. How much does others' judgment count more than how you feel?" }
      ] },
    { id: "compromesso", icon: "🚋", theme: "Ethics", title: "The trolley dilemma",
      situation: "Imagine a trolley rolling without brakes toward five people. You can pull a lever to divert it onto another track, where there's one person. What do you do?",
      question: "Can you do a harm to avoid a greater harm?",
      why: { q: "Why does the trolley dilemma divide philosophers?", a: "Because it puts in tension two principles: «never harm an innocent» and «save the greatest number of people». A utilitarian approach tends to favor the choice that saves more lives; for Kant, instead, you must never treat a person only as a means. There's no easy answer: the value of the dilemma is to force us to think." },
      options: [
        { text: "I say: «I pull the lever: saving five lives is worth more than one».", feedback: "A utilitarian approach looks at consequences: saving five lives is worth more than one. It remains to ask whether an innocent person can be treated as a means for a greater end." },
        { text: "I say: «I don't pull the lever: I can't use a person as a means».", feedback: "A Kantian approach asks never to treat a person only as a means, not even to save others. You can object that not choosing leaves five people dead." },
        { text: "I say: «I don't pull the lever: I didn't tie those people to the tracks».", feedback: "Some hold that without an action there's no guilt. Others answer that not acting has consequences too: not choosing is still a choice." }
      ] },
    { id: "promessa_verita", icon: "🤫", theme: "Loyalty", title: "The promise and the truth",
      situation: "You promised your best friend not to tell a secret of his. You discover though that that secret could put another person in difficulty.",
      question: "What do you do when loyalty and truth clash?",
      why: { q: "Why do some dilemmas have no easy answer?", a: "Because different values come into play here: loyalty toward a friend, responsibility toward whoever could be harmed, truth and the consequences of our actions. Kant would say you never lie; utilitarianism would look at consequences. The dilemma doesn't serve to guess the right answer: it serves to learn to weigh values and to look for solutions that don't betray anyone." },
      options: [
        { text: "I keep the promise, but try to convince the friend to tell the truth himself.", feedback: "A way that respects loyalty and responsibility, when it works. The other person, though, may not agree." },
        { text: "I tell everything, because truth comes before every promise.", feedback: "Putting truth and responsibility toward others first is a choice among clashing values. Kant would say you never lie; utilitarianism would look at consequences." },
        { text: "I look for another solution: I talk with a trusted adult without betraying anyone.", feedback: "A third way: not breaking the bond and not turning your back on whoever is in difficulty. That too is a way of reasoning." }
      ] },
    { id: "sapere", icon: "📚", theme: "Knowledge", title: "What is studying for?",
      situation: "One day you wonder: «Why must I study things I might not use later? What is school for?»",
      question: "What do we learn at school, besides subjects?",
      why: { q: "What do we learn at school?", a: "Studying trains thought: to read, to discuss, to recognize a mistake, to understand the world. Socrates said a life without inquiry isn't worth living. Notions change, but the ability to think stays forever. There are those who think at school we learn mainly rules and habits." },
      options: [
        { text: "I say: «I study also to learn to think and understand the world, not only for grades».", feedback: "School trains thought: reading, discussing, recognizing a mistake. Notions change, the ability to think stays; but grades also open doors." },
        { text: "I say: «I study to have a good job: the rest is wasted time».", feedback: "Seeing school as a passage toward work is realistic. Work changes, and the world with it: how long does a qualification taken without understanding last?" },
        { text: "I say: «I study because I must: without school you go nowhere».", feedback: "Recognizing an obligation is honest. Socrates said a life without inquiry isn't worth living: what remains of study when the obligation ends?" }
      ] },
    { id: "famiglia", icon: "🏠", theme: "Family", title: "The argument with parents",
      situation: "You want to go to a party, but your parents say no. You argue and raise your voice. Then you go to your room and slam the door.",
      question: "What do you do when you're in conflict with whoever loves you?",
      why: { q: "What do you do when you're in conflict with whoever loves you?", a: "Where there are different people, there are also different opinions. Conflict can be useful: the problem is not knowing how to face it. Listening to the other's reasons and explaining your own calmly is called «dialogue», and it's the basis of common life. But sometimes arguing leaves wounds." },
      options: [
        { text: "After calming down, I go talk about it calmly.", feedback: "Turning an argument into dialogue takes time. The other side isn't always ready to listen." },
        { text: "I stay in my room: now talking to them would only make me shout again.", feedback: "Taking time protects from the worst. Silence, though, can become a weapon: the other doesn't know what you think." },
        { text: "I say: «You never understand me!» and slam the door.", feedback: "The phrase accuses, it doesn't explain: it leaves the other defending themselves and doesn't say what you want. Trying to say what you want and what you fear is harder, and can change the argument." }
      ] },
    { id: "futuro", icon: "🔭", theme: "Future", title: "And after?",
      situation: "The choice of high school approaches. Everyone has an opinion: parents, friends, teachers. You're afraid of being wrong.",
      question: "How do you face the uncertainty of the future?",
      why: { q: "Why can't we know everything in advance?", a: "Because the future isn't written: it's built with today's choices. There's no perfect choice that guarantees everything; there's the choice that, reasoning, resembles us most. Kierkegaard said: «Life is understood looking backward, but must be lived looking forward»." },
      options: [
        { text: "I gather information, listen to advice and then choose what resembles me most.", feedback: "Informing yourself and choosing is a solid path. There's no perfect choice: there's the one that, reasoning, resembles us most." },
        { text: "I let my parents choose: they know the world better than me.", feedback: "Trusting whoever has more experience is reasonable. The question is whether you'll feel that choice yours in five years." },
        { text: "I choose the same school as my friends: being together is important.", feedback: "Being with friends is nice, but high school lasts years: asking whether it's right for you is another question." }
      ] },
    { id: "soldi", icon: "💳", theme: "Consumption", title: "Buying to be happy",
      situation: "Advertising says: «Buy it! You'll be happy». You saw a pair of «branded» shoes everyone wants. They cost a lot.",
      question: "Do things make us happy?",
      why: { q: "Do things make us happy?", a: "Often advertising doesn't propose only an object: it associates the purchase with an image of happiness, success or belonging. Zygmunt Bauman analyzed a society in which consumption contributes to building identity and desires. This doesn't mean buying is always wrong: the question is whether we're choosing or following a desire built by others. Sometimes a purchase really makes you happy." },
      options: [
        { text: "I buy them: I really like them and I've saved up for this.", feedback: "A chosen desire and savings are a valid reason. Asking whether you like the shoe or the idea of having it is part of the choice." },
        { text: "I don't buy them: if I want them only because everyone has them, I'm buying an image.", feedback: "Distinguishing what you want from what they want you to desire is a form of freedom. Sometimes a desired object is also a way of being with others." },
        { text: "I buy them on installment: advertising says I'll be happy and I don't want to wait.", feedback: "Installments spread the cost and ask for months of payments. Bauman speaks of a society in which consumption builds identity: the question is who decides what you need." }
      ] }
  ];
})();