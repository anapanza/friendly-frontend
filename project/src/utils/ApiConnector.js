export class ApiConnector {
  constructor() {
    // Configuración del backend - actualizar según tu entorno
    this.baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
    this.userId = this.getStoredUserId()
  }

  // Gestión de userId (en lugar de token JWT)
  setUserId(userId) {
    this.userId = userId
    localStorage.setItem('menteclara_user_id', userId)
  }

  getStoredUserId() {
    return localStorage.getItem('menteclara_user_id')
  }

  clearUserId() {
    this.userId = null
    localStorage.removeItem('menteclara_user_id')
  }

  // Método base para peticiones HTTP
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    }

    // Agregar userId de autorización si existe
    if (this.userId) {
      config.headers['X-User-Id'] = this.userId
    }

    try {
      const response = await fetch(url, config)
      
      // Manejar respuestas no autorizadas
      if (response.status === 401) {
        this.clearUserId()
        window.location.hash = '#/login'
        throw new Error('Sesión expirada')
      }

      let data
      const contentType = response.headers.get('content-type')
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json()
      } else {
        data = await response.text()
      }
      
      if (!response.ok) {
        throw new Error(data.error || data.message || data || 'Error en la petición')
      }
      
      return {
        success: true,
        data,
        status: response.status
      }
    } catch (error) {
      console.error('API Error:', error)
      return {
        success: false,
        error: error.message,
        status: error.status || 500
      }
    }
  }

  // Métodos de autenticación actualizados para el backend real
  async login(credentials) {
    return this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  }

  async register(userData) {
    return this.request('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
  }

  async logout() {
    // Para este backend simple, solo limpiamos el userId local
    this.clearUserId()
    return { success: true }
  }

  // Métodos del usuario actualizados
  async getUserProfile() {
    return this.request('/users/me')
  }

  async updateUserProfile(updates) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  }

  // Métodos del test TDAH
  async getTestQuestions() {
    return this.request('/test/questions')
  }

  async submitTestAnswers(answers) {
    return this.request('/test/submit', {
      method: 'POST',
      body: JSON.stringify({
        answers,
        timestamp: new Date().toISOString()
      })
    })
  }

  async getTestResults(testId = null) {
    const endpoint = testId ? `/test/results/${testId}` : '/test/results/latest'
    return this.request(endpoint)
  }

  // Métodos de módulos
  async getModules(level = null) {
    const endpoint = level ? `/modules?level=${level}` : '/modules'
    return this.request(endpoint)
  }

  async getModuleContent(moduleId) {
    return this.request(`/modules/${moduleId}/content`)
  }

  async markModuleAsCompleted(moduleId) {
    return this.request(`/modules/${moduleId}/complete`, {
      method: 'POST',
      body: JSON.stringify({
        completedAt: new Date().toISOString()
      })
    })
  }

  async getUserProgress() {
    return this.request('/user/progress')
  }

  // Métodos de estadísticas y reportes
  async getUserStats() {
    return this.request('/user/stats')
  }

  async getTestHistory() {
    return this.request('/test/history')
  }

  // Métodos de utilidad
  async healthCheck() {
    return this.request('/health')
  }

  // Método para manejar archivos (si es necesario)
  async uploadFile(file, endpoint = '/upload') {
    const formData = new FormData()
    formData.append('file', file)

    return this.request(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        // No establecer Content-Type para FormData
        ...(this.userId && { 'X-User-Id': this.userId })
      }
    })
  }

  // Métodos específicos para administración
  async getAdminStats() {
    return this.request('/admin/stats')
  }

  async getAllUsers() {
    return this.request('/admin/users')
  }

  async getUserDetails(userId) {
    return this.request(`/admin/users/${userId}`)
  }

  async updateUserAdmin(userId, updates) {
    return this.request(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  }

  async deleteUser(userId) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE'
    })
  }

  async getActivityLog(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString()
    return this.request(`/admin/activity${queryParams ? '?' + queryParams : ''}`)
  }

  async createModule(moduleData) {
    return this.request('/admin/modules', {
      method: 'POST',
      body: JSON.stringify(moduleData)
    })
  }

  async updateModule(moduleId, updates) {
    return this.request(`/admin/modules/${moduleId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  }

  async deleteModule(moduleId) {
    return this.request(`/admin/modules/${moduleId}`, {
      method: 'DELETE'
    })
  }

  async getModuleStats() {
    return this.request('/admin/modules/stats')
  }

  async generateReport(type, filters = {}) {
    const queryParams = new URLSearchParams(filters).toString()
    return this.request(`/admin/reports/${type}${queryParams ? '?' + queryParams : ''}`)
  }

  async exportUsers(format = 'csv') {
    return this.request(`/admin/export/users?format=${format}`)
  }

  async getSystemSettings() {
    return this.request('/admin/settings')
  }

  async updateSystemSettings(settings) {
    return this.request('/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings)
    })
  }
}

// Singleton para usar en toda la aplicación
export const apiConnector = new ApiConnector()