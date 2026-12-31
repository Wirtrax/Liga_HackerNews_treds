import { z } from "zod";
import {
  HtmlStringSchema,
  ItemIdSchema,
  UnixTimeSchema,
  UserIdSchema,
} from "../../../shared/api/hackerNews/primitives";

export const ItemTypeSchema = z.enum([
  "story",
  "comment",
  "job",
  "poll",
  "pollopt",
]);

export const BaseItemSchema = z.object({
  id: ItemIdSchema,
  deleted: z.boolean().optional(),
  dead: z.boolean().optional(),
  by: UserIdSchema.optional(),
  time: UnixTimeSchema.optional(),
  kids: z.array(ItemIdSchema).optional(),
});

export const StoryItemSchema = BaseItemSchema.extend({
  type: z.literal("story"),
  title: HtmlStringSchema.optional(),
  url: z.string().optional(),
  text: HtmlStringSchema.optional(),
  score: z.number().optional(),
  descendants: z.number().optional(),
});

export const CommentItemSchema = BaseItemSchema.extend({
  type: z.literal("comment"),
  text: HtmlStringSchema.optional(),
  parent: ItemIdSchema.optional(),
});

export const JobItemSchema = BaseItemSchema.extend({
  type: z.literal("job"),
  title: HtmlStringSchema.optional(),
  url: z.string().optional(),
  text: HtmlStringSchema.optional(),
  score: z.number().optional(),
});

export const PollItemSchema = BaseItemSchema.extend({
  type: z.literal("poll"),
  title: HtmlStringSchema.optional(),
  text: HtmlStringSchema.optional(),
  score: z.number().optional(),
  descendants: z.number().optional(),
  parts: z.array(ItemIdSchema).optional(),
});

export const PollOptionItemSchema = BaseItemSchema.extend({
  type: z.literal("pollopt"),
  text: HtmlStringSchema.optional(),
  score: z.number().optional(),
  poll: ItemIdSchema.optional(),
});

export const HackerNewsItemSchema = z.discriminatedUnion("type", [
  StoryItemSchema,
  CommentItemSchema,
  JobItemSchema,
  PollItemSchema,
  PollOptionItemSchema,
]);

export const UpdatesItemsAndProfilesSchema = z.object({
  profiles: z.array(UserIdSchema),
  items: z.array(ItemIdSchema),
});

export type ItemType = z.infer<typeof ItemTypeSchema>;
export type BaseItem = z.infer<typeof BaseItemSchema>;
export type StoryItem = z.infer<typeof StoryItemSchema>;
export type CommentItem = z.infer<typeof CommentItemSchema>;
export type JobItem = z.infer<typeof JobItemSchema>;
export type PollItem = z.infer<typeof PollItemSchema>;
export type PollOptionItem = z.infer<typeof PollOptionItemSchema>;
export type HackerNewsItem = z.infer<typeof HackerNewsItemSchema>;
export type UpdatesItemsAndProfiles = z.infer<
  typeof UpdatesItemsAndProfilesSchema
>;
