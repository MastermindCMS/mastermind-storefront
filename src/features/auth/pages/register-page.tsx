import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useRegisterMutation } from "@/features/auth/auth-service";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthFormField } from "@/features/auth/components/auth-form-field";
import { type RegisterValues, registerSchema } from "@/features/auth/schemas";

export function RegisterPage() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const registerMutation = useRegisterMutation();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      await registerMutation.mutateAsync({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
      });

      form.reset();
      setSubmitSuccess(
        "Registration request was sent successfully. The next step is wiring the post-registration flow.",
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Registration failed. Please try again.";

      if (errorMessage === "This email is already registered.") {
        form.setError("email", {
          type: "server",
          message: errorMessage,
        });
      } else {
        setSubmitError(errorMessage);
      }
    }
  });

  return (
    <AuthCard
      title="Create account"
      description="This screen collects the registration payload that you will later send to MastermindCMS."
      footer={
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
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
        {submitSuccess ? (
          <div className="rounded-md border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-foreground">
            {submitSuccess}
          </div>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <AuthFormField
            label="First name"
            placeholder="Ada"
            registration={form.register("firstName")}
            error={form.formState.errors.firstName}
          />
          <AuthFormField
            label="Last name"
            placeholder="Lovelace"
            registration={form.register("lastName")}
            error={form.formState.errors.lastName}
          />
        </div>
        <AuthFormField
          label="Email"
          placeholder="name@company.com"
          registration={form.register("email")}
          error={form.formState.errors.email}
          type="email"
        />
        <AuthFormField
          label="Password"
          placeholder="Create a strong password"
          registration={form.register("password")}
          error={form.formState.errors.password}
          type="password"
        />
        <AuthFormField
          label="Confirm password"
          placeholder="Repeat password"
          registration={form.register("confirmPassword")}
          error={form.formState.errors.confirmPassword}
          type="password"
        />
        <Button
          className="w-full"
          type="submit"
          size="lg"
          disabled={registerMutation.isPending}
        >
          {registerMutation.isPending ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
