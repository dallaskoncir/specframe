import { z } from "zod";

export const platformSchema = z.enum([
  "web",
  "mobile-web",
  "admin",
  "dashboard",
  "unknown",
]);

export const specRequestInputSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  problemStatement: z
    .string()
    .min(20, "Add more detail so we can ground the spec (min 20 characters)"),
  targetUser: z.string().min(2, "Target user is required"),
  platform: platformSchema,
  constraints: z.array(z.string()).default([]),
});

export const specRequestSchema = specRequestInputSchema.extend({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Platform = z.infer<typeof platformSchema>;
export type SpecRequestInput = z.infer<typeof specRequestInputSchema>;
export type SpecRequest = z.infer<typeof specRequestSchema>;

export const PLATFORM_LABELS: Record<Platform, string> = {
  web: "Web",
  "mobile-web": "Mobile web",
  admin: "Admin panel",
  dashboard: "Dashboard",
  unknown: "Not sure yet",
};

export const SUGGESTED_CONSTRAINTS = [
  "Accessibility (WCAG 2.1 AA)",
  "Mobile-first",
  "Reuse existing components only",
  "Content length limits",
  "Works offline",
  "No new dependencies",
] as const;
