function getComputerChoice() {
    const choices = ["ROCK", "PAPER", "SCISSORS"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

let humanScore = 0;
let computerScore = 0;
let round = 0;

const resultDiv = document.querySelector("#result");
const form = document.querySelector(".choice");

function playRound(humanChoice) {
    if (round >= 5) return;

    const computerChoice = getComputerChoice();
    humanChoice = humanChoice.toUpperCase();
    round++;

    const p = document.createElement("p");

    if (humanChoice === computerChoice) {
        p.textContent = `Round ${round}: Stalemate`;
    }
    else if (
        (humanChoice === "ROCK" && computerChoice === "SCISSORS") ||
        (humanChoice === "PAPER" && computerChoice === "ROCK") ||
        (humanChoice === "SCISSORS" && computerChoice === "PAPER")
    ) {
        humanScore++;
        p.textContent = `Round ${round}: You win! ${humanChoice} beats ${computerChoice}`;
    }
    else {
        computerScore++;
        p.textContent = `Round ${round}: You lose! ${computerChoice} beats ${humanChoice}`;
    }

    resultDiv.appendChild(p);

    if (round === 5) {
        showFinalResult();
    }
}

function showFinalResult() {
    const final = document.createElement("h3");

    if (humanScore === computerScore) {
        final.textContent = `Final: Draw (${humanScore} - ${computerScore})`;
    } else if (humanScore > computerScore) {
        final.textContent = `Final: You won! (${humanScore} - ${computerScore})`;
    } else {
        final.textContent = `Final: You lost! (${humanScore} - ${computerScore})`;
    }

    resultDiv.appendChild(final);

    // reset game
    round = 0;
    humanScore = 0;
    computerScore = 0;
}

form.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        playRound(e.target.textContent);
    } else {
        alert("Invalid choice");
    }
});
