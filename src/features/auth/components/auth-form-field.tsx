import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthFormFieldProps {
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  type?: string;
}

export function AuthFormField({
  label,
  placeholder,
  registration,
  error,
  type = "text",
}: AuthFormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={registration.name}>{label}</Label>
      <Input id={registration.name} type={type} placeholder={placeholder} {...registration} />
      {error ? <p className="text-sm text-destructive">{error.message}</p> : null}
    </div>
  );
}
