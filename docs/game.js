// Game rules only, no page code, so they can be tested with Node.
(function (root) {
  'use strict';

  const WINNING_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6],            // diagonals
  ];

  function newGame() {
    return { board: Array(9).fill(''), turn: 'X', winner: null, line: [], finished: false };
  }

  // Returns the next state. A move that is not allowed returns the same state.
  function play(state, square) {
    if (state.finished || !Number.isInteger(square) || square < 0 || square > 8 || state.board[square]) {
      return state;
    }
    const board = state.board.slice();
    board[square] = state.turn;
    const line = WINNING_LINES.find((l) => l.every((i) => board[i] === state.turn));
    return {
      board,
      turn: state.turn === 'X' ? 'O' : 'X',
      winner: line ? state.turn : null,
      line: line || [],
      finished: Boolean(line) || board.every(Boolean),
    };
  }

  const api = { newGame, play, WINNING_LINES };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TicTacToe = api;
})(globalThis);
