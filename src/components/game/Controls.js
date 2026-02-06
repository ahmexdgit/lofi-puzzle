// "use client";

// import { useState } from "react";

// export default function Controls({
//   onShuffle,
//   onNewGame,
//   onSetSize,
//   size,
//   disabled,
//   playClickSound,
//   currentImage, // Optional: show current image thumbnail
// }) {
//   const [isShuffling, setIsShuffling] = useState(false);

//   const handleShuffle = () => {
//     if (isShuffling) return;
//     setIsShuffling(true);
//     playClickSound?.();
//     onShuffle();
//     setTimeout(() => setIsShuffling(false), 500);
//   };

//   const sizes = [3, 4, 5];

//   return (
//     <div className="flex items-center justify-between w-full">
//       {/* Left: Size selector */}
//       <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border-soft)]">
//         {sizes.map((n) => (
//           <button
//             key={n}
//             onClick={() => {
//               playClickSound?.();
//               onSetSize(n);
//             }}
//             className={`
//               w-8 h-6 text-xs font-medium rounded-lg
//               transition-all duration-200
//               ${
//                 size === n
//                   ? "bg-[var(--color-accent)] text-[var(--color-bg)]"
//                   : "text-muted hover:text-[var(--color-text)] hover:bg-[var(--color-tile)]"
//               }
//             `}
//             aria-label={`${n}×${n} grid`}
//           >
//             {n}×{n}
//           </button>
//         ))}
//       </div>

//       {/* Right: Actions */}
//       <div className="flex items-center gap-1.5">
//         {/* Current image preview (optional) */}
//         {currentImage && (
//           <div
//             className="w-7 h-7 rounded-md overflow-hidden opacity-60 hover:opacity-100 transition-opacity"
//             title="Current puzzle image"
//           >
//             <img
//               src={currentImage}
//               alt="Current puzzle"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         )}

//         {/* Shuffle */}
//         <button
//           onClick={handleShuffle}
//           disabled={disabled}
//           className="control-btn"
//           aria-label="Shuffle"
//           title="Shuffle"
//         >
//           <svg
//             className={`w-4 h-4 transition-transform duration-500 ${isShuffling ? "rotate-180" : ""}`}
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//             />
//           </svg>
//         </button>

//         {/* New Game (with new random image) */}
//         <button
//           onClick={() => {
//             playClickSound?.();
//             onNewGame(size);
//           }}
//           className="control-btn"
//           aria-label="New game with new image"
//           title="New Game"
//         >
//           <svg
//             className="w-4 h-4"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 4v16m8-8H4"
//             />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// }

// components/game/Controls.jsx
"use client";

import { useState } from "react";

export default function Controls({
  onShuffle,
  onNewGame,
  onSetSize,
  size,
  disabled,
  playClickSound,
  currentImage,
  onAutoSolve,
  isAutoSolving,
  onCancelAutoSolve,
}) {
  const [isShuffling, setIsShuffling] = useState(false);

  const handleShuffle = () => {
    if (isShuffling || isAutoSolving) return;
    setIsShuffling(true);
    playClickSound?.();
    onShuffle();
    setTimeout(() => setIsShuffling(false), 500);
  };

  const handleAutoSolve = () => {
    if (isAutoSolving) {
      onCancelAutoSolve?.();
    } else {
      playClickSound?.();
      onAutoSolve?.();
    }
  };

  const sizes = [3, 4, 5];

  return (
    <div className="flex items-center justify-between w-full">
      {/* Left: Size selector */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border-soft)]">
        {sizes.map((n) => (
          <button
            key={n}
            onClick={() => {
              playClickSound?.();
              onSetSize(n);
            }}
            disabled={isAutoSolving}
            className={`
              w-8 h-6 text-xs font-medium rounded-lg
              transition-all duration-200
              ${
                size === n
                  ? "bg-[var(--color-accent)] text-[var(--color-bg)]"
                  : "text-muted hover:text-[var(--color-text)] hover:bg-[var(--color-tile)]"
              }
              ${isAutoSolving ? "opacity-50 cursor-not-allowed" : ""}
            `}
            aria-label={`${n}×${n} grid`}
          >
            {n}×{n}
          </button>
        ))}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5">
        {/* Current image preview */}
        {currentImage && (
          <div
            className="w-7 h-7 rounded-md overflow-hidden opacity-60 hover:opacity-100 transition-opacity"
            title="Current puzzle image"
          >
            <img
              src={currentImage}
              alt="Current puzzle"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Auto-solve button */}
        {size === 3 && (
          <button
            onClick={handleAutoSolve}
            disabled={disabled && !isAutoSolving}
            className={`control-btn ${isAutoSolving ? "!bg-[var(--color-accent)] !text-[var(--color-bg)]" : ""}`}
            aria-label={isAutoSolving ? "Cancel auto-solve" : "Auto-solve"}
            title={isAutoSolving ? "Cancel" : "Auto-solve (Testing)"}
          >
            {isAutoSolving ? (
              // Stop icon
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <rect
                  x="6"
                  y="6"
                  width="12"
                  height="12"
                  rx="1"
                />
              </svg>
            ) : (
              // Magic wand / robot icon
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                />
              </svg>
            )}
          </button>
        )}

        {/* Shuffle */}
        <button
          onClick={handleShuffle}
          disabled={disabled || isAutoSolving}
          className="control-btn"
          aria-label="Shuffle"
          title="Shuffle"
        >
          <svg
            className={`w-4 h-4 transition-transform duration-500 ${isShuffling ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>

        {/* New Game */}
        <button
          onClick={() => {
            playClickSound?.();
            onNewGame(size);
          }}
          disabled={isAutoSolving}
          className="control-btn"
          aria-label="New game with new image"
          title="New Game"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
