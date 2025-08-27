console.log("Hello, World!");

function getComputerChoice() {
    let rand = Math.floor((Math.random() * 3) + 1);
    if (rand == 1) {
        console.log("Paper");
        return "paper"
    }
    else if (rand == 2){
        console.log("Rock");
        return "rock"
    }
    else if (rand == 3){
        console.log("Scissors");
        return "scissors"
    }
}

function getHumanChoice() {
    let input = prompt("Please input your choice (Rock, Paper, Scissors):");
    console.log(input.toLowerCase());

    return input.toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        console.log("Draw! Play Again!")
    }
    else if (
        (humanChoice == "paper" && computerChoice == "scissors") ||
        (humanChoice == "scissors" && computerChoice == "paper") || 
        (humanChoice == "rock" && computerChoice == "scissors")) {
        console.log(humanChoice + " beats " + computerChoice + "! Human Wins!")
        return 1
    }
    else {
        console.log(computerChoice + " beats " + humanChoice + "! Computer Wins!")
        return 0
    }
}

function playGame() {
    let computerScore = 0;
    let humanScore = 0;
    let result

    while((computerScore != 3) && (humanScore != 3)) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        result = playRound(humanChoice, computerChoice)
        if (result == 1) humanScore++;
        else if (result == 0) computerScore++;
    }

    if (humanScore == 3) console.log("Human Wins!");
    else console.log("Computer Wins!")
}

playGame();