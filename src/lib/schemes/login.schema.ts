import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "your email is required" })
    .email("Please enter a valid email"),
  password: z.string().min(6, { message: "your password is required" }),
});

export type LoginFormData = z.infer<typeof loginSchema>;
