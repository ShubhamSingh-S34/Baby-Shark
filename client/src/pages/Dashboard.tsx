import { useState } from "react";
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
}

// Mock data - TODO: Replace with AI-generated content
const mockCueCards: CueCard[] = Array.from({ length: 15 }, (_, i) => ({
  id: `card-${i}`,
  title: `Learning Card ${i + 1}`,
  description: `Discover amazing facts about this topic`,
  imageUrl: "",
  topicId: "animals",
  ageGroup: "4-6" as const,
}));

const mockQuizzes: Quiz[] = Array.from({ length: 4 }, (_, i) => ({
  id: `quiz-${i}`,
  question: `Question ${i + 1}: What is the answer?`,
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: i % 4,
  topicId: "animals",
  ageGroup: "4-6" as const,
}));

const mockGames: Game[] = [
  {
    id: "game-1",
    title: "Match the Items",
    type: "matching" as const,
    items: [
      { id: "1", content: "Item 1", matchId: "a" },
      { id: "a", content: "Match 1", matchId: "1" },
      { id: "2", content: "Item 2", matchId: "b" },
      { id: "b", content: "Match 2", matchId: "2" },
      { id: "3", content: "Item 3", matchId: "c" },
      { id: "c", content: "Match 3", matchId: "3" },
    ],
    topicId: "animals",
    ageGroup: "4-6" as const,
  },
];

const mockStories: Story[] = Array.from({ length: 2 }, (_, i) => ({
  id: `story-${i}`,
  title: `Story ${i + 1}`,
  content: `Once upon a time in a magical land, there was an amazing adventure waiting to unfold. Children learned wonderful lessons about friendship, kindness, and curiosity...`,
  imageUrl: "",
  topicId: "animals",
  ageGroup: "4-6" as const,
}));

export default function Dashboard({ profile }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("cuecards");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        profile={profile}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <ContentTabs activeTab={activeTab} onTabChange={setActiveTab}>
        <TabsContent value="cuecards">
          <CueCardGrid cards={mockCueCards} />
        </TabsContent>
        
        <TabsContent value="quizzes" className="p-8">
          <QuizCard
            quiz={mockQuizzes[currentQuizIndex]}
            onComplete={() => setCurrentQuizIndex((prev) => (prev + 1) % mockQuizzes.length)}
          />
        </TabsContent>
        
        <TabsContent value="games" className="p-8">
          <GameCard game={mockGames[0]} />
        </TabsContent>
        
        <TabsContent value="stories" className="p-8">
          <StoryCard
            story={mockStories[currentStoryIndex]}
            onNext={() => setCurrentStoryIndex((prev) => (prev + 1) % mockStories.length)}
            onPrevious={() => setCurrentStoryIndex((prev) => (prev - 1 + mockStories.length) % mockStories.length)}
          />
        </TabsContent>
      </ContentTabs>
    </div>
  );
}
