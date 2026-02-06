// lib/solver.js
/**
 * A* solver for the sliding puzzle
 * Returns array of moves (tile indices to click) to solve the puzzle
 */

// Get the index of the empty tile (0)
function getEmptyIndex(board) {
  return board.indexOf(0);
}

// Get valid moves (indices of tiles that can move)
function getValidMoves(board, size) {
  const emptyIndex = getEmptyIndex(board);
  const emptyRow = Math.floor(emptyIndex / size);
  const emptyCol = emptyIndex % size;
  const moves = [];

  // Check all 4 directions
  const directions = [
    [-1, 0], // up
    [1, 0], // down
    [0, -1], // left
    [0, 1], // right
  ];

  for (const [dr, dc] of directions) {
    const newRow = emptyRow + dr;
    const newCol = emptyCol + dc;

    if (newRow >= 0 && newRow < size && newCol >= 0 && newCol < size) {
      moves.push(newRow * size + newCol);
    }
  }

  return moves;
}

// Apply a move and return new board
function applyMove(board, tileIndex) {
  const newBoard = [...board];
  const emptyIndex = getEmptyIndex(board);
  newBoard[emptyIndex] = newBoard[tileIndex];
  newBoard[tileIndex] = 0;
  return newBoard;
}

// Check if puzzle is solved
function isSolved(board) {
  for (let i = 0; i < board.length - 1; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[board.length - 1] === 0;
}

// Manhattan distance heuristic
function manhattanDistance(board, size) {
  let distance = 0;

  for (let i = 0; i < board.length; i++) {
    const value = board[i];
    if (value === 0) continue;

    const targetIndex = value - 1;
    const currentRow = Math.floor(i / size);
    const currentCol = i % size;
    const targetRow = Math.floor(targetIndex / size);
    const targetCol = targetIndex % size;

    distance +=
      Math.abs(currentRow - targetRow) + Math.abs(currentCol - targetCol);
  }

  return distance;
}

// Convert board to string for Set/Map keys
function boardToString(board) {
  return board.join(",");
}

/**
 * Solve the puzzle using A* algorithm
 * Returns array of tile indices to click, or null if unsolvable
 */
export function solvePuzzle(board, size, maxIterations = 100000) {
  if (isSolved(board)) return [];

  const startState = {
    board: [...board],
    moves: [],
    g: 0, // cost so far
    h: manhattanDistance(board, size), // heuristic
  };

  // Priority queue (simple array, sorted by f = g + h)
  const openSet = [startState];
  const closedSet = new Set();

  let iterations = 0;

  while (openSet.length > 0 && iterations < maxIterations) {
    iterations++;

    // Get state with lowest f score
    openSet.sort((a, b) => a.g + a.h - (b.g + b.h));
    const current = openSet.shift();

    const boardKey = boardToString(current.board);

    if (closedSet.has(boardKey)) continue;
    closedSet.add(boardKey);

    // Check if solved
    if (isSolved(current.board)) {
      console.log(
        `Solved in ${iterations} iterations, ${current.moves.length} moves`,
      );
      return current.moves;
    }

    // Expand neighbors
    const validMoves = getValidMoves(current.board, size);

    for (const tileIndex of validMoves) {
      const newBoard = applyMove(current.board, tileIndex);
      const newBoardKey = boardToString(newBoard);

      if (closedSet.has(newBoardKey)) continue;

      const newState = {
        board: newBoard,
        moves: [...current.moves, tileIndex],
        g: current.g + 1,
        h: manhattanDistance(newBoard, size),
      };

      openSet.push(newState);
    }
  }

  console.warn("Could not solve puzzle within iteration limit");
  return null;
}

/**
 * Check if a puzzle configuration is solvable
 */
export function isSolvable(board, size) {
  let inversions = 0;
  const flatBoard = board.filter((x) => x !== 0);

  for (let i = 0; i < flatBoard.length; i++) {
    for (let j = i + 1; j < flatBoard.length; j++) {
      if (flatBoard[i] > flatBoard[j]) {
        inversions++;
      }
    }
  }

  if (size % 2 === 1) {
    // Odd grid: solvable if inversions is even
    return inversions % 2 === 0;
  } else {
    // Even grid: solvable if (inversions + empty row from bottom) is odd
    const emptyIndex = board.indexOf(0);
    const emptyRowFromBottom = size - Math.floor(emptyIndex / size);
    return (inversions + emptyRowFromBottom) % 2 === 1;
  }
}
