import mongoose from 'mongoose'
import { env } from './env.js'

// Prepared for the next step. Not called at startup, so no live database is contacted yet.
export async function connectDatabase() {
  if (!env.mongoUri) {
    throw new Error('MONGODB_URI is not set. Add it to server/.env before connecting.')
  }

  await mongoose.connect(env.mongoUri)
  return mongoose.connection
}
