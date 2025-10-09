import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Game } from "@shared/schema";

interface GameCardProps {
  game: Game;
  onComplete?: () => void;
}

// Shuffle function to randomize array order
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function GameCard({ game, onComplete }: GameCardProps) {
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  const leftItems = game.items.filter((_, i) => i % 2 === 0);
  
  // Shuffle right items so answers aren't in order
  const rightItems = useMemo(() => {
    const items = game.items.filter((_, i) => i % 2 === 1);
    return shuffleArray(items);
  }, [game.items]);

  const handleLeftClick = (id: string) => {
    setSelectedLeft(id);
  };

  const handleRightClick = (id: string) => {
    if (selectedLeft) {
      const leftItem = game.items.find(item => item.id === selectedLeft);
      const rightItem = game.items.find(item => item.id === id);
      
      if (leftItem && rightItem && leftItem.matchId === id) {
        setMatches(prevMatches => {
          const newMatches = { ...prevMatches, [selectedLeft]: id };
          
          if (Object.keys(newMatches).length === leftItems.length) {
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 1000);
          }
          
          return newMatches;
        });
      }
      
      setSelectedLeft(null);
    }
  };

  return (
    <Card className="p-8 max-w-6xl mx-auto">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-display font-bold text-primary mb-2">{game.title}</h2>
          <p className="text-xl font-body text-muted-foreground">Match the pairs!</p>
        </div>

        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-4">
            {leftItems.map((item) => (
              <Button
                key={item.id}
                data-testid={`button-left-${item.id}`}
                onClick={() => handleLeftClick(item.id)}
                variant={selectedLeft === item.id ? "default" : matches[item.id] ? "secondary" : "outline"}
                className="w-full h-20 text-lg font-display font-semibold rounded-xl"
              >
                {item.content}
              </Button>
            ))}
          </div>
          
          <div className="space-y-4">
            {rightItems.map((item) => (
              <Button
                key={item.id}
                data-testid={`button-right-${item.id}`}
                onClick={() => handleRightClick(item.id)}
                variant="outline"
                disabled={Object.values(matches).includes(item.id)}
                className="w-full h-20 text-lg font-display font-semibold rounded-xl"
              >
                {item.content}
              </Button>
            ))}
          </div>
        </div>

        {Object.keys(matches).length === leftItems.length && (
          <div className="text-center p-6 bg-muted/50 rounded-xl">
            <p className="text-3xl font-display font-bold text-muted-foreground">Perfect! You matched them all! 🎉</p>
          </div>
        )}
      </div>
    </Card>
  );
}
