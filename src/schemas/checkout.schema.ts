import { z } from "zod";

export const checkoutSchema = z.object({
  details: z.string().nonempty("Details is required"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^(\+20|0)?1[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
  city: z.string().nonempty("City is required"),
});

export type checkoutSchemaType = z.infer<typeof checkoutSchema >;
