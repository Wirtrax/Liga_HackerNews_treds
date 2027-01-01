import { request } from "../../../shared/api/request";
import {
  ItemIdSchema,
  type ItemId,
} from "../../../shared/api/hackerNews/primitives";
import { HackerNewsItemSchema, type HackerNewsItem } from "../model/schemas";

export const fetchItem = async (
  id: ItemId,
  signal?: AbortSignal,
): Promise<HackerNewsItem | null> => {
  const itemId = ItemIdSchema.parse(id);
  return request(`/item/${itemId}.json`, HackerNewsItemSchema.nullable(), {
    signal,
  });
};

export const fetchMaxItem = async (): Promise<ItemId> => {
  return request(`/maxitem.json`, ItemIdSchema);
};
