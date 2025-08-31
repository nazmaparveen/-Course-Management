// src/schema/course-schema.ts
import { z } from "zod";

// ✅ Course schema
export const courseSchema = z.object({
  course_id: z.number().optional(), // auto-generated
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  instructor: z.string().min(1, "Instructor is required"),
  duration: z.string().min(1, "Duration is required"),
});

export type Course = z.infer<typeof courseSchema>;

// ✅ Recommendations input schema
export const recommendationsSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  skillLevel: z.enum(["beginner", "intermediate", "advanced"]),
});

export type RecommendationInput = z.infer<typeof recommendationsSchema>;
