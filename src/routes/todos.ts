import { Router, Request, Response, NextFunction } from 'express';
import { todoService } from '../services/todoService';
import { Todo } from '../types/todo';

const router = Router();

/**
 * PATCH /todos/:id
 * Update a todo's title and/or completion status.
 */
router.patch('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const { title, completed } = req.body as Partial<Pick<Todo, 'title' | 'completed'>>;

    // Validate presence of updatable fields
    if (title === undefined && completed === undefined) {
      return res.status(400).json({ error: 'At least one of "title" or "completed" must be provided' });
    }

    // Validate types
    if (title !== undefined && typeof title !== 'string') {
      return res.status(400).json({ error: '"title" must be a string' });
    }
    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be a boolean' });
    }

    const updated = await todoService.updateTodo(id, { title, completed });
    if (!updated) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

export default router;
