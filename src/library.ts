import type { App } from 'vue'
import * as components from './shared/ui'

export interface BauhausUIOptions {
  prefix?: string
}

export const BauhausUI = {
  install: (app: App, options: BauhausUIOptions = {}) => {
    const prefix = options.prefix || ''
    
    // Register all components globally
    Object.entries(components).forEach(([name, component]) => {
      app.component(`${prefix}${name}`, component)
    })
  }
}

// Export individual components for treeshaking
export * from './shared/ui'

// Export plugin as default
export default BauhausUI
