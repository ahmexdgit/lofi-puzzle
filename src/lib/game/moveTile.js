import { getValidMoves } from "./getValidMoves";

export function moveTile(board, tileIndex, size) {
  const emptyIndex = board.indexOf(0);
  const validMoves = getValidMoves(board, size);

  if (!validMoves.includes(tileIndex)) {
    return board; // invalid move, no change
  }

  const newBoard = board.slice();
  newBoard[emptyIndex] = board[tileIndex];
  newBoard[tileIndex] = 0;

  return newBoard;
}
