import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface ContentTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

export default function ContentTabs({ activeTab, onTabChange, children }: ContentTabsProps) {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <div className="bg-card border-b border-card-border px-6">
        <TabsList className="h-16 bg-transparent gap-2">
          <TabsTrigger
            data-testid="tab-cuecards"
            value="cuecards"
            className="text-lg font-display font-semibold px-6 h-12 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            📚 Cue Cards
          </TabsTrigger>
          <TabsTrigger
            data-testid="tab-quizzes"
            value="quizzes"
            className="text-lg font-display font-semibold px-6 h-12 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            ❓ Quizzes
          </TabsTrigger>
          <TabsTrigger
            data-testid="tab-games"
            value="games"
            className="text-lg font-display font-semibold px-6 h-12 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            🎮 Games
          </TabsTrigger>
          <TabsTrigger
            data-testid="tab-stories"
            value="stories"
            className="text-lg font-display font-semibold px-6 h-12 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            📖 Stories
          </TabsTrigger>
        </TabsList>
      </div>
      {children}
    </Tabs>
  );
}
