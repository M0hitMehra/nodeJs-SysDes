import express, { Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
import { errorHandler } from "./utils/errorHandler.js";
import cacheRoutes from "./routes/test_routes.js";
import todoRoutes from "./routes/todo_routes.js";
import userRoutes from "./routes/user_routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded());

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Server is running
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: SERVER IS RUNNING
 */
app.get("/health", (_req: Request, res: Response) => {
  console.log("SERVER IS RUNNING");
  res.status(200).json({
    success: true,
    message: "SERVER IS RUNNING",
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/cache", cacheRoutes);
app.use("/todos", todoRoutes);
app.use("/users", userRoutes);

app.use(errorHandler);

export default app;
