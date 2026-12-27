export enum DynamicKey {
  USER_TODO = "USER_TODOs",
  USER_KEY = "USER_KEY",
}

function getDynamicKey(key: DynamicKey, userId: string) {
  return `${key}:${userId}`;
}

export function getUserTodosKey(userId: string) {
  return getDynamicKey(DynamicKey.USER_TODO, userId);
}

export function getUserKey(userId: string) {
  return getDynamicKey(DynamicKey.USER_KEY, userId);
}
