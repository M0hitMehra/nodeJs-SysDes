import mongoose, { Schema, Types } from "mongoose";

export interface Todo {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  title: string;
  completed: boolean;
}

const todoSchema = new Schema<Todo>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const TodoModel = mongoose.model<Todo>("Todo", todoSchema);
