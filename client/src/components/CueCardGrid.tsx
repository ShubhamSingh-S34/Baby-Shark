import { Card } from "@/components/ui/card";
import { type CueCard } from "@shared/schema";

interface CueCardGridProps {
  cards: CueCard[];
}

export default function CueCardGrid({ cards }: CueCardGridProps) {
  return (
    <div className="p-8">
      <div className="grid grid-cols-4 gap-8">
        {cards.map((card) => (
          <Card
            key={card.id}
            data-testid={`card-cue-${card.id}`}
            className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all"
          >
            <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
              {card.imageUrl ? (
                <img 
                  src={card.imageUrl} 
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-6xl">🎨</span>
                </div>
              )}
            </div>
            <div className="p-6 space-y-2">
              <h3 className="text-xl font-display font-bold text-card-foreground line-clamp-1">
                {card.title}
              </h3>
              <p className="text-base font-body text-muted-foreground line-clamp-2">
                {card.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
