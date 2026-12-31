import { queryOptions } from "@tanstack/react-query";
import type { UserId } from "../../../shared/api/hackerNews/primitives";
import { fetchUser } from "./client";

export const getUser = (id: UserId) =>
  queryOptions({
    queryKey: ["user", id],
    queryFn: ({ signal }) => fetchUser(id, signal),
  });
