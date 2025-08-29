import { z } from "zod";

const ACCEPTED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/jpg",
  "image/webp",
  "image/svg",
  "application/pdf",
  "application/emb",
  "application/dst",
  "image/bmp",
  "application/eps",
  "application/cdr",
  "application/vnd.pes",
  "application/octet-stream",
];

export const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  number: z.string().optional(),
  message: z.string().nonempty("Message is required"),
  images: z
    .any()
    .optional()
    .refine((files) => !files || files.length <= 3, {
      message: "You can upload a maximum of 3 files",
    })
    .refine(
      (files) =>
        !files ||
        files.every((file) => ACCEPTED_FILE_TYPES.includes(file.type)),
      { message: "One or more files have an unsupported format" }
    ),
});
