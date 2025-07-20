let humanScore = 0;
let computerScore = 0;


function getComputerChoice() {
    let rand = Math.random();

    return (rand > 2/3) ? "rock" : (rand <= 1/3) ? "paper" : "scissors";
}

let getHumanChoice = () => prompt("Please enter your choice of 'rock', 'paper', or 'scissors'.");


function playGame() {

    function playRound(human, computer) {
        human = human.toLowerCase();
        humanWins = false;

        //ties
        if (human === computer) {
            console.log(`It' a tie! Both players chose ${human}`);
            return;
        }

        //human wins
        if (human === 'rock' && computer === 'scissors') {
            humanWins = true;
        }
        else if (human === 'paper' && computer === 'rock') {
            humanWins = true;
        }
        else if (human === 'scissors' && computer === 'paper') {
            humanWins = true;
        }

        //else, computer won

        //update scores and log results.
        humanWins ? humanScore++ : computerScore ++;
        humanWins ? console.log(`You win!, ${human} beats ${computer}.`) : console.log(`You lost!, ${computer} beats ${human}.`);
        
        //show scores
        console.log(`Scores:\nComputer: ${computerScore}\tHuman: ${humanScore}`);
        return;
    }

    curr_round = 0;

    while (curr_round < 5) { //play 5 rounds
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
        curr_round++;
    }

    //Announcing winner or tie
    (computerScore > humanScore) ? console.log("COMPUTER WINS!") : (computerScore < humanScore) ? 
    console.log("HUMAN WINS!") : console.log("IT'S A TIE!");
    //show scores
    console.log(`Scores:\nComputer: ${computerScore}\tHuman: ${humanScore}`);

    return;
}

playGame()