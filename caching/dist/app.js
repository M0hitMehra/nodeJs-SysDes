import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
import { errorHandler } from "./utils/errorHandler.js";
import cacheRoutes from "./routes/test_routes.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.get("/health", (_req, res) => {
    console.log("SERVER IS RUNNING");
    res.status(200).json({
        success: true,
        message: "SERVER IS RUNNING",
    });
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/cache", cacheRoutes);
app.use(errorHandler);
export default app;
