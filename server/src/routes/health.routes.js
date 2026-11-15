
import { Router } from 'express'
import mongoose from 'mongoose'

const router = Router()

router.get('/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1

  res.json({
    status: 'ok',
    service: 'protrack-api',
    database: isConnected ? 'connected' : 'not-connected',
    timestamp: new Date().toISOString(),
  })
})

export default router

