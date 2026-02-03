function getHumanChoice() {
    let humanChoice = prompt("What is your choice bro?");
    return humanChoice.toUpperCase(); 
}

function getComputerChoice() {
    const choices = ["ROCK", "PAPER", "SCISSORS"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toUpperCase();

        if (humanChoice === computerChoice) {
            console.log("Stalemate");
        }
        else if (humanChoice === "ROCK") {
            if (computerChoice === "SCISSORS") {
                console.log("You win! ROCK beats SCISSORS");
                humanScore++;
            } else {
                console.log("You lose! PAPER beats ROCK");
                computerScore++;
            }
        } 
        else if (humanChoice === "PAPER") {
            if (computerChoice === "ROCK") {
                console.log("You win! PAPER beats ROCK");
                humanScore++;
            } else {
                console.log("You lose! SCISSORS beats PAPER");
                computerScore++;
            }
        } 
        else if (humanChoice === "SCISSORS") {
            if (computerChoice === "PAPER") {
                console.log("You win! SCISSORS beats PAPER");
                humanScore++;
            } else {
                console.log("You lose! ROCK beats SCISSORS");
                computerScore++;
            }
        } 
        else {
            console.log("Invalid choice");
        }
    }

    for (let i = 0; i < 5; i++) {
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice();
        playRound(humanChoice, computerChoice);
        console.log(`Score → Human: ${humanScore}, Computer: ${computerScore}`);
    }

    console.log("Final score:");
    console.log(`Human: ${humanScore}, Computer: ${computerScore}`);
    if (humanScore==computerScore){
        console.log("stalemate");
    }
    else if (humanScore>computerScore){
        console.log("Congratulation you won!");
    }
    else{
        console.log("You lose!Better try next time");
    }
}

playGame();