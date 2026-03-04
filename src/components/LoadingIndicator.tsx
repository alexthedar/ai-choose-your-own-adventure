import { useState, useEffect } from "react";

export function LoadingIndicator() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading">
      <span className="loading-text">The story unfolds{dots}</span>
    </div>
  );
}
