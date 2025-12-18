import { Router } from 'express'
import Todo from '../models/Todo.js'
import { auth } from '../middleware/auth.js'

const router = Router()

router.use(auth)

router.get('/', async (req, res) => {
  const todos = await Todo.find({ user: req.userId }).sort({ createdAt: -1 })
  res.json(todos)
})

router.post('/', async (req, res) => {
  const todo = await Todo.create({ ...req.body, user: req.userId })
  res.status(201).json(todo)
})

router.put('/:id', async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    req.body,
    { new: true }
  )
  if (!todo) return res.status(404).json({ message: 'Todo not found' })
  res.json(todo)
})

router.delete('/:id', async (req, res) => {
  const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.userId })
  if (!todo) return res.status(404).json({ message: 'Todo not found' })
  res.json({ message: 'Todo deleted' })
})

export default router

