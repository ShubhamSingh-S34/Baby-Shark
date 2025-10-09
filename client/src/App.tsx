import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Registration from "@/pages/Registration";
import Dashboard from "@/pages/Dashboard";
import { type ChildProfile } from "@shared/schema";

function App() {
  const [profile, setProfile] = useState<ChildProfile | null>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("childProfile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleRegistrationComplete = (newProfile: ChildProfile) => {
    setProfile(newProfile);
    localStorage.setItem("childProfile", JSON.stringify(newProfile));
  };

  const handleReset = () => {
    setProfile(null);
    localStorage.removeItem("childProfile");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        {!profile ? (
          <Registration onComplete={handleRegistrationComplete} />
        ) : (
          <Dashboard profile={profile} onReset={handleReset} />
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
