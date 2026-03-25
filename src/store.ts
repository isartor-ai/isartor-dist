import express, { Request, Response } from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
} from '../store';
import { Todo } from '../types';

const router = express.Router();

// GET /todos - List all todos
router.get('/', (req: Request, res: Response) => {
  const todos = getAllTodos();
  res.status(200).json(todos);
});

// GET /todos/:id - Get todo by id
router.get('/:id', (req: Request, res: Response) => {
  const todo = getTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(todo);
});

// POST /todos - Create todo
router.post('/', express.json(), (req: Request, res: Response) => {
  const { title, completed = false } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  const todo = createTodo({ title: title.trim(), completed: !!completed });
  res.status(201).json(todo);
});

// PUT /todos/:id - Full update
router.put('/:id', express.json(), (req: Request, res: Response) => {
  const { title, completed } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }

  const updated = updateTodo(req.params.id, { title: title.trim(), completed: !!completed });
  if (!updated) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(updated);
});

// PATCH /todos/:id - Partial update
router.patch('/:id', express.json(), (req: Request, res: Response) => {
  const patchFields: Partial<Todo> = {};
  if ('title' in req.body) {
    if (typeof req.body.title !== 'string' || req.body.title.trim() === '') {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }
    patchFields.title = req.body.title.trim();
  }
  if ('completed' in req.body) {
    patchFields.completed = !!req.body.completed;
  }
  const updated = patchTodo(req.params.id, patchFields);
  if (!updated) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(updated);
});

// DELETE /todos/:id - Delete todo
router.delete('/:id', (req: Request, res: Response) => {
  const removed = deleteTodo(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(204).send();
});

export default router;
