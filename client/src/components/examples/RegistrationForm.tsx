import RegistrationForm from "../RegistrationForm";

export default function RegistrationFormExample() {
  return (
    <RegistrationForm
      onComplete={(data) => console.log("Registration completed:", data)}
    />
  );
}
