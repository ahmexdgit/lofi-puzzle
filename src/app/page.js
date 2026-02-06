// "use client";

// import { useEffect, useRef, useState, useCallback } from "react";
// import PuzzleBoard from "@/components/game/PuzzleBoard";
// import Controls from "@/components/game/Controls";
// import DynamicIsland from "@/components/ui/DynamicIsland";
// import WelcomeScreen from "@/components/ui/WelcomeScreen";
// import usePuzzle from "@/hooks/usePuzzle";
// import useSound from "@/hooks/useSound";
// import useMusicPlayer from "@/hooks/useMusicPlayer";
// import { getRandomImage, puzzleImages } from "@/config/puzzleImages";

// export default function HomePage() {
//   const puzzle = usePuzzle(3);
//   const sound = useSound();
//   const music = useMusicPlayer();
//   const prevSolvedRef = useRef(false);
//   const [hasStarted, setHasStarted] = useState(false);

//   // Initialize with random image
//   const [currentImage, setCurrentImage] = useState(() => {
//     return getRandomImage().src;
//   });

//   // Handle welcome screen start
//   const handleStart = async () => {
//     setHasStarted(true);
//     await music.startPlayback();
//     sound.initAudio?.();
//   };

//   // New game with random image
//   const handleNewGame = useCallback(
//     (newSize) => {
//       // Get a different random image
//       const newImage = getRandomImage(currentImage);
//       setCurrentImage(newImage.src);

//       // Start new game
//       puzzle.newGame(newSize);
//     },
//     [currentImage, puzzle],
//   );

//   // Play success sound when puzzle is solved
//   useEffect(() => {
//     if (puzzle.isSolved && !prevSolvedRef.current) {
//       sound.playSuccessSound();
//     }
//     prevSolvedRef.current = puzzle.isSolved;
//   }, [puzzle.isSolved, sound]);

//   const handleMoveWithSound = (index) => {
//     sound.playMoveSound();
//     puzzle.handleMove(index);
//   };

//   const handleShuffleWithSound = () => {
//     sound.playShuffleSound();
//     puzzle.shuffle();
//   };

//   return (
//     <>
//       {/* Welcome Screen */}
//       {!hasStarted && <WelcomeScreen onStart={handleStart} />}

//       {/* Dynamic Island */}
//       <DynamicIsland
//         size={puzzle.size}
//         onSetSize={(n) => {
//           sound.playClickSound();
//           handleNewGame(n); // This also changes image
//         }}
//         moves={puzzle.moves}
//         isSolved={puzzle.isSolved}
//         onShuffle={handleShuffleWithSound}
//         onNewGame={(n) => {
//           sound.playClickSound();
//           handleNewGame(n); // This also changes image
//         }}
//         soundEnabled={!sound.isMuted}
//         onToggleSound={() => sound.setIsMuted(!sound.isMuted)}
//         playClickSound={sound.playClickSound}
//         music={music}
//       />

//       {/* Main content */}
//       <main className="w-full max-w-xs sm:max-w-sm animate-fade-in pt-16">
//         {/* Controls */}
//         <div className="mb-3">
//           <Controls
//             onShuffle={handleShuffleWithSound}
//             onNewGame={handleNewGame}
//             onSetSize={(n) => {
//               sound.playClickSound();
//               handleNewGame(n);
//             }}
//             size={puzzle.size}
//             disabled={puzzle.isSolved}
//             playClickSound={sound.playClickSound}
//             currentImage={currentImage}
//           />
//         </div>

//         {/* Puzzle board */}
//         <div className="lofi-container p-2 sm:p-3">
//           <PuzzleBoard
//             size={puzzle.size}
//             board={puzzle.board}
//             onTileClick={handleMoveWithSound}
//             disabled={puzzle.isSolved}
//             image={currentImage}
//           />
//         </div>

//         {/* Status */}
//         <div className="flex items-center justify-between mt-3 px-1">
//           <span className="text-xs text-muted tabular-nums">
//             {puzzle.moves} moves
//           </span>
//           {puzzle.isSolved && (
//             <span className="text-xs text-[var(--color-success)] animate-fade-in flex items-center gap-1">
//               <svg
//                 className="w-3 h-3"
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               complete
//             </span>
//           )}
//         </div>

//         {/* Footer */}
//         <footer className="text-center mt-6 text-xs text-muted">
//           <p className="flex items-center justify-center gap-1.5">
//             Made with
//             <span className="text-red-400 animate-pulse-soft">♥</span>
//             for chill vibes
//           </p>
//         </footer>
//       </main>
//     </>
//   );
// }

// app/page.js
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import PuzzleBoard from "@/components/game/PuzzleBoard";
import Controls from "@/components/game/Controls";
import DynamicIsland from "@/components/ui/DynamicIsland";
import WelcomeScreen from "@/components/ui/WelcomeScreen";
import usePuzzle from "@/hooks/usePuzzle";
import useSound from "@/hooks/useSound";
import useMusicPlayer from "@/hooks/useMusicPlayer";
import { getRandomImage } from "@/config/puzzleImages";

export default function HomePage() {
  const puzzle = usePuzzle(3);
  const sound = useSound();
  const music = useMusicPlayer();
  const prevSolvedRef = useRef(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Initialize with random image
  const [currentImage, setCurrentImage] = useState(() => {
    return getRandomImage().src;
  });

  // Handle welcome screen start
  const handleStart = async () => {
    setHasStarted(true);
    await music.startPlayback();
    sound.initAudio?.();
  };

  // New game with random image
  const handleNewGame = useCallback(
    (newSize) => {
      const newImage = getRandomImage(currentImage);
      setCurrentImage(newImage.src);
      puzzle.newGame(newSize);
    },
    [currentImage, puzzle],
  );

  // Play success sound when puzzle is solved
  useEffect(() => {
    if (puzzle.isSolved && !prevSolvedRef.current) {
      sound.playSuccessSound();
    }
    prevSolvedRef.current = puzzle.isSolved;
  }, [puzzle.isSolved, sound]);

  const handleMoveWithSound = (index) => {
    sound.playMoveSound();
    puzzle.handleMove(index);
  };

  const handleShuffleWithSound = () => {
    sound.playShuffleSound();
    puzzle.shuffle();
  };

  // Auto-solve with sound
  const handleAutoSolve = () => {
    puzzle.autoSolve(() => {
      sound.playMoveSound();
    });
  };

  return (
    <>
      {/* Welcome Screen */}
      {!hasStarted && <WelcomeScreen onStart={handleStart} />}

      {/* Dynamic Island */}
      <DynamicIsland
        size={puzzle.size}
        onSetSize={(n) => {
          sound.playClickSound();
          handleNewGame(n);
        }}
        moves={puzzle.moves}
        isSolved={puzzle.isSolved}
        onShuffle={handleShuffleWithSound}
        onNewGame={(n) => {
          sound.playClickSound();
          handleNewGame(n);
        }}
        soundEnabled={!sound.isMuted}
        onToggleSound={() => sound.setIsMuted(!sound.isMuted)}
        playClickSound={sound.playClickSound}
        music={music}
      />

      {/* Main content */}
      <main className="w-full max-w-xs sm:max-w-sm animate-fade-in pt-16">
        {/* Controls */}
        <div className="mb-3">
          <Controls
            onShuffle={handleShuffleWithSound}
            onNewGame={handleNewGame}
            onSetSize={(n) => {
              sound.playClickSound();
              handleNewGame(n);
            }}
            size={puzzle.size}
            disabled={puzzle.isSolved}
            playClickSound={sound.playClickSound}
            currentImage={currentImage}
            onAutoSolve={handleAutoSolve}
            isAutoSolving={puzzle.isAutoSolving}
            onCancelAutoSolve={puzzle.cancelAutoSolve}
          />
        </div>

        {/* Puzzle board */}
        <div className="lofi-container p-2 sm:p-3">
          <PuzzleBoard
            size={puzzle.size}
            board={puzzle.board}
            onTileClick={handleMoveWithSound}
            disabled={puzzle.isSolved || puzzle.isAutoSolving}
            image={currentImage}
          />
        </div>

        {/* Status */}
        <div className="flex items-center justify-between mt-3 px-1">
          <span className="text-xs text-muted tabular-nums">
            {puzzle.moves} moves
            {puzzle.isAutoSolving && (
              <span className="ml-2 text-[var(--color-accent)] animate-pulse">
                solving...
              </span>
            )}
          </span>
          {puzzle.isSolved && (
            <span className="text-xs text-[var(--color-success)] animate-fade-in flex items-center gap-1">
              <svg
                className="w-3 h-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              complete
            </span>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-6 text-xs text-muted">
          <p className="flex items-center justify-center gap-1.5">
            Made with
            <span className="text-red-400 animate-pulse-soft">♥</span>
            for chill vibes
          </p>
        </footer>
      </main>
    </>
  );
}
