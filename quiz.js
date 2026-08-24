
const questions = [

    {
        question: "أول يوم لينا كان إمتى؟ ❤️",

        answers: [
            {
                text: "8/Dec/2025",
                correct: true
            },

            {
                text: "1/Dec/2025",
                correct: false
            }
        ]
    },

    {
        question: "تاني سؤال هنشمت حد فينا ؟",

        answers: [
            {
                text: " لا طبعاا❤️",
                correct: true
            },

            {
                text: "😂اكيييد",
                correct: false
            }
        ]
    },



    {
        question: "انتي والا يحيي😤",

        answers: [
            {
                text: "انا طبعا ❤️",
                correct: true
            },

            {
                text: "يحيي😂",
                correct: false
            }
        ]
    },
    {
        question: " 😂إيه أكتر حاجة بتحبيها فيا؟",

        answers: [
            {
                text: "كل حاجة فيا 😌❤️❤️",
                correct: true
            },

            {
                text: "ولا اي حاجه ",
                correct: false
            }
        ]
    },


    {
        question: "إيه أهم حاجة بينا؟ ❤️",

        answers: [
            {
                text: "الحب والاهتمام ❤️",
                correct: true
            },

            {
                text: "الخناق 😂",
                correct: false
            }
        ]
    },

    {
        question: "هتفضلي معايا؟ 🥹❤️",

        answers: [
            {
                text: "طبعًا للأبد ❤️",
                correct: true
            },

            {
                text: "هفكر  😂",
                correct: false
            }
        ]
    }

];

let currentQuestion = 0;

let answers = [];

let score = 0;


const questionElement =
    document.getElementById("question");

const questionNumber =
    document.getElementById("questionNumber");

const answersContainer =
    document.querySelector(".answers");

const questionCard =
    document.querySelector(".question-card");

const resultCard =
    document.getElementById("resultCard");

const resultIcon =
    document.getElementById("resultIcon");

const resultTitle =
    document.getElementById("resultTitle");

const resultMessage =
    document.getElementById("resultMessage");

const quizNextBtn =
    document.getElementById("quizNextBtn");

const quizPrevBtn =
    document.getElementById("quizPrevBtn");

const finalCard =
    document.getElementById("finalCard");

const scoreElement =
    document.getElementById("score");


function showQuestion() {

    const current = questions[currentQuestion];


    questionElement.textContent =
        current.question;


    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;


    answersContainer.innerHTML = "";


    current.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");


        button.classList.add("answer");


        button.textContent =
            answer.text;


        if (answers[currentQuestion] !== undefined) {

            if (answers[currentQuestion].index === index) {

                button.classList.add("selected");

            }

        }


        button.addEventListener("click", function () {

            selectAnswer(answer.correct, index);

        });


        answersContainer.appendChild(button);

    });


    if (currentQuestion === 0) {

        quizPrevBtn.disabled = true;

    } else {

        quizPrevBtn.disabled = false;

    }

    if (currentQuestion === questions.length - 1) {

        quizNextBtn.textContent = "Finish ❤️";

    } else {

        quizNextBtn.textContent = "Next ❤️";

    }

}


function selectAnswer(correct, answerIndex) {

    answers[currentQuestion] = {

        index: answerIndex,

        correct: correct

    };


    calculateScore();


    questionCard.style.display = "none";

    resultCard.style.display = "block";


    if (correct) {

        resultIcon.textContent = "🥰";

        resultTitle.textContent =
            "شطوووره اويي❤️";

        resultMessage.textContent =
            "❤️❤️❤️❤️❤️❤️❤️";

    } else {

        resultIcon.textContent = "😤";

        resultTitle.textContent =
            "دا بجد والله";

        resultMessage.textContent =
            " ! والله؟؟؟😂💔";

    }

}

function calculateScore() {

    score = 0;


    answers.forEach(answer => {

        if (answer && answer.correct) {

            score++;

        }

    });

}

quizNextBtn.addEventListener("click", function () {


    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        resultCard.style.display = "none";

        questionCard.style.display = "block";

        showQuestion();

    }


    else {

        resultCard.style.display = "none";

        questionCard.style.display = "none";

        showFinalResult();

    }

});

quizPrevBtn.addEventListener("click", function () {


    if (currentQuestion > 0) {

        currentQuestion--;

        resultCard.style.display = "none";

        finalCard.style.display = "none";

        questionCard.style.display = "block";

        showQuestion();

    }

});


function showFinalResult() {

    calculateScore();


    finalCard.style.display = "block";


    scoreElement.textContent =
        `نتيجتك: ${score} / ${questions.length}`;


    const finalMessage =
        document.querySelector(".final-message");


    if (score === questions.length) {

        finalMessage.textContent =
            "برافوو عليكي! 😂❤️";

    }

    else if (score >= questions.length / 2) {

        finalMessage.textContent =
            "مش وحش 😂❤️!";

    }

    else {

        finalMessage.textContent =
            "ليلتك سودا رسمي 😂😤❤️";

    }

}


showQuestion();  