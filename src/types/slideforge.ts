import { z } from "zod";

export const SlideThemeSchema = z.enum([
  "midnight",
  "minimal",
  "corporate",
  "creative",
]);

export type SlideTheme = z.infer<typeof SlideThemeSchema>;

export const SlideSchema = z.object({
  layout: z.enum(["title", "content", "closing"]),
  title: z.string().min(1).max(120),
  subtitle: z.string().max(200).optional(),
  bullets: z.array(z.string().min(1).max(240)).max(5),
  speakerNotes: z.string().max(1000).optional(),
});

export const PresentationSchema = z.object({
  title: z.string().min(1).max(120),
  subtitle: z.string().max(200),
  slides: z.array(SlideSchema).min(3).max(20),
});

export const GenerateRequestSchema = z.object({
  topic: z.string().trim().min(3).max(200),
  description: z.string().max(1200).default(""),
  audience: z.string().max(120).default("General audience"),
  slideCount: z.number().int().min(3).max(20).default(8),
  theme: SlideThemeSchema.default("midnight"),
});

export const DownloadRequestSchema = z.object({
  presentation: PresentationSchema,
  theme: SlideThemeSchema,
});

export type Slide = z.infer<typeof SlideSchema>;
export type Presentation = z.infer<typeof PresentationSchema>;
export type GenerateRequest = z.infer<typeof GenerateRequestSchema>;