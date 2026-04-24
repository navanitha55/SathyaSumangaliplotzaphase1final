import { useEffect, useState } from "react";
import InlineLeadForm, { ENQUIRY_STORAGE_KEY } from "./InlineLeadForm";
import logo from "@/assets/logo.jpg";

interface LeadGateProps {
  children: React.ReactNode;
}

/**
 * LeadGate – shows a full-screen inline lead form on first visit.
 * After 3 seconds (if not yet submitted) it locks the screen on the form.
 * Once submitted (or already submitted previously) the rest of the site is shown.
 */
const LeadGate = ({ children }: LeadGateProps) => {
  const [unlocked, setUnlocked] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const submitted = localStorage.getItem(ENQUIRY_STORAGE_KEY) === "true";
    if (submitted) {
      setUnlocked(true);
    }
    setHydrated(true);
  }, []);

  const handleSuccess = () => {
    setUnlocked(true);
  };

  if (!hydrated) return <>{children}</>;

  if (unlocked) return <>{children}</>;

  // Locked view – full-screen lead form (NOT a modal)
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full">
        <div className="text-center mb-6">
          <img
            src={logo}
            alt="Sumangali Plotza"
            className="w-16 h-16 rounded-xl mx-auto mb-3 object-contain bg-card p-1 shadow-md"
          />
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Welcome to Sumangali Plotza
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Please share your details to explore DTCP &amp; RERA approved plots in Redhills, Chennai.
          </p>
        </div>
        <InlineLeadForm variant="page" onSuccess={handleSuccess} />
      </div>
    </div>
  );
};

export default LeadGate;
