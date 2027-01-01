import { z } from "zod";

export const ItemIdSchema = z.number();
export const UserIdSchema = z.string();
export const UnixTimeSchema = z.number();
export const HtmlStringSchema = z.string();

export type ItemId = z.infer<typeof ItemIdSchema>;
export type UserId = z.infer<typeof UserIdSchema>;
export type UnixTime = z.infer<typeof UnixTimeSchema>;
export type HtmlString = z.infer<typeof HtmlStringSchema>;
