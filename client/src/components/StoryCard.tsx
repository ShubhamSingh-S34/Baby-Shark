import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Story } from "@shared/schema";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { audioService } from "@/lib/audioService";

interface StoryCardProps {
  story: Story;
  onNext?: () => void;
  onPrevious?: () => void;
  showNavigation?: boolean;
}

export default function StoryCard({ story, onNext, onPrevious, showNavigation = true }: StoryCardProps) {
  const [isNarrating, setIsNarrating] = useState(false);
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);
  const [narrationTimeout, setNarrationTimeout] = useState<NodeJS.Timeout | null>(null);

  // Get age group from story (fallback to 4-6)
  const ageGroup = story?.ageGroup || "4-6";

  // Play intro message when component mounts
  useEffect(() => {
    if (!hasPlayedIntro) {
      setHasPlayedIntro(true);
      audioService.playChime();
      const introTimeout = setTimeout(() => {
        audioService.playNarration(
          "Welcome to story time! Let me tell you a wonderful story!",
          ageGroup
        );
      }, 500);

      // Cleanup timeout on unmount
      return () => {
        clearTimeout(introTimeout);
      };
    }
  }, [hasPlayedIntro, ageGroup]);

  // Stop narration when story changes
  useEffect(() => {
    if (narrationTimeout) {
      clearTimeout(narrationTimeout);
      setNarrationTimeout(null);
    }
    audioService.stopNarration();
    setIsNarrating(false);
  }, [story.id]);

  // Cleanup narration on unmount
  useEffect(() => {
    return () => {
      if (narrationTimeout) {
        clearTimeout(narrationTimeout);
      }
      audioService.stopNarration();
    };
  }, [narrationTimeout]);

  // Play narration for current story
  const handleNarrate = () => {
    if (isNarrating) {
      if (narrationTimeout) {
        clearTimeout(narrationTimeout);
        setNarrationTimeout(null);
      }
      audioService.stopNarration();
      setIsNarrating(false);
    } else {
      setIsNarrating(true);
      
      // Play sparkle sound before narration
      audioService.playSparkle();
      
      const timeout = setTimeout(() => {
        const narrationText = `${story.title}. ${story.content}`;
        audioService.playNarration(narrationText, ageGroup, () => {
          setIsNarrating(false);
          setNarrationTimeout(null);
          // Play chime after narration
          audioService.playChime();
        });
      }, 300);
      setNarrationTimeout(timeout);
    }
  };
  return (
    <Card className="p-10 max-w-6xl mx-auto">
      <div className="space-y-10">
        <div className="text-center space-y-3">
          <span className="text-6xl">📚</span>
          <h2 className="text-5xl font-display font-bold text-primary">{story.title}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="w-full h-96 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl flex items-center justify-center overflow-hidden">
            {story.imageUrl ? (
              <img 
                src={story.imageUrl} 
                alt={story.title}
                className="w-full h-full object-cover rounded-2xl"
              />
            ) : (
              <span className="text-9xl">📖</span>
            )}
          </div>
          
          <div className="flex flex-col justify-center space-y-6">
            <p className="text-2xl font-display leading-relaxed text-card-foreground">
              {story.content}
            </p>
            
            {/* Voice Button */}
            <div className="flex justify-center pt-4">
              <Button
                onClick={handleNarrate}
                size="lg"
                variant={isNarrating ? "default" : "outline"}
                className="text-lg font-bold px-8 gap-2"
                data-testid="button-narrate-story"
              >
                {isNarrating ? (
                  <>
                    <VolumeX className="h-6 w-6" />
                    Stop Story
                  </>
                ) : (
                  <>
                    <Volume2 className="h-6 w-6" />
                    Listen to Story
                  </>
                )}
              </Button>
            </div>
            
            <div className="flex gap-3 justify-center pt-4">
              <span className="text-4xl">🌟</span>
              <span className="text-4xl">✨</span>
              <span className="text-4xl">🎨</span>
            </div>
          </div>
        </div>

        {showNavigation && (
          <div className="flex justify-between pt-4">
            <Button
              data-testid="button-previous-story"
              onClick={onPrevious}
              variant="outline"
              className="h-16 px-10 text-xl font-display font-bold rounded-2xl gap-2"
            >
              <ChevronLeft className="w-6 h-6" />
              Previous
            </Button>
            <Button
              data-testid="button-next-story"
              onClick={onNext}
              className="h-16 px-10 text-xl font-display font-bold rounded-2xl gap-2"
            >
              Next
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
