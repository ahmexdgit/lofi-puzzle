"use client";

import { useMemo } from "react";

export default function PuzzleBoard({
  size,
  board,
  onTileClick,
  disabled,
  image = "/images/puzzle1.jpg", // Default image
}) {
  const gapSize = 2; // Small gap for cleaner look

  const emptyIndex = board.indexOf(0);

  const canMove = (index) => {
    const row = Math.floor(index / size);
    const col = index % size;
    const emptyRow = Math.floor(emptyIndex / size);
    const emptyCol = emptyIndex % size;

    return (
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow)
    );
  };

  const tilePositions = useMemo(() => {
    const positions = {};
    board.forEach((value, index) => {
      if (value !== 0) {
        positions[value] = index;
      }
    });
    return positions;
  }, [board]);

  const tiles = useMemo(() => {
    return Array.from({ length: size * size - 1 }, (_, i) => i + 1);
  }, [size]);

  return (
    <div className="relative">
      {/* Grid container for sizing */}
      <div
        className="relative"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          gridTemplateRows: `repeat(${size}, 1fr)`,
          gap: `${gapSize}px`,
        }}
      >
        {Array.from({ length: size * size }).map((_, index) => (
          <div
            key={`slot-${index}`}
            className="aspect-square"
          />
        ))}
      </div>

      {/* Absolute positioned tiles */}
      <div className="absolute inset-0">
        <div
          className="relative w-full h-full"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            gridTemplateRows: `repeat(${size}, 1fr)`,
            gap: `${gapSize}px`,
          }}
        >
          {tiles.map((value) => {
            const index = tilePositions[value];
            const row = Math.floor(index / size);
            const col = index % size;
            const isMovable = canMove(index);

            // Original (solved) position of this tile
            const originalIndex = value - 1;
            const originalRow = Math.floor(originalIndex / size);
            const originalCol = originalIndex % size;

            return (
              <button
                key={value}
                type="button"
                onClick={() => isMovable && onTileClick(index)}
                disabled={disabled || !isMovable}
                className={`
                  absolute
                  rounded-sm
                  overflow-hidden
                  select-none
                  ${
                    isMovable
                      ? "cursor-pointer hover:brightness-110 hover:scale-[1.02] z-10"
                      : "cursor-default"
                  }
                  ${disabled ? "" : ""}
                `}
                style={{
                  width: `calc((100% - ${(size - 1) * gapSize}px) / ${size})`,
                  height: `calc((100% - ${(size - 1) * gapSize}px) / ${size})`,
                  left: `calc(${col} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${col * gapSize}px)`,
                  top: `calc(${row} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${row * gapSize}px)`,

                  // Image tile magic
                  backgroundImage: `url(${image})`,
                  backgroundSize: `${size * 100}% ${size * 100}%`,
                  backgroundPosition: `${originalCol * (100 / (size - 1))}% ${originalRow * (100 / (size - 1))}%`,

                  transition:
                    "left 180ms ease-out, top 180ms ease-out, transform 150ms ease, filter 150ms ease",
                  willChange: "left, top, transform",
                }}
                aria-label={`Tile ${value}`}
              />
            );
          })}

          {/* Empty slot */}
          <div
            className="absolute rounded-sm bg-[var(--color-bg)]/50"
            style={{
              width: `calc((100% - ${(size - 1) * gapSize}px) / ${size})`,
              height: `calc((100% - ${(size - 1) * gapSize}px) / ${size})`,
              left: `calc(${emptyIndex % size} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${(emptyIndex % size) * gapSize}px)`,
              top: `calc(${Math.floor(emptyIndex / size)} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${Math.floor(emptyIndex / size) * gapSize}px)`,
              transition: "left 180ms ease-out, top 180ms ease-out",
            }}
          />
        </div>
      </div>

      {/* Solved overlay */}
      {disabled && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-bg)]/40 backdrop-blur-[2px] rounded-lg animate-fade-in z-10">
          <div className="text-center animate-celebrate">
            <div className="text-5xl mb-3">🎉</div>
            <p className="text-lg font-semibold">Complete!</p>
          </div>
        </div>
      )}
    </div>
  );
}
