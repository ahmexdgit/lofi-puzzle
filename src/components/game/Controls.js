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
}) {
  const [isShuffling, setIsShuffling] = useState(false);

  const handleShuffle = () => {
    if (isShuffling) return;
    setIsShuffling(true);
    playClickSound?.();
    onShuffle();
    setTimeout(() => setIsShuffling(false), 300);
  };

  const sizes = [3, 4, 5];

  return (
    <div className="flex items-center justify-between w-full">
      {/* Size selector */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border-soft)]">
        {sizes.map((n) => (
          <button
            key={n}
            onClick={() => {
              playClickSound?.();
              onSetSize(n);
            }}
            className={`
              w-8 h-6 text-xs font-medium rounded-lg transition-all duration-200
              ${
                size === n
                  ? "bg-[var(--color-accent)] text-[var(--color-bg)]"
                  : "text-muted hover:text-[var(--color-text)] hover:bg-[var(--color-tile)]"
              }
            `}
            aria-label={`${n}×${n} grid`}
          >
            {n}×{n}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        {/* Image preview */}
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

        {/* Shuffle */}
        <button
          onClick={handleShuffle}
          disabled={disabled}
          className="control-btn"
          aria-label="Shuffle"
          title="Shuffle"
        >
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${isShuffling ? "rotate-180" : ""}`}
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
          className="control-btn"
          aria-label="New game"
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
