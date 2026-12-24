/* Gufo Perché — contenidos en español. */
window.GUFO_I18N = window.GUFO_I18N || {};
window.GUFO_I18N.es = {
  ui: {
    skip: "Ir al juego",
    tagline: "Aquí crecen pequeños filósofos",
    installTitle: "Instalar el juego",
    install: "Instalar",
    soundTitle: "Sonido",
    soundOn: "Sonido activado",
    soundOff: "Sonido desactivado",
    aboutTitle: "Para padres y docentes",
    eyebrow: "Filosofía y ética para la escuela primaria",
    heroTitle: "¡Hola, soy Búho Porqué!",
    heroText: "Te acompaño por un sendero de preguntas. No hay respuestas para aprender de memoria: ¡ganas cuando piensas bien!",
    statStars: "estrellas",
    statDone: "etapas hechas",
    start: "Empezar el sendero",
    continue: "Continuar el sendero",
    restart: "Empezar de nuevo",
    homeHint: "Para 6 a 10 años · Funciona sin internet · Se instala como app",
    map: "Mapa",
    next: "Siguiente",
    finish: "Ver el final",
    finaleEyebrow: "Sendero completado",
    finaleTitle: "¡Qué filósofo te has vuelto!",
    replay: "Jugar otra vez",
    toMap: "Volver al mapa",
    footer: "Inspirado en Atenea, diosa de la sabiduría, y en la lechuza de Minerva de Hegel.",
    bestChoice: "¡Pensamiento profundo!",
    goodChoice: "¡Buen pensamiento!",
    confirmReset: "¿De verdad quieres empezar de nuevo? Las estrellas volverán a cero.",
    resetDone: "Sendero reiniciado. ¡Otra vez desde el principio!",
    installed: "¡Búho Porqué está instalado! Lo encuentras entre tus apps.",
    installHint: "Para instalarlo, usa el menú del navegador: «Instalar aplicación» o «Añadir a pantalla de inicio».",
    offlineReady: "¡Listo! El juego funciona también sin internet."
  },
  about: {
    p1: "Búho Porqué es un juego educativo de filosofía y ética para niños y niñas de escuela primaria (6–10 años). Diez etapas guían al niño a razonar sobre la amistad, la verdad, la justicia, las normas, el valor, la diferencia, la naturaleza, las promesas, el conocimiento y la felicidad.",
    p2: "No hay respuestas para aprender de memoria. En cada etapa el niño elige entre varias opciones y recibe una explicación que abre una nueva pregunta. Así entrena la escucha, la empatía y el pensamiento crítico.",
    p3: "El juego no recoge datos, no tiene publicidad y funciona sin internet. El progreso se queda solo en el dispositivo. Se puede instalar como app en el móvil, la tablet o el ordenador.",
    tips: [
      "Jugad juntos: preguntad al niño «¿por qué?» antes de elegir.",
      "No hay respuesta incorrecta: cada elección recibe una explicación.",
      "Retomad los dilemas en la escuela o en la cena para practicar el diálogo."
    ],
    credit: "El nombre nace de Atenea, diosa griega de la sabiduría, y de la lechuza de Minerva de Hegel, símbolo del pensamiento que alza el vuelo. Inspirado en la Filosofía para Niños de Matthew Lipman."
  },
  ranks: [
    { min: 0, name: "Búho curioso", text: "Has empezado el sendero de los porqués. Cada pregunta es un paso adelante: ¡sigue explorando!", quote: "«La filosofía comienza con el asombro.» — Platón" },
    { min: 0.4, name: "Búho pensador", text: "Estás aprendiendo que pensar es como caminar: un paso cada vez, con calma.", quote: "«Solo sé que no sé nada.» — Sócrates" },
    { min: 0.7, name: "Búho sabio", text: "Tus respuestas muestran que piensas en las consecuencias y en los demás. ¡Bien hecho!", quote: "«Pienso, luego existo.» — Descartes" },
    { min: 0.9, name: "Gran filósofo", text: "Escuchaste, reflexionaste y elegiste con el corazón y con la cabeza. El sendero es tuyo: ¡ahora construye otros!", quote: "«La lechuza de Minerva alza el vuelo al caer la tarde.» — Hegel" }
  ],
  cards: [
    {
      id: "segreto", icon: "🤝", theme: "Amistad", title: "El secreto de la amiga",
      situation: "Giulia te confía un secreto. Luego te dice: «Prométeme que no se lo dirás a nadie». Al día siguiente, otra compañera te pregunta si es verdad lo que ha oído sobre Giulia.",
      question: "¿Vale más una promesa o la curiosidad?",
      options: [
        { text: "No respondo y cambio de tema. Una promesa hecha a una amiga es un tesoro: si lo pierdes, ella ya no confía en ti.", stars: 2, feedback: "Has protegido la confianza de Giulia. La lealtad es una de las primeras formas de justicia: yo confío en ti, tú confías en mí." },
        { text: "Lo cuento todo: quizá no es un secreto tan importante.", stars: 1, feedback: "¡La curiosidad es una buena cualidad! Pero pregúntate: si fueras Giulia, ¿cómo te sentirías? A veces pensar en el lugar del otro ayuda a elegir." },
        { text: "Respondo: «No puedo hablar de Giulia. Si quieres, te cuento algo mío».", stars: 2, feedback: "¡Gran idea! Así proteges el secreto y no dejas a la otra compañera con las manos vacías. Se llama lealtad." }
      ]
    },
    {
      id: "vaso", icon: "🔍", theme: "Verdad", title: "El jarrón roto",
      situation: "Juegas a la pelota en el salón. La pelota golpea el jarrón favorito de la abuela y el jarrón cae. Nadie te ha visto. Mamá pregunta: «¿Quién ha roto el jarrón?»",
      question: "¿Decir la verdad es siempre la mejor elección?",
      options: [
        { text: "Digo: «He sido yo, lo siento».", stars: 2, feedback: "Decir la verdad es difícil y por eso mismo es valiente. A quien es sincero se le puede perdonar más fácilmente." },
        { text: "Digo que ha sido el gato.", stars: 1, feedback: "¡Un poco como Pinocho! Pero las mentiras pesan y, cuando se descubren, hacen perder la confianza. Imagina cómo te sentirás después." },
        { text: "No respondo y me voy a mi cuarto.", stars: 1, feedback: "El silencio es cómodo, pero el problema sigue ahí. A veces una frase difícil dicha con calma resuelve más que cien disculpas." }
      ]
    },
    {
      id: "torta", icon: "⚖️", theme: "Justicia", title: "El último trozo de tarta",
      situation: "Para la merienda hay un solo trozo de tarta y sois tres. Todos lo quieren. No hay ninguna norma.",
      question: "¿Cómo se decide de forma justa?",
      options: [
        { text: "Propongo dividirla en tres trozos iguales.", stars: 2, feedback: "Dividir en partes iguales es una idea antigua y sabia. Se llama justicia: dar a cada uno su parte." },
        { text: "La cojo yo: he llegado antes.", stars: 1, feedback: "«He llegado antes, me toca a mí» es una norma… pero ¿es justa para todos? Quien se queda sin tarta, ¿qué piensa de ti?" },
        { text: "Propongo: la corta uno de nosotros, pero elige el último.", stars: 2, feedback: "¡Genial! Si quien corta elige al final, hará los trozos lo más iguales posible. Es un truco de justicia que se usa de verdad." }
      ]
    },
    {
      id: "regole", icon: "📜", theme: "Normas", title: "La norma que no entiendo",
      situation: "En la escuela hay una norma: «No se corre en el pasillo». Pero hoy tienes muchas ganas de correr y el pasillo está vacío.",
      question: "¿Por qué seguir una norma aunque nadie mire?",
      options: [
        { text: "No corro. La norma también sirve para mí: si todos corrieran, alguien se haría daño.", stars: 2, feedback: "¡Has encontrado el sentido de la norma! Leibniz decía que una norma justa vale para todos, como una ley de las matemáticas." },
        { text: "Corro despacito, así no hago daño a nadie.", stars: 1, feedback: "Buscas un acuerdo, ¡qué listo! Pero cuidado: si cada uno decide solo cuándo romper la norma, la norma deja de existir." },
        { text: "No corro solo porque está la maestra.", stars: 1, feedback: "Así la norma se vuelve un miedo y no una elección. El verdadero filósofo sigue la norma porque ha entendido para qué sirve." }
      ]
    },
    {
      id: "coraggio", icon: "🦁", theme: "Valor", title: "La burla",
      situation: "En el patio dos amigos tuyos se ríen de un compañero y le ponen un apodo feo. Te miran para ver si tú también te ríes.",
      question: "¿Qué hace un amigo valiente?",
      options: [
        { text: "No me río y digo: «Parad, no tiene gracia».", stars: 2, feedback: "Parar una burla es difícil, porque corres el riesgo de quedarte solo. Pero así te conviertes en un punto de referencia para los demás." },
        { text: "Me río un poquito, solo para no quedarme fuera del grupo.", stars: 1, feedback: "Quieres que te acepten, y eso es normal. Pero pregúntate: ¿es más importante reír con ellos o sentirte bien contigo mismo?" },
        { text: "No digo nada y me alejo.", stars: 1, feedback: "Alejarse ya es mejor que reírse. Pero tu compañero se queda solo. A veces basta una frase amable para cambiar el día de alguien." }
      ]
    },
    {
      id: "diversita", icon: "🌍", theme: "Diferencia", title: "La compañera nueva",
      situation: "Llega a clase una compañera que viene de lejos. Habla tu idioma con dificultad y come cosas que no conoces.",
      question: "¿Qué significa conocer a alguien?",
      options: [
        { text: "Me acerco y le pido que me deje probar su comida y que me enseñe una palabra de su idioma.", stars: 2, feedback: "¡Qué buena idea! Conocer es como viajar sin moverse. Sócrates decía: «Solo sé que no sé nada»: quien sabe que no sabe tiene ganas de aprender." },
        { text: "Me quedo con mis amigos de siempre y espero a que ella se acerque.", stars: 1, feedback: "Esperar no está mal, pero el primer paso es el más difícil. Y muchas veces quien llega nuevo tiene más miedo que tú." },
        { text: "La miro de lejos: es demasiado diferente de mí.", stars: 1, feedback: "«Diferente» es una palabra que existe solo mientras no conoces. En cuanto la conoces, la diferencia se vuelve un descubrimiento." }
      ]
    },
    {
      id: "natura", icon: "🌳", theme: "Naturaleza", title: "El papel en el suelo",
      situation: "En el parque encuentras un papel en el suelo y un árbol grande con una rama que parece enferma. Tus amigos ya van hacia los columpios.",
      question: "¿De quién es el mundo en el que vivimos?",
      options: [
        { text: "Recojo el papel y aviso a un adulto de la rama enferma.", stars: 2, feedback: "El planeta no tiene dueño: es de todos y también un poco tuyo. Cuidarlo es una forma de justicia hacia quienes vendrán después de nosotros." },
        { text: "Lo dejo: el papel no es mío.", stars: 1, feedback: "Tienes razón, no lo has tirado tú. Pero si nadie lo recoge, el parque es de todos y de nadie. A veces «no es mío» es solo una excusa cómoda." },
        { text: "Recojo el papel, pero no digo nada de la rama.", stars: 1, feedback: "¡Ya haces mucho! Pero la rama enferma puede caer: hablar con un adulto te protege a ti y a los demás." }
      ]
    },
    {
      id: "promesse", icon: "🤞", theme: "Promesas", title: "La fiesta y la promesa",
      situation: "Le prometiste a Marco que hoy jugarías en su casa. Luego te invitan a la fiesta más bonita del año, justo a la misma hora.",
      question: "¿Se puede romper una promesa?",
      options: [
        { text: "Voy a casa de Marco y le propongo ir juntos a la fiesta después.", stars: 2, feedback: "Cumples tu palabra y buscas una solución para todos. Una promesa es un puente entre tú y el otro: si lo quitas, quedáis separados." },
        { text: "Voy a la fiesta. Marco lo entenderá.", stars: 1, feedback: "Quizá lo entienda, pero quizá se sienta poco importante. Preguntarse «¿y si lo hiciera él a mí?» es una buena forma de elegir." },
        { text: "Voy a la fiesta solo si antes aviso a Marco y le propongo otro día.", stars: 2, feedback: "Tienes razón: a veces no se puede hacer todo. Pero decir la verdad con tiempo es muy distinto a desaparecer." }
      ]
    },
    {
      id: "domanda", icon: "💡", theme: "Conocimiento", title: "La pregunta difícil",
      situation: "La maestra hace una pregunta y tú no sabes la respuesta. Un compañero te susurra una respuesta equivocada, pero parece seguro.",
      question: "¿Quién es más sabio: quien sabe o quien quiere aprender?",
      options: [
        { text: "Levanto la mano y digo: «No lo sé, pero me gustaría descubrirlo».", stars: 2, feedback: "¡Maravilloso! Sócrates decía que era sabio solo porque sabía que no sabía. La curiosidad es el motor del conocimiento." },
        { text: "Respondo lo que me ha dicho mi compañero, para no quedarme callado.", stars: 1, feedback: "Quedarse callado a veces da vergüenza, es verdad. Pero repetir algo sin entenderlo no te hace crecer. El valor de decir «no lo sé» se aprende." },
        { text: "No respondo y espero que la maestra elija a otro.", stars: 1, feedback: "Esperar que la pregunta pase funciona… durante un minuto. Pero las preguntas que no haces se quedan dentro de ti." }
      ]
    },
    {
      id: "portafoglio", icon: "💛", theme: "Felicidad", title: "La cartera encontrada",
      situation: "En la acera encuentras una cartera con dinero y un documento. Nadie te ha visto. Piensas en algo que quieres comprar desde hace mucho tiempo.",
      question: "Las cosas tienen un valor, pero también una historia. ¿Cuál cuenta más?",
      options: [
        { text: "La llevo a un adulto o a la policía. Alguien quizá ha perdido mucho más que el dinero.", stars: 2, feedback: "Has pensado en la persona a la que le falta esa cartera. La empatía, es decir, sentir lo que siente el otro, es el corazón de la ética." },
        { text: "Me quedo el dinero: quien encuentra, se queda.", stars: 1, feedback: "Es un dicho antiguo: «quien encuentra, se queda». Pero un dicho no es una respuesta justa. Pregúntate quién estará llorando por esa cartera." },
        { text: "La dejo allí: no quiero problemas.", stars: 1, feedback: "Evitar problemas es comprensible. Pero tienes en las manos una oportunidad: con un pequeño gesto puedes ayudar a alguien que no conoces." }
      ]
    }
  ]
};
