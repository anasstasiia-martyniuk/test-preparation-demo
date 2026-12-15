const questions = [
    {
        id: 1,
        type: "flashcard",
        topic: "Bloedsomloop",
        question: "Wat betekent een gesloten bloedsomloop?",
        answer: "Het bloed blijft in de bloedvaten. Door de wanden kunnen wel vocht en voedingsstoffen worden uitgewisseld."
    },
    {
        id: 2,
        type: "flashcard",
        topic: "Bloedsomloop",
        question: "Wat is de functie van de kleine bloedsomloop?",
        answer: "Zuurstofarm bloed gaat vanuit de rechterkamer naar de longen. Daar neemt het bloed zuurstof op en keert het zuurstofrijk terug naar de linkerboezem."
    },
    {
        id: 3,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat is decompensatie van het hart?",
        answer: "Het hart kan zich niet meer aanpassen aan een aandoening. Hierdoor ontstaat hartfalen."
    },
    {
        id: 4,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat gebeurt er bij rechterhartfalen?",
        answer: "De rechterharthelft kan het bloed niet goed wegpompen. Hierdoor ontstaat stuwing en kan vocht zich ophopen."
    },
    {
        id: 5,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat is de ductus arteriosus?",
        answer: "Een verbinding tussen de longslagader en de aorta. Voor de geboorte staat deze open."
    },
    {
        id: 6,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat gebeurt er bij een open ductus arteriosus?",
        answer: "Er stroomt bloed vanuit de aorta terug naar de longslagader. Hierdoor wordt de druk in de kleine bloedsomloop te hoog en kan linkerhartfalen ontstaan."
    },
    {
        id: 7,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat is pulmonalisstenose?",
        answer: "Een vernauwing van de kleppen van de longslagader. Hierdoor wordt de uitstroom van bloed uit de rechterkamer bemoeilijkt."
    },
    {
        id: 8,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat is aortastenose?",
        answer: "Een vernauwing ter hoogte van de aorta, waardoor het bloed moeilijker naar het lichaam stroomt."
    },
    {
        id: 9,
        type: "flashcard",
        topic: "Hartafwijkingen",
        question: "Wat is een septumdefect?",
        answer: "Een opening in het harttussenschot tussen de boezems of tussen de kamers."
    },
    {
        id: 10,
        type: "flashcard",
        topic: "Hartritmestoornissen",
        question: "Wat is de functie van de sinusknoop?",
        answer: "De sinusknoop is een groepje cellen in de rechterboezem dat elektrische prikkels afgeeft waardoor de hartspier samentrekt."
    },
    {
        id: 11,
        type: "flashcard",
        topic: "Hartritmestoornissen",
        question: "Wanneer spreken we bij een hond van een te trage hartslag?",
        answer: "Bij minder dan 60 slagen per minuut."
    },
    {
        id: 12,
        type: "flashcard",
        topic: "Hartritmestoornissen",
        question: "Wanneer spreken we bij een kat van een te snelle hartslag?",
        answer: "Bij meer dan 240 slagen per minuut."
    },
    {
        id: 13,
        type: "flashcard",
        topic: "Shock",
        question: "Wat is shock?",
        answer: "Een verstoring van de bloedsomloop waardoor organen onvoldoende bloed en zuurstof krijgen."
    },
    {
        id: 14,
        type: "flashcard",
        topic: "Bloedcellen",
        question: "Wat is de functie van rode bloedcellen?",
        answer: "Ze vervoeren zuurstof vanuit de longen naar het lichaam en koolstofdioxide vanuit de weefsels naar de longen."
    },
    {
        id: 15,
        type: "flashcard",
        topic: "Bloedcellen",
        question: "Wat is de functie van bloedplaatjes?",
        answer: "Ze helpen beschadigde bloedvaten te herstellen en leveren een belangrijke bijdrage aan de bloedstolling."
    },
    {
        id: 16,
        type: "flashcard",
        topic: "Bloedafwijkingen",
        question: "Wat is leukopenie?",
        answer: "Een tekort aan witte bloedcellen. Hierdoor is het dier vatbaarder voor ziektes."
    },
    {
        id: 17,
        type: "flashcard",
        topic: "Bloedafwijkingen",
        question: "Wat is polycythemie?",
        answer: "Een teveel aan bloedcellen, meestal rode bloedcellen. De slijmvliezen kunnen donkerroze tot rood worden."
    },
    {
        id: 18,
        type: "flashcard",
        topic: "Voortplanting",
        question: "Wat is cryptorchidie?",
        answer: "Een afwijking waarbij één of beide teelballen niet indalen vanuit de buikholte naar het scrotum."
    },
    {
        id: 19,
        type: "multiple",
        topic: "Bloedsomloop",
        question: "Waar stroomt zuurstofarm bloed naartoe vanuit de rechterkamer?",
        options: [
            "Naar de lever",
            "Naar de longen",
            "Naar de linkerboezem",
            "Naar de aorta"
        ],
        correctAnswer: 1,
        answer: "Naar de longen.",
        explanation: "Via de longslagader stroomt zuurstofarm bloed vanuit de rechterkamer naar de longen."
    },
    {
        id: 20,
        type: "multiple",
        topic: "Bloedsomloop",
        question: "Waar komt zuurstofrijk bloed vanuit de longen terug in het hart?",
        options: [
            "In de rechterkamer",
            "In de rechterboezem",
            "In de linkerkamer",
            "In de linkerboezem"
        ],
        correctAnswer: 3,
        answer: "In de linkerboezem.",
        explanation: "Het zuurstofrijke bloed stroomt vanuit de longen via de longaders naar de linkerboezem."
    },
    {
        id: 21,
        type: "multiple",
        topic: "Hartafwijkingen",
        question: "Wat is een mogelijk gevolg van een open ductus arteriosus?",
        options: [
            "Rechterhartfalen",
            "Linkerhartfalen",
            "Leukopenie",
            "Bloedarmoede"
        ],
        correctAnswer: 1,
        answer: "Linkerhartfalen.",
        explanation: "Door de terugstroming van bloed naar de longslagader wordt de druk in de kleine bloedsomloop te hoog."
    },
    {
        id: 22,
        type: "multiple",
        topic: "Hartafwijkingen",
        question: "Welke behandeling kan worden toegepast bij pulmonalisstenose?",
        options: [
            "De vernauwing oprekken met een ballon",
            "De milt verwijderen",
            "Antibiotica geven",
            "Een bloedtransfusie uitvoeren"
        ],
        correctAnswer: 0,
        answer: "De vernauwing oprekken met een ballon.",
        explanation: "Met een ballon kan de vernauwing van de kleppen van de longslagader worden opgerekt."
    },
    {
        id: 23,
        type: "multiple",
        topic: "Hartafwijkingen",
        question: "Wat is een septumdefect?",
        options: [
            "Een vernauwing van de aorta",
            "Een vergrote hartspier",
            "Een opening in het harttussenschot",
            "Een ontsteking van de hartkleppen"
        ],
        correctAnswer: 2,
        answer: "Een opening in het harttussenschot.",
        explanation: "De opening kan zich bevinden tussen de boezems of tussen de kamers."
    },
    {
        id: 24,
        type: "multiple",
        topic: "Hartritmestoornissen",
        question: "Wat is de normale functie van de sinusknoop?",
        options: [
            "Bloed filteren",
            "Elektrische prikkels afgeven",
            "Zuurstof vervoeren",
            "Bloed stollen"
        ],
        correctAnswer: 1,
        answer: "Elektrische prikkels afgeven.",
        explanation: "De sinusknoop geeft elektrische prikkels af waardoor de hartspier samentrekt."
    },
    {
        id: 25,
        type: "multiple",
        topic: "Hartritmestoornissen",
        question: "Wanneer heeft een hond volgens de lesstof een te snelle hartslag?",
        options: [
            "Meer dan 60 BPM",
            "Meer dan 100 BPM",
            "Meer dan 120 BPM",
            "Meer dan 160 BPM"
        ],
        correctAnswer: 3,
        answer: "Meer dan 160 BPM.",
        explanation: "Bij een hond is volgens de opgegeven lesstof sprake van een te snelle hartslag boven 160 BPM."
    },
    {
        id: 26,
        type: "multiple",
        topic: "Hartritmestoornissen",
        question: "Welk onderzoek wordt gebruikt om hartritmestoornissen vast te stellen?",
        options: [
            "ECG (hartfilmpje)",
            "Ontlastingsonderzoek",
            "Urineonderzoek",
            "Huidonderzoek"
        ],
        correctAnswer: 0,
        answer: "ECG (hartfilmpje).",
        explanation: "Met een ECG wordt de elektrische activiteit van het hart geregistreerd."
    },
    {
        id: 27,
        type: "multiple",
        topic: "Shock",
        question: "Welke combinatie past bij shock?",
        options: [
            "Warme oren en een normale pols",
            "Koude lichaamsuiteinden en verminderd bewustzijn",
            "Alleen jeuk en haaruitval",
            "Een vergrote milt zonder andere klachten"
        ],
        correctAnswer: 1,
        answer: "Koude lichaamsuiteinden en verminderd bewustzijn.",
        explanation: "Bij shock kunnen onder andere koude lichaamsuiteinden, afwijkende pols en verminderd bewustzijn optreden."
    },
    {
        id: 28,
        type: "multiple",
        topic: "Shock",
        question: "Wat is een mogelijke oorzaak van shock?",
        options: [
            "Een groot verlies van lichaamsvloeistoffen",
            "Een gezonde bloedsomloop",
            "Normale bloedstolling",
            "Een normale ademhaling"
        ],
        correctAnswer: 0,
        answer: "Een groot verlies van lichaamsvloeistoffen.",
        explanation: "Door groot vochtverlies kan de bloedcirculatie verstoord raken."
    },
    {
        id: 29,
        type: "multiple",
        topic: "Bloedcellen",
        question: "Welke bloedcellen beschermen het lichaam tegen indringers?",
        options: [
            "Rode bloedcellen",
            "Bloedplaatjes",
            "Witte bloedcellen",
            "Alleen bloedplasma"
        ],
        correctAnswer: 2,
        answer: "Witte bloedcellen.",
        explanation: "Witte bloedcellen helpen indringers af te weren en te vernietigen."
    },
    {
        id: 30,
        type: "multiple",
        topic: "Milt en lever",
        question: "Welke stof ontstaat bij de afbraak van hemoglobine?",
        options: [
            "Insuline",
            "Bilirubine",
            "Erythropoëtine",
            "Adrenaline"
        ],
        correctAnswer: 1,
        answer: "Bilirubine.",
        explanation: "Hemoglobine wordt afgebroken. Hierbij ontstaat bilirubine, een gele afvalstof die door de lever wordt verwerkt."
    },
    {
        id: 31,
        type: "multiple",
        topic: "Milt en lever",
        question: "Welke aandoening betekent een vergrote milt?",
        options: [
            "Miltruptuur",
            "Splenomegalie",
            "Leukopenie",
            "Trombose"
        ],
        correctAnswer: 1,
        answer: "Splenomegalie.",
        explanation: "Splenomegalie is de medische term voor een vergrote milt."
    },
    {
        id: 32,
        type: "multiple",
        topic: "Bloedafwijkingen",
        question: "Welke drie hoofdoorzaken kunnen bloedarmoede veroorzaken?",
        options: [
            "Bloedverlies, onvoldoende aanmaak en hemolyse",
            "Infecties, diarree en hoesten",
            "Uitdroging, stress en tumoren",
            "Te veel witte bloedcellen, koorts en allergie"
        ],
        correctAnswer: 0,
        answer: "Bloedverlies, onvoldoende aanmaak en hemolyse.",
        explanation: "Bloedarmoede kan ontstaan door bloedverlies, onvoldoende productie of een te snelle afbraak van rode bloedcellen."
    },
    {
        id: 33,
        type: "multiple",
        topic: "Bloedafwijkingen",
        question: "Wat is leukocytose?",
        options: [
            "Te weinig rode bloedcellen",
            "Te veel witte bloedcellen",
            "Te weinig bloedplaatjes",
            "Te veel bloedplasma"
        ],
        correctAnswer: 1,
        answer: "Te veel witte bloedcellen.",
        explanation: "Leukocytose is een verhoogd aantal witte bloedcellen, bijvoorbeeld door infecties of ontstekingen."
    },
    {
        id: 34,
        type: "multiple",
        topic: "Bloedafwijkingen",
        question: "Wat is trombose?",
        options: [
            "Een tekort aan rode bloedcellen",
            "Een bloedpropje dat een bloedvat afsluit",
            "Een ontsteking van de milt",
            "Een teveel aan bloedplasma"
        ],
        correctAnswer: 1,
        answer: "Een bloedpropje dat een bloedvat afsluit.",
        explanation: "Een trombus is een bloedpropje. Wanneer dit een bloedvat afsluit, spreken we van trombose."
    },
    {
        id: 35,
        type: "multiple",
        topic: "Voortplanting",
        question: "Welke penis heeft een stugge wand van bindweefsel en ligt in een S-bocht?",
        options: [
            "Musculo-vasculaire penis",
            "Fibro-elastische penis",
            "Een vergrote penis",
            "Een afwijkende penis"
        ],
        correctAnswer: 1,
        answer: "Fibro-elastische penis.",
        explanation: "Deze penis is stug opgebouwd uit bindweefsel en ligt opgerold in een S-bocht."
    },
    {
        id: 36,
        type: "multiple",
        topic: "Voortplanting",
        question: "Welke fase van de cyclus is de periode van rust?",
        options: [
            "Pro-oestrus",
            "Oestrus",
            "Metoestrus",
            "Anoestrus"
        ],
        correctAnswer: 3,
        answer: "Anoestrus.",
        explanation: "Anoestrus is de rustperiode van de cyclus."
    },
    {
        id: 37,
        type: "open",
        topic: "Bloedsomloop",
        question: "Welke twee soorten bloedsomloop kennen we?",
        acceptedAnswers: [
            "grote en kleine bloedsomloop",
            "de grote bloedsomloop en de kleine bloedsomloop"
        ],
        answer: "De grote bloedsomloop en de kleine bloedsomloop."
    },
    {
        id: 38,
        type: "open",
        topic: "Hartafwijkingen",
        question: "Wat is het verschil tussen rechterhartfalen en linkerhartfalen?",
        acceptedAnswers: [
            "rechterhartfalen is een probleem met de rechterharthelft en linkerhartfalen met de linkerharthelft"
        ],
        answer: "Bij rechterhartfalen pompt de rechterharthelft het bloed niet goed weg, waardoor stuwing kan ontstaan. Bij linkerhartfalen werkt de linkerharthelft niet goed en kunnen onder andere ademhalingsproblemen ontstaan."
    },
    {
        id: 39,
        type: "open",
        topic: "Hartafwijkingen",
        question: "Noem twee symptomen die bij zowel rechter- als linkerhartfalen kunnen voorkomen.",
        acceptedAnswers: [
            "benauwdheid en flauwte",
            "flauwte en benauwdheid",
            "versnelde ademhaling en benauwdheid",
            "benauwdheid en versnelde ademhaling"
        ],
        answer: "Bijvoorbeeld benauwdheid, flauwte, versnelde ademhaling, slechter uithoudingsvermogen, hartruis, blauwe slijmvliezen of een te snelle hartslag."
    },
    {
        id: 40,
        type: "open",
        topic: "Hartafwijkingen",
        question: "Hoe wordt pulmonalisstenose vastgesteld en behandeld?",
        acceptedAnswers: [
            "met een echo en een ballon",
            "echo en oprekken met een ballon",
            "een echo en oprekken met een ballon"
        ],
        answer: "De diagnose wordt gesteld met een echo. De vernauwing kan worden opgerekt met een ballon."
    },
    {
        id: 41,
        type: "open",
        topic: "Hartafwijkingen",
        question: "Wat gebeurt er bij een septumdefect?",
        acceptedAnswers: [
            "er zit een opening in het harttussenschot",
            "een opening in het harttussenschot",
            "er is een gat tussen de boezems of kamers"
        ],
        answer: "Er zit een opening in het harttussenschot. Deze kan tussen de boezems of tussen de kamers zitten."
    },
    {
        id: 42,
        type: "open",
        topic: "Hartritmestoornissen",
        question: "Noem twee mogelijke symptomen van een hartritmestoornis.",
        acceptedAnswers: [
            "verminderd uithoudingsvermogen en flauwvallen",
            "sloomheid en flauwvallen",
            "benauwdheid en snelle ademhaling",
            "verminderd uithoudingsvermogen en benauwdheid"
        ],
        answer: "Mogelijke symptomen zijn verminderd uithoudingsvermogen, snelle ademhaling, benauwdheid, sloomheid en flauwvallen."
    },
    {
        id: 43,
        type: "open",
        topic: "Shock",
        question: "Noem drie mogelijke symptomen van shock.",
        acceptedAnswers: [
            "koude lichaamsuiteinden bleke slijmvliezen en verminderd bewustzijn",
            "koude oren snelle pols en zwakte",
            "afwijkende ademhaling afwijkende pols en lage lichaamstemperatuur"
        ],
        answer: "Mogelijke symptomen zijn een afwijkende ademhaling, een te snelle of langzame pols, lage lichaamstemperatuur, bleke of rode slijmvliezen, koude lichaamsuiteinden, verminderd bewustzijn en algehele zwakte."
    },
    {
        id: 44,
        type: "open",
        topic: "Shock",
        question: "Noem drie mogelijke oorzaken van shock.",
        acceptedAnswers: [
            "hartfalen groot vochtverlies en trauma",
            "groot verlies lichaamsvloeistoffen hartfalen en allergische reactie",
            "trauma gifstoffen en verstoring suikerhuishouding"
        ],
        answer: "Mogelijke oorzaken zijn hartfalen, groot verlies van lichaamsvloeistoffen, verstoring van de suiker- of zouthuishouding, trauma, allergische reacties, belemmering van de bloedstroom, heftige emoties en gifstoffen."
    },
    {
        id: 45,
        type: "open",
        topic: "Bloedcellen",
        question: "Wat is de functie van witte bloedcellen?",
        acceptedAnswers: [
            "ze beschermen tegen indringers",
            "het lichaam beschermen tegen indringers",
            "indringers afweren en vernietigen"
        ],
        answer: "Witte bloedcellen beschermen het lichaam door indringers af te weren en te vernietigen."
    },
    {
        id: 46,
        type: "open",
        topic: "Milt en lever",
        question: "Wat is de functie van de milt bij rode bloedcellen?",
        acceptedAnswers: [
            "oude rode bloedcellen afbreken",
            "het afbreken van oude rode bloedcellen",
            "rode bloedcellen opslaan en oude afbreken"
        ],
        answer: "De milt slaat bloedcellen op en helpt bij het afbreken van oude rode bloedcellen."
    },
    {
        id: 47,
        type: "open",
        topic: "Milt en lever",
        question: "Wat is het verschil tussen hemoglobine en bilirubine?",
        acceptedAnswers: [
            "hemoglobine is rood en bilirubine is geel",
            "hemoglobine geeft bloed zijn rode kleur en bilirubine is een gele afvalstof"
        ],
        answer: "Hemoglobine geeft bloed zijn rode kleur en kan zuurstof en koolstofdioxide binden. Bij de afbraak ervan ontstaat bilirubine, een gele afvalstof."
    },
    {
        id: 48,
        type: "open",
        topic: "Milt en lever",
        question: "Wat is een miltruptuur en waarom is dit gevaarlijk?",
        acceptedAnswers: [
            "een gescheurde milt die een grote bloeding veroorzaakt",
            "de milt scheurt en veroorzaakt een levensbedreigende bloeding",
            "een scheur in de milt met veel bloedverlies"
        ],
        answer: "Bij een miltruptuur scheurt de milt. Dit kan een grote, levensbedreigende bloeding veroorzaken. Het is een spoedgeval waarbij de milt operatief verwijderd kan worden."
    },
    {
        id: 49,
        type: "open",
        topic: "Bloedafwijkingen",
        question: "Noem de drie belangrijkste oorzaken van bloedarmoede.",
        acceptedAnswers: [
            "bloedverlies onvoldoende aanmaak en hemolyse",
            "bloedverlies te weinig aanmaak en te snelle afbraak",
            "verlies aanmaak en afbraak van rode bloedcellen"
        ],
        answer: "Bloedverlies, onvoldoende aanmaak van rode bloedcellen en een te snelle afbraak van rode bloedcellen (hemolyse)."
    },
    {
        id: 50,
        type: "open",
        topic: "Bloedafwijkingen",
        question: "Wat is het verschil tussen relatieve en absolute polycythemie?",
        acceptedAnswers: [
            "relatieve polycythemie is te weinig bloedplasma en absolute polycythemie is te veel bloedcellen"
        ],
        answer: "Bij relatieve polycythemie is er te weinig bloedplasma, bijvoorbeeld door uitdroging. Bij absolute polycythemie worden er daadwerkelijk te veel bloedcellen aangemaakt."
    },
    {
        id: 51,
        type: "open",
        topic: "Bloedafwijkingen",
        question: "Wat kan een oorzaak zijn van vertraagde bloedstolling?",
        acceptedAnswers: [
            "erfelijke afwijkingen",
            "vergiftiging",
            "leverziekten",
            "trombocytopenie"
        ],
        answer: "Mogelijke oorzaken zijn erfelijke afwijkingen, vergiftiging, leverziekten en trombocytopenie (te weinig bloedplaatjes)."
    },
    {
        id: 52,
        type: "open",
        topic: "Bloedafwijkingen",
        question: "Wat is het verschil tussen een trombus en trombose?",
        acceptedAnswers: [
            "een trombus is een bloedpropje en trombose is een bloedpropje dat een bloedvat afsluit",
            "trombus is een bloedpropje trombose is de afsluiting van een bloedvat"
        ],
        answer: "Een trombus is een bloedpropje. Bij trombose sluit dit bloedpropje een bloedvat af."
    },
    {
        id: 53,
        type: "open",
        topic: "Voortplanting",
        question: "Noem de vier fasen van de loopsheidscyclus van een teef in de juiste volgorde.",
        acceptedAnswers: [
            "pro oestrus oestrus metoestrus anoestrus",
            "pro-oestrus oestrus metoestrus anoestrus"
        ],
        answer: "Pro-oestrus, oestrus, metoestrus en anoestrus."
    },
    {
        id: 54,
        type: "open",
        topic: "Voortplanting",
        question: "Wat is pyometra en waarom is een gesloten pyometra gevaarlijk?",
        acceptedAnswers: [
            "een bacteriële baarmoederontsteking met pus en bij een gesloten pyometra kan de pus niet naar buiten",
            "een baarmoederontsteking waarbij pus ontstaat en bij een gesloten baarmoedermond blijft de pus binnen"
        ],
        answer: "Pyometra is een bacteriële baarmoederontsteking waarbij pus ontstaat. Bij een gesloten pyometra kan de pus niet naar buiten en vult de baarmoeder zich ermee. Dit is een spoedgeval."
    }
];


/* =========================================
   DOM ELEMENTS
========================================= */

const $ = (id) => document.getElementById(id);

const screens = {
    settings: $("settingsScreen"),
    quiz: $("quizScreen"),
    results: $("resultsScreen")
};

const elements = {
    questionCount: $("questionCount"),
    learningMode: $("learningMode"),
    startBtn: $("startBtn"),
    settingsMessage: $("settingsMessage"),
    availableQuestions: $("availableQuestions"),

    questionCounter: $("questionCounter"),
    progressBar: $("progressBar"),

    questionType: $("questionType"),
    questionTopic: $("questionTopic"),
    questionText: $("questionText"),
    questionContent: $("questionContent"),

    feedback: $("feedback"),

    previousBtn: $("previousBtn"),
    nextBtn: $("nextBtn"),
    finishBtn: $("finishBtn"),
    exitBtn: $("exitBtn"),

    scorePercentage: $("scorePercentage"),
    scoreText: $("scoreText"),
    resultMessage: $("resultMessage"),
    correctCount: $("correctCount"),
    wrongCount: $("wrongCount"),
    reviewList: $("reviewList")
};


/* =========================================
   QUIZ STATE
========================================= */

let quizQuestions = [];

let currentIndex = 0;

let answerTiming = "immediate";

let learningMode = "mixed";

let answers = [];


/* =========================================
   HELPER FUNCTIONS
========================================= */

// Switch between screens.

function showScreen(screenName) {

    Object.values(screens).forEach(screen => {
        screen.classList.add("d-none");
    });

    screens[screenName].classList.remove("d-none");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Shuffle questions.

function shuffleArray(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];

    }

    return result;

}


// Get current question.

function getCurrentQuestion() {

    return quizQuestions[currentIndex];

}


// Normalize text.

function normalizeAnswer(value) {

    return value
        .toLowerCase()
        .trim()
        .replace(/[.,!?;:]/g, "")
        .replace(/\s+/g, " ");

}


// Check open answer.

function checkOpenAnswer(userAnswer, acceptedAnswers) {

    const normalized = normalizeAnswer(userAnswer);

    return acceptedAnswers.some(answer => {

        return normalizeAnswer(answer) === normalized;

    });

}


// Save answer.

function saveAnswer(data) {

    answers[currentIndex] = {
        ...answers[currentIndex],
        ...data
    };

}


// Show feedback.

function showFeedback(message, type = "neutral") {

    elements.feedback.textContent = message;

    elements.feedback.className = "feedback mt-4";

    elements.feedback.classList.add(
        type === "correct"
            ? "correct-feedback"
            : type === "wrong"
                ? "wrong-feedback"
                : "neutral-feedback"
    );

}


// Clear feedback.

function clearFeedback() {

    elements.feedback.textContent = "";

    elements.feedback.className = "feedback d-none mt-4";

}


/* =========================================
   SETTINGS
========================================= */

// Update available question information.

function updateAvailableQuestions() {

    const mode = elements.learningMode.value;

    const available = mode === "mixed"
        ? questions
        : questions.filter(question => question.type === mode);

    const selected = elements.questionCount.value;

    const count = selected === "all"
        ? available.length
        : Math.min(Number(selected), available.length);

    elements.availableQuestions.textContent =
        `${available.length} vragen beschikbaar. Je speelt met ${count} vragen.`;

}


// Update information when settings change.

elements.learningMode.addEventListener(
    "change",
    updateAvailableQuestions
);

elements.questionCount.addEventListener(
    "change",
    updateAvailableQuestions
);


/* =========================================
   START QUIZ
========================================= */

function startQuiz() {

    elements.settingsMessage.textContent = "";

    learningMode = elements.learningMode.value;

    answerTiming = document.querySelector(
        'input[name="answerTiming"]:checked'
    ).value;


    // Filter questions by mode.

    let availableQuestions = learningMode === "mixed"
        ? questions
        : questions.filter(question => question.type === learningMode);


    if (availableQuestions.length === 0) {

        elements.settingsMessage.textContent =
            "Er zijn geen vragen beschikbaar.";

        return;

    }


    // Shuffle questions.

    availableQuestions = shuffleArray(availableQuestions);


    // Get selected question count.

    const selectedCount = elements.questionCount.value;

    const limit = selectedCount === "all"
        ? availableQuestions.length
        : Number(selectedCount);


    // Create quiz.

    quizQuestions = availableQuestions.slice(0, limit);


    // Reset state.

    currentIndex = 0;

    answers = quizQuestions.map(() => null);


    showScreen("quiz");

    renderQuestion();

}


/* =========================================
   RENDER QUESTION
========================================= */

function renderQuestion() {

    const question = getCurrentQuestion();

    if (!question) return;


    clearFeedback();

    elements.questionContent.innerHTML = "";


    // Update question information.

    elements.questionText.textContent = question.question;

    elements.questionTopic.textContent = question.topic;


    const typeLabels = {
        flashcard: "FLASHCARD",
        multiple: "MEERKEUZEVRAAG",
        open: "OPEN VRAAG"
    };

    elements.questionType.textContent = typeLabels[question.type];


    // Update progress.

    const total = quizQuestions.length;

    const progress = ((currentIndex + 1) / total) * 100;

    elements.questionCounter.textContent =
        `Vraag ${currentIndex + 1} / ${total}`;

    elements.progressBar.style.width = `${progress}%`;

    elements.progressBar.setAttribute(
        "aria-valuenow",
        Math.round(progress)
    );


    // Render question by type.

    switch (question.type) {

        case "flashcard":
            renderFlashcard(question);
            break;

        case "multiple":
            renderMultipleChoice(question);
            break;

        case "open":
            renderOpenQuestion(question);
            break;

    }


    // Navigation.

    elements.previousBtn.disabled = currentIndex === 0;

    const isLast = currentIndex === total - 1;

    elements.nextBtn.classList.toggle("d-none", isLast);

    elements.finishBtn.classList.toggle("d-none", !isLast);

}


/* =========================================
   FLASHCARDS
========================================= */

function renderFlashcard(question) {

    const saved = answers[currentIndex];


    // Display answer if it was already revealed.

    if (saved?.revealed) {

        showFlashcardAnswer(question);

        return;

    }


    const button = document.createElement("button");

    button.className = "btn btn-pink w-100";

    button.textContent = "Ik weet het antwoord!";


    if (answerTiming === "immediate") {

        button.innerHTML = `
            Toon het antwoord
            <i class="bi bi-eye ms-2"></i>
        `;

    } else {

        button.innerHTML = `
            Beoordeel mijn antwoord
            <i class="bi bi-check-lg ms-2"></i>
        `;

    }


    button.addEventListener("click", () => {

        if (answerTiming === "immediate") {

            saveAnswer({
                revealed: true
            });

            renderQuestion();

        } else {

            renderFlashcardRating(question);

        }

    });


    elements.questionContent.appendChild(button);


    if (saved) {

        renderFlashcardRating(question);

    }

}


function showFlashcardAnswer(question) {

    const wrapper = document.createElement("div");

    wrapper.className = "flashcard-answer";

    const title = document.createElement("h5");

    title.textContent = "Juiste antwoord";

    const text = document.createElement("p");

    text.className = "mb-0";

    text.textContent = question.answer;

    wrapper.append(title, text);

    elements.questionContent.appendChild(wrapper);


    renderFlashcardRating(question);

}


function renderFlashcardRating(question) {

    const wrapper = document.createElement("div");

    wrapper.className = "mt-4";

    const title = document.createElement("p");

    title.className = "fw-semibold text-center";

    title.textContent = "Had je het goed?";

    wrapper.appendChild(title);


    const row = document.createElement("div");

    row.className = "row g-2";


    const wrongCol = document.createElement("div");

    wrongCol.className = "col-6";


    const correctCol = document.createElement("div");

    correctCol.className = "col-6";


    const wrongBtn = document.createElement("button");

    wrongBtn.className = "btn btn-outline-danger w-100";

    wrongBtn.textContent = "Nee";


    const correctBtn = document.createElement("button");

    correctBtn.className = "btn btn-outline-success w-100";

    correctBtn.textContent = "Ja";


    const saved = answers[currentIndex];


    wrongBtn.disabled = saved?.correct === false;

    correctBtn.disabled = saved?.correct === true;


    wrongBtn.addEventListener("click", () => {

        submitAnswer({
            correct: false
        });

        wrongBtn.disabled = true;

        correctBtn.disabled = false;

        showFeedback(
            "Geen probleem! Blijf oefenen.",
            "wrong"
        );

    });


    correctBtn.addEventListener("click", () => {

        submitAnswer({
            correct: true
        });

        correctBtn.disabled = true;

        wrongBtn.disabled = false;

        showFeedback(
            "Goed gedaan!",
            "correct"
        );

    });


    wrongCol.appendChild(wrongBtn);

    correctCol.appendChild(correctBtn);

    row.append(wrongCol, correctCol);

    wrapper.appendChild(row);

    elements.questionContent.appendChild(wrapper);

}


/* =========================================
   MULTIPLE CHOICE
========================================= */

function renderMultipleChoice(question) {

    const list = document.createElement("div");

    list.className = "answer-list";


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";


        const letter = document.createElement("span");

        letter.className = "answer-letter";

        letter.textContent = String.fromCharCode(65 + index);


        const text = document.createElement("span");

        text.textContent = option;


        button.append(letter, text);


        button.addEventListener("click", () => {

            selectMultipleAnswer(index);

        });


        list.appendChild(button);

    });


    elements.questionContent.appendChild(list);


    const saved = answers[currentIndex];

    if (saved) {

        showMultipleAnswer(saved.selectedAnswer);

        if (answerTiming === "immediate") {

            showFeedback(
                saved.correct
                    ? `Correct! ${question.explanation}`
                    : `Helaas, dat is niet juist. ${question.explanation}`,
                saved.correct ? "correct" : "wrong"
            );

        }

    }

}


function selectMultipleAnswer(index) {

    if (answers[currentIndex]) return;

    const question = getCurrentQuestion();

    const correct = index === question.correctAnswer;


    submitAnswer({
        selectedAnswer: index,
        correct: correct
    });


    showMultipleAnswer(index);


    if (answerTiming === "immediate") {

        showFeedback(
            correct
                ? `Correct! ${question.explanation}`
                : `Helaas, dat is niet juist. ${question.explanation}`,
            correct ? "correct" : "wrong"
        );

    } else {

        showFeedback(
            "Je antwoord is opgeslagen.",
            "neutral"
        );

    }

}


function showMultipleAnswer(selectedIndex) {

    const question = getCurrentQuestion();

    const buttons = elements.questionContent.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.correctAnswer) {

            button.classList.add("correct");

        }

        if (
            index === selectedIndex &&
            index !== question.correctAnswer
        ) {

            button.classList.add("wrong");

        }

    });

}


/* =========================================
   OPEN QUESTIONS
========================================= */

function renderOpenQuestion(question) {

    const saved = answers[currentIndex];

    const label = document.createElement("label");

    label.className = "form-label fw-semibold";

    label.textContent = "Jouw antwoord:";

    label.htmlFor = "openAnswer";


    const textarea = document.createElement("textarea");

    textarea.id = "openAnswer";

    textarea.className = "form-control open-answer";

    textarea.placeholder = "Typ hier je antwoord...";

    textarea.rows = 4;


    const button = document.createElement("button");

    button.className = "btn btn-pink w-100 mt-3";

    button.textContent = "Antwoord opslaan";


    if (saved) {

        textarea.value = saved.userAnswer;

    }


    if (saved && answerTiming === "immediate") {

        textarea.disabled = true;

        button.disabled = true;

    }


    button.addEventListener("click", () => {

        const value = textarea.value.trim();

        if (!value) {

            textarea.classList.add("is-invalid");

            return;

        }

        textarea.classList.remove("is-invalid");


        if (answers[currentIndex]) return;


        const correct = checkOpenAnswer(
            value,
            question.acceptedAnswers
        );


        submitAnswer({
            userAnswer: value,
            correct: correct
        });


        textarea.disabled = true;

        button.disabled = true;


        if (answerTiming === "immediate") {

            showFeedback(
                correct
                    ? "Correct! Goed gedaan!"
                    : "Niet helemaal juist. Bekijk het juiste antwoord hieronder.",
                correct ? "correct" : "wrong"
            );

            showCorrectOpenAnswer(question);

        } else {

            showFeedback(
                "Je antwoord is opgeslagen.",
                "neutral"
            );

        }

    });


    elements.questionContent.append(
        label,
        textarea,
        button
    );


    if (saved && answerTiming === "immediate") {

        showFeedback(
            saved.correct
                ? "Correct! Goed gedaan!"
                : "Niet helemaal juist. Bekijk het juiste antwoord hieronder.",
            saved.correct ? "correct" : "wrong"
        );

        showCorrectOpenAnswer(question);

    }

}


function showCorrectOpenAnswer(question) {

    const wrapper = document.createElement("div");

    wrapper.className = "flashcard-answer mt-3";

    const title = document.createElement("h5");

    title.textContent = "Juiste antwoord";

    const text = document.createElement("p");

    text.className = "mb-0";

    text.textContent = question.answer;

    wrapper.append(title, text);

    elements.questionContent.appendChild(wrapper);

}


/* =========================================
   SUBMIT ANSWER
========================================= */

function submitAnswer(data) {

    answers[currentIndex] = {
        ...answers[currentIndex],
        ...data
    };

}


/* =========================================
   NAVIGATION
========================================= */

function canMoveForward() {

    const question = getCurrentQuestion();

    const answer = answers[currentIndex];


    if (!answer) {

        showFeedback(
            "Beantwoord eerst deze vraag.",
            "neutral"
        );

        return false;

    }


    if (question.type === "flashcard" && typeof answer.correct !== "boolean") {

        showFeedback(
            "Beoordeel eerst je antwoord.",
            "neutral"
        );

        return false;

    }


    return true;

}


function nextQuestion() {

    if (!canMoveForward()) return;

    currentIndex++;

    renderQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function previousQuestion() {

    if (currentIndex <= 0) return;

    currentIndex--;

    renderQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   RESULTS
========================================= */

function finishQuiz() {

    const unansweredIndex = answers.findIndex(answer => {

        return !answer ||
            typeof answer.correct !== "boolean";

    });


    if (unansweredIndex !== -1) {

        currentIndex = unansweredIndex;

        renderQuestion();

        showFeedback(
            "Je hebt deze vraag nog niet beoordeeld.",
            "neutral"
        );

        return;

    }


    renderResults();

}


function renderResults() {

    showScreen("results");


    const total = quizQuestions.length;

    const correct = answers.filter(answer => answer.correct).length;

    const wrong = total - correct;

    const percentage = Math.round((correct / total) * 100);


    elements.scorePercentage.textContent = `${percentage}%`;

    elements.scoreText.textContent =
        `${correct} van de total goed!`.replace("van de total", `van de ${total}`);

    elements.correctCount.textContent = correct;

    elements.wrongCount.textContent = wrong;


    // Result message.

    let message;

    if (percentage === 100) {

        message = "Perfect! Je hebt alle vragen goed beantwoord!";

    } else if (percentage >= 80) {

        message = "Geweldig gedaan! Je bent goed voorbereid!";

    } else if (percentage >= 60) {

        message = "Goed bezig! Er is nog ruimte om te oefenen.";

    } else {

        message = "Blijf oefenen! Je kunt het!";

    }


    elements.resultMessage.textContent = message;


    renderReview();

}


/* =========================================
   REVIEW
========================================= */

function renderReview() {

    elements.reviewList.innerHTML = "";


    quizQuestions.forEach((question, index) => {

        const answer = answers[index];

        const item = document.createElement("div");

        item.className = "review-item";


        let userAnswer = "";


        if (question.type === "multiple") {

            userAnswer = question.options[answer.selectedAnswer];

        } else if (question.type === "open") {

            userAnswer = answer.userAnswer;

        } else {

            userAnswer = answer.correct
                ? "Ik kende het antwoord"
                : "Ik wist het niet";

        }


        const status = answer.correct;

        const statusText = status ? "Goed" : "Fout";

        const statusClass = status
            ? "correct-status"
            : "wrong-status";


        const statusElement = document.createElement("div");

        statusElement.className = `small fw-bold mb-2 ${statusClass}`;

        statusElement.innerHTML = `
            <i class="bi ${status ? "bi-check-circle" : "bi-x-circle"}"></i>
            ${statusText} · Vraag ${index + 1}
        `;


        const questionElement = document.createElement("h6");

        questionElement.textContent = question.question;


        const userElement = document.createElement("p");

        userElement.className = "review-answer mb-1";

        const userLabel = document.createElement("strong");

        userLabel.textContent = "Jouw antwoord: ";

        userElement.append(
            userLabel,
            document.createTextNode(userAnswer)
        );


        const correctElement = document.createElement("p");

        correctElement.className = "review-answer mb-0";

        const correctLabel = document.createElement("strong");

        correctLabel.textContent = "Juiste antwoord: ";

        correctElement.append(
            correctLabel,
            document.createTextNode(question.answer)
        );


        item.append(
            statusElement,
            questionElement,
            userElement,
            correctElement
        );


        elements.reviewList.appendChild(item);

    });

}


/* =========================================
   RETRY
========================================= */

function retryQuiz() {

    quizQuestions = shuffleArray(quizQuestions);

    currentIndex = 0;

    answers = quizQuestions.map(() => null);

    showScreen("quiz");

    renderQuestion();

}


/* =========================================
   EXIT QUIZ
========================================= */

function exitQuiz() {

    const confirmed = confirm(
        "Weet je zeker dat je wilt stoppen? Je voortgang gaat verloren."
    );

    if (confirmed) {

        showScreen("settings");

    }

}


/* =========================================
   EVENT LISTENERS
========================================= */

elements.startBtn.addEventListener("click", startQuiz);

elements.previousBtn.addEventListener("click", previousQuestion);

elements.nextBtn.addEventListener("click", nextQuestion);

elements.finishBtn.addEventListener("click", finishQuiz);

elements.exitBtn.addEventListener("click", exitQuiz);


$("retryBtn").addEventListener("click", retryQuiz);

$("homeBtn").addEventListener("click", () => {

    showScreen("settings");

});


/* =========================================
   INITIALIZATION
========================================= */

updateAvailableQuestions();
