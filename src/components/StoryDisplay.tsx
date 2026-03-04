import { useTypewriter } from "../hooks/useTypewriter";
import type { StoryResponse } from "../types";

interface StoryDisplayProps {
  story: StoryResponse;
  onChoice: (choiceText: string) => void;
  disabled: boolean;
}

export function StoryDisplay({ story, onChoice, disabled }: StoryDisplayProps) {
  const { displayedText, isComplete, skip } = useTypewriter(story.story, 25);

  return (
    <div className="story-display" onClick={!isComplete ? skip : undefined}>
      <div className="story-text">
        {displayedText}
        {!isComplete && <span className="cursor">_</span>}
      </div>

      {isComplete && (
        <div className="choices">
          {story.choices.map((choice) => (
            <button
              key={choice.id}
              className="choice-button"
              onClick={() => onChoice(choice.text)}
              disabled={disabled}
            >
              [{choice.id}] {choice.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
