import app from './app.js'
import { env } from './config/env.js'
import { connectDatabase } from './config/database.js'

console.log('ProTrack index.js is running!')

const startServer = async () => {
  console.log('startServer function called!') 
  try {
    await connectDatabase()

    console.log('MongoDB connected successfully!')

    app.listen(env.port, () => {
      console.log(`ProTrack API listening on http://localhost:${env.port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()

