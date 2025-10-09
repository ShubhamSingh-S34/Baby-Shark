import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type CueCard } from "@shared/schema";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CueCardGridProps {
  cards: CueCard[];
  onComplete?: () => void;
}

export default function CueCardGrid({ cards, onComplete }: CueCardGridProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentCard = cards[currentIndex];
  const hasNext = currentIndex < cards.length - 1;
  const hasPrevious = currentIndex > 0;
  const isLastCard = currentIndex === cards.length - 1;

  const goToNext = () => {
    if (hasNext) {
      setCurrentIndex(currentIndex + 1);
    } else if (isLastCard && onComplete) {
      // On last card, call onComplete to navigate to next tab
      onComplete();
    }
  };

  const goToPrevious = () => {
    if (hasPrevious) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!currentCard) return null;

  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-[600px]">
      {/* Card with 3D Pop Effect and Framer Motion */}
      <div className="relative perspective-1000 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.9 }}
            transition={{ 
              duration: 0.5, 
              ease: "easeInOut",
              scale: { duration: 0.3 }
            }}
          >
            <Card
              data-testid={`card-cue-${currentCard.id}`}
              className="overflow-hidden transform-gpu shadow-2xl"
              style={{
                transform: 'rotateX(5deg) rotateY(-5deg) translateZ(50px)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Image Section */}
              <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                {currentCard.imageUrl ? (
                  <img 
                    src={currentCard.imageUrl} 
                    alt={currentCard.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-9xl">🎨</span>
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-8 space-y-4 bg-card">
                <h3 className="text-4xl font-display font-bold text-card-foreground text-center">
                  {currentCard.title}
                </h3>
                <p className="text-2xl font-body text-card-foreground leading-relaxed text-center px-4">
                  {currentCard.description}
                </p>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <Button
          data-testid="button-previous-card"
          onClick={goToPrevious}
          disabled={!hasPrevious}
          size="lg"
          variant="outline"
          className="text-xl font-bold px-6"
        >
          <ChevronLeft className="h-6 w-6 mr-2" />
          Previous
        </Button>

        <div className="text-lg font-semibold text-muted-foreground" data-testid="text-card-progress">
          {currentIndex + 1} of {cards.length}
        </div>

        <Button
          data-testid="button-next-card"
          onClick={goToNext}
          disabled={!hasNext && !onComplete}
          size="lg"
          className="text-xl font-bold px-6"
        >
          {isLastCard && onComplete ? "Next Section" : "Next"}
          <ChevronRight className="h-6 w-6 ml-2" />
        </Button>
      </div>
    </div>
  );
}
