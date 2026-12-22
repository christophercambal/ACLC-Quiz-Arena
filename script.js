
const subjects = [
    "Understanding Culture, Society and Politics",
    "Inquiries, Investigation and Immersion",
    "Business Enterprise Simulation",
    "Physical Education and Health IV",
    "Business Ethics and Social Responsibility",
    "Empowerment Technologies",
    "Business Finance"
];

// Starter question bank: UCSP
const questionBank = {
    0: [
        {
            question: "What is culture?",
            choices: [
                "A. Shared beliefs, values, and practices",
                "B. A type of government",
                "C. A business organization",
                "D. A geographical location"
            ],
            answer: 0
        },
        {
            question: "What is society?",
            choices: [
                "A. A single individual",
                "B. A group of people living and interacting together",
                "C. A collection of buildings",
                "D. A type of technology"
            ],
            answer: 1
        },
        {
            question: "Which is an example of a cultural practice?",
            choices: [
                "A. Using a calculator",
                "B. Charging a phone",
                "C. Celebrating local festivals",
                "D. Buying a computer"
            ],
            answer: 2
        },
        {
            question: "What is socialization?",
            choices: [
                "A. Learning the norms and values of society",
                "B. Building a house",
                "C. Selling products",
                "D. Traveling abroad"
            ],
            answer: 0
        },
        {
            question: "Which institution is commonly considered the first agent of socialization?",
            choices: [
                "A. Government",
                "B. School",
                "C. Workplace",
                "D. Family"
            ],
            answer: 3
        },
        {
            question: "What does ethnocentrism mean?",
            choices: [
                "A. Respecting all cultures equally",
                "B. Judging other cultures using your own culture as the standard",
                "C. Studying economic systems",
                "D. Learning another language"
            ],
            answer: 1
        },
        {
            question: "What is cultural relativism?",
            choices: [
                "A. Rejecting other cultures",
                "B. Believing one culture is always superior",
                "C. Understanding a culture based on its own context",
                "D. Avoiding cultural differences"
            ],
            answer: 2
        },
        {
            question: "Which term refers to the expected behaviors associated with a social position?",
            choices: [
                "A. Social role",
                "B. Social class",
                "C. Social change",
                "D. Social group"
            ],
            answer: 0
        },
        {
            question: "What is social stratification?",
            choices: [
                "A. The study of language",
                "B. The sharing of traditions",
                "C. The process of making laws",
                "D. The ranking of people into social layers"
            ],
            answer: 3
        },
        {
            question: "Which best describes cultural diffusion?",
            choices: [
                "A. The disappearance of all traditions",
                "B. The spread of cultural ideas and practices between societies",
                "C. The separation of families",
                "D. The creation of a government"
            ],
            answer: 1
        }
    ]
};

let currentSubject = 0;
let currentDifficulty = "";
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer = null;
let answered = false;
let questions = [];

function startSolo() {
    const gameArea = document.getElementById("game-area");

    gameArea.style.display = "block";

    gameArea.innerHTML = `
        <h2>Choose Your Subject</h2>
        <p>Select a subject to begin your quiz!</p>

        <div class="subject-container">
            ${subjects.map((subject, index) => `
                <button type="button"
                    class="subject-card"
                    data-action="subject"
                    data-index="${index}">
                    <h3>Subject ${index + 1}</h3>
                    <p>${subject}</p>
                </button>
            `).join("")}
        </div>
    `;

    gameArea.onclick = handleGameClick;
    gameArea.scrollIntoView({ behavior: "smooth" });
}

function handleGameClick(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;

    if (action === "subject") {
        selectSubject(Number(button.dataset.index));
    }

    if (action === "difficulty") {
        startQuiz(
            Number(button.dataset.index),
            button.dataset.difficulty
        );
    }

    if (action === "answer") {
        checkAnswer(Number(button.dataset.answer));
    }

    if (action === "next") {
        nextQuestion();
    }

    if (action === "restart") {
        startSolo();
    }
}

function selectSubject(index) {
    currentSubject = index;

    const gameArea = document.getElementById("game-area");

    gameArea.innerHTML = `
        <h2>${subjects[index]}</h2>
        <p>Choose Your Difficulty</p>

        <div class="mode-container">
            ${["Easy", "Medium", "Hard"].map(difficulty => `
                <div class="mode-card">
                    <h3>${difficulty}</h3>
                    <button type="button"
                        data-action="difficulty"
                        data-index="${index}"
                        data-difficulty="${difficulty}">
                        Select
                    </button>
                </div>
            `).join("")}
        </div>

        <button type="button" data-action="restart">
            Back to Subjects
        </button>
    `;

    gameArea.scrollIntoView({ behavior: "smooth" });
}

function startQuiz(index, difficulty) {
    if (!questionBank[index]) {
        alert("Question bank for this subject is still being prepared. UCSP is available for testing first!");
        return;
    }

    currentSubject = index;
    currentDifficulty = difficulty;
    currentQuestion = 0;
    score = 0;

    questions = [...questionBank[index]];

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);

    answered = false;
    timeLeft = 15;

    const gameArea = document.getElementById("game-area");
    const question = questions[currentQuestion];

    gameArea.innerHTML = `
        <h2>${subjects[currentSubject]}</h2>

        <p>Difficulty: ${currentDifficulty}</p>
        <p>Question ${currentQuestion + 1} of ${questions.length}</p>

        <h3>Time Left: <span id="timer">${timeLeft}</span> seconds</h3>

        <div class="mode-card">
            <h3>${question.question}</h3>

            <div id="answer-buttons">
                ${question.choices.map((choice, index) => `
                    <button type="button"
                        class="answer-button"
                        data-action="answer"
                        data-answer="${index}">
                        ${choice}
                    </button>
                `).join("")}
            </div>

            <p id="feedback"></p>
            <p id="score-display">Score: ${score}</p>

            <button type="button"
                id="next-button"
                data-action="next"
                style="display:none;">
                Next Question
            </button>
        </div>
    `;

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;

        const timerDisplay = document.getElementById("timer");

        if (timerDisplay) {
            timerDisplay.textContent = timeLeft;
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

function checkAnswer(selectedAnswer) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const question = questions[currentQuestion];
    const feedback = document.getElementById("feedback");
    const buttons = document.querySelectorAll(
        '[data-action="answer"]'
    );

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === question.answer) {
        const bonus = Math.round((timeLeft / 15) * 50);
        const earnedPoints = 100 + bonus;

        score += earnedPoints;

        feedback.textContent =
            `Correct! +${earnedPoints} points (${bonus} speed bonus).`;
    } else {
        feedback.textContent =
            `Incorrect! The correct answer is: ${question.choices[question.answer]}`;
    }

    document.getElementById("score-display").textContent =
        "Score: " + score;

    document.getElementById("next-button").style.display = "block";
}

function timeUp() {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    document.querySelectorAll(
        '[data-action="answer"]'
    ).forEach(button => {
        button.disabled = true;
    });

    document.getElementById("feedback").textContent =
        "Time is up! Correct answer: " +
        question.choices[question.answer];

    document.getElementById("next-button").style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    clearInterval(timer);

    const gameArea = document.getElementById("game-area");

    gameArea.innerHTML = `
        <div class="mode-card">
            <h2>Quiz Completed!</h2>
            <h3>${subjects[currentSubject]}</h3>

            <p>Difficulty: ${currentDifficulty}</p>

            <h1>${score} Points</h1>

            <p>You answered all ${questions.length} questions!</p>

            <button type="button" data-action="restart">
                Play Again
            </button>
        </div>
    `;

    gameArea.scrollIntoView({ behavior: "smooth" });
}

function startMultiplayer() {
    alert("Multiplayer Mode is coming soon!");
}
