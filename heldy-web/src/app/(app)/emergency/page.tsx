import { Siren } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

export default function EmergencyPage() {
  return (
    <ComingSoon
      icon={Siren}
      title="Emergency"
      description="One-tap SOS with your medical summary, location, and emergency contacts. Coming in Phase 2."
    />
  );
}