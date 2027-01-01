/* The Owl Why — English, Family path: 10 questions to play with an adult. */
(function () {
  var L = window.GUFO_I18N.en;
  L.bands.famiglia.cards = [
    { id: "cena", icon: "🍽️", theme: "Listening", title: "Dinner without screens",
      situation: "At dinner everyone looks at their own phone. Someone tells something that happened today, but nobody raises their eyes.",
      question: "What do you gain by turning off the screen at the table?",
      why: { q: "Why is listening like opening a door?", a: "Because whoever listens opens a door: the other can come in with their story. Socrates spent his days asking questions and listening to answers. At the table, without screens, the same happens: you discover things you didn't know." },
      options: [
        { text: "I propose: let's put the phones in a basket for the whole dinner.", feedback: "A rule proposed together gives each their moment to speak. What changes at the table when someone tells a story and finds eyes looking at them?" },
        { text: "I keep my phone nearby, but answer whoever speaks.", feedback: "You can follow the conversation even with a phone in hand. Whoever speaks, though, notices if your gaze is elsewhere: what do they see?" },
        { text: "I leave things as they are: everyone does what they want.", feedback: "Everyone is free to choose. What is lost, though, when nobody raises their eyes? And what is gained?" }
      ] },
    { id: "orari", icon: "🏠", theme: "Rules", title: "House rules",
      situation: "At home there's a rule: the phone stays out of the bedroom in the evening. You think it's too strict.",
      question: "What are house rules for?",
      why: { q: "What are house rules for?", a: "A home is like a small community: without shared rules everyone would do what they want and arguments would arise. Rules can be an agreement, not chains. Aristotle too said man is an animal that lives together with others. But there are those who think a home needs fewer rules." },
      options: [
        { text: "I ask to talk calmly: «Why this rule?»", feedback: "Asking why is not disobeying: it's trying to understand and improve the agreement. What would you answer if you had to explain it?" },
        { text: "I respect it, but I still think it's too strict.", feedback: "Respecting a rule and not sharing it can coexist. What could change your mind? And what does whoever wrote it think?" },
        { text: "I propose to try it for a week and then talk about it.", feedback: "Trying a rule and evaluating it together is a way to decide without arguing. What should you look at to see if it works?" }
      ] },
    { id: "parola", icon: "💬", theme: "Forgiveness", title: "The harsh word",
      situation: "You argue with your brother and say a very harsh word to him. He shuts himself in his room.",
      question: "Can a word that hurt be mended?",
      why: { q: "What changes when we say sorry?", a: "Some think being right serves to win, while saying sorry serves to stay together. Words don't erase themselves, but they can be accompanied by a gesture: a «sorry» meant truly can change the mood of the whole house. Sometimes though saying sorry is hard, and sometimes a word alone isn't enough." },
      options: [
        { text: "I knock on the door and say: «Sorry, that word was unjust».", feedback: "A sincere «sorry» doesn't make you lose: it gets your brother back. The word stays, but the gesture changes the mood of the house." },
        { text: "I write him a note with «I'm sorry» and wait for him to read it.", feedback: "A note leaves the other the space to answer when they want. It's a way of saying «I'm here» without forcing the door." },
        { text: "I wait: maybe time fixes things by itself.", feedback: "Time helps, but silence sometimes weighs more than words. What can help reopen the conversation?" }
      ] },
    { id: "grazie", icon: "🌻", theme: "Gratitude", title: "Thanks for what?",
      situation: "Every day someone makes dinner, washes the dishes, helps you with homework. You almost never notice.",
      question: "What changes when you say «thank you»?",
      why: { q: "What changes when you say «thank you»?", a: "Whoever says «thank you» notices what they receive. It's not an empty formula: it's telling the other «I saw what you do for me». A thank you can be a gift given every day. But there are those who think thank you should be said only when needed." },
      options: [
        { text: "I say «thank you» and tell them what it meant to me.", feedback: "A thank you that says what you noticed lets the other know their gesture arrived. What changes for whoever receives it?" },
        { text: "I say «thank you», but distracted, while thinking of something else.", feedback: "A thank you said with the heart needs the eyes. Try looking at whoever helps you: the same phrase can sound different." },
        { text: "I don't say it: in the family it's normal, and I don't notice.", feedback: "It's true that it's normal, but precisely for this it can be precious. How would you feel if someone said it to you?" }
      ] },
    { id: "amico", icon: "🌧️", theme: "Listening", title: "The grey afternoon",
      situation: "A friend is sad and doesn't want to talk. The others say: «Leave him be, it'll pass».",
      question: "How do you stay close to someone who is sad?",
      why: { q: "How do you stay close to someone who is sad?", a: "Sadness sometimes doesn't ask for solutions, it asks for company. Staying there, without insisting, can tell the other: «you're not alone». That's what the ancients called friendship: a good shared even in silence. Sometimes though you also need to know how to say a word." },
      options: [
        { text: "I sit next to him and say: «I'm here».", feedback: "You offer an open door without forcing: it's a kind way to stay close. Even silence, next to someone, can say something." },
        { text: "I say something cheerful to distract him.", feedback: "Changing the air can help breathe. Sometimes, though, saying «it's nothing» switches off what he feels: asking what he needs is another path." },
        { text: "I leave him alone and text him later.", feedback: "A bit of space can help. What does a message later tell him? And what does today's silence tell him?" }
      ] },
    { id: "dieci", icon: "⏳", theme: "Time", title: "Ten minutes",
      situation: "Your little brother asks you to play. You answer: «Not now, I'm busy». He comes back three times.",
      question: "How much is the time you give to others worth?",
      why: { q: "How much is the time you give to others worth?", a: "It can't be made or bought: when you give it to someone, you give them a piece of your life. That's why ten attentive minutes can be worth more than an hour distracted. But there are those who think time for others should be longer." },
      options: [
        { text: "I tell him: «In ten minutes we'll play together: promise».", feedback: "You give him a precise time and keep it: this way he feels important. A short but true time is worth more than a long time promised and not given." },
        { text: "I say yes, but meanwhile I keep doing other things.", feedback: "Can you be present while doing other things? He notices, though, and risks being disappointed." },
        { text: "I say «not now» and go back to my things, as always.", feedback: "A closed «no» leaves the other not knowing when. Adding a time turns it into an appointment." }
      ] },
    { id: "promessa", icon: "🔑", theme: "Trust", title: "The promise",
      situation: "You had promised your cousin to go to the park today. Then you get offered something more fun.",
      question: "What holds a promise together?",
      why: { q: "Why is trust like a glass vase?", a: "Because it builds slowly and breaks in an instant. Whoever keeps a promise tells the other: «you can count on me». Trust can't be bought: it's earned day by day." },
      options: [
        { text: "I go to the park as promised and propose to the other to come too.", feedback: "You keep your given word and look for a solution for everyone. What changes for your cousin?" },
        { text: "I go with the other proposal and warn my cousin at the last moment.", feedback: "Warning avoids disappearing: the fact remains that the time he waited is lost. What value does the given word have?" },
        { text: "I ask my cousin if we can move the park to tomorrow.", feedback: "Moving a commitment is possible, if there's an agreement. It depends on how you say it and how much you care to keep it." }
      ] },
    { id: "muro", icon: "🎨", theme: "Truth", title: "The drawing on the wall",
      situation: "You drew with markers right on the hallway wall. Nobody saw you.",
      question: "Why is telling the truth at home so important?",
      why: { q: "Why is telling the truth at home so important?", a: "Whoever hides something must keep hiding it, and stays anxious. Whoever tells the truth, even when it's hard, becomes free again: can be helped and can fix the damage. But there are those who think a small lie sometimes avoids pain." },
      options: [
        { text: "I tell an adult right away and offer to clean it.", feedback: "Telling the truth and offering to repair helps make up for it. What changes if they find out later?" },
        { text: "I tell it later, when I find the right moment.", feedback: "Postponing is possible, but the thing stays there. What weighs more: the drawing or the silence?" },
        { text: "I try to erase it before anyone sees.", feedback: "Trying to repair by yourself is already a gesture. Erasing it completely, though, can make it invisible." }
      ] },
    { id: "opinione", icon: "🦁", theme: "Courage", title: "Saying my view",
      situation: "In the family they decide what to do on Sunday. Everyone wants something you don't like, and nobody asks you anything.",
      question: "How do you say your opinion without arguing?",
      why: { q: "How do you say your opinion without arguing?", a: "True courage can be saying what you think calmly, without silencing others. Whoever raises their voice wants to win; whoever speaks with respect wants to understand each other. Whoever is silent out of fear always lets others decide. Sometimes though shouting is the way someone expresses anger." },
      options: [
        { text: "I ask: «Can I say my view?» and explain what I'd prefer.", feedback: "Saying your idea with respect: this way others can really listen to it." },
        { text: "I wait for another moment to say it, when we are calmer.", feedback: "Choosing the right moment can help you be listened to. What changes saying it with a cool head?" },
        { text: "I point out that nobody asked me anything, calmly.", feedback: "Pointing out you were excluded is a way to say your view. How you say it changes the effect a lot." }
      ] },
    { id: "giorno", icon: "🤝", theme: "Care", title: "A hard day",
      situation: "An adult at home comes back tired from work, doesn't feel like talking and sits on the sofa.",
      question: "How do you take care of someone who is tired?",
      why: { q: "How do you take care of someone who is tired?", a: "You don't need to do big things to care: it's enough to notice the other. A glass of water, a silent hug, a game put away. These are small gestures, but they can say: «I see you». Some think small gestures aren't enough." },
      options: [
        { text: "I bring them a glass of water and say: «If you want, we'll play later».", feedback: "You noticed them and offered company without rushing them." },
        { text: "I ask them to play: I waited all day.", feedback: "It happens to want attention, but right now they need calm. A bit of waiting is a gift." },
        { text: "I leave them on the sofa and go back to my room, without saying anything.", feedback: "Even staying silent can be a way of respecting tiredness. Do they know you're there?" }
      ] }
  ];
})();