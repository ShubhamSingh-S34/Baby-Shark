import { useState } from "react";
import DashboardHeader from "../DashboardHeader";

export default function DashboardHeaderExample() {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <DashboardHeader
      profile={{ name: "Emma", ageGroup: "4-6", selectedTopic: "animals" }}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    />
  );
}
