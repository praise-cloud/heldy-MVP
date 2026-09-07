import { Users } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

export default function ProvidersPage() {
  return (
    <ComingSoon
      icon={Users}
      title="Find providers"
      description="Search and connect with doctors, labs, and pharmacies near you. Coming in Phase 2."
    />
  );
}