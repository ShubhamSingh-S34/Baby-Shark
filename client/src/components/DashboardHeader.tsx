import { Search, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type ChildProfile } from "@shared/schema";

interface DashboardHeaderProps {
  profile: ChildProfile;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onReset: () => void;
}

export default function DashboardHeader({ profile, searchQuery, onSearchChange, onReset }: DashboardHeaderProps) {
  return (
    <div className="bg-card border-b border-card-border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-primary">
            Hello, {profile.name}! 👋
          </h1>
          <div className="flex items-center gap-3">
            <Badge className="text-lg px-4 py-1" variant="secondary">
              Age {profile.ageGroup}
            </Badge>
          </div>
        </div>
        <Button
          data-testid="button-start-over"
          onClick={onReset}
          variant="outline"
          className="gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Start Over
        </Button>
      </div>
      
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
        <Input
          data-testid="input-search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search for learning activities..."
          className="h-14 pl-14 text-lg rounded-xl border-2 border-accent"
        />
      </div>
    </div>
  );
}
