import { z } from "zod";

export const schema = z
  .object({
    name: z.string().min(1, { message: "Name is required" }),
    email: z.string().min(1, { message: "Email is required" }).email({ message: "Invalid email address" }),
    mobile_no: z
      .string()
      .min(8, { message: "Phone Number must be minimum of 8 digits" })
      .max(17, { message: "Phone Number is too long" }),
    company_name: z.string().optional(),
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
