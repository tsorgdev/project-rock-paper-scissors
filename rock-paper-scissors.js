// The computer chooses one of rock, paper, or scissors
// and returns its value
function getComputerChoice() {
    //SEQUENCE Generate random number
    let randInt = Math.random();
    //IF ELSE to determine rock, paper, or scissors based on random number
    if (randInt < 1 / 3) {
        return "rock";
    } else if (randInt >= 1 / 3 && randInt < 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
}
//SEQUENCE initialize variable to track score
let humanScore = 0;
let computerScore = 0;
let round = 0;
//Updates score and round based on the round winner
function updateScore(winner) {
    ++round;
    switch (winner) {
        case "human":
            ++humanScore;
            break;
        case "computer":
            ++computerScore;
            break;
        default:
            break;
    }
}
//Displays score after round
function displayScore(winner) {
    updateScore(winner);
    if (humanScore === 5) {
        scoreboard.textContent = `Round ${round} | Human: ${humanScore} | Computer: ${computerScore}
        You win!`;
        humanScore = computerScore = round = 0;
    } else if (computerScore === 5) {
        scoreboard.textContent = `Round ${round} | Human: ${humanScore} | Computer: ${computerScore}
        You lose...`;
        humanScore = computerScore = round = 0;
    } else {
        scoreboard.textContent =`Round ${round} | Human: ${humanScore} | Computer: ${computerScore}`;
    }
}

//Plays a round of rock paper scissors between human and computer
//and increments winner's score
function playRound(humanChoice) {
    const computerChoice = getComputerChoice();
    results.textContent = "Human Choice: " + humanChoice + " | " + "Computer Choice: " + computerChoice[0].toUpperCase() + computerChoice.substring(1);
    humanChoice = humanChoice.toLowerCase();
    //SEQUENCE Exit round if tied
    if (humanChoice === computerChoice) {
        displayScore();
        return;
    }
    //SWITCH based on computer choice to determine winner
    switch (computerChoice) {
        case "rock":
            if (humanChoice === "paper") {
                displayScore("human");
                return;
            } else {
                displayScore("computer");
                return;
            }
            break;
        case "paper":
            if (humanChoice === "scissors") {
                displayScore("human");
                return;
            } else {
                displayScore("computer");
                return;
            }
            break;
        case "scissors":
            if (humanChoice === "rock") {
                displayScore("human");
                return;
            } else {
                displayScore("computer");
                return;
            }
            break;
    }
    updateScore();
    return;
}
const btns = document.querySelectorAll("button");
const results = document.querySelector("#result");
const scoreboard = document.querySelector("#scoreboard");

//Assign a button to call playround with button text for each button
btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        playRound(btn.textContent)
    });
});




