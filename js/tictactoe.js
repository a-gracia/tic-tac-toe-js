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

function gameEngine() {
  let P1 = Player("Andres", "X");
  let P2 = Player("Laura", "O");
  let currentPlayer = P1;

  const start = () => {
    gameOver = false;
    while (!gameOver) {
      console.log(gameboard.getBoard());

      let x_position = prompt("x position:");
      if (x_position == "s") break;

      let y_position = prompt("y position:");

      markCell(x_position, y_position);

      gameOver = verifyWinner();
    }
  };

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
      switchPlayer();
    } else {
      console.log(currentPlayer.name + ", please select another cell");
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

  return { start, getCurrentPlayer, markCell };
}

let game = gameEngine();
