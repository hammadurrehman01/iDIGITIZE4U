import { z } from "zod";

export const schema = z
  .object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z
      .string()
      .min(8, { message: "The password field must be at least 8 characters." }),
    password_confirmation: z.string().min(8, {
      message: "The confirm password field must be at least 8 characters.",
    }),
  })
  .superRefine(({ password_confirmation, password }, ctx) => {
    if (password_confirmation !== password) {
      ctx.addIssue({
        code: "custom",
        message: "The password field confirmation does not match.",
        path: ["passwords_match"],
      });
    }
  });
