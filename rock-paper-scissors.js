// The computer chooses one of rock, paper, or scissors
// and returns its value
function getComputerChoice() {
    //SEQUENCE Generate random number
    let randInt = Math.random();
    //IF ELSE to determine rock, paper, or scissors based on random number
    if (randInt < 1/3){
        return "rock";
    } else if (randInt >= 1/3 && randInt < 2/3){
        return "paper";
    } else {
        return "scissors";
    }
}
//The human is prompted to enter rock, paper, or scissors and returns it's value
function getHumanChoice(){
    let choice = prompt("Enter rock, paper, or scissors.");
    return choice;
}
//SEQUENCE initialize variable to track score
let humanScore = 0;
let computerScore = 0;
let round = 0;
//Logs the scores and round;
function scoreboard(){
    //increase the round
    ++round;
    console.log(`Round ${round} | Human: ${humanScore} | Computer ${computerScore}`);
}
//Plays a round of rock paper scissors between human and computer
//and increments winner's score
function playRound (humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    //SEQUENCE Exit round if tied
    if (humanChoice === computerChoice){
        return;
    }
    //SWITCH based on computer choice to determine winner
    switch(computerChoice){
        case "rock":
            if (humanChoice === "paper"){
                ++humanScore;
                return;
            } else{
                ++computerScore;
                return;
            }
            break;
        case "paper":
            if (humanChoice === "scissors"){
                ++humanScore;
                return;
            } else{
                ++computerScore;
                return;
            }
            break;
        case "scissors":
            if (humanChoice === "rock"){
                ++humanScore;
                return;
            } else{
                ++computerScore;
                return;
            }
            break;    
    }
    return;
}
//Plays a five round game of rock-paper-scissors and shows scoreboard
function playGame (){
    playRound(getHumanChoice(), getComputerChoice());
    scoreboard();
    playRound(getHumanChoice(), getComputerChoice());
    scoreboard();
    playRound(getHumanChoice(), getComputerChoice());
    scoreboard();
    playRound(getHumanChoice(), getComputerChoice());
    scoreboard();
    playRound(getHumanChoice(), getComputerChoice());
    scoreboard();
}
playGame();
