    let score = {
      wins: 0,
      losses: 0,
      ties: 0,
    }

    function updateScore(){
      
    }
     
     function playGame(playerMove) {
        let result = "";
        let = computerMove = pickComputerMove();
        pickComputerMove();
        if (playerMove === "rock") {
          let result = "";
          let = computerMove = pickComputerMove();
          pickComputerMove();

          if (computerMove === "rock") {
            result = "Tie.";
          } else if (computerMove === "paper") {
            result = "You lose";
          } else if (computerMove === "scissors") {
            result = "You win";
          }
          if (result === "You win."){
            score.wins = score.wins + 1;
          } else if (result === "You lose.") {
            score.losses = score.losses + 1;
          } else if (result === "Tie.") {
            score.ties = score.ties +1;
          }
          alert(
            `You picked ${playerMove}. Computer picked ${computerMove}. ${result}
Wins: ${score.wins}
Losses: ${score.losses}
Ties: ${score.ties}`
          );
        }

        if (playerMove === "paper") {
          let result = "";
          let = computerMove = pickComputerMove();
          pickComputerMove();
          if (computerMove === "rock") {
            result = "You win.";
          } else if (computerMove === "paper") {
            result = "Tie.";
          } else if (computerMove === "scissors") {
            result = "You lose";
          }
          if (result === "You win."){
            score.wins = score.wins + 1;
          } else if (result === "You lose.") {
            score.losses = score.losses + 1;
          } else if (result === "Tie.") {
            score.ties = score.ties +1;
          }
          alert(
            `You picked ${playerMove}. Computer picked ${computerMove}. ${result}
Wins: ${score.wins}
Losses: ${score.losses}
Ties: ${score.ties}`
          );
        }

        if (playerMove === "scissors") {
          let result = "";
          let = computerMove = pickComputerMove();
          pickComputerMove();
          if (computerMove === "rock") {
            result = "You lose.";
          } else if (computerMove === "paper") {
            result = "You win.";
          } else if (computerMove === "scissors") {
            result = "Tie.";
          }
          if (result === "You win."){
            score.wins = score.wins + 1;
          } else if (result === "You lose.") {
            score.losses = score.losses + 1;
          } else if (result === "Tie.") {
            score.ties = score.ties +1;
          }

          alert(
            `You picked ${playerMove}. Computer picked ${computerMove}. ${result}
Wins: ${score.wins}
Losses: ${score.losses}
Ties: ${score.ties}`
          );
        }
      }

      function pickComputerMove() {
        let computerMove = "";
        const randomNumber = Math.random();
        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = "rock";
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = "paper";
        } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
          computerMove = "scissors";
        }
        return computerMove;
      }