import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import healthRoutes from './routes/health.routes.js'

const app = express()

app.use(cors({ origin: env.clientOrigin }))
app.use(express.json())

app.use('/api', healthRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((error, req, res, next) => {
  console.error(error)
  if (res.headersSent) return next(error)
  res.status(500).json({ message: 'Something went wrong on the server' })
})

export default app
