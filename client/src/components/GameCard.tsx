import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Game } from "@shared/schema";
import { Check } from "lucide-react";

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
  const [wrongMatch, setWrongMatch] = useState<{left: string, right: string} | null>(null);

  const leftItems = useMemo(() => 
    game.items.filter((_, i) => i % 2 === 0),
    [game.items]
  );
  
  // Shuffle right items using useState to ensure it persists
  const [rightItems] = useState(() => {
    const items = game.items.filter((_, i) => i % 2 === 1);
    return shuffleArray(items);
  });

  const handleLeftClick = (id: string) => {
    // Don't allow selecting already matched items
    if (matches[id]) return;
    setSelectedLeft(id);
    setWrongMatch(null);
  };

  const handleRightClick = (id: string) => {
    // Don't allow clicking already matched or disabled items
    if (Object.values(matches).includes(id)) return;
    
    if (selectedLeft) {
      const leftItem = game.items.find(item => item.id === selectedLeft);
      
      if (leftItem && leftItem.matchId === id) {
        // Correct match!
        const newMatches = { ...matches, [selectedLeft]: id };
        setMatches(newMatches);
        setSelectedLeft(null);
        setWrongMatch(null);
        
        // Check if all matches are complete
        if (Object.keys(newMatches).length === leftItems.length) {
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 1000);
        }
      } else {
        // Wrong match - show feedback briefly
        setWrongMatch({ left: selectedLeft, right: id });
        setTimeout(() => {
          setWrongMatch(null);
          setSelectedLeft(null);
        }, 800);
      }
    }
  };

  const isMatched = (leftId: string) => !!matches[leftId];
  const isMatchedRight = (rightId: string) => Object.values(matches).includes(rightId);

  return (
    <Card className="p-8 max-w-6xl mx-auto">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-display font-bold text-primary mb-2">{game.title}</h2>
          <p className="text-xl font-body text-muted-foreground">Match the pairs!</p>
        </div>

        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-4">
            {leftItems.map((item) => {
              const matched = isMatched(item.id);
              const selected = selectedLeft === item.id;
              const isWrong = wrongMatch?.left === item.id;
              
              return (
                <Button
                  key={item.id}
                  data-testid={`button-left-${item.id}`}
                  onClick={() => handleLeftClick(item.id)}
                  variant={matched ? "secondary" : selected ? "default" : "outline"}
                  disabled={matched}
                  className={`w-full h-20 text-lg font-display font-semibold rounded-xl transition-all ${
                    isWrong ? "ring-2 ring-destructive animate-pulse" : ""
                  }`}
                >
                  {matched && <Check className="h-5 w-5 mr-2" />}
                  {item.content}
                </Button>
              );
            })}
          </div>
          
          <div className="space-y-4">
            {rightItems.map((item) => {
              const matched = isMatchedRight(item.id);
              const isWrong = wrongMatch?.right === item.id;
              
              return (
                <Button
                  key={item.id}
                  data-testid={`button-right-${item.id}`}
                  onClick={() => handleRightClick(item.id)}
                  variant="outline"
                  disabled={matched || !selectedLeft}
                  className={`w-full h-20 text-lg font-display font-semibold rounded-xl transition-all ${
                    isWrong ? "ring-2 ring-destructive animate-pulse" : ""
                  } ${matched ? "opacity-50" : ""}`}
                >
                  {matched && <Check className="h-5 w-5 mr-2" />}
                  {item.content}
                </Button>
              );
            })}
          </div>
        </div>

        {Object.keys(matches).length === leftItems.length && (
          <div className="text-center p-6 bg-muted/50 rounded-xl animate-in fade-in">
            <p className="text-3xl font-display font-bold text-primary">Perfect! You matched them all! 🎉</p>
          </div>
        )}
      </div>
    </Card>
  );
}
