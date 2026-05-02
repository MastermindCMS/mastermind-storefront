import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email."),
  password: z.string().min(6, "Password must contain at least 6 characters."),
});

export const registerSchema = z
  .object({
    firstName: z.string().min(2, "Enter your first name."),
    lastName: z.string().min(2, "Enter your last name."),
    email: z.string().email("Enter a valid email."),
    password: z.string().min(5, "Use at least 5 characters."),
    confirmPassword: z.string().min(5, "Repeat your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email."),
});

export const resetPasswordSchema = z
  .object({
    code: z.string().min(6, "Enter the reset code."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(8, "Repeat your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
