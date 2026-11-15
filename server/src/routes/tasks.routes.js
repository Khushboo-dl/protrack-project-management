
import { Router } from 'express'
import Task from '../models/Task.js'
import Project from '../models/Project.js'
import { authenticateToken } from '../middleware/auth.middleware.js'

const router = Router()

// All task routes require authentication
router.use(authenticateToken)

// GET all tasks belonging to the logged-in user
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({
      owner: req.userId,
    }).populate('projectId', 'name')

    res.json(tasks)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET tasks for a specific project
router.get('/project/:projectId', async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      owner: req.userId,
    })

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    const tasks = await Task.find({
      projectId: project._id,
      owner: req.userId,
    })

    res.json(tasks)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// CREATE a task
router.post('/', async (req, res) => {
  try {
    const { projectId, title, status, priority, dueDate } = req.body

    const project = await Project.findOne({
      _id: projectId,
      owner: req.userId,
    })

    if (!project) {
      return res.status(404).json({
        message: 'Project not found or access denied.',
      })
    }

    const task = await Task.create({
      owner: req.userId,
      projectId,
      title,
      status,
      priority,
      dueDate,
    })

    res.status(201).json(task)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE a task
router.put('/:id', async (req, res) => {
  try {
    const { projectId, title, status, priority, dueDate } = req.body

    if (projectId) {
      const project = await Project.findOne({
        _id: projectId,
        owner: req.userId,
      })

      if (!project) {
        return res.status(404).json({
          message: 'Project not found or access denied.',
        })
      }
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.userId,
      },
      { projectId, title, status, priority, dueDate },
      { new: true, runValidators: true }
    )

    if (!task) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json(task)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      owner: req.userId,
    })

    if (!task) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json({ message: 'Task deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

