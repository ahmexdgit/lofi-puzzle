export function isSolvable(board, size) {
  const inversions = countInversions(board);
  const emptyIndex = board.indexOf(0);
  const emptyRowFromBottom = size - Math.floor(emptyIndex / size);

  // odd grid
  if (size % 2 === 1) {
    return inversions % 2 === 0;
  }

  // even grid
  if (emptyRowFromBottom % 2 === 0) {
    return inversions % 2 === 1;
  } else {
    return inversions % 2 === 0;
  }
}

function countInversions(board) {
  let inv = 0;
  const nums = board.filter((n) => n !== 0);

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] > nums[j]) inv++;
    }
  }

  return inv;
}
