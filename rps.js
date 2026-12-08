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
    

    if (humanScore == 5 || computerScore == 5) {
        return;
    }

    let playerChoice = humanChoice.toLowerCase();

    if (playerChoice == computerChoice) {
        resultsDiv.textContent = 'Tie!';
    }

    else if (playerChoice == "rock") {
        if (computerChoice == "paper") {

            resultsDiv.textContent = 'You lose! Paper beats rock.';
            computerScore++;
        }
        else {
            resultsDiv.textContent = 'You win! Rock beats scissors.';
            humanScore++;
        }
    }

    else if (playerChoice == "paper") {
        if (computerChoice == "scissors") {
            resultsDiv.textContent = 'You lose! Scissors beats paper.';
            computerScore++;
        }
        else {
            resultsDiv.textContent = 'You win! Paper beats rock.';
            humanScore++;
        }
    }
    else {
        if (computerChoice == "rock") {
            resultsDiv.textContent = 'You lose! Rock beats scissors.';
            computerScore++;
        }
        else {
            resultsDiv.textContent = 'You win! Paper beats rock.';
            humanScore++;
        }
    }

    updateHumanScore();
    updateComputerScore();

    if (humanScore == 5 || computerScore == 5) {

        if (humanScore == 5) {
        gameResult.textContent ='You win!';
        // humanScore = 0;
        // computerScore = 0;
        }

        else if (computerScore == 5) {
             gameResult.textContent ='You lost!';
            // humanScore = 0;
            // computerScore = 0;
        }

        playAgainButton.hidden = false;
    }

    
}

function updateHumanScore() {
    humanScoreCounter.textContent = `Your score: ${humanScore}`;
};

function updateComputerScore() {
    computerScoreCounter.textContent = `Computer Score: ${computerScore}`;
}

let humanScore = 0;
let computerScore = 0;


const resultsDiv = document.querySelector('#round-result');
const scoreDiv = document.querySelector('#score');
const humanScoreCounter = document.querySelector('#human-score');
const computerScoreCounter = document.querySelector('#computer-score');
const gameResult = document.querySelector('#game-result');

const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector('#paper');
const scissorButton = document.querySelector('#scissors');

const playAgainButton = document.querySelector('#play-again');

rockButton.addEventListener('click', ()=> {
    playRound('rock', getComputerChoice());
});
paperButton.addEventListener('click', ()=> {
    playRound('paper', getComputerChoice());
});
scissorButton.addEventListener('click', ()=> {
    playRound('scissors', getComputerChoice());
});
playAgainButton.addEventListener('click', ()=> {
    playAgainButton.hidden = true;
    humanScore = 0;
    computerScore = 0;
    resultsDiv.textContent = '';
    updateHumanScore();
    updateComputerScore();
    gameResult.textContent = '';
    
});