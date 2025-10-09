import { z } from "zod";

export const ageGroupSchema = z.enum(["2-4", "4-6", "6-8"]);
export type AgeGroup = z.infer<typeof ageGroupSchema>;

export const topicSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  color: z.string(),
});
export type Topic = z.infer<typeof topicSchema>;

export const mascotSchema = z.enum(["🦁", "🐻", "🦊", "🐼"]);
export type Mascot = z.infer<typeof mascotSchema>;

export const childProfileSchema = z.object({
  name: z.string().min(1),
  ageGroup: ageGroupSchema,
  mascot: mascotSchema,
});
export type ChildProfile = z.infer<typeof childProfileSchema>;

export const cueCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  imageUrl: z.string(),
  topicId: z.string(),
  ageGroup: ageGroupSchema,
});
export type CueCard = z.infer<typeof cueCardSchema>;

export const quizSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()),
  correctAnswer: z.number(),
  imageUrl: z.string().optional(),
  topicId: z.string(),
  ageGroup: ageGroupSchema,
});
export type Quiz = z.infer<typeof quizSchema>;

export const storySchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  imageUrl: z.string(),
  topicId: z.string(),
  ageGroup: ageGroupSchema,
});
export type Story = z.infer<typeof storySchema>;

export const gameSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.enum(["matching", "drag-drop", "clicking"]),
  items: z.array(z.object({
    id: z.string(),
    content: z.string(),
    imageUrl: z.string().optional(),
    matchId: z.string().optional(),
  })),
  topicId: z.string(),
  ageGroup: ageGroupSchema,
});
export type Game = z.infer<typeof gameSchema>;
