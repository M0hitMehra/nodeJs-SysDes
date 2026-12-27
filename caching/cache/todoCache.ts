import { Todo } from "../controller/todo.controller.js";
import { getUserTodosKey } from "./keys.js";
import cache from "./index.js";
import { getJson, setJson } from "./query.js";

export const saveUserTodos = (userId: string, todos: Todo[]) => {
  const key = getUserTodosKey(userId);
  return setJson(key, { todos }, new Date(Date.now() + 60 * 1000));
};

export const fetchUserTodos = async (userId: string) => {
  const key = getUserTodosKey(userId);
  const json = getJson<Todo[]>(key);
  return json;
};

export const invalidateUserTodoCache = async (userId: string) => {
  const key = getUserTodosKey(userId);
  await cache.del(key);
};
