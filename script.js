let randomNumber = null;

const input = document.getElementById("guessInput");
// BUTTONS
const guessBtn = document.getElementById("guessBtn");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const subtitle = document.getElementById("subtitle");

// Start Game
startBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;

  input.hidden = false;
  guessBtn.hidden = false;
  startBtn.hidden = true;

  input.value = "";
  input.focus();

  subtitle.textContent = "Enter a number and try your luck!";
  message.textContent = "";

  console.log("Random Number:", randomNumber);
});

// GUESS LOGIC
guessBtn.addEventListener("click", () => {
  const guess = Number(input.value);

  if (!guess) {
    message.textContent = "❗ Please enter a number";
    message.style.color = "red";
    return;
  }

  if (guess === randomNumber) {
    message.textContent = "🎉 You guessed the correct number!";
    message.style.color = "green";

    subtitle.textContent = "Click Restart Game to play again";

    input.hidden = true;
    guessBtn.hidden = true;
    restartBtn.hidden = false;
  } else if (guess < randomNumber) {
    message.textContent = "📉 Too small! Guess again";
    message.style.color = "#ff9800";
  } else {
    message.textContent = "📈 Too large! Guess again";
    message.style.color = "#ff9800";
  }

  input.value = "";
});

// Restart game
restartBtn.addEventListener("click", () => {
  restartBtn.hidden = true;
  startBtn.hidden = false;

  subtitle.textContent = "Click start to begin the game";
  message.textContent = "";
});
