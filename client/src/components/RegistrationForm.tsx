import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { type AgeGroup } from "@shared/schema";

interface RegistrationFormProps {
  onComplete: (data: { name: string; ageGroup: AgeGroup }) => void;
}

export default function RegistrationForm({ onComplete }: RegistrationFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup | "">("");

  const handleSubmit = () => {
    if (name && ageGroup) {
      onComplete({ name, ageGroup });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <Card className="w-full max-w-2xl p-12 shadow-xl">
        {step === 1 && (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-display font-bold text-primary">Welcome to Learn & Play!</h1>
              <p className="text-2xl font-body text-foreground">Let's start your learning adventure!</p>
            </div>
            <div className="space-y-4">
              <label className="text-2xl font-display font-semibold text-foreground block">What's your name?</label>
              <Input
                data-testid="input-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="h-16 text-xl rounded-xl border-2 border-accent"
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
              <h2 className="text-4xl font-display font-bold text-primary">How old are you?</h2>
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
                  <div className="text-5xl mb-4">👶🏻</div>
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
                data-testid="button-start-learning"
                onClick={handleSubmit}
                disabled={!ageGroup}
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
