import * as z from "zod";

export const addressSchema = z.object({
  name: z.string().min(2, "Name is required (e.g. Home, Work)"),
  city: z.string().min(2, "City is required"),
  details: z.string().min(5, "Enter your full street address"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian number"),
});

export type addressSchemaType = z.infer<typeof addressSchema>;