
import { Router } from 'express'
import Project from '../models/Project.js'
import Task from '../models/Task.js'
import { authenticateToken } from '../middleware/auth.middleware.js'

const router = Router()

// All project routes require authentication
router.use(authenticateToken)

// GET all projects belonging to the logged-in user
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({
      owner: req.userId,
    }).sort({ createdAt: -1 })

    res.json(projects)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE a project
router.post('/', async (req, res) => {
  try {
    const { name, description, status, priority, progress, deadline, color } = req.body

    const project = await Project.create({
      owner: req.userId,
      name,
      description,
      status,
      priority,
      progress,
      deadline,
      color,
    })

    res.status(201).json(project)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE a project
router.put('/:id', async (req, res) => {
  try {
    const { name, description, status, priority, progress, deadline, color } = req.body

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      { name, description, status, priority, progress, deadline, color },
      { new: true, runValidators: true }
    )

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    res.json(project)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE a project and its tasks
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      owner: req.userId,
    })

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    await Task.deleteMany({
      projectId: project._id,
      owner: req.userId,
    })

    res.json({ message: 'Project and its tasks deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
