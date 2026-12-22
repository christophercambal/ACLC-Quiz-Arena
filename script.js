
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
                <button class="subject-card"
                    onclick="selectSubject(${index})">
                    <h3>Subject ${index + 1}</h3>
                    <p>${subject}</p>
                </button>
            `).join("")}
        </div>
    `;

    gameArea.scrollIntoView({ behavior: "smooth" });
}

function selectSubject(index) {
    const subject = subjects[index];
    const gameArea = document.getElementById("game-area");

    gameArea.innerHTML = `
        <h2>${subject}</h2>
        <p>Choose Your Difficulty</p>

        <div class="mode-container">
            <div class="mode-card">
                <h3>Easy</h3>
                <button onclick="startQuiz('${index}', 'Easy')">Select</button>
            </div>

            <div class="mode-card">
                <h3>Medium</h3>
                <button onclick="startQuiz('${index}', 'Medium')">Select</button>
            </div>

            <div class="mode-card">
                <h3>Hard</h3>
                <button onclick="startQuiz('${index}', 'Hard')">Select</button>
            </div>
        </div>
    `;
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
