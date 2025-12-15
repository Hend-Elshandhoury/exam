// src/lib/schemes/AddQuestion.schema.ts
import { z } from "zod";

export const addQuestionSchema = z.object({
  question: z.string().min(3),
  A1: z.string().min(1),
  A2: z.string().min(1),
  A3: z.string().min(1),
  A4: z.string().min(1),
  correct: z.enum(["A1","A2","A3","A4"]),
  subject: z.string().min(1),
  exam: z.string().min(1),
});

export type AddQuestionData = z.infer<typeof addQuestionSchema>;
