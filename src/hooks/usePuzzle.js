// "use client";

// import { useState, useCallback } from "react";
// import { shuffleBoard, moveTile, checkWin } from "@/lib/game";

// export default function usePuzzle(initialSize = 3) {
//   const [size, setSize] = useState(initialSize);
//   const [board, setBoard] = useState(() => shuffleBoard(initialSize));
//   const [moves, setMoves] = useState(0);
//   const [isSolved, setIsSolved] = useState(false);

//   // Reset / new game
//   const newGame = useCallback(
//     (newSize) => {
//       const s = newSize || size;
//       setSize(s);
//       setBoard(shuffleBoard(s));
//       setMoves(0);
//       setIsSolved(false);
//     },
//     [size],
//   );

//   // Tile move handler - fixed version
//   const handleMove = useCallback(
//     (tileIndex) => {
//       if (isSolved) return; // Don't allow moves after solved

//       const nextBoard = moveTile(board, tileIndex, size);

//       // Invalid move → no change
//       if (nextBoard === board) return;

//       // Update board
//       setBoard(nextBoard);

//       // Increment moves
//       setMoves((m) => m + 1);

//       // Check win
//       if (checkWin(nextBoard)) {
//         setIsSolved(true);
//       }
//     },
//     [board, size, isSolved],
//   );

//   // Reshuffle current board
//   const shuffle = useCallback(() => {
//     setBoard(shuffleBoard(size));
//     setMoves(0);
//     setIsSolved(false);
//   }, [size]);

//   return {
//     board,
//     size,
//     moves,
//     isSolved,

//     // Actions
//     handleMove,
//     shuffle,
//     newGame,
//     setSize,
//   };
// }

// hooks/usePuzzle.js

// hooks/usePuzzle.js
"use client";

import { useState, useCallback } from "react";
import { shuffleBoard, moveTile, checkWin } from "@/lib/game";

export default function usePuzzle(initialSize = 3) {
  const [size, setSize] = useState(initialSize);
  const [board, setBoard] = useState(() => shuffleBoard(initialSize));
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);

  const newGame = useCallback(
    (newSize) => {
      const s = newSize || size;
      setSize(s);
      setBoard(shuffleBoard(s));
      setMoves(0);
      setIsSolved(false);
    },
    [size],
  );

  const handleMove = useCallback(
    (tileIndex) => {
      if (isSolved) return;

      setBoard((prevBoard) => {
        const nextBoard = moveTile(prevBoard, tileIndex, size);
        if (nextBoard === prevBoard) return prevBoard;

        setMoves((m) => m + 1);

        if (checkWin(nextBoard)) {
          setIsSolved(true);
        }

        return nextBoard;
      });
    },
    [size, isSolved],
  );

  const shuffle = useCallback(() => {
    setBoard(shuffleBoard(size));
    setMoves(0);
    setIsSolved(false);
  }, [size]);

  return {
    board,
    size,
    moves,
    isSolved,
    handleMove,
    shuffle,
    newGame,
    setSize,
  };
}
