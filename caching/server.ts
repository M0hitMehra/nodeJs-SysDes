import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./db/connect.js";

dotenv.config();

const PORT = process.env.PORT || 8000;

await connectDB();

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING ON PORT ${PORT}`);
});
