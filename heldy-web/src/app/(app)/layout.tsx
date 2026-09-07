import { QueryProvider } from "@/components/query-provider";
import { AppShell } from "@/components/app-shell";
import { RequireAuth } from "@/components/require-auth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <QueryProvider>
        <AppShell>{children}</AppShell>
      </QueryProvider>
    </RequireAuth>
  );
}