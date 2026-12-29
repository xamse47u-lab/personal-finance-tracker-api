import { z } from "zod";

export const transactionValidationSchema = z.object({
  title: z.string().min(1, "Title is required"),

  amount: z.number().refine((value) => value !== 0, {
    message: "Amount cannot be zero",
  }),

  type: z.enum(["income", "expense"]),

  category: z.string().min(1, "Category is required"),

  date: z.iso.date(),
});
