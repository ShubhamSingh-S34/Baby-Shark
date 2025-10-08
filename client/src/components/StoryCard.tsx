import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Story } from "@shared/schema";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StoryCardProps {
  story: Story;
  onNext?: () => void;
  onPrevious?: () => void;
  showNavigation?: boolean;
}

export default function StoryCard({ story, onNext, onPrevious, showNavigation = true }: StoryCardProps) {
  return (
    <Card className="p-8 max-w-6xl mx-auto">
      <div className="space-y-8">
        <h2 className="text-4xl font-display font-bold text-primary text-center">{story.title}</h2>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="w-full h-96 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-xl flex items-center justify-center overflow-hidden">
            {story.imageUrl ? (
              <img 
                src={story.imageUrl} 
                alt={story.title}
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <span className="text-9xl">📖</span>
            )}
          </div>
          
          <div className="flex flex-col justify-center space-y-4">
            <p className="text-xl font-playful leading-relaxed text-card-foreground">
              {story.content}
            </p>
          </div>
        </div>

        {showNavigation && (
          <div className="flex justify-between pt-4">
            <Button
              data-testid="button-previous-story"
              onClick={onPrevious}
              variant="outline"
              className="h-14 px-8 text-lg font-display font-semibold rounded-xl"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Previous
            </Button>
            <Button
              data-testid="button-next-story"
              onClick={onNext}
              className="h-14 px-8 text-lg font-display font-semibold rounded-xl"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
