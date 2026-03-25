import { Router, Request, Response } from 'express';
import { todoService } from '../services/todoService';

const router = Router();

router.patch('/todos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  // Validate input
  if (typeof title !== 'undefined' && typeof title !== 'string') {
    return res.status(400).json({ error: '`title` must be a string' });
  }
  if (typeof completed !== 'undefined' && typeof completed !== 'boolean') {
    return res.status(400).json({ error: '`completed` must be a boolean' });
  }
  if (typeof title === 'undefined' && typeof completed === 'undefined') {
    return res.status(400).json({ error: 'At least one updatable field must be provided.' });
  }

  try {
    const updated = await todoService.update(id, { title, completed });
    if (!updated) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
