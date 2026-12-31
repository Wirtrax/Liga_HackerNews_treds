import { request } from "./request";
import {
  HackerNewsItemSchema,
  UserSchema,
  type ItemId,
  type UserId,
  UserIdSchema,
  type HNUser,
  ItemIdSchema,
  type HackerNewsItem,
} from "./schemas";

export const getUser = async (
  id: UserId,
  signal?: AbortSignal,
): Promise<HNUser | null> => {
  const userId = UserIdSchema.parse(id);
  return request(
    `/user/${encodeURIComponent(userId)}.json`,
    UserSchema.nullable(),
    { signal },
  );
};

export const getItem = async (
  id: ItemId,
  signal?: AbortSignal,
): Promise<HackerNewsItem | null> => {
  const itemId = ItemIdSchema.parse(id);
  return request(`/item/${itemId}.json`, HackerNewsItemSchema.nullable(), {
    signal,
  });
};

export const getMaxItem = async (): Promise<ItemId> => {
  return request(`/maxitem.json`, ItemIdSchema);
};

export const getTopStories = async (): Promise<ItemId[]> => {
  return request(`/topstories.json`, ItemIdSchema.array());
};

export const getNewStories = async (): Promise<ItemId[]> => {
  return request(`/newstories.json`, ItemIdSchema.array());
};

export const getBestStories = async (): Promise<ItemId[]> => {
  return request(`/beststories.json`, ItemIdSchema.array());
};

export const getAskStories = async (): Promise<ItemId[]> => {
  return request(`/askstories.json`, ItemIdSchema.array());
};

export const getShowStories = async (): Promise<ItemId[]> => {
  return request(`/showstories.json`, ItemIdSchema.array());
};

export const getJobStories = async (): Promise<ItemId[]> => {
  return request(`/jobstories.json`, ItemIdSchema.array());
};
