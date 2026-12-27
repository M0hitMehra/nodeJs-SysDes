import { Router } from "express";
import client from "../cacheController/cache.js";
const router = Router();
/**
 * @swagger
 * /cache:
 *   get:
 *     summary: Get cache
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 */
router.get("/", (_req, res) => {
    // NOTE: `client` is a Redis client object, not a function, so calling `client()` fails in TS/runtime.
    // Use methods on `client`, e.g. `client.isOpen`, `await client.get("key")`, etc.
    void client;
    return res.status(200).json({
        success: true,
        message: "cache is running",
    });
});
export default router;
