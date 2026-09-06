"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPassword } from "@/lib/api";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    try {
      await forgotPassword(values.email);
      setSent(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
      {sent ? (
        <div className="flex flex-col items-center py-4 text-center">
          <CheckCircle2 className="mb-4 size-12 text-brand-teal" aria-hidden />
          <h1 className="text-xl font-semibold text-foreground">Check your inbox</h1>
          <p className="mt-2 text-sm text-text-secondary">
            If an account exists for that email, we’ve sent a password reset link.
          </p>
          <Button variant="outline" className="mt-6 h-11 px-6" render={<Link href="/login" />}>
            Back to sign in
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <h1 className="text-xl font-semibold text-foreground">Reset password</h1>
            <p className="mt-1 text-sm text-text-secondary">
              Enter your email and we’ll send you a reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                className="h-12 rounded-xl"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-status-error">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="cta"
              className="h-12 w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                "Send reset link"
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-text-secondary">
            Remembered it?{" "}
            <Link href="/login" className="font-medium text-brand-teal hover:underline">
              Sign in
            </Link>
          </p>
        </>
      )}
    </div>
  );
}