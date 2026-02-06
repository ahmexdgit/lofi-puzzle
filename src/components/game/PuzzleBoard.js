"use client";

import { useMemo, useCallback } from "react";

export default function PuzzleBoard({
  size,
  board,
  onTileClick,
  disabled,
  image = "/images/puzzle1.jpg",
}) {
  const gapSize = 2;
  const emptyIndex = board.indexOf(0);
  const emptyRow = Math.floor(emptyIndex / size);
  const emptyCol = emptyIndex % size;

  const canMove = useCallback(
    (index) => {
      const row = Math.floor(index / size);
      const col = index % size;
      return (
        (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
        (Math.abs(col - emptyCol) === 1 && row === emptyRow)
      );
    },
    [size, emptyRow, emptyCol],
  );

  const tiles = useMemo(() => {
    const tileData = [];

    for (let i = 0; i < board.length; i++) {
      const value = board[i];
      if (value === 0) continue;

      const row = Math.floor(i / size);
      const col = i % size;
      const originalIndex = value - 1;
      const originalRow = Math.floor(originalIndex / size);
      const originalCol = originalIndex % size;

      tileData.push({
        value,
        index: i,
        row,
        col,
        originalRow,
        originalCol,
      });
    }

    return tileData;
  }, [board, size]);

  const tileSize = `calc((100% - ${(size - 1) * gapSize}px) / ${size})`;

  return (
    <div className="relative">
      {/* Grid for aspect ratio */}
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
            key={index}
            className="aspect-square"
          />
        ))}
      </div>

      {/* Tiles */}
      <div className="absolute inset-0">
        {tiles.map((tile) => {
          const isMovable = canMove(tile.index);

          return (
            <button
              key={tile.value}
              type="button"
              onClick={() => isMovable && !disabled && onTileClick(tile.index)}
              disabled={disabled || !isMovable}
              className={`
                absolute rounded-sm overflow-hidden select-none
                transition-[left,top] duration-[180ms] ease-out
                ${isMovable && !disabled ? "cursor-pointer hover:brightness-110 hover:scale-[1.02] z-10" : "cursor-default"}
              `}
              style={{
                width: tileSize,
                height: tileSize,
                left: `calc(${tile.col} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${tile.col * gapSize}px)`,
                top: `calc(${tile.row} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${tile.row * gapSize}px)`,
                backgroundImage: `url(${image})`,
                backgroundSize: `${size * 100}% ${size * 100}%`,
                backgroundPosition: `${tile.originalCol * (100 / (size - 1))}% ${tile.originalRow * (100 / (size - 1))}%`,
              }}
              aria-label={`Tile ${tile.value}`}
            />
          );
        })}

        {/* Empty slot */}
        <div
          className="absolute rounded-sm bg-[var(--color-bg)]/50 transition-[left,top] duration-[180ms] ease-out"
          style={{
            width: tileSize,
            height: tileSize,
            left: `calc(${emptyCol} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${emptyCol * gapSize}px)`,
            top: `calc(${emptyRow} * (100% - ${(size - 1) * gapSize}px) / ${size} + ${emptyRow * gapSize}px)`,
          }}
        />
      </div>

      {/* Solved overlay */}
      {disabled && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-bg)]/40 backdrop-blur-[2px] rounded-lg z-20">
          <div className="text-center">
            <div className="text-5xl mb-3">🎉</div>
            <p className="text-lg font-semibold">Complete!</p>
          </div>
        </div>
      )}
    </div>
  );
}
