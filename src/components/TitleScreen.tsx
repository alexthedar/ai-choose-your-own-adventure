import type { GenreOption } from "../types";

const GENRES: GenreOption[] = [
  {
    id: "fantasy",
    name: "Fantasy Dungeon",
    description: "Torchlit corridors, ancient magic, and terrible beasts",
    prompt:
      "START_GAME fantasy dungeon crawl. Classic D&D-style underground adventure with traps, treasure, and monsters.",
  },
  {
    id: "scifi",
    name: "Abandoned Space Station",
    description: "Flickering lights, zero gravity, and something in the vents",
    prompt:
      "START_GAME sci-fi horror on an abandoned space station. Alien-inspired atmosphere with malfunctioning AI and unknown threats.",
  },
  {
    id: "noir",
    name: "Noir Detective",
    description: "Rain-slicked streets, femmes fatales, and a cold case",
    prompt:
      "START_GAME 1940s noir detective mystery. Hardboiled narration, seedy underworld, corrupt officials.",
  },
  {
    id: "horror",
    name: "Haunted Mansion",
    description: "Creaking floorboards, whispering shadows, and locked doors",
    prompt:
      "START_GAME gothic horror in a haunted Victorian mansion. Supernatural events, dark history, mounting dread.",
  },
];

interface TitleScreenProps {
  onSelectGenre: (prompt: string) => void;
}

export function TitleScreen({ onSelectGenre }: TitleScreenProps) {
  return (
    <div className="title-screen">
      <h1 className="title-text">ADVENTURE AWAITS</h1>
      <p className="title-subtitle">SELECT YOUR QUEST</p>
      <div className="genre-list">
        {GENRES.map((genre) => (
          <button
            key={genre.id}
            className="genre-button"
            onClick={() => onSelectGenre(genre.prompt)}
          >
            <span className="genre-name">&gt; {genre.name}</span>
            <span className="genre-desc">{genre.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
