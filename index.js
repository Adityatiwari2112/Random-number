let randomNumber;

const startBtn = document.getElementById("startBtn");
const guessBtn = document.getElementById("guessBtn");
const quitBtn = document.getElementById("quitBtn");

startBtn.addEventListener("click", startGame);
guessBtn.addEventListener("click", checkGuess);
quitBtn.addEventListener("click", quitGame);

function startGame() {
    const max = Number(document.getElementById("maxValue").value);

    if (!max || max <= 0) {
        alert("Please enter a valid maximum value.");
        return;
    }

    randomNumber = Math.floor(Math.random() * max) + 1;

    document.getElementById("range").textContent = max;
    document.getElementById("gameArea").style.display = "block";
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
}

function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");

    if (!guess) {
        message.textContent = "Please enter a number!";
        message.style.color = "orange";
        return;
    }

    if (guess === randomNumber) {
        message.textContent = "🎉 Correct Guess!";
        message.style.color = "green";
    } else if (guess < randomNumber) {
        message.textContent = "📉 Too Low! Try Again.";
        message.style.color = "red";
    } else {
        message.textContent = "📈 Too High! Try Again.";
        message.style.color = "red";
    }
}

function quitGame() {
    document.getElementById("message").textContent = "👋 Game Ended!";
    document.getElementById("message").style.color = "orange";
}