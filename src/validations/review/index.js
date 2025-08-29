import { z } from "zod";

export const schema = z.object({
  name: z.string(),
  email: z.string(),
  rating: z.number(),
  text: z.string().min(1, { message: "Review is Required" }),
});
