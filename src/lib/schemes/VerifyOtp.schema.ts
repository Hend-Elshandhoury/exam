import z from "zod";

export const VerifyOtpSchema = z.object({
  otp: z.string().length(6, "OTP must be exactly 6 digits"),
});

export type VerifyOtpFormData = z.infer<typeof VerifyOtpSchema>;
