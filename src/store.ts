// src/routes/todos.ts

import { Router, Request, Response } from 'express';
import * as store from '../store';

const router = Router();

// GET /todos - return all todos
router.get('/', (req: Request, res: Response) => {
  const todos = store.getAllTodos();
  res.status(200).json(todos);
});

// GET /todos/:id - return todo or 404
router.get('/:id', (req: Request, res: Response) => {
  const todo = store.getTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(todo);
});

// POST /todos - create todo, validate title
router.post('/', (req: Request, res: Response) => {
  const { title, ...rest } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  const todo = store.createTodo({ title: title.trim(), ...rest });
  res.status(201).json(todo);
});

// PUT /todos/:id - full replacement, validate title
router.put('/:id', (req: Request, res: Response) => {
  const { title, ...rest } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  const updated = store.replaceTodo(req.params.id, { title: title.trim(), ...rest });
  if (!updated) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(updated);
});

// PATCH /todos/:id - partial update
router.patch('/:id', (req: Request, res: Response) => {
  const { title } = req.body;
  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  const updated = store.updateTodo(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(updated);
});

// DELETE /todos/:id - delete todo
router.delete('/:id', (req: Request, res: Response) => {
  const deleted = store.deleteTodo(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(204).send();
});

export default router;
