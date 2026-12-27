import mongoose from "mongoose";
import { mongoUri } from "../config.js";

mongoose.connection.on("connected", () => {
  console.log("MongoDB connected");
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected");
});

mongoose.connection.on("error", (err: Error) => {
  console.error("MongoDB connection error:", err);
});

export async function connectDB(): Promise<void> {
  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  await mongoose.connect(mongoUri);
}

process.on("SIGINT", async () => {
  await mongoose.connection.close();
  process.exit(0);
});
