import { Request, Response } from "express";
import mongoose from "mongoose";
import { UserModel } from "../models/user.model.js";
import { TodoModel } from "../models/todo.model.js";
import {
  getUserCache,
  invalidateUserCache,
  saveUserCache,
} from "../cache/userCache.js";
import { fetchUserTodos, invalidateUserTodoCache } from "../cache/todoCache.js";

const getParamId = (value: string | string[] | undefined): string =>
  Array.isArray(value) ? (value[0] ?? "") : (value ?? "");

export const getUsers = async (
  _req: Request,
  res: Response,
): Promise<Response> => {
  const users = await UserModel.find().lean();
  return res.status(200).json({
    success: true,
    data: users,
  });
};

export const getUserById = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getParamId(req.params.id);

  const userCache = await getUserCache(id);

  if (userCache) {
    console.log("Cache hit for user:", id);
    return res.status(200).json({
      success: true,
      data: userCache,
    });
  }

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID",
    });
  }

  const user = await UserModel.findById(id).lean();

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  // const todos = await TodoModel.find({ userId: id }).lean();

  await saveUserCache(id, user);

  return res.status(200).json({
    success: true,
    data: { ...user },
  });
};

export const getUserTodos = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getParamId(req.params.id);

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID",
    });
  }

  const userExists = await UserModel.exists({ _id: id });

  if (!userExists) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const cahceTodos = await fetchUserTodos(id);

  if (cahceTodos) {
    console.log("Cache hit for todos of user:", id);
    return res.status(200).json({
      success: true,
      data: cahceTodos,
    });
  }

  const todos = await TodoModel.find({ userId: id }).lean();

  return res.status(200).json({
    success: true,
    data: todos,
  });
};

export const createUser = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const { name, email } = req.body ?? {};

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  if (typeof email !== "string" || email.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await UserModel.exists({ email: normalizedEmail });

  if (existing) {
    return res.status(409).json({
      success: false,
      message: "Email already exists",
    });
  }

  const user = await UserModel.create({
    name: name.trim(),
    email: normalizedEmail,
  });

  await invalidateUserCache(user._id.toString());

  return res.status(201).json({
    success: true,
    data: user,
  });
};

export const updateUser = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getParamId(req.params.id);

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID",
    });
  }

  const user = await UserModel.findById(id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const { name, email } = req.body ?? {};

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Name must be a non-empty string",
      });
    }
    user.name = name.trim();
  }

  if (email !== undefined) {
    if (typeof email !== "string" || email.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Email must be a non-empty string",
      });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const duplicate = await UserModel.exists({
      _id: { $ne: id },
      email: normalizedEmail,
    });
    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }
    user.email = normalizedEmail;
  }

  await user.save();

  await invalidateUserCache(user._id.toString());

  return res.status(200).json({
    success: true,
    data: user,
  });
};

export const deleteUser = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const id = getParamId(req.params.id);

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID",
    });
  }

  const deleted = await UserModel.findByIdAndDelete(id).lean();

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  // Also remove todos belonging to the deleted user
  await TodoModel.deleteMany({ userId: id });
  await invalidateUserCache(id);
  await invalidateUserTodoCache(id);

  return res.status(200).json({
    success: true,
    data: deleted,
  });
};
