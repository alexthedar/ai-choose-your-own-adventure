import { useGameState } from "../hooks/useGameState";
import { TitleScreen } from "./TitleScreen";
import { StoryDisplay } from "./StoryDisplay";
import { LoadingIndicator } from "./LoadingIndicator";

export function Game() {
  const { currentStory, phase, error, startGame, makeChoice, resetGame } =
    useGameState();

  return (
    <div className="terminal">
      <div className="scanlines" />
      <div className="terminal-content">
        {phase === "title" && <TitleScreen onSelectGenre={startGame} />}

        {phase === "loading" && <LoadingIndicator />}

        {phase === "playing" && currentStory && (
          <StoryDisplay
            story={currentStory}
            onChoice={makeChoice}
            disabled={false}
          />
        )}

        {error && (
          <div className="error-message">
            <p>SYSTEM ERROR: {error}</p>
            <button onClick={resetGame} className="choice-button">
              [R] RESTART
            </button>
          </div>
        )}

        {phase === "playing" && (
          <button className="reset-button" onClick={resetGame}>
            [ESC] NEW GAME
          </button>
        )}
      </div>
    </div>
  );
}
