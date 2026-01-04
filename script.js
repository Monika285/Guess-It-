let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const message = document.getElementById('message');
const attemptsText = document.getElementById('attempts');
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');

checkBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);

// Allow Enter key to submit guess
guessInput.addEventListener('keyup', function(event) {
  if (event.key === 'Enter') {
    checkGuess();
  }
});

function checkGuess() {
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "❌ Please enter a number between 1 and 100";
    message.style.color = "red";
    return;
  }

  attempts++;

  if (guess > randomNumber) {
    message.textContent = "📈 Too High! Try again.";
    message.style.color = "orange";
  } else if (guess < randomNumber) {
    message.textContent = "📉 Too Low! Try again.";
    message.style.color = "orange";
  } else {
    message.textContent = "🎉 Correct! You guessed the number!";
    message.style.color = "green";
    checkBtn.disabled = true;
    guessInput.disabled = true;
  }

  attemptsText.textContent = `Attempts: ${attempts}`;
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  guessInput.value = '';
  message.textContent = '';
  attemptsText.textContent = '';
  checkBtn.disabled = false;
  guessInput.disabled = false;
  guessInput.focus();
}
