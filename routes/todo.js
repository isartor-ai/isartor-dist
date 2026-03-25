const express = require('express');
const router = express.Router();

// Example in-memory todos array
let todos = [
  { id: 1, task: 'Buy milk', completed: false },
  { id: 2, task: 'Walk the dog', completed: true }
];

// Get all todos
router.get('/', (req, res) => {
  res.json(todos);
});

// Get a single todo by id
router.get('/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// Create a new todo
router.post('/', (req, res) => {
  const { task } = req.body;
  const newTodo = {
    id: todos.length + 1,
    task,
    completed: false
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Update a todo
router.put('/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  todo.task = req.body.task ?? todo.task;
  todo.completed = req.body.completed ?? todo.completed;
  res.json(todo);
});

// Delete a todo
router.delete('/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Todo not found' });
  const deleted = todos.splice(index, 1);
  res.json(deleted[0]);
});

module.exports = router;
