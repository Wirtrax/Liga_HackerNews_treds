import { queryOptions } from "@tanstack/react-query";
import type { ItemId } from "../../../shared/api/hackerNews/primitives";
import { fetchItem, fetchMaxItem } from "./client";

export const getItem = (id: ItemId) =>
  queryOptions({
    queryKey: ["item", id],
    queryFn: ({ signal }) => fetchItem(id, signal),
  });

export const getMaxItem = () =>
  queryOptions({
    queryKey: ["maxItem"],
    queryFn: () => fetchMaxItem(),
  });
