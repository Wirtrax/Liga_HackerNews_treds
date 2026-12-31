import { request } from "../../../shared/api/request";
import {
  UserIdSchema,
  type UserId,
} from "../../../shared/api/hackerNews/primitives";
import { UserSchema, type HNUser } from "../model/schemas";

export const fetchUser = async (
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
