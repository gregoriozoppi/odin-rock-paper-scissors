const choices = ['rock', 'paper', 'scissors'];
let humanScore = 0;
let computerScore = 0;

function resetScores() {
    humanScore = 0;
    computerScore = 0;
}

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function showResult(result) {
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = result;
}

function playRound(humanChoise) {
    console.log(humanChoise);
    let computerChoise = getComputerChoice()
    console.log(computerChoise);

    if (humanChoise === computerChoise) {
        showResult(`It's a tie! (${humanScore} / ${computerScore})`);
    } else if ((humanChoise === 'rock' && computerChoise === 'scissors') ||
        (humanChoise === 'paper' && computerChoise === 'rock') ||
        (humanChoise === 'scissors' && computerChoise === 'paper')) {
        humanScore++;
        showResult(`You win! ${humanChoise} beats ${computerChoise}. (${humanScore} / ${computerScore})`)
    } else {
        computerScore++;
        showResult(`You lose! ${computerChoise} beats ${humanChoise}. (${humanScore} / ${computerScore})`)
    }

    if (humanScore === 5) {
        showResult("Congratulations! You reached 5 points and won the game!");
        resetScores()
    } else if (computerScore === 5) {
        showResult("Sorry! The computer reached 5 points and won the game!");
        resetScores();
    }
}

// select all buttons inside the buttons-container div
let buttons = document.querySelectorAll('#buttons-container > button');
buttons.forEach(button => {
    button.addEventListener('click', (e) => playRound(button.id));
});

