# Tic-Tac-Toe

Tic-Tac-Toe for two players on one device, made with plain HTML, CSS and JavaScript.

- **Play it here (project website):** https://codersahel.github.io/Tic-Tac-Toe/

## Features

- Shows whose turn it is, the winner and the winning line, or a draw
- Works with mouse, touch, keyboard (arrow keys and Enter) and screen readers
- Light and dark mode

## Run it

Open `docs/index.html` in a browser. There is nothing to install.

- `docs/game.js` has the rules
- `docs/script.js` connects them to the page

Run the tests with Node 18 or newer. They play every possible game.

```bash
node --test tests/game.test.js
```

## Limits

There is no computer opponent, online play or saved score.
