const gameboard = (function () {
  let board = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];

  const get_board = () => board;
  const mark_cell = (x_index, y_index, mark) => {
    board[x_index][y_index] = mark;
  };
  const reset = () => {
    board = [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ];
  };

  return { get_board, mark_cell, reset };
})();
