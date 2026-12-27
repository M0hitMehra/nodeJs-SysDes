import { Request, Response } from "express";
import mongoose from "mongoose";
import { Todo, TodoModel } from "../models/todo.model.js";
import { UserModel } from "../models/user.model.js";
import {
  fetchUserTodos,
  invalidateUserTodoCache,
  saveUserTodos,
} from "../cache/todoCache.js";

export type { Todo };

const getSingleString = (value: unknown): string => {
  if (Array.isArray(value)) return typeof value[0] === "string" ? value[0] : "";
  return typeof value === "string" ? value : "";
};

export const getTodos = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const userIdParam = req.query.userId;

  // Handle case: no userId provided → return all todos
  if (userIdParam === undefined) {
    const todos = await TodoModel.find().lean();
    return res.status(200).json({
      success: true,
      data: todos,
    });
  }

  const userId = getSingleString(userIdParam);
  if (!mongoose.isValidObjectId(userId)) {
    return res.status(400).json({
      success: false,
      message: "userId must be a valid ObjectId",
    });
  }

  // Try cache first
  const cachedTodos = await fetchUserTodos(userId);
  if (cachedTodos) {
    return res.status(200).json({
      success: true,
      data: cachedTodos,
    });
  }

  // Cache miss → read DB, save to cache
  const userTodos = await TodoModel.find({ userId }).lean();

  await saveUserTodos(userId, userTodos);

  return res.status(200).json({
    success: true,
    data: userTodos,
  });
};

export const getTodoById = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getSingleString(req.params.id);

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo ID",
    });
  }

  const todo = await TodoModel.findById(id).lean();

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: todo,
  });
};

export const createTodo = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const { userId, title, completed } = req.body ?? {};
  const userIdStr = getSingleString(userId);

  if (!mongoose.isValidObjectId(userIdStr)) {
    return res.status(400).json({
      success: false,
      message: "Valid userId is required",
    });
  }

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const userExists = await UserModel.exists({ _id: userIdStr });

  if (!userExists) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const todo = await TodoModel.create({
    userId: userIdStr,
    title: title.trim(),
    completed: Boolean(completed),
  });

  await invalidateUserTodoCache(userIdStr);

  return res.status(201).json({
    success: true,
    data: todo,
  });
};

export const updateTodo = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getSingleString(req.params.id);
  const { userId, title, completed } = req.body ?? {};
  const userIdStr = getSingleString(userId ?? req.query.userId);

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo ID",
    });
  }

  if (!mongoose.isValidObjectId(userIdStr)) {
    return res.status(400).json({
      success: false,
      message: "Valid userId is required",
    });
  }

  const todo = await TodoModel.findById(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  if (String(todo.userId) !== userIdStr) {
    return res.status(403).json({
      success: false,
      message: "You are not allowed to update another user's todo",
    });
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title must be a non-empty string",
      });
    }
    todo.title = title.trim();
  }

  if (completed !== undefined) {
    todo.completed = Boolean(completed);
  }

  await todo.save();
  await invalidateUserTodoCache(userIdStr);

  return res.status(200).json({
    success: true,
    data: todo,
  });
};

export const deleteTodo = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getSingleString(req.params.id);
  const userIdStr = getSingleString(req.body?.userId ?? req.query.userId);

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo ID",
    });
  }

  if (!mongoose.isValidObjectId(userIdStr)) {
    return res.status(400).json({
      success: false,
      message: "Valid userId is required",
    });
  }

  const todo = await TodoModel.findById(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  if (String(todo.userId) !== userIdStr) {
    return res.status(403).json({
      success: false,
      message: "You are not allowed to delete another user's todo",
    });
  }

  await todo.deleteOne();
  await invalidateUserTodoCache(userIdStr);

  return res.status(200).json({
    success: true,
    data: todo,
  });
};
