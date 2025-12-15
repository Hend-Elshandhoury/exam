// lib/schemes/changePassword.schema.ts
import { z } from "zod";

export const changePasswordSchema = z
  .object({
    oldPassword: z
      .string()
      .min(6, "Old password must be at least 6 characters")
      .max(50, "Old password must be less than 50 characters"),
    password: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .max(50, "New password must be less than 50 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
      ),
    rePassword: z.string().min(8).max(50),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type ChangePasswordData = z.infer<typeof changePasswordSchema>;
