import { isSolvable } from "./isSolvable";

export function createSolvedBoard(size) {
  const total = size * size;
  const board = [];

  for (let i = 1; i < total; i++) board.push(i);
  board.push(0); // empty

  return board;
}

export function shuffleBoard(size) {
  const total = size * size;

  // Always build the correct tile set: 1..(total-1) + 0
  const base = [];
  for (let i = 1; i < total; i++) base.push(i);
  base.push(0);

  let board;

  do {
    board = base.slice();
    // Fisher–Yates shuffle (better than sort(() => Math.random() - 0.5))
    for (let i = board.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [board[i], board[j]] = [board[j], board[i]];
    }
  } while (!isSolvable(board, size) || checkSolved(board));

  return board;
}

function checkSolved(board) {
  for (let i = 0; i < board.length - 1; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[board.length - 1] === 0;
}
