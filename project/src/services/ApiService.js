export class ApiService {
  constructor() {
    this.baseUrl = 'http://localhost:3000/api' // Cambia por tu URL de backend
    this.token = null
  }

  setToken(token) {
    this.token = token
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    }

    if (this.token) {
      config.headers['Authorization'] = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Error en la petición')
      }
      
      return data
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  }

  // Métodos de autenticación
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
  }

  // Métodos del test
  async submitTest(answers) {
    return this.request('/test/submit', {
      method: 'POST',
      body: JSON.stringify({ answers })
    })
  }

  async getTestQuestions() {
    return this.request('/test/questions')
  }

  // Métodos de usuario
  async getUserProfile() {
    return this.request('/user/profile')
  }

  async updateUserProfile(updates) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  }

  // Métodos de módulos
  async getModules(level) {
    return this.request(`/modules?level=${level}`)
  }

  async completeModule(moduleId) {
    return this.request(`/modules/${moduleId}/complete`, {
      method: 'POST'
    })
  }

  // Método para obtener resultados
  async getResults() {
    return this.request('/user/results')
  }
}