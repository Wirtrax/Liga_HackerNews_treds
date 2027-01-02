import { queryOptions } from "@tanstack/react-query";
import { fetchItem, type HackerNewsItem } from "../../../entities/item";
import { fetchStoryIds, type StoryListName } from "../../../entities/story";

export const getFeedPosts = (list: StoryListName, limit: number) =>
  queryOptions({
    queryKey: ["storyList", list],
    queryFn: async ({ signal }) => {
      const ids = await fetchStoryIds(list, signal);
      const slice = ids.slice(0, limit);
      const items = await Promise.allSettled(
        slice.map((item) => fetchItem(item, signal)),
      );
      return items
        .filter(
          (r): r is PromiseFulfilledResult<HackerNewsItem> =>
            r.status === "fulfilled" && r.value !== null,
        )
        .map((r) => r.value);
    },
  });
