import mongoose from 'mongoose'
import { env } from './env.js'

// Prepared for the next step. Not called at startup, so no live database is contacted yet.
export async function connectDatabase() {
  if (!env.mongoUri) {
    throw new Error('MONGODB_URI is not set. Add it to server/.env before connecting.')
  }

 console.log('MongoDB URI loaded:', Boolean(env.mongoUri))
console.log('Attempting MongoDB connection...')

  console.log('Starting database connection now...')

await mongoose.connect(env.mongoUri, {
  serverSelectionTimeoutMS: 10000
})

  console.log('Database connection finished!')

console.log('MongoDB connection established!')
  return mongoose.connection
}
