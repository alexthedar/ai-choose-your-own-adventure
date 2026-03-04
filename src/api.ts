import type { GameMessage, StoryResponse } from "./types";

export async function fetchStory(
  messages: GameMessage[],
): Promise<StoryResponse> {
  const response = await fetch("/api/story", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  return response.json();
}
