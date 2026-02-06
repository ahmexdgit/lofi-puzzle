export const puzzleImages = [
  {
    id: "puzzle1",
    src: "/puzzle/kitchen.webp",
    name: "Lofi Girl",
  },
  {
    id: "puzzle2",
    src: "/puzzle/random.webp",
    name: "Sunset",
  },
  {
    id: "puzzle3",
    src: "/puzzle/roofing.webp",
    name: "Mountain",
  },
  {
    id: "puzzle4",
    src: "/puzzle/home-puzzle.webp",
    name: "City Night",
  },
];

// Get random image (optionally exclude current)
export function getRandomImage(currentSrc = null) {
  let availableImages = puzzleImages;

  // If we have a current image, exclude it to ensure we get a different one
  if (currentSrc && puzzleImages.length > 1) {
    availableImages = puzzleImages.filter((img) => img.src !== currentSrc);
  }

  const randomIndex = Math.floor(Math.random() * availableImages.length);
  return availableImages[randomIndex];
}

export default puzzleImages;
