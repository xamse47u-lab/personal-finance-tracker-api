import express from "express";
import { getCategories } from "../controllers/categoryController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Retrieve available transaction categories
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all available categories
 *     tags: [Categories]
 *     security: []
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 */

router.get("/", getCategories);

export default router;
