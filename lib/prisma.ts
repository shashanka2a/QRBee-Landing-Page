import { PrismaClient } from '@prisma/client'
import { createPrismaMiddleware } from './prisma-middleware'

// Global variable to prevent multiple instances in development
declare global {
  var prisma: PrismaClient | undefined
}

// Create Prisma client with middleware
export const prisma = globalThis.prisma || new PrismaClient({
  log: [
    { emit: 'event', level: 'query' },
    { emit: 'event', level: 'error' },
    { emit: 'event', level: 'info' },
    { emit: 'event', level: 'warn' },
  ],
  errorFormat: 'pretty',
})

// Apply middleware
const middleware = createPrismaMiddleware()
middleware.forEach(middleware => {
  prisma.$use(middleware)
})

// Query logging middleware
prisma.$on('query', (e) => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Query: ' + e.query)
    console.log('Params: ' + e.params)
    console.log('Duration: ' + e.duration + 'ms')
  }
})

// Error logging middleware
prisma.$on('error', (e) => {
  console.error('Prisma Error:', e)
})

// Info logging middleware
prisma.$on('info', (e) => {
  console.info('Prisma Info:', e)
})

// Warning logging middleware
prisma.$on('warn', (e) => {
  console.warn('Prisma Warning:', e)
})

// Prevent multiple instances in development
if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}

export default prisma
