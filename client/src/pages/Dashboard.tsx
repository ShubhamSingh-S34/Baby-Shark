import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import DashboardHeader from "@/components/DashboardHeader";
import ContentTabs from "@/components/ContentTabs";
import CueCardGrid from "@/components/CueCardGrid";
import QuizCard from "@/components/QuizCard";
import GameCard from "@/components/GameCard";
import StoryCard from "@/components/StoryCard";
import { TabsContent } from "@/components/ui/tabs";
import { type ChildProfile, type CueCard, type Quiz, type Game, type Story } from "@shared/schema";

interface DashboardProps {
  profile: ChildProfile;
  onReset: () => void;
}

export default function Dashboard({ profile, onReset }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("cuecards");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  // Fetch cue cards
  const { data: cueCardsData, isLoading: loadingCards } = useQuery({
    queryKey: ['/api/content/cuecards', profile.selectedTopic, profile.ageGroup],
    enabled: activeTab === 'cuecards',
  });

  // Fetch quizzes
  const { data: quizzesData, isLoading: loadingQuizzes } = useQuery({
    queryKey: ['/api/content/quizzes', profile.selectedTopic, profile.ageGroup],
    enabled: activeTab === 'quizzes',
  });

  // Fetch games
  const { data: gamesData, isLoading: loadingGames } = useQuery({
    queryKey: ['/api/content/games', profile.selectedTopic, profile.ageGroup],
    enabled: activeTab === 'games',
  });

  // Fetch stories
  const { data: storiesData, isLoading: loadingStories } = useQuery({
    queryKey: ['/api/content/stories', profile.selectedTopic, profile.ageGroup],
    enabled: activeTab === 'stories',
  });

  const cueCards: CueCard[] = (cueCardsData as any)?.cards || [];
  const quizzes: Quiz[] = (quizzesData as any)?.quizzes || [];
  const games: Game[] = (gamesData as any)?.game ? [(gamesData as any).game] : [];
  const stories: Story[] = (storiesData as any)?.stories || [];

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        profile={profile}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReset={onReset}
      />
      
      <ContentTabs activeTab={activeTab} onTabChange={setActiveTab}>
        <TabsContent value="cuecards">
          {loadingCards ? (
            <div className="p-8 text-center">
              <div className="text-4xl mb-4">🎨</div>
              <p className="text-2xl font-display font-semibold text-primary">
                Creating your learning cards...
              </p>
            </div>
          ) : (
            <CueCardGrid cards={cueCards} />
          )}
        </TabsContent>
        
        <TabsContent value="quizzes" className="p-8">
          {loadingQuizzes ? (
            <div className="text-center">
              <div className="text-4xl mb-4">❓</div>
              <p className="text-2xl font-display font-semibold text-primary">
                Preparing fun quizzes...
              </p>
            </div>
          ) : quizzes.length > 0 ? (
            <QuizCard
              quiz={quizzes[currentQuizIndex]}
              onComplete={() => setCurrentQuizIndex((prev) => (prev + 1) % quizzes.length)}
            />
          ) : null}
        </TabsContent>
        
        <TabsContent value="games" className="p-8">
          {loadingGames ? (
            <div className="text-center">
              <div className="text-4xl mb-4">🎮</div>
              <p className="text-2xl font-display font-semibold text-primary">
                Loading your game...
              </p>
            </div>
          ) : games.length > 0 ? (
            <GameCard game={games[0]} />
          ) : null}
        </TabsContent>
        
        <TabsContent value="stories" className="p-8">
          {loadingStories ? (
            <div className="text-center">
              <div className="text-4xl mb-4">📖</div>
              <p className="text-2xl font-display font-semibold text-primary">
                Writing stories for you...
              </p>
            </div>
          ) : stories.length > 0 ? (
            <StoryCard
              story={stories[currentStoryIndex]}
              onNext={() => setCurrentStoryIndex((prev) => (prev + 1) % stories.length)}
              onPrevious={() => setCurrentStoryIndex((prev) => (prev - 1 + stories.length) % stories.length)}
            />
          ) : null}
        </TabsContent>
      </ContentTabs>
    </div>
  );
}
