import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Quiz } from "@shared/schema";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuizCardProps {
  quiz: Quiz;
  onComplete?: () => void;
}

// Fun emojis for quiz options
const optionEmojis = ["🐻", "🦁", "🐼", "🦊", "🐯", "🐸", "🐷", "🐶"];
const celebrationEmojis = ["🎉", "⭐", "✨", "🌟", "🎊", "🏆"];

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
    <Card className="p-10 max-w-5xl mx-auto">
      <div className="space-y-10">
        <div className="text-center space-y-6">
          <div className="w-full h-72 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl flex items-center justify-center overflow-hidden">
            {quiz.imageUrl ? (
              <img 
                src={quiz.imageUrl} 
                alt={quiz.question}
                className="w-full h-full object-cover rounded-2xl"
              />
            ) : (
              <span className="text-9xl">❓</span>
            )}
          </div>
          <h2 className="text-4xl font-display font-bold text-card-foreground leading-relaxed">
            {quiz.question}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              className="h-24 text-2xl font-display font-bold rounded-2xl gap-3"
            >
              <span className="text-4xl">{optionEmojis[index % optionEmojis.length]}</span>
              {option}
            </Button>
          ))}
        </div>

        {showResult && (
          <div className={`text-center p-8 rounded-2xl ${isCorrect ? "bg-muted/50" : "bg-destructive/10"}`}>
            <div className="flex items-center justify-center gap-4">
              {isCorrect ? (
                <>
                  <span className="text-5xl">{celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)]}</span>
                  <CheckCircle2 className="w-10 h-10 text-muted-foreground" />
                  <p className="text-3xl font-display font-bold text-muted-foreground">Amazing! You got it!</p>
                  <span className="text-5xl">{celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)]}</span>
                </>
              ) : (
                <>
                  <span className="text-5xl">💪</span>
                  <XCircle className="w-10 h-10 text-destructive" />
                  <p className="text-3xl font-display font-bold text-destructive">Keep trying! You can do it!</p>
                  <span className="text-5xl">🌈</span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
