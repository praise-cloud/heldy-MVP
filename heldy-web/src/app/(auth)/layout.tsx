import { Logo } from "@/components/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* Ambient teal/blue glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-brand-teal/10 to-transparent"
      />
      <header className="relative z-10 flex items-center justify-center px-6 pt-8">
        <Logo />
      </header>
      <main className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10">
        {children}
      </main>
      <footer className="relative z-10 pb-6 text-center text-xs text-text-tertiary">
        Heldy — your health, your vault.
      </footer>
    </div>
  );
}