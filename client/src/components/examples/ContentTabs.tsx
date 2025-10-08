import { useState } from "react";
import ContentTabs from "../ContentTabs";
import { TabsContent } from "@/components/ui/tabs";

export default function ContentTabsExample() {
  const [activeTab, setActiveTab] = useState("cuecards");
  
  return (
    <ContentTabs activeTab={activeTab} onTabChange={setActiveTab}>
      <TabsContent value="cuecards">Cue Cards Content</TabsContent>
      <TabsContent value="quizzes">Quizzes Content</TabsContent>
      <TabsContent value="games">Games Content</TabsContent>
      <TabsContent value="stories">Stories Content</TabsContent>
    </ContentTabs>
  );
}
