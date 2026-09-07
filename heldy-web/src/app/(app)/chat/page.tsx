import { MessageCircle } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

export default function ChatPage() {
  return (
    <ComingSoon
      icon={MessageCircle}
      title="Chat"
      description="Message your care team and get AI-assisted answers about your records. Coming in Phase 2."
    />
  );
}