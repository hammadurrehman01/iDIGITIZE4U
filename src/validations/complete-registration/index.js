import { z } from "zod";

export const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  mobile_no: z
    .string()
    .min(8, { message: "Phone Number must be minimum of 8 digits" })
    .max(17, { message: "Phone Number is too long" }),
  company_name: z.string().optional(),
});
