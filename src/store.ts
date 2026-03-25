import { Router, Request, Response } from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
} from '../store';

const router = Router();

// GET /todos - returns all todos
router.get('/', (req: Request, res: Response) => {
  const todos = getAllTodos();
  res.status(200).json(todos);
});

// GET /todos/:id - returns todo or 404
router.get('/:id', (req: Request, res: Response) => {
  const todo = getTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(todo);
});

// POST /todos - validates title, creates todo
router.post('/', (req: Request, res: Response) => {
  const { title, ...rest } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }
  const todo = createTodo({ title: title.trim(), ...rest });
  res.status(201).json(todo);
});

// PUT /todos/:id - full replacement, validates title
router.put('/:id', (req: Request, res: Response) => {
  const { title, ...rest } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }
  const updated = updateTodo(req.params.id, { title: title.trim(), ...rest });
  if (!updated) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(updated);
});

// PATCH /todos/:id - partial update
router.patch('/:id', (req: Request, res: Response) => {
  const updated = patchTodo(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json(updated);
});

// DELETE /todos/:id - returns 204 or 404
router.delete('/:id', (req: Request, res: Response) => {
  const deleted = deleteTodo(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(204).send();
});

export default router;
