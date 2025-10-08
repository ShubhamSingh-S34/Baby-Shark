import GameCard from "../GameCard";
import { type Game } from "@shared/schema";

const mockGame: Game = {
  id: "game-1",
  title: "Match the Animals",
  type: "matching",
  items: [
    { id: "1", content: "Dog 🐕", matchId: "a" },
    { id: "a", content: "Woof!", matchId: "1" },
    { id: "2", content: "Cat 🐱", matchId: "b" },
    { id: "b", content: "Meow!", matchId: "2" },
    { id: "3", content: "Cow 🐄", matchId: "c" },
    { id: "c", content: "Moo!", matchId: "3" },
  ],
  topicId: "animals",
  ageGroup: "4-6",
};

export default function GameCardExample() {
  return <GameCard game={mockGame} onComplete={() => console.log("Game completed!")} />;
}
