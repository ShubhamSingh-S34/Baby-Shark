import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, RotateCcw, Sparkles } from "lucide-react";
import { type ChildProfile } from "@shared/schema";
import SelectActivity from "@/pages/SelectActivity";
import EducationalBackground from "@/components/EducationalBackground";

interface SearchProps {
  profile: ChildProfile;
  onReset: () => void;
}

export default function Search({ profile, onReset }: SearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchedTopic, setSearchedTopic] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchedTopic(searchQuery.trim());
    }
  };

  if (searchedTopic) {
    return (
      <SelectActivity
        profile={profile}
        topic={searchedTopic}
        onBack={() => setSearchedTopic("")}
        onReset={onReset}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      <EducationalBackground />
      <div className="absolute top-6 right-6 z-10">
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

      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-32 relative z-10">
        <div className="max-w-3xl w-full space-y-12">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-4">
              <span className="text-7xl animate-bounce">{profile.mascot}</span>
              <Sparkles className="h-16 w-16 text-primary" />
              <h1 className="text-6xl font-display font-bold text-primary">Learn & Play</h1>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-display font-bold text-primary">
                Hello, {profile.name}!
              </p>
              <p className="text-3xl font-body text-foreground">
                What do you want to learn today?
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="relative">
              <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground" />
              <Input
                data-testid="input-search-topic"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type anything... planets, animals, fractions, India..."
                className="h-20 pl-20 pr-6 text-2xl rounded-full border-4 border-accent shadow-xl hover:shadow-2xl transition-shadow"
              />
            </div>

            <div className="flex justify-center gap-4">
              <Button
                data-testid="button-search"
                type="submit"
                size="lg"
                className="h-14 px-12 text-xl font-bold rounded-full"
                disabled={!searchQuery.trim()}
              >
                Search & Learn
              </Button>
            </div>
          </form>

          <div className="text-center space-y-4">
            <p className="text-xl font-body text-muted-foreground">Try searching for:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Space", "Animals", "Dinosaurs", "Colors", "Numbers", "India", "Music", "Ocean"].map((suggestion) => (
                <Button
                  key={suggestion}
                  data-testid={`button-suggestion-${suggestion.toLowerCase()}`}
                  onClick={() => {
                    setSearchQuery(suggestion);
                    setSearchedTopic(suggestion);
                  }}
                  variant="outline"
                  className="h-12 px-6 text-lg rounded-full hover-elevate"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
