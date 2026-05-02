import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useLoginMutation } from "@/features/auth/auth-service";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthFormField } from "@/features/auth/components/auth-form-field";
import { type LoginValues, loginSchema } from "@/features/auth/schemas";

export function LoginPage() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const loginMutation = useLoginMutation();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);

    try {
      await loginMutation.mutateAsync({
        username: values.email,
        password: values.password,
      });

      await navigate({ to: "/dashboard" });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Login failed. Please try again.");
    }
  });

  return (
    <AuthCard
      title="Sign in"
      description="Use this screen for MastermindCMS login once JWT endpoints are connected."
      footer={
        <p className="text-sm text-muted-foreground">
          No account yet?{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create one
          </Link>
        </p>
      }
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        {submitError ? (
          <div className="rounded-md border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {submitError}
          </div>
        ) : null}
        <AuthFormField
          label="Email"
          placeholder="name@company.com"
          registration={form.register("email")}
          error={form.formState.errors.email}
          type="email"
        />
        <AuthFormField
          label="Password"
          placeholder="Enter your password"
          registration={form.register("password")}
          error={form.formState.errors.password}
          type="password"
        />
        <div className="flex items-center justify-between gap-4">
          <Link to="/forgot-password" className="text-sm text-primary hover:underline">
            Forgot password?
          </Link>
          <Button type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
