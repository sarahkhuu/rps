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


function playRound(humanChoice, computerChoice) {
    
    let playerChoice = humanChoice.toLowerCase();

    if (playerChoice == computerChoice) {
        /**console.log("Tie!");
        */
        resultsDiv.textContent = 'Tie!';
    }

    else if (playerChoice == "rock") {
        if (computerChoice == "paper") {
            // console.log("You lose! Paper beats rock.");

            resultsDiv.textContent = 'You lose! Paper beats rock.';
            computerScore++;
        }
        else {
            // console.log("You win! Rock beats scissors.");
            resultsDiv.textContent = 'You win! Rock beats scissors.';
            humanScore++;
        }
    }

    else if (playerChoice == "paper") {
        if (computerChoice == "scissors") {
            // console.log("You lose! Scissors beats paper.");
            resultsDiv.textContent = 'You lose! Scissors beats paper.';
            computerScore++;
        }
        else {
            // console.log("You win! Paper beats rock.");
            resultsDiv.textContent = 'You win! Paper beats rock.';
            humanScore++;
        }
    }
    else {
        if (computerChoice == "rock") {
            // console.log("You lose! Rock beats scissors.");
            resultsDiv.textContent = 'You lose! Rock beats scissors.';
            computerScore++;
        }
        else {
            // console.log("You win! Paper beats rock.");
            resultsDiv.textContent = 'You win! Paper beats rock.';
            humanScore++;
        }
    }

    scoreDiv.textContent = `Your score: ${humanScore}   Computer Score: ${computerScore}`;

    if (humanScore == 5) {
        scoreDiv.append('You win!');
        humanScore = 0;
        computerScore = 0;
    }
    else if (computerScore == 5) {
        scoreDiv.append('You lost!');
        humanScore = 0;
        computerScore = 0;
    }
}

function playGame() {

    for (i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
}

let humanScore = 0;
let computerScore = 0;

/** 
playGame();

*/

const resultsDiv = document.querySelector('#results');
const scoreDiv = document.querySelector('#score');

const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector('#paper');
const scissorButton = document.querySelector('#scissors');

rockButton.addEventListener('click', ()=> {
    playRound('rock', getComputerChoice());
});
paperButton.addEventListener('click', ()=> {
    playRound('paper', getComputerChoice());
});
scissorButton.addEventListener('click', ()=> {
    playRound('scissors', getComputerChoice());
});