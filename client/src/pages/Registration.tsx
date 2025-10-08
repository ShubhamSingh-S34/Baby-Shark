import RegistrationForm from "@/components/RegistrationForm";
import { type ChildProfile } from "@shared/schema";

interface RegistrationProps {
  onComplete: (profile: ChildProfile) => void;
}

export default function Registration({ onComplete }: RegistrationProps) {
  return <RegistrationForm onComplete={onComplete} />;
}
