import z from "zod";

export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((value) => (value ? parseInt(value) : 1))
    .refine((value) => Number.isInteger(value) && value > 0, {
      message: "page must be an integer > 0",
    }),
  limit: z
    .string()
    .optional()
    .transform((value) => (value ? parseInt(value) : 20))
    .refine((value) => Number.isInteger(value) && value > 0 && value <= 100, {
      message: "'limit' must be between 1 and 20",
    }),
});
