import { request } from "../../../shared/api/request";
import {
  ItemIdSchema,
  type ItemId,
} from "../../../shared/api/hackerNews/primitives";
import type { StoryListName } from "../model/schemas";

export const fetchStoryIds = (
  list: StoryListName,
  signal?: AbortSignal,
): Promise<ItemId[]> =>
  request(`/${list}.json`, ItemIdSchema.array(), { signal });
