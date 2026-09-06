"use client";

import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Pencil, Crown, LogOut, ShieldAlert, Save, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getMe, updateMe, logout } from "@/lib/api";
import { initials, formatDate } from "@/lib/format";
import { useAuthStore } from "@/store/auth";

const schema = z.object({
  first_name: z.string().min(1, "First name is required").max(100),
  last_name: z.string().min(1, "Last name is required").max(100),
  phone: z
    .string()
    .regex(/^\+?[0-9\s-]{7,15}$/, "Enter a valid phone number (e.g. +234 801 234 5678)")
    .or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

const tierLabels: Record<string, string> = {
  free: "Free",
  pro: "Pro",
  family: "Family",
};

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="text-sm text-text-tertiary">{label}</dt>
      <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const storeUser = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const profile = useQuery({
    queryKey: ["profile"],
    queryFn: async () => (await getMe()).data,
    staleTime: 60_000,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: profile.data?.first_name ?? storeUser?.first_name ?? "",
      last_name: profile.data?.last_name ?? storeUser?.last_name ?? "",
      phone: profile.data?.phone ?? storeUser?.phone ?? "",
    },
  });

  const p = profile.data ?? storeUser;

  function openEdit() {
    reset({
      first_name: p?.first_name ?? "",
      last_name: p?.last_name ?? "",
      phone: p?.phone ?? "",
    });
    setEditOpen(true);
  }

  async function onSubmit(values: FormValues) {
    setSaving(true);
    try {
      const { data } = await updateMe({
        first_name: values.first_name.trim(),
        last_name: values.last_name.trim(),
        phone: values.phone.trim() || null,
      });
      setUser(data);
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Profile updated");
      setEditOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } catch {
      // still clear locally
    }
    router.replace("/login");
    toast.success("Signed out");
  }

  if (profile.isPending && !p) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24 w-24 rounded-full" />
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold text-foreground">Profile</h1>

      {/* Identity card */}
      <section
        className="rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card p-6 shadow-card sm:p-8"
        aria-label="Personal information"
      >
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <Avatar className="size-24">
            <AvatarFallback className="bg-[#333333] text-2xl text-white">
              {p ? initials(p.first_name, p.last_name) : "?"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-foreground">
              {p ? `${p.first_name} ${p.last_name}` : "Heldy user"}
            </h2>
            <p className="mt-1 text-sm text-text-secondary">{p?.email}</p>
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-brand-teal/10 px-2.5 py-0.5 text-xs font-medium text-brand-teal">
              <Crown className="size-3" aria-hidden />
              {tierLabels[p?.subscription_tier ?? "free"] ?? "Free"} plan
            </p>
          </div>
          <Button variant="outline" onClick={openEdit}>
            <Pencil className="mr-2" aria-hidden />
            Edit
          </Button>
        </div>

        <dl className="mt-8 divide-y divide-[rgba(34,34,34,0.5)]">
          <InfoRow label="Email" value={p?.email ?? "—"} />
          <InfoRow label="Phone" value={p?.phone || "—"} />
          <InfoRow
            label="Member since"
            value={profile.data?.created_at ? formatDate(profile.data.created_at) : "—"}
          />
        </dl>
      </section>

      {/* Subscription */}
      <section
        className="rounded-2xl border border-brand-teal/30 bg-gradient-to-br from-brand-teal/10 via-brand-blue/10 to-transparent p-6 shadow-card"
        aria-label="Subscription"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {tierLabels[p?.subscription_tier ?? "free"]} plan
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Upgrade for unlimited document storage, family sharing, and
              priority support.
            </p>
          </div>
          <span className="rounded-full bg-brand-teal px-4 py-1.5 text-xs font-bold text-[#0A0A0A]">
            Free
          </span>
        </div>
        <Button
          variant="cta"
          className="mt-4"
          onClick={() => toast.info("Subscriptions launch in Phase 2")}
        >
          <Crown className="mr-2" aria-hidden />
          Upgrade
        </Button>
      </section>

      {/* Danger zone */}
      <section
        className="rounded-2xl border border-status-error/30 bg-status-error/5 p-6 shadow-card"
        aria-label="Danger zone"
      >
        <h2 className="flex items-center gap-2 text-sm font-semibold text-status-error">
          <ShieldAlert className="size-4" aria-hidden />
          Danger zone
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          Sign out of Heldy on this device. Your documents stay safe in the
          cloud.
        </p>
        <Button variant="destructive" className="mt-4" onClick={() => void handleLogout()}>
          <LogOut className="mr-2" aria-hidden />
          Sign out
        </Button>
      </section>

      {/* Edit dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Update your personal details.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pf-first">First name</Label>
                <Input
                  id="pf-first"
                  className="h-11 rounded-xl"
                  aria-invalid={!!errors.first_name}
                  {...register("first_name")}
                />
                {errors.first_name && (
                  <p className="text-xs text-status-error">{errors.first_name.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="pf-last">Last name</Label>
                <Input
                  id="pf-last"
                  className="h-11 rounded-xl"
                  aria-invalid={!!errors.last_name}
                  {...register("last_name")}
                />
                {errors.last_name && (
                  <p className="text-xs text-status-error">{errors.last_name.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pf-phone">Phone</Label>
              <Input
                id="pf-phone"
                className="h-11 rounded-xl"
                placeholder="+234 801 234 5678"
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-xs text-status-error">{errors.phone.message}</p>
              )}
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="cta" disabled={saving}>
                {saving ? (
                  <LoaderCircle className="animate-spin" aria-hidden />
                ) : (
                  <Save className="mr-1" aria-hidden />
                )}
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}