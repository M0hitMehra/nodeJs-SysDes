import { User } from "../models/user.model.js";
import cache from "./index.js";
import { getUserKey } from "./keys.js";
import { getJson, setJson } from "./query.js";

export const saveUserCache = async (userId: string, userData: any) => {
  const key = getUserKey(userId);
  await setJson(key, { userData }, new Date(Date.now() + 60 * 1000));
};

export const getUserCache = async (userId: string) => {
  const key = getUserKey(userId);
  return (await getJson(key)) as User;
};

export const invalidateUserCache = async (userId: string) => {
  const key = getUserKey(userId);
  await cache.del(key);
};
