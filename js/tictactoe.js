const gameboard = (function () {
  let board = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];

  const getBoard = () => board;
  const getCell = (x_index, y_index) => {
    return board[x_index][y_index];
  };
  const setCell = (x_index, y_index, mark) => {
    board[x_index][y_index] = mark;
  };
  const reset = () => {
    board = [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ];
  };

  return { getBoard, getCell, setCell, reset };
})();

function Player(name, mark) {
  return { name, mark };
}

const gameEngine = (function () {
  let P1 = Player("Andres", "X");
  let P2 = Player("Laura", "O");
  let currentPlayer = P1;

  const getCurrentPlayer = () => currentPlayer;

  const markCell = (x_position, y_position) => {
    x_index = x_position - 1;
    y_index = y_position - 1;
    if (
      x_index >= 0 &&
      x_index <= 2 &&
      y_index >= 0 &&
      y_index <= 2 &&
      gameboard.getCell(x_index, y_index) === null
    ) {
      gameboard.setCell(x_index, y_index, currentPlayer.mark);

      return true;
    } else {
      console.log(currentPlayer.name + ", please select another cell");
      return false;
    }
  };

  const switchPlayer = () => {
    currentPlayer = currentPlayer == P1 ? P2 : P1;
  };

  const verifyWinner = () => {
    let combinations = [
      // Vertical
      [
        gameboard.getCell(0, 0),
        gameboard.getCell(1, 0),
        gameboard.getCell(2, 0),
      ],
      [
        gameboard.getCell(0, 1),
        gameboard.getCell(1, 1),
        gameboard.getCell(2, 1),
      ],
      [
        gameboard.getCell(0, 2),
        gameboard.getCell(1, 2),
        gameboard.getCell(2, 2),
      ],
      // Horizontal
      [
        gameboard.getCell(0, 0),
        gameboard.getCell(0, 1),
        gameboard.getCell(0, 2),
      ],
      [
        gameboard.getCell(1, 0),
        gameboard.getCell(1, 1),
        gameboard.getCell(1, 2),
      ],
      [
        gameboard.getCell(2, 0),
        gameboard.getCell(2, 1),
        gameboard.getCell(2, 2),
      ],
      // Diagonal
      [
        gameboard.getCell(0, 0),
        gameboard.getCell(1, 1),
        gameboard.getCell(2, 2),
      ],
      [
        gameboard.getCell(2, 0),
        gameboard.getCell(1, 1),
        gameboard.getCell(0, 2),
      ],
    ];

    const isX = (currentValue) => currentValue == "X";
    const isO = (currentValue) => currentValue == "O";

    let returnValue = false;
    combinations.forEach((combination) => {
      if (combination.every(isX) || combination.every(isO)) {
        returnValue = true;
      }
    });

    return returnValue;
  };

  return { P1, P2, getCurrentPlayer, markCell, verifyWinner, switchPlayer };
})();

const displayController = (function () {
  let initDiv = document.querySelector("#init");
  let gameDiv = document.querySelector("#game");
  let resultsDiv = document.querySelector("#results");

  let p1Input = document.querySelector("#player1");
  let p2Input = document.querySelector("#player2");

  let startButton = document.querySelector("#start-button");
  let buttons = document.querySelectorAll(".cell");
  let playerNameSpan = document.querySelector("#player-name");

  let restartButton = document.querySelector("#restart-button");
  let winnerSpan = document.querySelector("#winner-name");

  startButton.addEventListener("click", (e) => {
    e.preventDefault();
    gameboard.reset();
    gameEngine.P1.name = p1Input.value;
    gameEngine.P2.name = p2Input.value;
    playerNameSpan.textContent = gameEngine.getCurrentPlayer().name;
    initDiv.classList.toggle("hidden");
    gameDiv.classList.toggle("hidden");
  });

  buttons.forEach((element) => {
    element.addEventListener("click", (e) => {
      e.preventDefault();
      if (!gameEngine.verifyWinner()) {
        let button = e.target;
        x_position = button.getAttribute("data-x-position");
        y_position = button.getAttribute("data-y-position");

        currentPlayerMark = gameEngine.getCurrentPlayer().mark;

        // If position is valid
        if (gameEngine.markCell(x_position, y_position)) {
          button.textContent = currentPlayerMark;
          // Verify winner
          if (gameEngine.verifyWinner()) {
            gameDiv.classList.toggle("hidden");
            resultsDiv.classList.toggle("hidden");
            winnerSpan.textContent = gameEngine.getCurrentPlayer().name;
          } else {
            // if there is no winner
            gameEngine.switchPlayer();
            playerNameSpan.textContent = gameEngine.getCurrentPlayer().name;
          }
        }
      }
    });
  });

  restartButton.addEventListener("click", (e) => {
    e.preventDefault();

    initDiv.classList.toggle("hidden");
    resultsDiv.classList.toggle("hidden");

    buttons.forEach((element) => {
      element.textContent = "";
    });
  });

  return { buttons };
})();
