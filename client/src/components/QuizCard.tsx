import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Quiz } from "@shared/schema";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuizCardProps {
  quiz: Quiz;
  onComplete?: () => void;
}

export default function QuizCard({ quiz, onComplete }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (index: number) => {
    setSelectedAnswer(index);
    setShowResult(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 2000);
  };

  const isCorrect = selectedAnswer === quiz.correctAnswer;

  return (
    <Card className="p-8 max-w-4xl mx-auto">
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="w-full h-64 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-xl flex items-center justify-center overflow-hidden">
            {quiz.imageUrl ? (
              <img 
                src={quiz.imageUrl} 
                alt={quiz.question}
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <span className="text-8xl">❓</span>
            )}
          </div>
          <h2 className="text-3xl font-playful font-bold text-card-foreground">
            {quiz.question}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {quiz.options.map((option, index) => (
            <Button
              key={index}
              data-testid={`button-answer-${index}`}
              onClick={() => !showResult && handleAnswerClick(index)}
              disabled={showResult}
              variant={
                showResult
                  ? index === quiz.correctAnswer
                    ? "default"
                    : selectedAnswer === index
                    ? "destructive"
                    : "outline"
                  : "outline"
              }
              className="h-20 text-xl font-display font-semibold rounded-xl"
            >
              {option}
            </Button>
          ))}
        </div>

        {showResult && (
          <div className={`text-center p-6 rounded-xl ${isCorrect ? "bg-muted/50" : "bg-destructive/10"}`}>
            <div className="flex items-center justify-center gap-3">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-8 h-8 text-muted-foreground" />
                  <p className="text-2xl font-display font-bold text-muted-foreground">Great job! 🎉</p>
                </>
              ) : (
                <>
                  <XCircle className="w-8 h-8 text-destructive" />
                  <p className="text-2xl font-display font-bold text-destructive">Try again! 💪</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
