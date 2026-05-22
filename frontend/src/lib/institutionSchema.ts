import { z } from "zod";

export const institutionSchema = z.object({
  institution_name: z.string().min(2, "Institution name must be at least 2 characters"),
  website: z.string().url("Must be a valid URL").startsWith("https://", "Website must use HTTPS"),
  official_email: z.string().email("Must be a valid email"),
  wallet_address: z
    .string()
    .min(10, "Wallet address seems too short")
    .regex(/^0x[a-fA-F0-9]{40}$/, "Must be a valid 0x-prefixed wallet address"),
  institution_type: z.string().min(1, "Select an institution type"),
});

export type InstitutionFormData = z.infer<typeof institutionSchema>;
