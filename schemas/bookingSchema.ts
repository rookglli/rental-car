import { z } from "zod";

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .regex(/^\p{L}[\p{L}\p{M} .’'ʼ-]*$/u, "Please enter your name."),

  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Please enter your email." })),

  comment: z.string().trim().min(1, "Comment is required"),
});
