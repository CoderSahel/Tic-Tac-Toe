(function () {
  'use strict';
  const { newGame, play } = window.TicTacToe;
  const boxes = [...document.querySelectorAll('.box')];
  const result = document.querySelector('.res');
  const modeBtn = document.querySelector('.mode');
  const root = document.documentElement;
  let state = newGame();

  function message() {
    if (state.winner === 'X') return 'X wins: first player is the winner';
    if (state.winner === 'O') return 'O wins: second player is the winner';
    if (state.finished) return "It's a draw";
    return state.turn === 'X' ? "X's turn: first player" : "O's turn: second player";
  }

  function draw() {
    boxes.forEach((box, i) => {
      const mark = state.board[i];
      const place = `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`;
      box.textContent = mark;
      box.dataset.mark = mark;
      box.classList.toggle('win', state.line.includes(i));
      box.setAttribute('aria-label', `${place}: ${mark || 'empty'}`);
      box.setAttribute('aria-disabled', String(state.finished || mark !== ''));
    });
    result.textContent = message();
    result.classList.toggle('done', state.finished);
  }

  boxes.forEach((box, i) => {
    box.addEventListener('click', () => {
      state = play(state, i);
      draw();
    });
    box.addEventListener('keydown', (event) => {
      const row = Math.floor(i / 3), col = i % 3;
      const target = {
        ArrowLeft: row * 3 + ((col + 2) % 3),
        ArrowRight: row * 3 + ((col + 1) % 3),
        ArrowUp: ((row + 2) % 3) * 3 + col,
        ArrowDown: ((row + 1) % 3) * 3 + col,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      boxes[target].focus();
    });
  });

  document.querySelector('.new').addEventListener('click', () => {
    state = newGame();
    draw();
    boxes[0].focus();
  });

  // Dark mode: follow the device until the player picks one.
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  try { choice = localStorage.getItem('ttt-mode'); } catch { /* storage is blocked */ }

  function applyMode() {
    const dark = choice ? choice === 'dark' : systemDark.matches;
    root.dataset.mode = dark ? 'dark' : 'light';
    modeBtn.textContent = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  modeBtn.addEventListener('click', () => {
    choice = root.dataset.mode === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('ttt-mode', choice); } catch { /* storage is blocked */ }
    applyMode();
  });
  systemDark.addEventListener('change', applyMode);

  applyMode();
  draw();
})();
