import { Link } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthFormField } from "@/features/auth/components/auth-form-field";
import {
  type ResetPasswordValues,
  resetPasswordSchema,
} from "@/features/auth/schemas";

export function ResetPasswordPage() {
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      code: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    console.info("Reset password placeholder", values);
  });

  return (
    <AuthCard
      title="Set new password"
      description="Use this route for the password reset token or code that comes from email."
      footer={
        <p className="text-sm text-muted-foreground">
          Need a new email first?{" "}
          <Link to="/forgot-password" className="font-medium text-primary hover:underline">
            Request recovery
          </Link>
        </p>
      }
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        <AuthFormField
          label="Reset code"
          placeholder="Paste code from email"
          registration={form.register("code")}
          error={form.formState.errors.code}
        />
        <AuthFormField
          label="New password"
          placeholder="Create a new password"
          registration={form.register("password")}
          error={form.formState.errors.password}
          type="password"
        />
        <AuthFormField
          label="Confirm new password"
          placeholder="Repeat your new password"
          registration={form.register("confirmPassword")}
          error={form.formState.errors.confirmPassword}
          type="password"
        />
        <Button className="w-full" type="submit">
          Update password
        </Button>
      </form>
    </AuthCard>
  );
}
