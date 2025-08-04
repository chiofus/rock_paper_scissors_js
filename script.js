let humanScore = 0;
let computerScore = 0;

/**
 * @returns {string}
 */
function getComputerChoice() {
    let rand = Math.random();

    return (rand > 2/3) ? "rock" : (rand <= 1/3) ? "paper" : "scissors";
}

let getHumanChoice = () => prompt("Please enter your choice of 'rock', 'paper', or 'scissors'.");

function playGame() {

    const results = document.createElement('div');
    results.textContent="Make a choice to play a round!";
    results.style.textAlign = 'center'
    results.style.whiteSpace = 'pre-wrap'

    curr_round = 0;

    const play_rock = document.createElement('button');
    const play_paper = document.createElement('button');
    const play_scissors = document.createElement('button');

    /**
     * @type {HTMLButtonElement[]}
     */
    const play_buttons = new Array();

    play_buttons.push(play_rock);
    play_buttons.push(play_paper);
    play_buttons.push(play_scissors);

    // Adding actions to buttons
    play_rock.addEventListener('click', () => playRound('rock', getComputerChoice()));
    play_paper.addEventListener('click', () => playRound('paper', getComputerChoice()));
    play_scissors.addEventListener('click', () => playRound('scissors', getComputerChoice()));

    //Adding text to buttons
    play_rock.textContent="Rock";
    play_paper.textContent="Paper";
    play_scissors.textContent="Scissors";

    //Creating elements and appending to body
    const buttons = document.createElement('div');
    buttons.style.display = 'flex';
    buttons.style.justifyContent = 'center';
    buttons.style.alignItems = 'center';
    buttons.style.gap = '8px';
    play_buttons.forEach(button => {
        buttons.appendChild(button);
    });
    document.body.appendChild(buttons);

    document.body.appendChild(results);


    /**
     * Plays a round of rock, paper, scissors
     * @param {string} human 
     * @param {string} computer 
     * @returns {null}
     */
    function playRound(human, computer) {
        human = human.toLowerCase();
        humanWins = false;

        //ties
        if (human === computer) {
            results.textContent=`It' a tie! Both players chose ${human}`;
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
        humanWins ? humanScore++ : computerScore++;
        humanWins ? results.textContent=`You win!, ${human} beats ${computer}.` : results.textContent=`You lost!, ${computer} beats ${human}.`;
        
        //show scores
        results.textContent=`${results.textContent}\nScores => Computer: ${computerScore}, Human: ${humanScore}`;

        //Check if we can announce a winner
        if (humanScore === 5 || computerScore === 5) {
            computerScore > humanScore ? results.textContent="COMPUTER WINS!" : results.textContent="HUMAN WINS!";
            results.textContent=`${results.textContent}\nScores => Computer: ${computerScore}, Human: ${humanScore}`;
            results.style.color = 'green';
            alert(results.textContent);
            //Turn off buttons when game is complete
            play_buttons.forEach(button => {
                button.disabled = true;
            });
        }
        return;
    }

    return;
}

playGame()