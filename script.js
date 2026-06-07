let box = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-game");
let newGame = document.querySelector("#new-game");
let container = document.querySelector(".message");
let message = document.querySelector("#result");
// let gameBoard = ["", "", "", "", "", "", "", "", ""];
// let currentGame = document.querySelector("#current-game");
let playerTurnO = true;
let count = 0; // to track draw()
const winningCombinations = [
  // winning patterns
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
];
const resetGame = (e) => {
  playerTurnO = true;
  count = 0;
  boxEnabled();
  container.classList.add("hide");
};
box.forEach((mark) => {
  mark.addEventListener("click", (e) => {
    console.log("the box was clicked");
    if (playerTurnO) {
      mark.innerText = "O"; // player O will mark
      mark.style.color = "#4F359B";
      playerTurnO = false; // their turn is over
    } else {
      mark.innerText = "X"; // player X will mark
      mark.style.color = "#2e294e";
      playerTurnO = true; // their turn is over
    }
    mark.disabled = true;
    count++;
    let playerIsWinner = gameOver(); // check winner
    if (count === 9 && !playerIsWinner) {
      gameDraw();
    }
  });
});
const gameDraw = (e) => {
  message.innerText = `game was a draw :(`;
  container.classList.remove("hide");
  boxDisabled();
};
const boxDisabled = (e) => {
  for (let mark of box) {
    mark.disabled = true;
  }
};
const boxEnabled = (e) => {
  for (let mark of box) {
    mark.disabled = false;
    mark.innerText = "";
  }
};
const winner = (e) => {
  // show if there is a winner
  console.log(message.innerText);
  message.innerText = `player ${e} wins!`;
  container.classList.remove("hide");
  boxDisabled();
};
const gameOver = (e) => {
  for (let pattern of winningCombinations) {
    // console.log(
    //   box.[pattern[0]].innerText,
    //   box.[pattern[1]].innerText,
    //   box.[pattern[2]].innerText
    // );
    let value1 = box[pattern[0]].innerText;
    let value2 = box[pattern[1]].innerText;
    let value3 = box[pattern[2]].innerText;
    if (value1 != "" && value2 != "" && value3 != "") {
      if (value1 === value2 && value2 === value3) {
        console.log("winner", value1);
        winner(value1);
        return true;
      }
    }
  }
};
newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
