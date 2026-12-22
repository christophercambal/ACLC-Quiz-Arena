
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
                    onclick="selectSubject('${subject}')">
                    <h3>Subject ${index + 1}</h3>
                    <p>${subject}</p>
                </button>
            `).join("")}
        </div>
    `;

    gameArea.scrollIntoView({
        behavior: "smooth"
    });
}

function selectSubject(subject) {
    alert("You selected: " + subject);
}

function startMultiplayer() {
    alert("Multiplayer Mode is coming soon!");
}
