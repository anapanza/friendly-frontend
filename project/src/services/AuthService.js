import { apiConnector } from '../utils/ApiConnector.js'

export class AuthService {
  constructor() {
    this.storageKey = 'menteclara_user'
    this.apiConnector = apiConnector
  }

  async register(userData) {
    try {
      const result = await this.apiConnector.register(userData)
      
      if (result.success) {
        // Guardar userId en el ApiConnector
        this.apiConnector.setUserId(result.data.id)
        
        // Crear objeto de usuario para localStorage
        const user = {
          id: result.data.id,
          email: result.data.email,
          name: result.data.name,
          createdAt: new Date().toISOString(),
          hasCompletedTest: false,
          tdahLevel: null
        }
        
        localStorage.setItem(this.storageKey, JSON.stringify(user))
        return { success: true, user }
      } else {
        throw new Error(result.error || 'Error en el registro')
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: error.message }
    }
  }

  async login(credentials) {
    try {
      const result = await this.apiConnector.login(credentials)
      
      if (result.success) {
        // Guardar userId en el ApiConnector
        this.apiConnector.setUserId(result.data.id)
        
        // Crear objeto de usuario para localStorage
        const user = {
          id: result.data.id,
          email: credentials.email,
          name: result.data.name,
          hasCompletedTest: false, // Por defecto, se puede actualizar después
          tdahLevel: null,
          isAdmin: credentials.email === 'admin@menteclara.com' // Admin demo
        }
        
        localStorage.setItem(this.storageKey, JSON.stringify(user))
        return { success: true, user }
      } else {
        throw new Error(result.error || 'Credenciales inválidas')
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: error.message }
    }
  }

  async logout() {
    try {
      await this.apiConnector.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Limpiar datos locales
      localStorage.removeItem(this.storageKey)
      this.apiConnector.clearUserId()
      window.location.hash = '#/login'
    }
  }

  getCurrentUser() {
    const userData = localStorage.getItem(this.storageKey)
    return userData ? JSON.parse(userData) : null
  }

  async updateUser(updates) {
    const currentUser = this.getCurrentUser()
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates }
      localStorage.setItem(this.storageKey, JSON.stringify(updatedUser))
      return updatedUser
    }
    return null
  }

  async refreshUserProfile() {
    try {
      const result = await this.apiConnector.getUserProfile()
      if (result.success) {
        const currentUser = this.getCurrentUser()
        const updatedUser = {
          ...currentUser,
          name: result.data.name,
          email: result.data.email
        }
        localStorage.setItem(this.storageKey, JSON.stringify(updatedUser))
        return updatedUser
      }
    } catch (error) {
      console.error('Error refreshing user profile:', error)
    }
    return this.getCurrentUser()
  }

  generateId() {
    return Math.random().toString(36).substr(2, 9)
  }
}