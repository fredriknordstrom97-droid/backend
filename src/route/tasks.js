import express from 'express'
import { getTaskList, getTask } from '../model/todo.js'

const router = express.Router()

router.get('/', (req, res) => {
  res.json(getTaskList())
})

function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.get('/:num', (req, res) => {
  const num = toId(req.params.num)
  if (num != undefined) {
    const task = getTask(num)
    if (task != undefined) {
      return res.json(task)
    } else {
      return res.status(404).json({ error: `Undefined task with id ${req.params.num}` })
    }
  } else {
    return res.status(400).json({ error: 'The id is not a positive whole number' })
  }
})

export default router
