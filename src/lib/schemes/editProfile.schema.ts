// src/lib/schemes/EditProfile.schema.ts
import { z } from "zod";

export const editProfileSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be at most 50 characters")
    .optional(), // حقل اختياري

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be at most 50 characters")
    .optional(),

  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers and underscores")
    .optional(),

  email: z
    .string()
    .email("Invalid email address")
    .optional(),

  phone: z
    .string()
    .regex(/^0\d{9,10}$/, "Phone must be a valid Egyptian number starting with 0")
    .optional(),
});

// TypeScript type for the form
export type EditProfileFormData = z.infer<typeof editProfileSchema>;
