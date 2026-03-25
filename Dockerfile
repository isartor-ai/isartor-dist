// src/routes/todos.ts
import express from 'express'
import { getTodos } from '../services/todoService'

// BAD: No type annotation on req or res
router.get('/', async (req, res) => { ... })
