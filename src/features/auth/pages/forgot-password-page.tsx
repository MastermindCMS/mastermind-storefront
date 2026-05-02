import { Link } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthFormField } from "@/features/auth/components/auth-form-field";
import {
  type ForgotPasswordValues,
  forgotPasswordSchema,
} from "@/features/auth/schemas";

export function ForgotPasswordPage() {
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    console.info("Forgot password placeholder", values);
  });

  return (
    <AuthCard
      title="Recover access"
      description="Collect an email here and later trigger the MastermindCMS password recovery flow."
      footer={
        <p className="text-sm text-muted-foreground">
          Remembered your password?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Back to sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        <AuthFormField
          label="Email"
          placeholder="name@company.com"
          registration={form.register("email")}
          error={form.formState.errors.email}
          type="email"
        />
        <Button className="w-full" type="submit">
          Send recovery link
        </Button>
      </form>
    </AuthCard>
  );
}
