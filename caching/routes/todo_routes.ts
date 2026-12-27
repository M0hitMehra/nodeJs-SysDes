import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  getTodoById,
  getTodos,
  updateTodo,
} from "../controller/todo.controller.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Todo:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c1e
 *         userId:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c0d
 *         title:
 *           type: string
 *           example: Buy milk
 *         completed:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /todos:
 *   get:
 *     summary: Get all todos (or filter by userId with Redis caching)
 *     tags: [Todos]
 *     parameters:
 *       - in: query
 *         name: userId
 *         required: false
 *         schema:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c0d
 *         description: Filter todos by owner user ObjectId (uses Redis cache when provided)
 *     responses:
 *       200:
 *         description: List of todos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Todo'
 *       400:
 *         description: userId must be a valid ObjectId
 */
router.get("/", getTodos);

/**
 * @swagger
 * /todos/{id}:
 *   get:
 *     summary: Get a todo by ID
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c1e
 *         description: Todo ObjectId
 *     responses:
 *       200:
 *         description: Todo found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Invalid todo ID
 *       404:
 *         description: Todo not found
 */
router.get("/:id", getTodoById);

/**
 * @swagger
 * /todos:
 *   post:
 *     summary: Create a new todo (invalidates the user's todo cache)
 *     tags: [Todos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - title
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 676f1a2b3c4d5e6f7a8b9c0d
 *               title:
 *                 type: string
 *                 example: Buy milk
 *               completed:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Todo created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Valid userId and title are required
 *       404:
 *         description: User not found
 */
router.post("/", createTodo);

/**
 * @swagger
 * /todos/{id}:
 *   put:
 *     summary: Update a todo (requires owner userId; invalidates cache)
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c1e
 *         description: Todo ObjectId
 *       - in: query
 *         name: userId
 *         required: false
 *         schema:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c0d
 *         description: Owner user ObjectId (can be sent in body or query)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 676f1a2b3c4d5e6f7a8b9c0d
 *               title:
 *                 type: string
 *                 example: Buy oat milk
 *               completed:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Todo updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Valid userId is required or title is invalid
 *       403:
 *         description: Not allowed to update another user's todo
 *       404:
 *         description: Todo not found
 */
router.put("/:id", updateTodo);

/**
 * @swagger
 * /todos/{id}:
 *   delete:
 *     summary: Delete a todo (requires owner userId; invalidates cache)
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c1e
 *         description: Todo ObjectId
 *       - in: query
 *         name: userId
 *         required: false
 *         schema:
 *           type: string
 *           example: 676f1a2b3c4d5e6f7a8b9c0d
 *         description: Owner user ObjectId (can be sent in query or request body)
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 676f1a2b3c4d5e6f7a8b9c0d
 *     responses:
 *       200:
 *         description: Todo deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Valid userId is required
 *       403:
 *         description: Not allowed to delete another user's todo
 *       404:
 *         description: Todo not found
 */
router.delete("/:id", deleteTodo);

export default router;
