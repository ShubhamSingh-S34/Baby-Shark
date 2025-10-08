import CueCardGrid from "../CueCardGrid";
import { type CueCard } from "@shared/schema";

const mockCards: CueCard[] = Array.from({ length: 15 }, (_, i) => ({
  id: `card-${i}`,
  title: `Animal ${i + 1}`,
  description: `Learn about this amazing animal and its habitat`,
  imageUrl: "",
  topicId: "animals",
  ageGroup: "4-6" as const,
}));

export default function CueCardGridExample() {
  return <CueCardGrid cards={mockCards} />;
}
