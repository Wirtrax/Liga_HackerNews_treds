import { z } from "zod";

export const StoryListNameSchema = z.enum([
  "topstories",
  "newstories",
  "beststories",
  "askstories",
  "showstories",
  "jobstories",
]);

export type StoryListName = z.infer<typeof StoryListNameSchema>;
