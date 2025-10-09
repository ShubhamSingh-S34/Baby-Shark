import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { type CueCard } from "@shared/schema";
import { Sparkles } from "lucide-react";

interface CueCardGridProps {
  cards: CueCard[];
}

export default function CueCardGrid({ cards }: CueCardGridProps) {
  const [selectedCard, setSelectedCard] = useState<CueCard | null>(null);

  return (
    <>
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map((card) => (
            <Card
              key={card.id}
              data-testid={`card-cue-${card.id}`}
              onClick={() => setSelectedCard(card)}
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
                <h3 className="text-2xl font-display font-bold text-card-foreground">
                  {card.title}
                </h3>
                <p className="text-base font-body text-muted-foreground line-clamp-2">
                  {card.description}
                </p>
                <p className="text-sm text-primary font-semibold flex items-center gap-1">
                  <Sparkles className="h-4 w-4" />
                  Click to learn more!
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedCard} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-3xl" data-testid="dialog-card-detail">
          {selectedCard && (
            <>
              <DialogHeader>
                <DialogTitle className="text-4xl font-display font-bold text-primary">
                  {selectedCard.title}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden bg-muted">
                  {selectedCard.imageUrl ? (
                    <img 
                      src={selectedCard.imageUrl} 
                      alt={selectedCard.title}
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  ) : (
                    <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <span className="text-8xl">🎨</span>
                    </div>
                  )}
                </div>
                <div className="bg-card-accent p-6 rounded-xl border-4 border-dashed border-accent">
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <p className="text-2xl font-body text-card-foreground leading-relaxed">
                      {selectedCard.description}
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xl text-muted-foreground font-semibold">
                    Keep exploring to learn more! 🌟
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
