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
"use client";

import { useState, useCallback, useRef } from "react";
import { shuffleBoard, moveTile, checkWin } from "@/lib/game";
import { solvePuzzle } from "@/lib/game/solver";

export default function usePuzzle(initialSize = 3) {
  const [size, setSize] = useState(initialSize);
  const [board, setBoard] = useState(() => shuffleBoard(initialSize));
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [isAutoSolving, setIsAutoSolving] = useState(false);

  // Ref to track auto-solve state for cancellation
  const autoSolveRef = useRef(false);

  // Reset / new game
  const newGame = useCallback(
    (newSize) => {
      // Cancel any ongoing auto-solve
      autoSolveRef.current = false;
      setIsAutoSolving(false);

      const s = newSize || size;
      setSize(s);
      setBoard(shuffleBoard(s));
      setMoves(0);
      setIsSolved(false);
    },
    [size],
  );

  // Tile move handler
  const handleMove = useCallback(
    (tileIndex) => {
      if (isSolved || isAutoSolving) return;

      const nextBoard = moveTile(board, tileIndex, size);

      if (nextBoard === board) return;

      setBoard(nextBoard);
      setMoves((m) => m + 1);

      if (checkWin(nextBoard)) {
        setIsSolved(true);
      }
    },
    [board, size, isSolved, isAutoSolving],
  );

  // Reshuffle current board
  const shuffle = useCallback(() => {
    // Cancel any ongoing auto-solve
    autoSolveRef.current = false;
    setIsAutoSolving(false);

    setBoard(shuffleBoard(size));
    setMoves(0);
    setIsSolved(false);
  }, [size]);

  // Auto-solve the puzzle
  const autoSolve = useCallback(
    async (onMove) => {
      if (isSolved || isAutoSolving) return;

      setIsAutoSolving(true);
      autoSolveRef.current = true;

      // Get solution
      const solution = solvePuzzle(board, size);

      if (!solution || solution.length === 0) {
        console.log("No solution found or already solved");
        setIsAutoSolving(false);
        autoSolveRef.current = false;
        return;
      }

      console.log(`Auto-solving with ${solution.length} moves...`);

      // Execute moves with animation delay
      let currentBoard = [...board];
      let moveCount = moves;

      for (let i = 0; i < solution.length; i++) {
        // Check if cancelled
        if (!autoSolveRef.current) {
          console.log("Auto-solve cancelled");
          break;
        }

        const tileIndex = solution[i];

        // Apply move
        const nextBoard = moveTile(currentBoard, tileIndex, size);
        currentBoard = nextBoard;
        moveCount++;

        // Update state
        setBoard(nextBoard);
        setMoves(moveCount);

        // Call onMove callback (for sound)
        onMove?.();

        // Check if solved
        if (checkWin(nextBoard)) {
          setIsSolved(true);
          break;
        }

        // Wait for animation
        await new Promise((resolve) => setTimeout(resolve, 250));
      }

      setIsAutoSolving(false);
      autoSolveRef.current = false;
    },
    [board, size, isSolved, isAutoSolving, moves],
  );

  // Cancel auto-solve
  const cancelAutoSolve = useCallback(() => {
    autoSolveRef.current = false;
    setIsAutoSolving(false);
  }, []);

  return {
    board,
    size,
    moves,
    isSolved,
    isAutoSolving,

    // Actions
    handleMove,
    shuffle,
    newGame,
    setSize,
    autoSolve,
    cancelAutoSolve,
  };
}
