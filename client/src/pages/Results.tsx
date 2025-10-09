import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, RotateCcw, BookOpen, Brain, Gamepad2, BookMarked, ChevronRight } from "lucide-react";
import { type ChildProfile, type CueCard, type Quiz, type Game, type Story } from "@shared/schema";
import CueCardGrid from "@/components/CueCardGrid";
import QuizCard from "@/components/QuizCard";
import GameCard from "@/components/GameCard";
import StoryCard from "@/components/StoryCard";
import EducationalBackground from "@/components/EducationalBackground";

interface ResultsProps {
  profile: ChildProfile;
  topic: string;
  defaultTab?: "cuecards" | "quizzes" | "games" | "stories";
  onBack: () => void;
  onReset: () => void;
}

export default function Results({ profile, topic, defaultTab = "cuecards", onBack, onReset }: ResultsProps) {
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<string>(defaultTab);

  // Navigate to next tab
  const goToNextTab = () => {
    const tabs = ["cuecards", "quizzes", "games", "stories"];
    const currentTabIndex = tabs.indexOf(activeTab);
    if (currentTabIndex < tabs.length - 1) {
      setActiveTab(tabs[currentTabIndex + 1]);
    }
  };

  const { data: cueCardsData, isLoading: loadingCards } = useQuery({
    queryKey: ['/api/content/cuecards', topic, profile.ageGroup],
  });

  const { data: quizzesData, isLoading: loadingQuizzes } = useQuery({
    queryKey: ['/api/content/quizzes', topic, profile.ageGroup],
  });

  const { data: gamesData, isLoading: loadingGames } = useQuery({
    queryKey: ['/api/content/games', topic, profile.ageGroup],
  });

  const { data: storiesData, isLoading: loadingStories } = useQuery({
    queryKey: ['/api/content/stories', topic, profile.ageGroup],
  });

  const cueCards: CueCard[] = (cueCardsData as any)?.cards || [];
  const quizzes: Quiz[] = (quizzesData as any)?.quizzes || [];
  const games: Game[] = (gamesData as any)?.game ? [(gamesData as any).game] : [];
  const stories: Story[] = (storiesData as any)?.stories || [];

  return (
    <div className="min-h-screen bg-background relative">
      <EducationalBackground />
      <div className="border-b border-card-border bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              data-testid="button-back-to-search"
              onClick={onBack}
              variant="ghost"
              size="icon"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{profile.mascot}</span>
              <div>
                <h1 className="text-3xl font-display font-bold text-primary capitalize">
                  Learning about: {topic}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {profile.name} • Age {profile.ageGroup}
                </p>
              </div>
            </div>
          </div>
          <Button
            data-testid="button-reset"
            onClick={onReset}
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Start Over
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8" data-testid="tabs-content-types">
            <TabsTrigger value="cuecards" className="gap-2" data-testid="tab-cuecards">
              <BookOpen className="h-5 w-5" />
              Cue Cards
            </TabsTrigger>
            <TabsTrigger value="quizzes" className="gap-2" data-testid="tab-quizzes">
              <Brain className="h-5 w-5" />
              Quizzes
            </TabsTrigger>
            <TabsTrigger value="games" className="gap-2" data-testid="tab-games">
              <Gamepad2 className="h-5 w-5" />
              Games
            </TabsTrigger>
            <TabsTrigger value="stories" className="gap-2" data-testid="tab-stories">
              <BookMarked className="h-5 w-5" />
              Stories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cuecards" data-testid="section-cuecards" className="mt-0">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-chart-1 p-4 rounded-2xl">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-display font-bold text-primary">Cue Cards</h2>
                <p className="text-xl text-muted-foreground">Learn with visual cards</p>
              </div>
            </div>
            {loadingCards ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🎨</div>
                <p className="text-2xl font-display font-semibold text-primary">
                  Creating your learning cards...
                </p>
              </div>
            ) : (
              <CueCardGrid cards={cueCards} onComplete={goToNextTab} />
            )}
          </TabsContent>

          <TabsContent value="quizzes" data-testid="section-quizzes" className="mt-0">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-chart-2 p-4 rounded-2xl">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-display font-bold text-primary">Quizzes</h2>
                <p className="text-xl text-muted-foreground">Test your knowledge</p>
              </div>
            </div>
            {loadingQuizzes ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🧠</div>
                <p className="text-2xl font-display font-semibold text-primary">
                  Preparing your quiz...
                </p>
              </div>
            ) : quizzes.length > 0 ? (
              <>
                <QuizCard
                  quiz={quizzes[currentQuizIndex]}
                  onComplete={() => {
                    if (currentQuizIndex < quizzes.length - 1) {
                      setTimeout(() => setCurrentQuizIndex(currentQuizIndex + 1), 2000);
                    }
                  }}
                />
                {currentQuizIndex === quizzes.length - 1 && (
                  <div className="flex justify-center mt-8">
                    <Button
                      onClick={goToNextTab}
                      size="lg"
                      className="text-xl font-bold px-8"
                      data-testid="button-next-section"
                    >
                      Next: Games
                      <ChevronRight className="h-6 w-6 ml-2" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-2xl text-muted-foreground">No quizzes available</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="games" data-testid="section-games" className="mt-0">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-chart-3 p-4 rounded-2xl">
                <Gamepad2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-display font-bold text-primary">Games</h2>
                <p className="text-xl text-muted-foreground">Play and learn</p>
              </div>
            </div>
            {loadingGames ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🎮</div>
                <p className="text-2xl font-display font-semibold text-primary">
                  Loading your game...
                </p>
              </div>
            ) : games.length > 0 ? (
              <>
                <GameCard game={games[0]} />
                <div className="flex justify-center mt-8">
                  <Button
                    onClick={goToNextTab}
                    size="lg"
                    className="text-xl font-bold px-8"
                    data-testid="button-next-section-games"
                  >
                    Next: Stories
                    <ChevronRight className="h-6 w-6 ml-2" />
                  </Button>
                </div>
              </>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-2xl text-muted-foreground">No games available</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="stories" data-testid="section-stories" className="mt-0">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-chart-4 p-4 rounded-2xl">
                <BookMarked className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-display font-bold text-primary">Stories</h2>
                <p className="text-xl text-muted-foreground">Read and imagine</p>
              </div>
            </div>
            {loadingStories ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">📚</div>
                <p className="text-2xl font-display font-semibold text-primary">
                  Writing your story...
                </p>
              </div>
            ) : stories.length > 0 ? (
              <StoryCard
                story={stories[currentStoryIndex]}
                onNext={() => {
                  if (currentStoryIndex < stories.length - 1) {
                    setCurrentStoryIndex(currentStoryIndex + 1);
                  }
                }}
                onPrevious={() => {
                  if (currentStoryIndex > 0) {
                    setCurrentStoryIndex(currentStoryIndex - 1);
                  }
                }}
                showNavigation={stories.length > 1}
              />
            ) : (
              <Card className="p-12 text-center">
                <p className="text-2xl text-muted-foreground">No stories available</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
