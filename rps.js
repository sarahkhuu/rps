function getComputerChoice() {
    let num = Math.random();

    if (num >= (2/3)) {
        return "paper";
    }
    else if (num < (1/3)) {
        return "scissors";
    }
    else {
        return "rock";
    }
}

function getHumanChoice() {

    let human = prompt("Enter rock, paper, or scissors");
    return human;
}

function playRound(humanChoice, computerChoice) {
    
    let playerChoice = humanChoice.toLowerCase();

    if (playerChoice == computerChoice) {
        console.log("Tie!");
    }

    else if (playerChoice == "rock") {
        if (computerChoice == "paper") {
            console.log("You lose! Paper beats rock.");
            computerScore++;
        }
        else {
            console.log("You win! Rock beats scissors.");
            humanScore++;
        }
    }

    else if (playerChoice == "paper") {
        if (computerChoice == "scissors") {
            console.log("You lose! Scissors beats paper.");
            computerScore++;
        }
        else {
            console.log("You win! Paper beats rock.");
            humanScore++;
        }
    }
    else {
        if (computerChoice == "rock") {
            console.log("You lose! Rock beats scissors.");
            computerScore++;
        }
        else {
            console.log("You win! Paper beats rock.");
            humanScore++;
        }
    }
}

function playGame() {

    for (i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
}

let humanScore = 0;
let computerScore = 0;

playGame();

