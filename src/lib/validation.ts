import { z } from "zod";
import { TIME_SLOTS } from "@/types";
import { isValidFutureOrTodayISTDate } from "@/lib/utils";

export const SERVICE_SLUGS = [
  "web-app-development",
  "business-automation",
  "ai-agent-workflows",
  "cloud-custom-software",
  "autonomous-infrastructure",
] as const;

export const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .max(254, "Email address is too long.")
    .email("Please enter a valid email address."),
  company: z
    .string()
    .trim()
    .max(120, "Company or organization name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .refine(
      (val) => !val || /^[+\d\s().-]{6,30}$/.test(val),
      "Please enter a valid phone number or leave this field blank."
    )
    .optional()
    .or(z.literal("")),
  service: z.enum(SERVICE_SLUGS, {
    message: "Please select one of our five core services.",
  }),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Please select a preferred appointment date.")
    .refine(
      (val) => isValidFutureOrTodayISTDate(val),
      "Preferred appointment date must be today or a future date (Asia/Kolkata)."
    ),
  preferredTime: z.enum(TIME_SLOTS, {
    message: "Please select a preferred time window.",
  }),
  requirements: z
    .string()
    .trim()
    .min(
      10,
      "Please share at least 10 characters describing your project requirements."
    )
    .max(3000, "Project requirements must be 3,000 characters or fewer."),
  website: z.string().max(200).optional().or(z.literal("")),
});

export type ConsultationSchemaInput = z.infer<typeof consultationSchema>;
