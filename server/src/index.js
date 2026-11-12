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

if (error.reason?.servers) {
  for (const [address, server] of error.reason.servers) {
    console.log('Server:', address)
    console.log('Error:', server.error?.message || 'No details')
    console.log('Error code:', server.error?.code)
  }
}

process.exit(1)
  }
}

startServer()

