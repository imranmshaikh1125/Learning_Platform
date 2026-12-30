import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import authRoutes from './routes/auth.routes.js'
import progressRoutes from './routes/progress.routes.js'

const app = express()
const PORT = Number(process.env.PORT) || 5000
const MONGO_URI = process.env.MONGO_URI?.trim()
const JWT_SECRET = process.env.JWT_SECRET?.trim()

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1)
}

app.disable('x-powered-by')

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  })
)

app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (req, res) => {
  const readyState = mongoose.connection.readyState
  const ok = readyState === 1
  res.status(ok ? 200 : 503).json({
    ok,
    dbState: readyState, // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting
    message: ok ? 'LearnPro backend healthy' : 'Database unavailable',
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/progress', progressRoutes)

app.use((req, res) => {
  res.status(404).json({ ok: false, message: 'Route not found' })
})

app.use((err, req, res, next) => {
  if (err?.message === 'Not allowed by CORS') {
    return res.status(403).json({ ok: false, message: 'Origin not allowed by CORS' })
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, message: 'Invalid JSON payload' })
  }
  console.error('Unhandled server error:', err)
  return res.status(500).json({ ok: false, message: 'Internal server error' })
})

if (!MONGO_URI) {
  console.error('MONGO_URI missing in environment variables.')
  process.exit(1)
}

if (!JWT_SECRET) {
  console.error('JWT_SECRET missing in environment variables.')
  process.exit(1)
}

let serverStarted = false
let retryTimer = null
let isShuttingDown = false

mongoose.connection.on('connected', () => {
  console.log('MongoDB Atlas connected')
})

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB Atlas reconnected')
})

mongoose.connection.on('disconnected', () => {
  if (!isShuttingDown) {
    console.warn('MongoDB disconnected')
  }
})

mongoose.connection.on('error', (err) => {
  console.error('MongoDB runtime error:', err.message)
})

async function connectWithRetry(delayMs = 5000) {
  if (isShuttingDown) return

  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
    })

    if (!serverStarted) {
      serverStarted = true
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
      })
    }
  } catch (err) {
    console.error('MongoDB connection error:', err.message)
    if (retryTimer) clearTimeout(retryTimer)
    retryTimer = setTimeout(() => connectWithRetry(Math.min(delayMs * 1.5, 30000)), delayMs)
  }
}

async function shutdown(signal) {
  if (isShuttingDown) return
  isShuttingDown = true
  console.log(`${signal} received, closing MongoDB connection...`)
  if (retryTimer) clearTimeout(retryTimer)
  try {
    await mongoose.connection.close()
  } finally {
    process.exit(0)
  }
}

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise rejection:', reason)
})

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

connectWithRetry()