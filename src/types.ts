export interface Choice {
  id: number;
  text: string;
}

export interface StoryResponse {
  story: string;
  choices: Choice[];
}

export interface GameMessage {
  role: "user" | "assistant";
  content: string;
}

export type GamePhase = "title" | "playing" | "loading";

export interface GenreOption {
  id: string;
  name: string;
  description: string;
  prompt: string;
}
