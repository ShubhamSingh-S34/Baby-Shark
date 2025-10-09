import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { type AgeGroup, type Mascot } from "@shared/schema";

interface RegistrationFormProps {
  onComplete: (data: { name: string; ageGroup: AgeGroup; mascot: Mascot }) => void;
}

const ageGroupEmojis: Record<AgeGroup, string> = {
  "2-4": "🐻",
  "4-6": "🦁",
  "6-8": "🚀",
};

const mascots: { emoji: Mascot; name: string; description: string }[] = [
  { emoji: "🦁", name: "Leo the Lion", description: "Brave and strong!" },
  { emoji: "🐻", name: "Buddy the Bear", description: "Kind and friendly!" },
  { emoji: "🦊", name: "Foxy the Fox", description: "Smart and clever!" },
  { emoji: "🐼", name: "Panda Pat", description: "Fun and playful!" },
];

export default function RegistrationForm({ onComplete }: RegistrationFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup | "">("");
  const [selectedMascot, setSelectedMascot] = useState<Mascot | "">("");

  const handleSubmit = () => {
    if (name && ageGroup && selectedMascot) {
      onComplete({ name, ageGroup, mascot: selectedMascot });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <Card className="w-full max-w-3xl p-12 shadow-xl">
        {step === 1 && (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-6xl">🎉</span>
                <span className="text-6xl">🌟</span>
                <span className="text-6xl">✨</span>
              </div>
              <h1 className="text-6xl font-display font-bold text-primary">Welcome to Learn & Play!</h1>
              <p className="text-3xl font-display text-foreground">Let's start your learning adventure! 🚀</p>
            </div>
            <div className="space-y-4">
              <label className="text-3xl font-display font-bold text-foreground block">What's your name? 🎨</label>
              <Input
                data-testid="input-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="h-20 text-2xl rounded-2xl border-4 border-accent"
              />
            </div>
            <Button
              data-testid="button-next-name"
              onClick={() => name && setStep(2)}
              disabled={!name}
              className="w-full h-16 text-xl font-bold rounded-xl"
              size="lg"
            >
              Next
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-display font-bold text-primary">How old are you? 🎂</h2>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {(["2-4", "4-6", "6-8"] as AgeGroup[]).map((age) => (
                <Card
                  key={age}
                  data-testid={`button-age-${age}`}
                  onClick={() => setAgeGroup(age)}
                  className={`p-8 cursor-pointer text-center hover-elevate active-elevate-2 transition-all ${
                    ageGroup === age ? "ring-4 ring-primary" : ""
                  }`}
                >
                  <div className="text-6xl mb-4">{ageGroupEmojis[age]}</div>
                  <p className="text-2xl font-display font-bold">{age} years</p>
                </Card>
              ))}
            </div>
            <div className="flex gap-4">
              <Button
                data-testid="button-back-age"
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 h-16 text-xl font-bold rounded-xl"
              >
                Back
              </Button>
              <Button
                data-testid="button-next-age"
                onClick={() => ageGroup && setStep(3)}
                disabled={!ageGroup}
                className="flex-1 h-16 text-xl font-bold rounded-xl"
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-display font-bold text-primary">Choose your learning buddy! 🎭</h2>
              <p className="text-2xl font-display text-muted-foreground">Pick a friend to join you on your adventure ✨</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {mascots.map((mascot) => (
                <Card
                  key={mascot.emoji}
                  data-testid={`button-mascot-${mascot.emoji}`}
                  onClick={() => setSelectedMascot(mascot.emoji)}
                  className={`p-6 cursor-pointer text-center hover-elevate active-elevate-2 transition-all ${
                    selectedMascot === mascot.emoji ? "ring-4 ring-primary" : ""
                  }`}
                >
                  <div className="text-6xl mb-3">{mascot.emoji}</div>
                  <p className="text-xl font-display font-bold text-foreground mb-1">{mascot.name}</p>
                  <p className="text-base text-muted-foreground">{mascot.description}</p>
                </Card>
              ))}
            </div>
            <div className="flex gap-4">
              <Button
                data-testid="button-back-mascot"
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1 h-16 text-xl font-bold rounded-xl"
              >
                Back
              </Button>
              <Button
                data-testid="button-start-learning"
                onClick={handleSubmit}
                disabled={!selectedMascot}
                className="flex-1 h-16 text-xl font-bold rounded-xl"
              >
                Start Learning! 🎉
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
