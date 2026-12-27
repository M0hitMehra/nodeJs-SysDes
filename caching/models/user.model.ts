import mongoose, { Schema, Types } from "mongoose";

export interface User {
  _id: Types.ObjectId;
  name: string;
  email: string;
}

const userSchema = new Schema<User>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
  },
);

export const UserModel = mongoose.model<User>("User", userSchema);
