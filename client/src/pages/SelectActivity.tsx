import { Button } from "@/components/ui/button";
import { ArrowLeft, RotateCcw, BookOpen, Brain, Gamepad2, BookMarked } from "lucide-react";
import { type ChildProfile } from "@shared/schema";
import Results from "@/pages/Results";
import { useState } from "react";
import EducationalBackground from "@/components/EducationalBackground";

interface SelectActivityProps {
  profile: ChildProfile;
  topic: string;
  onBack: () => void;
  onReset: () => void;
}

type ActivityType = "cuecards" | "quizzes" | "games" | "stories";

const activities = [
  {
    id: "cuecards" as ActivityType,
    icon: BookOpen,
    emoji: "📚",
    title: "Cue Cards",
    description: "Learn with visual cards and pictures",
    color: "bg-blue-200",
    iconColor: "bg-blue-400",
  },
  {
    id: "quizzes" as ActivityType,
    icon: Brain,
    emoji: "🧠",
    title: "Quizzes",
    description: "Test your knowledge with fun questions",
    color: "bg-purple-200",
    iconColor: "bg-purple-400",
  },
  {
    id: "games" as ActivityType,
    icon: Gamepad2,
    emoji: "🎮",
    title: "Games",
    description: "Play interactive learning games",
    color: "bg-green-200",
    iconColor: "bg-green-400",
  },
  {
    id: "stories" as ActivityType,
    icon: BookMarked,
    emoji: "📖",
    title: "Stories",
    description: "Read exciting stories and adventures",
    color: "bg-orange-200",
    iconColor: "bg-orange-400",
  },
];

export default function SelectActivity({ profile, topic, onBack, onReset }: SelectActivityProps) {
  const [selectedActivity, setSelectedActivity] = useState<ActivityType | null>(null);

  if (selectedActivity) {
    return (
      <Results
        profile={profile}
        topic={topic}
        defaultTab={selectedActivity}
        onBack={() => setSelectedActivity(null)}
        onReset={onReset}
      />
    );
  }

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
            <div>
              <h1 className="text-3xl font-display font-bold text-primary capitalize">
                Learning about: {topic}
              </h1>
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

      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <span className="text-8xl animate-bounce">{profile.mascot}</span>
            <span className="text-7xl">✨</span>
          </div>
          <h2 className="text-5xl font-display font-bold text-foreground">
            Hey, {profile.name}! Let's start learning! 🚀
          </h2>
          <p className="text-3xl font-display text-muted-foreground">
            Select what you want to begin with:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <button
                key={activity.id}
                data-testid={`card-${activity.id}`}
                onClick={() => setSelectedActivity(activity.id)}
                className="group relative bg-card border-4 border-dashed border-card-border rounded-3xl p-8 hover-elevate active-elevate-2 transition-all duration-300 text-center"
              >
                <div className="flex flex-col items-center space-y-6">
                  <div className={`w-32 h-32 ${activity.color} rounded-full flex items-center justify-center transition-transform group-hover:scale-110 relative`}>
                    <div className={`w-24 h-24 ${activity.iconColor} rounded-full flex items-center justify-center`}>
                      <Icon className="h-12 w-12 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 text-5xl">{activity.emoji}</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-bold text-foreground mb-3">
                      {activity.title}
                    </h3>
                    <p className="text-lg font-display text-muted-foreground">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
