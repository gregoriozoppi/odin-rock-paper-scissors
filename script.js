const choices = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function getHumanChoice() {
    let userInput = "";
    do {
        userInput = prompt("Please enter rock, paper, or scissors:");
        if (userInput === "r")
            userInput = "rock";
        else if (userInput === "p")
            userInput = "paper";
        else if (userInput === "s")
            userInput = "scissors";
    }
    while (!choices.includes(userInput.toLowerCase()))

    return userInput.toLowerCase();
}

function playRound(humanChoise, computerChoise) {
    if (humanChoise === computerChoise) {
        return "It's a tie!";
    } else if ((humanChoise === 'rock' && computerChoise === 'scissors') ||
        (humanChoise === 'paper' && computerChoise === 'rock') ||
        (humanChoise === 'scissors' && computerChoise === 'paper')) {
        return `You win! ${humanChoise} beats ${computerChoise}.`
    } else {
        return `You lose! ${computerChoise} beats ${humanChoise}.`
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++) {
        const humanChoise = getHumanChoice();
        console.log("humanChoise:" + humanChoise);

        const computerChoise = getComputerChoice();
        console.log("computerChoise:" + computerChoise);

        const result = playRound(humanChoise, computerChoise);
        console.log(result);

        if (result.startsWith("You win")) {
            humanScore++;
        } else if (result.startsWith("You lose")) {
            computerScore++;
        }
        console.log("humanScore:" + humanScore);
        console.log("computerScore:" + computerScore);
    }
}

playGame()