"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signup } from "@/lib/api";
import { useAuthStore } from "@/store/auth";

const schema = z.object({
  first_name: z.string().min(1, "Enter your first name"),
  last_name: z.string().min(1, "Enter your last name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .regex(/^\+?[0-9\s-]{7,15}$/, "Use a valid phone number (e.g. +2348012345678)")
    .or(z.literal("")),
  password: z
    .string()
    .min(8, "At least 8 characters")
    .regex(/[a-z]/, "Include a lowercase letter")
    .regex(/[A-Z]/, "Include an uppercase letter")
    .regex(/[0-9]/, "Include a number"),
});

type FormValues = z.infer<typeof schema>;

const fieldClasses = "h-12 rounded-xl";

export default function SignupPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { phone: "" },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    try {
      const { data } = await signup({
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        password: values.password,
        phone: values.phone || undefined,
      });
      if (!data) return;
      setAuth(data.token, data.user);
      router.replace("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign up failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-foreground">Create account</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Your health records, secure and always with you.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="first_name">First name</Label>
            <Input
              id="first_name"
              className={fieldClasses}
              placeholder="Ada"
              autoComplete="given-name"
              aria-invalid={!!errors.first_name}
              aria-describedby={errors.first_name ? "first_name-error" : undefined}
              {...register("first_name")}
            />
            {errors.first_name && (
              <p id="first_name-error" className="text-xs text-status-error">
                {errors.first_name.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="last_name">Last name</Label>
            <Input
              id="last_name"
              className={fieldClasses}
              placeholder="Okafor"
              autoComplete="family-name"
              aria-invalid={!!errors.last_name}
              aria-describedby={errors.last_name ? "last_name-error" : undefined}
              {...register("last_name")}
            />
            {errors.last_name && (
              <p id="last_name-error" className="text-xs text-status-error">
                {errors.last_name.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            className={fieldClasses}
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

        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone <span className="text-text-tertiary">(optional)</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            className={fieldClasses}
            placeholder="+2348012345678"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className="text-xs text-status-error">
              {errors.phone.message}
            </p>
          ) : (
            <p className="text-xs text-text-tertiary">
              Used by emergency services in Nigeria.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            className={fieldClasses}
            placeholder="8+ chars, upper, lower, number"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
          {errors.password ? (
            <p id="password-error" className="text-xs text-status-error">
              {errors.password.message}
            </p>
          ) : (
            <p className="text-xs text-text-tertiary">
              At least 8 characters with uppercase, lowercase, and a number.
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
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand-teal hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}