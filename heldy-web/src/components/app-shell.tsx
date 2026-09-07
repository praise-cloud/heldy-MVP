"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  MessageCircle,
  Siren,
  Settings,
  User,
  Bell,
  Search,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";

import { cn } from "cn";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/store/auth";
import { logout } from "@/lib/api";
import { initials } from "@/lib/format";

const sidebarItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Providers", href: "/providers", icon: Users, soon: true },
  { label: "Chat", href: "/chat", icon: MessageCircle, soon: true },
  { label: "Emergency", href: "/emergency", icon: Siren, soon: true },
];

const bottomNavItems = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Docs", href: "/documents", icon: FileText },
  { label: "SOS", href: "/emergency", icon: Siren, soon: true, sos: true },
  { label: "Chat", href: "/chat", icon: MessageCircle, soon: true },
  { label: "Profile", href: "/profile", icon: User },
];

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  soon,
  danger,
  className,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
  soon?: boolean;
  danger?: boolean;
  className?: string;
}) {
  const content = (
    <>
      <Icon
        className={cn("size-5 shrink-0", danger && "text-status-error")}
        aria-hidden
      />
      <span>{label}</span>
      {soon && (
        <span className="ml-auto rounded-full border border-border bg-bg-raised px-2 py-0.5 text-[10px] font-medium text-text-tertiary">
          Soon
        </span>
      )}
    </>
  );
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200",
        danger
          ? "text-status-error hover:bg-status-error/10"
          : active
            ? "border-l-[3px] border-brand-teal bg-brand-teal/10 text-brand-teal"
            : "border-l-[3px] border-transparent text-text-tertiary hover:bg-white/5 hover:text-text-secondary",
        className,
      )}
    >
      {content}
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clear);

  async function handleLogout() {
    try {
      await logout();
    } catch {
      // token is gone or backend off — still clear locally
    }
    clear();
    router.replace("/login");
    toast.success("Signed out");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-teal focus:px-4 focus:py-2 focus:text-[#0A0A0A]"
      >
        Skip to main content
      </a>

      {/* ── Desktop sidebar ── */}
      <aside
        className="fixed inset-y-0 left-0 z-30 hidden w-[280px] flex-col border-r border-border bg-bg-base lg:flex"
        aria-label="Main navigation"
      >
        <div className="flex h-16 items-center px-6">
          <Link href="/dashboard" aria-label="Heldy dashboard">
            <Logo />
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3 pt-2">
          {sidebarItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={pathname.startsWith(item.href)}
              soon={item.soon}
            />
          ))}
        </nav>

        <div className="space-y-1 border-t border-border px-3 py-3">
          <NavLink
            href="/settings"
            label="Settings"
            icon={Settings}
            active={pathname.startsWith("/settings")}
            soon
          />
          <NavLink
            href="/profile"
            label="Profile"
            icon={User}
            active={pathname.startsWith("/profile")}
          />
        </div>

        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2">
            <Avatar className="size-9">
              <AvatarFallback className="bg-[#333333] text-xs text-white">
                {user ? initials(user.first_name, user.last_name) : "?"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {user ? `${user.first_name} ${user.last_name}` : "Heldy user"}
              </p>
              <p className="truncate text-xs text-text-tertiary">{user?.email}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Mobile header ── */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/50 bg-bg-base/90 px-4 backdrop-blur-md lg:hidden">
        <Link href="/dashboard" aria-label="Heldy dashboard">
          <Logo withText={false} />
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-xl text-text-secondary hover:bg-white/5"
          >
            <Bell className="size-5" aria-hidden />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Account menu"
              className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              <Avatar className="size-9">
                <AvatarFallback className="bg-[#333333] text-xs text-white">
                  {user ? initials(user.first_name, user.last_name) : "?"}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="w-48">
              <DropdownMenuLabel>
                {user ? `${user.first_name} ${user.last_name}` : "Heldy user"}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                <User className="mr-2" aria-hidden /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => void handleLogout()}
              >
                <LogOut className="mr-2" aria-hidden /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* ── Desktop header ── */}
      <header className="fixed inset-x-0 top-0 z-20 hidden h-16 items-center border-b border-border bg-bg-base pl-[280px] lg:flex">
        <div className="flex flex-1 items-center gap-4 px-6">
          <div className="relative max-w-[400px] flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-tertiary"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Search documents…"
              aria-label="Search documents"
              className="h-10 w-full rounded-md border border-border bg-bg-raised pl-10 pr-4 text-sm text-foreground placeholder:text-text-tertiary transition-colors focus:border-brand-teal focus:shadow-[0_0_0_3px_rgba(0,212,170,0.15)] focus:outline-none"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 pr-6">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-xl text-text-secondary hover:bg-white/5"
          >
            <Bell className="size-5" aria-hidden />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Account menu"
              className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              <Avatar className="size-9">
                <AvatarFallback className="bg-[#333333] text-xs text-white">
                  {user ? initials(user.first_name, user.last_name) : "?"}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="w-56">
              <DropdownMenuLabel>
                <div className="text-sm font-medium text-foreground">
                  {user ? `${user.first_name} ${user.last_name}` : "Heldy user"}
                </div>
                <div className="text-xs font-normal text-text-tertiary">
                  {user?.email}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                <User className="mr-2" aria-hidden /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/settings")}>
                <Settings className="mr-2" aria-hidden /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => void handleLogout()}
              >
                <LogOut className="mr-2" aria-hidden /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* ── Main content ── */}
      <div className="lg:pl-[280px]">
        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl px-4 py-6 pb-28 lg:px-8 lg:pt-24 lg:pb-12"
        >
          {children}
        </main>
      </div>

      {/* ── Mobile bottom nav ── */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg-base pb-[env(safe-area-inset-bottom)] lg:hidden"
        aria-label="Bottom navigation"
      >
        <div className="grid h-[72px] grid-cols-5 items-center">
          {bottomNavItems.map((item) => {
            if (item.sos) {
              return (
                <button
                  key={item.href}
                  type="button"
                  aria-label="Emergency SOS"
                  className="relative flex items-center justify-center"
                >
                  <span className="flex size-14 items-center justify-center rounded-lg bg-gradient-emergency shadow-glow-error">
                    <Siren className="size-12 text-white" aria-hidden />
                  </span>
                </button>
              );
            }
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 min-w-12 flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                  active ? "text-brand-teal" : "text-text-tertiary",
                )}
              >
                <Icon className="size-6" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}