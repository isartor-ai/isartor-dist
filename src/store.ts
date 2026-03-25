// src/routes/todos.ts

import { Router, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
} from "../store";
import { Todo } from "../types";

const router = Router();

// GET /todos - return all todos
router.get("/", (req: Request, res: Response) => {
  const todos = getAllTodos();
  res.status(200).json(todos);
});

// GET /todos/:id - return one todo or 404
router.get("/:id", (req: Request, res: Response) => {
  const todo = getTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: "Not found" });
  }
  res.status(200).json(todo);
});

// POST /todos - create new todo, validate title
router.post("/", (req: Request, res: Response) => {
  const { title, completed = false } = req.body;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }
  const newTodo: Todo = {
    id: uuidv4(),
    title: title.trim(),
    completed: !!completed,
  };
  createTodo(newTodo);
  res.status(201).json(newTodo);
});

// PUT /todos/:id - full replacement, validate title
router.put("/:id", (req: Request, res: Response) => {
  const { title, completed } = req.body;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }
  // completed is required for full replacement
  if (typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be boolean" });
  }

  const existing = getTodoById(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: "Not found" });
  }

  const updated: Todo = {
    id: req.params.id,
    title: title.trim(),
    completed,
  };
  updateTodo(req.params.id, updated);
  res.status(200).json(updated);
});

// PATCH /todos/:id - partial update
router.patch("/:id", (req: Request, res: Response) => {
  const partial: Partial<Todo> = {};
  if ("title" in req.body) {
    if (typeof req.body.title !== "string" || !req.body.title.trim()) {
      return res.status(400).json({ error: "title must be a non-empty string" });
    }
    partial.title = req.body.title.trim();
  }
  if ("completed" in req.body) {
    if (typeof req.body.completed !== "boolean") {
      return res.status(400).json({ error: "completed must be boolean" });
    }
    partial.completed = req.body.completed;
  }

  const updated = patchTodo(req.params.id, partial);
  if (!updated) {
    return res.status(404).json({ error: "Not found" });
  }
  res.status(200).json(updated);
});

// DELETE /todos/:id
router.delete("/:id", (req: Request, res: Response) => {
  const wasDeleted = deleteTodo(req.params.id);
  if (!wasDeleted) {
    return res.status(404).json({ error: "Not found" });
  }
  res.status(204).send();
});

export default router;
