import StoryCard from "../StoryCard";
import { type Story } from "@shared/schema";

const mockStory: Story = {
  id: "story-1",
  title: "The Friendly Lion",
  content: "Once upon a time, in a beautiful jungle, there lived a friendly lion named Leo. Leo loved making new friends and helping other animals. One sunny day, Leo met a little bird who had lost its way home...",
  imageUrl: "",
  topicId: "animals",
  ageGroup: "4-6",
};

export default function StoryCardExample() {
  return (
    <StoryCard
      story={mockStory}
      onNext={() => console.log("Next story")}
      onPrevious={() => console.log("Previous story")}
    />
  );
}
