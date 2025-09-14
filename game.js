// Select ALL boxes (NodeList), not just the first one
let boxes  = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container"); 
let msg = document.querySelector("#msg");

let turn0 = true; // true -> O's turn, false -> X's turn
let count = 0;

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;   // works for <button>
    count++;

    const isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw(); // name now matches function below
    }
  });
});

const enableboxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("win");  // remove highlight
  }
};

const disableboxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const checkWinner = () => {
  for (let pattern of winpatterns) {
    const pos1Val = boxes[pattern[0]].innerText;
    const pos2Val = boxes[pattern[1]].innerText;
    const pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
      showWinner(pos1Val, pattern);  // highlight winning line
      return true;
    }
  }
  return false;
};


const showWinner = (winner, pattern) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgcontainer.classList.remove("hide");

  // highlight the winning boxes
  pattern.forEach((index) => {
    boxes[index].classList.add("win");
  });

  disableboxes();
};

const gameDraw = () => {
  msg.innerText = "Game was Drawn";
  msgcontainer.classList.remove("hide"); // FIX: toggle container, not <p>
  disableboxes();
};

const resetgame = () => {
  turn0 = true;
  count = 0;
  enableboxes();
  msgcontainer.classList.add("hide"); // hide overlay
};
newGamebtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
