import { Prisma } from '@prisma/client'
import { createPrismaMiddleware } from './prisma-middleware'
import { MIDDLEWARE_CONFIG, MIDDLEWARE_ORDER, MIDDLEWARE_DEPENDENCIES } from './middleware-config'

// Middleware execution context
interface MiddlewareExecutionContext {
  requestId: string
  userId?: string
  ipAddress?: string
  userAgent?: string
  startTime: number
  endTime?: number
  duration?: number
  errors: Error[]
  warnings: string[]
  metadata: Record<string, any>
}

// Global middleware context
let executionContext: MiddlewareExecutionContext | null = null

// Initialize middleware execution context
export function initializeMiddlewareContext(requestId: string, metadata: Record<string, any> = {}) {
  executionContext = {
    requestId,
    startTime: Date.now(),
    errors: [],
    warnings: [],
    metadata
  }
}

// Get current execution context
export function getExecutionContext(): MiddlewareExecutionContext | null {
  return executionContext
}

// Add error to context
export function addError(error: Error) {
  if (executionContext) {
    executionContext.errors.push(error)
  }
}

// Add warning to context
export function addWarning(warning: string) {
  if (executionContext) {
    executionContext.warnings.push(warning)
  }
}

// Add metadata to context
export function addMetadata(key: string, value: any) {
  if (executionContext) {
    executionContext.metadata[key] = value
  }
}

// Finalize middleware execution
export function finalizeMiddlewareContext() {
  if (executionContext) {
    executionContext.endTime = Date.now()
    executionContext.duration = executionContext.endTime - executionContext.startTime
    
    // Log execution summary
    console.log('Middleware execution completed:', {
      requestId: executionContext.requestId,
      duration: executionContext.duration,
      errors: executionContext.errors.length,
      warnings: executionContext.warnings.length,
      metadata: executionContext.metadata
    })
    
    // Clear context
    executionContext = null
  }
}

// Enhanced middleware with execution tracking
export function createEnhancedMiddleware(
  baseMiddleware: Prisma.Middleware,
  name: string
): Prisma.Middleware {
  return async (params, next) => {
    const context = getExecutionContext()
    if (!context) {
      console.warn(`Middleware ${name} executed without context`)
      return baseMiddleware(params, next)
    }

    const startTime = Date.now()
    let error: Error | null = null

    try {
      // Execute base middleware
      const result = await baseMiddleware(params, next)
      
      // Track successful execution
      addMetadata(`${name}_success`, true)
      addMetadata(`${name}_duration`, Date.now() - startTime)
      
      return result
    } catch (err) {
      error = err as Error
      addError(error)
      addMetadata(`${name}_error`, error.message)
      addMetadata(`${name}_duration`, Date.now() - startTime)
      
      // Re-throw error
      throw error
    }
  }
}

// Middleware execution manager
export class MiddlewareManager {
  private middlewares: Map<string, Prisma.Middleware> = new Map()
  private executionOrder: string[] = []

  constructor() {
    this.initializeMiddlewares()
  }

  private initializeMiddlewares() {
    const baseMiddlewares = createPrismaMiddleware()
    const middlewareNames = [
      'validation',
      'security', 
      'rateLimit',
      'analytics',
      'lifecycle',
      'userActivity',
      'auditLogging'
    ]

    // Create enhanced middlewares
    baseMiddlewares.forEach((middleware, index) => {
      const name = middlewareNames[index] || `middleware_${index}`
      const enhanced = createEnhancedMiddleware(middleware, name)
      this.middlewares.set(name, enhanced)
    })

    this.executionOrder = [...MIDDLEWARE_ORDER]
  }

  // Get middleware by name
  getMiddleware(name: string): Prisma.Middleware | undefined {
    return this.middlewares.get(name)
  }

  // Get all middlewares in execution order
  getAllMiddlewares(): Prisma.Middleware[] {
    return this.executionOrder
      .map(name => this.middlewares.get(name))
      .filter((middleware): middleware is Prisma.Middleware => middleware !== undefined)
  }

  // Add custom middleware
  addMiddleware(name: string, middleware: Prisma.Middleware, position?: number) {
    this.middlewares.set(name, middleware)
    
    if (position !== undefined) {
      this.executionOrder.splice(position, 0, name)
    } else {
      this.executionOrder.push(name)
    }
  }

  // Remove middleware
  removeMiddleware(name: string) {
    this.middlewares.delete(name)
    this.executionOrder = this.executionOrder.filter(n => n !== name)
  }

  // Reorder middlewares
  reorderMiddlewares(order: string[]) {
    this.executionOrder = order
  }

  // Get middleware dependencies
  getDependencies(name: string): string[] {
    return MIDDLEWARE_DEPENDENCIES[name] || []
  }

  // Validate middleware order
  validateOrder(): { valid: boolean; errors: string[] } {
    const errors: string[] = []
    const visited = new Set<string>()

    for (const middleware of this.executionOrder) {
      if (visited.has(middleware)) {
        errors.push(`Duplicate middleware: ${middleware}`)
        continue
      }

      visited.add(middleware)
      const dependencies = this.getDependencies(middleware)
      
      for (const dep of dependencies) {
        if (!visited.has(dep)) {
          errors.push(`Dependency ${dep} must come before ${middleware}`)
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors
    }
  }

  // Get execution statistics
  getStats(): Record<string, any> {
    const context = getExecutionContext()
    if (!context) return {}

    return {
      requestId: context.requestId,
      duration: context.duration,
      errors: context.errors.length,
      warnings: context.warnings.length,
      metadata: context.metadata
    }
  }
}

// Global middleware manager instance
export const middlewareManager = new MiddlewareManager()

// Utility functions for middleware management
export function createMiddlewareContext(requestId: string, metadata: Record<string, any> = {}) {
  initializeMiddlewareContext(requestId, metadata)
}

export function getMiddlewareStats() {
  return middlewareManager.getStats()
}

export function validateMiddlewareConfiguration() {
  return middlewareManager.validateOrder()
}

// Export middleware manager
export default middlewareManager
