import { Router } from "express";
import prisma from "../db.js";
import { authMiddleware } from "../middlewere/auth.js";

const router = Router();

router.use(authMiddleware);

// CREATE TASK
router.post("/", async (req, res) => {
  try {
    const { title } = req.body ?? {};
    const userId = res.locals.userId;

    if (typeof title !== "string" || !title.trim()) {
      res.status(400).json({
        message: "Title is required",
      });
      return;
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        userId,
      },
    });

    res.status(201).json({ task });
  } catch (error) {
    res.status(500).json({ message: "Failed to create task" });
  }
});

// GET ALL TASKS
router.get("/", async (req, res) => {
  try {
    const userId = res.locals.userId;

    const tasks = await prisma.task.findMany({
      where: {
        userId,
      },
    });

    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);
    const { title, completed } = req.body ?? {};

    if (
      !Number.isInteger(id) ||
      id <= 0 ||
      typeof title !== "string" ||
      !title.trim() ||
      typeof completed !== "boolean"
    ) {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    const task = await prisma.task.updateMany({
      where: {
        id,
        userId,
      },
      data: {
        title: title.trim(),
        completed,
      },
    });

    if (task.count === 0) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json({ message: "Task updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update task" });
  }
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid ID" });
      return;
    }

    const task = await prisma.task.deleteMany({
      where: {
        id,
        userId,
      },
    });

    if (task.count === 0) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task" });
  } 
});

export default router;
