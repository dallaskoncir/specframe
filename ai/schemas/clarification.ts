import { z } from "zod";

export const clarificationQuestionSchema = z.object({
  id: z.string(),
  specRequestId: z.string(),
  question: z.string().min(5),
  reason: z.string().min(5),
  order: z.number().int().nonnegative(),
});

export const clarificationAnswerSchema = z.object({
  id: z.string(),
  clarificationQuestionId: z.string(),
  answer: z.string().min(1),
});

export type ClarificationQuestion = z.infer<typeof clarificationQuestionSchema>;
export type ClarificationAnswer = z.infer<typeof clarificationAnswerSchema>;
