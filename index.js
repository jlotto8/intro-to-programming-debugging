const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');
const validationMessage = document.getElementById('out-of-bounds');

let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5; // this is constant for the game

// Returns a random number from min (inclusive) to max (exclusive)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Hide all message elements (anything with class="message")
function hideAllMessages() {
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

function checkGuess(event) {
  // If this handler is attached to a form submit, stop page reload
  if (event && typeof event.preventDefault === 'function') event.preventDefault();

  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  // Guard: not a number
  if (Number.isNaN(guess)) {
    hideAllMessages();
    if (validationMessage) {
      validationMessage.style.display = '';
      validationMessage.textContent = 'Please enter a number.';
    }
    return;
  }

  // Stretch/validation: bound the input 1–99  (fix: use ||, proper template string)
  if (guess < 1 || guess > 99) {
    hideAllMessages();
    if (validationMessage) {
      validationMessage.style.display = '';
      validationMessage.textContent = `You entered ${guess}. Number needs to be between 1 and 99.`;
    }
    // Do not disable the game on validation; just clear the input and let them try again
    guessInput.value = '';
    return;
  }

  attempts += 1;
  hideAllMessages();

  if (guess === targetNumber) {
    // Win
    if (numberOfGuessesMessage) {
      numberOfGuessesMessage.style.display = '';
      numberOfGuessesMessage.innerHTML = `You made ${attempts} ${attempts === 1 ? 'guess' : 'guesses'}`;
    }
    if (correctMessage) correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    // Hint: fix the too-high branch (previously showed tooLow both times)
    if (guess < targetNumber) {
      if (tooLowMessage) tooLowMessage.style.display = '';
    } else {
      if (tooHighMessage) tooHighMessage.style.display = '';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;
    if (numberOfGuessesMessage) {
      numberOfGuessesMessage.style.display = '';
      numberOfGuessesMessage.innerHTML =
        `You guessed ${guess}. <br> ${remainingAttempts} ${remainingAttempts === 1 ? 'guess' : 'guesses'} remaining`;
    }

    // Out of attempts (fix: compare attempts, correct casing, in-scope variable)
    if (attempts === maxNumberOfAttempts) {
      if (maxGuessesMessage) {
        maxGuessesMessage.style.display = '';
        maxGuessesMessage.textContent = '0 guesses remaining';
      }
      submitButton.disabled = true;
      guessInput.disabled = true;
    }
  }

  guessInput.value = '';
  resetButton.style.display = '';
}

function setup() {
  // Choose a new target in 1..99 (use max 100 to make 99 inclusive)
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Fix: reset attempts (previous code incorrectly set maxNumberOfAttempts = 0)
  attempts = 0;

  // Re-enable controls (fix any typos)
  submitButton.disabled = false;
  guessInput.disabled = false;

  // Start state: hide all messages and the reset button
  hideAllMessages();
  resetButton.style.display = 'none';

  // Clear input
  guessInput.value = '';
}

// Hook up events
// If your HTML uses a <form>, you can also attach checkGuess to the form submit
submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

// Initial boot
setup();
