import QuizCard from "../QuizCard";
import { type Quiz } from "@shared/schema";

const mockQuiz: Quiz = {
  id: "quiz-1",
  question: "What sound does a lion make?",
  options: ["Meow", "Bark", "Roar", "Moo"],
  correctAnswer: 2,
  topicId: "animals",
  ageGroup: "4-6",
};

export default function QuizCardExample() {
  return <QuizCard quiz={mockQuiz} onComplete={() => console.log("Quiz completed!")} />;
}
