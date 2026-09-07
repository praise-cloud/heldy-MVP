"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import { getMe } from "@/lib/api";

/** Redirects to /login when no token; refreshes the stored user. */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useAuthStore((s) => s.token);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    if (!token) {
      router.replace("/login");
      return;
    }
    getMe()
      .then(({ data }) => setUser(data))
      .catch(() => {
        // 401 clears the token and redirects from inside api.ts
      });
  }, [token, router, setUser]);

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 animate-pulse rounded-2xl bg-gradient-cta" />
          <p className="text-sm text-text-tertiary">Loading Heldy…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}