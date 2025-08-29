export class StorageService {
  constructor() {
    this.prefix = 'menteclara_'
  }

  // Métodos para localStorage
  setItem(key, value) {
    try {
      const serializedValue = JSON.stringify(value)
      localStorage.setItem(this.prefix + key, serializedValue)
      return true
    } catch (error) {
      console.error('Error saving to localStorage:', error)
      return false
    }
  }

  getItem(key) {
    try {
      const item = localStorage.getItem(this.prefix + key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return null
    }
  }

  removeItem(key) {
    try {
      localStorage.removeItem(this.prefix + key)
      return true
    } catch (error) {
      console.error('Error removing from localStorage:', error)
      return false
    }
  }

  clear() {
    try {
      Object.keys(localStorage)
        .filter(key => key.startsWith(this.prefix))
        .forEach(key => localStorage.removeItem(key))
      return true
    } catch (error) {
      console.error('Error clearing localStorage:', error)
      return false
    }
  }

  // Métodos para sessionStorage
  setSessionItem(key, value) {
    try {
      const serializedValue = JSON.stringify(value)
      sessionStorage.setItem(this.prefix + key, serializedValue)
      return true
    } catch (error) {
      console.error('Error saving to sessionStorage:', error)
      return false
    }
  }

  getSessionItem(key) {
    try {
      const item = sessionStorage.getItem(this.prefix + key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from sessionStorage:', error)
      return null
    }
  }

  removeSessionItem(key) {
    try {
      sessionStorage.removeItem(this.prefix + key)
      return true
    } catch (error) {
      console.error('Error removing from sessionStorage:', error)
      return false
    }
  }

  // Verificar soporte de almacenamiento
  static isStorageAvailable(type = 'localStorage') {
    try {
      const storage = window[type]
      const test = '__storage_test__'
      storage.setItem(test, test)
      storage.removeItem(test)
      return true
    } catch (error) {
      return false
    }
  }

  // Métodos específicos para la aplicación
  saveUserSession(user) {
    return this.setItem('user', user)
  }

  getUserSession() {
    return this.getItem('user')
  }

  clearUserSession() {
    this.removeItem('user')
    this.removeItem('token')
  }

  saveTestProgress(progress) {
    return this.setSessionItem('test_progress', progress)
  }

  getTestProgress() {
    return this.getSessionItem('test_progress')
  }

  clearTestProgress() {
    return this.removeSessionItem('test_progress')
  }

  saveTestResults(results) {
    return this.setItem('last_test_results', results)
  }

  getTestResults() {
    return this.getItem('last_test_results')
  }

  // Métodos para configuraciones de usuario
  saveUserPreferences(preferences) {
    return this.setItem('user_preferences', preferences)
  }

  getUserPreferences() {
    return this.getItem('user_preferences') || {
      theme: 'light',
      notifications: true,
      language: 'es'
    }
  }

  // Estadísticas locales
  incrementTestAttempts() {
    const attempts = this.getItem('test_attempts') || 0
    this.setItem('test_attempts', attempts + 1)
    return attempts + 1
  }

  getTestAttempts() {
    return this.getItem('test_attempts') || 0
  }
}

// Singleton para usar en toda la aplicación
export const storageService = new StorageService()