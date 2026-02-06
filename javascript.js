function playRound(humanChoice, computerChoice) {
  let winner;
  if (humanChoice === computerChoice) {
    winner = "draw";
    return winner;
  }

  switch(humanChoice) {
    case "rock":
      if (computerChoice === "paper") {
        winner = "computer";
      } else if (computerChoice === "scissors") {
        winner = "player";
      }
      break;
    case "paper":
      if (computerChoice === "rock") {
        winner = "player";
      } else if (computerChoice === "scissors") {
        winner = "computer";
      }
      break;
    case "scissors":
      if (computerChoice === "rock") {
        winner = "computer";
      } else if (computerChoice === "paper") {
        winner = "scissors";
      }
      break;    
  }

  return winner;
}

function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3) + 1;
  switch(randomNumber) {
    case 1:
      return "rock";
    case 2:
      return "paper";
    case 3:
      return "scissors";
  }
}

function getHumanChoice() {
  let input = prompt("Rock, paper, scissors?").toLowerCase();
  return input;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  const maxRounds = 5;
  let currentRound = 1;

  while (currentRound <= maxRounds) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    const winner = playRound(humanChoice, computerChoice);

    if (winner === "player") {
      console.log(`You WIN! ${humanChoice} beats ${computerChoice}`);
      humanScore++;
    } else if (winner === "computer") {
      console.log(`You LOSE! ${computerChoice} beats ${humanChoice}.`);
      computerScore++;
    } else {
      console.log(`DRAW! Both picked ${humanChoice}`);
    }

    currentRound++;
  }

  console.log(`Player score: ${humanScore}.`)
  console.log(`Computer score: ${computerScore}.`)
  if (humanScore === computerScore) {
    console.log("It's a draw!");
  } else {
    console.log(`${humanScore > computerScore ? "Player" : "Computer"} wins!`)
  }
}

playGame();