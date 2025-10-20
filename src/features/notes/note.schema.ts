import { z } from "zod";

export const noteFromTextSchema = z.object({
  patientId: z.number().int().positive(),
  sourceType: z.literal("TEXT"),
  content: z.string().min(1, "'content' cannot be empty"),
  summarize: z.boolean(),
});
