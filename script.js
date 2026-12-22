
const subjects = [
    "Understanding Culture, Society and Politics",
    "Inquiries, Investigation and Immersion",
    "Business Enterprise Simulation",
    "Physical Education and Health IV",
    "Business Ethics and Social Responsibility",
    "Empowerment Technologies",
    "Business Finance"
];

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

    gameArea.onclick = function(event) {
        const button = event.target.closest("button");

        if (!button) return;

        const index = Number(button.dataset.index);

        if (button.dataset.action === "subject") {
            selectSubject(index);
        }

        if (button.dataset.action === "difficulty") {
            startQuiz(index, button.dataset.difficulty);
        }
    };

    gameArea.scrollIntoView({ behavior: "smooth" });
}

function selectSubject(index) {
    const subject = subjects[index];
    const gameArea = document.getElementById("game-area");

    gameArea.innerHTML = `
        <h2>${subject}</h2>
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

        <button type="button" onclick="startSolo()">
            Back to Subjects
        </button>
    `;

    gameArea.scrollIntoView({ behavior: "smooth" });
}

function startQuiz(index, difficulty) {
    alert(
        "Subject: " + subjects[index] +
        "\nDifficulty: " + difficulty +
        "\nYour quiz is coming next!"
    );
}

function startMultiplayer() {
    alert("Multiplayer Mode is coming soon!");
}
