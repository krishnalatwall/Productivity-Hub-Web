import { Router } from 'express'
import Note from '../models/Note.js'
import { auth } from '../middleware/auth.js'

const router = Router()

router.use(auth)

router.get('/', async (req, res) => {
  const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 })
  res.json(notes)
})

router.post('/', async (req, res) => {
  const note = await Note.create({ ...req.body, user: req.userId })
  res.status(201).json(note)
})

router.put('/:id', async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    req.body,
    { new: true }
  )
  if (!note) return res.status(404).json({ message: 'Note not found' })
  res.json(note)
})

router.delete('/:id', async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId })
  if (!note) return res.status(404).json({ message: 'Note not found' })
  res.json({ message: 'Note deleted' })
})

export default router

