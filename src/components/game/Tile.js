"use client";

import { useState } from "react";

export default function Tile({ value, onClick, disabled, isMovable }) {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    if (disabled || !isMovable) return;
    setIsPressed(true);
    onClick();
    setTimeout(() => setIsPressed(false), 150);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || !isMovable}
      className={`
        w-full
        aspect-square
        lofi-tile
        flex items-center justify-center
        text-lg md:text-xl font-semibold
        select-none
        ${isMovable ? "cursor-pointer" : "cursor-default opacity-80"}
        ${isPressed ? "scale-90" : ""}
        transition-all duration-150
      `}
      style={{
        transition:
          "transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1), background 150ms ease",
      }}
      aria-label={`Tile ${value}`}
    >
      <span
        className={`
          transition-transform duration-150
          ${isPressed ? "scale-90" : "scale-100"}
        `}
      >
        {value}
      </span>
    </button>
  );
}
