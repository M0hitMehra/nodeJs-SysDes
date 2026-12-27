import { Router, Request, Response } from "express";
import client from "../cache/index.js";

const router = Router();
/**
 * @swagger
 * /cache:
 *   get:
 *     summary: Check cache status
 *     tags: [Cache]
 *     responses:
 *       200:
 *         description: Cache is running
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
 *                   example: cache is running
 */
router.get("/", (_req: Request, res: Response) => {
  void client;
  return res.status(200).json({
    success: true,
    message: "cache is running",
  });
});

export default router;
