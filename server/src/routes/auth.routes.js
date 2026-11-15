
import { Router } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { env } from '../config/env.js'

const router = Router()

function createToken(userId) {
  return jwt.sign(
    { sub: userId },
    env.jwtSecret,
    { expiresIn: '7d' }
  )
}

// Register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({
      message: 'Name, email, and password are required.',
    })
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: 'Password must be at least 8 characters long.',
    })
  }

  const normalizedEmail = email.trim().toLowerCase()

  const existingUser = await User.findOne({ email: normalizedEmail })

  if (existingUser) {
    return res.status(409).json({
      message: 'An account with this email already exists.',
    })
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
  })

  const token = createToken(user._id.toString())

  res.status(201).json({
    message: 'Account created successfully.',
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  })
})

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email?.trim() || !password) {
    return res.status(400).json({
      message: 'Email and password are required.',
    })
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  }).select('+password')

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      message: 'Invalid email or password.',
    })
  }

  const token = createToken(user._id.toString())

  res.json({
    message: 'Login successful.',
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  })
})

export default router
