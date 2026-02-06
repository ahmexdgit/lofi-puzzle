export function getValidMoves(board, size) {
  const empty = board.indexOf(0);
  const row = Math.floor(empty / size);
  const col = empty % size;

  const moves = [];

  if (row > 0) moves.push(empty - size); // up
  if (row < size - 1) moves.push(empty + size); // down
  if (col > 0) moves.push(empty - 1); // left
  if (col < size - 1) moves.push(empty + 1); // right

  return moves;
}
