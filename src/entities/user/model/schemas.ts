import { z } from "zod";
import {
  HtmlStringSchema,
  ItemIdSchema,
  UnixTimeSchema,
  UserIdSchema,
} from "../../../shared/api/hackerNews/primitives";

export const UserSchema = z.object({
  id: UserIdSchema,
  created: UnixTimeSchema,
  karma: z.number(),
  about: HtmlStringSchema.optional(),
  submitted: z.array(ItemIdSchema).optional(),
});

export type HNUser = z.infer<typeof UserSchema>;
