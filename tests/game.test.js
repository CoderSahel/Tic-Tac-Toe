// Run: node --test tests/game.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { newGame, play, WINNING_LINES } = require('../docs/game.js');

const run = (...moves) => moves.reduce(play, newGame());

test('X starts and turns alternate', () => {
  assert.equal(newGame().turn, 'X');
  assert.deepEqual(run(0, 4).board, ['X', '', '', '', 'O', '', '', '', '']);
});

test('taken squares and bad squares are ignored', () => {
  const state = run(0);
  for (const square of [0, -1, 9, 1.5, undefined]) assert.equal(play(state, square), state);
});

test('every line wins for both players', () => {
  for (const line of WINNING_LINES) {
    const others = [...Array(9).keys()].filter((i) => !line.includes(i));
    for (const player of ['X', 'O']) {
      const board = Array(9).fill('');
      board[line[0]] = board[line[1]] = player;
      const state = play({ ...newGame(), board, turn: player }, line[2]);
      assert.equal(state.winner, player);
      assert.deepEqual(state.line, line);
      assert.equal(play(state, others[0]), state, 'no moves after a win');
    }
  }
});

test('a win on the last square is not a draw', () => {
  const state = run(0, 1, 2, 3, 4, 5, 7, 6, 8);
  assert.equal(state.winner, 'X');
});

test('all possible games end with the known totals', () => {
  const count = { X: 0, O: 0, draw: 0 };
  (function walk(state) {
    if (state.finished) { count[state.winner || 'draw']++; return; }
    for (let i = 0; i < 9; i++) if (!state.board[i]) walk(play(state, i));
  })(newGame());
  assert.deepEqual(count, { X: 131184, O: 77904, draw: 46080 });
});
