let targetNumber;
let userGuesses = [];
let attempts = 0;
let gameOver = false;

if(localStorage.getItem("attempts")){
attempts = parseInt(localStorage.getItem("attempts"));
document.getElementById("attemptsDisplay").textContent = attempts;
}

function generateNumber(){
targetNumber = Math.floor(Math.random()*100)+1;
}

generateNumber();

function submitGuess(){

if(gameOver) return;

let input = document.getElementById("guessInput");
let guess = Number(input.value);

let feedback = document.getElementById("feedback");

if(input.value === ""){
feedback.textContent = "Please enter a number!";
return;
}

if(isNaN(guess)){
feedback.textContent = "Invalid input!";
return;
}

if(guess < 1 || guess > 100){
feedback.textContent = "Enter number between 1 and 100!";
return;
}

if(guess < 0){
feedback.textContent = "Negative numbers not allowed!";
return;
}

attempts++;
localStorage.setItem("attempts", attempts);

userGuesses.push(guess);

document.getElementById("attemptsDisplay").textContent = attempts;

document.getElementById("previousGuesses").textContent =
userGuesses.join(", ");

if(guess === targetNumber){

feedback.textContent =
"🎉 Correct! You guessed the number!";

gameOver = true;

}

else if(guess > targetNumber){

feedback.textContent =
"Too High! Try again.";

}

else{

feedback.textContent =
"Too Low! Try again.";

}

input.value = "";
}

function resetGame(){

generateNumber();

userGuesses = [];

attempts = 0;

gameOver = false;

localStorage.setItem("attempts", attempts);

document.getElementById("attemptsDisplay").textContent = attempts;

document.getElementById("previousGuesses").textContent = "";

document.getElementById("feedback").textContent = "New Game Started!";

document.getElementById("guessInput").value = "";

}