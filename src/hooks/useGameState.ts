import { useState, useCallback } from "react";
import type { GameMessage, StoryResponse, GamePhase } from "../types";
import { fetchStory } from "../api";

export function useGameState() {
  const [messages, setMessages] = useState<GameMessage[]>([]);
  const [currentStory, setCurrentStory] = useState<StoryResponse | null>(null);
  const [phase, setPhase] = useState<GamePhase>("title");
  const [error, setError] = useState<string | null>(null);

  const startGame = useCallback(async (genrePrompt: string) => {
    setPhase("loading");
    setError(null);

    const initialMessage: GameMessage = { role: "user", content: genrePrompt };

    try {
      const response = await fetchStory([initialMessage]);
      const assistantMessage: GameMessage = {
        role: "assistant",
        content: JSON.stringify(response),
      };
      setMessages([initialMessage, assistantMessage]);
      setCurrentStory(response);
      setPhase("playing");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setPhase("title");
    }
  }, []);

  const makeChoice = useCallback(
    async (choiceText: string) => {
      setPhase("loading");
      setError(null);

      const userMessage: GameMessage = { role: "user", content: choiceText };
      const updatedMessages = [...messages, userMessage];

      try {
        const response = await fetchStory(updatedMessages);
        const assistantMessage: GameMessage = {
          role: "assistant",
          content: JSON.stringify(response),
        };
        setMessages([...updatedMessages, assistantMessage]);
        setCurrentStory(response);
        setPhase("playing");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        setPhase("playing");
      }
    },
    [messages],
  );

  const resetGame = useCallback(() => {
    setMessages([]);
    setCurrentStory(null);
    setPhase("title");
    setError(null);
  }, []);

  return { currentStory, phase, error, startGame, makeChoice, resetGame };
}
