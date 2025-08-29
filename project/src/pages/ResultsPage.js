import { Navbar } from '../components/Navbar.js'
import { AuthService } from '../services/AuthService.js'
import { StarRating } from '../components/StarRating.js'

export class ResultsPage {
  constructor() {
    this.authService = new AuthService()
    this.navbar = new Navbar()
  }

  render() {
    const user = this.authService.getCurrentUser()
    
    if (!user) {
      window.location.hash = '#/login'
      return ''
    }

    // Obtener resultados del test
    let results = JSON.parse(sessionStorage.getItem('testResults'))
    if (!results && user.testResults) {
      results = user.testResults
    }

    if (!results) {
      return `
        ${this.navbar.render()}
        <div class="container mt-5 pt-5">
          <div class="text-center">
            <i class="bi bi-exclamation-triangle text-warning" style="font-size: 3rem;"></i>
            <h3 class="mt-3">No hay resultados disponibles</h3>
            <p class="text-muted">Completa primero tu evaluación TDAH</p>
            <a href="#/test" class="btn btn-primary">Hacer Test</a>
          </div>
        </div>
      `
    }

    return `
      ${this.navbar.render()}
      
      <div class="container mt-5 pt-5">
        <div class="row justify-content-center">
          <div class="col-md-8">
            <div class="text-center mb-5">
              <h2 class="display-5 fw-bold text-primary mb-3">
                Tus Resultados
              </h2>
              <p class="lead text-muted">
                Análisis completo de tu evaluación TDAH
              </p>
            </div>

            <div class="card border-0 shadow-lg mb-4">
              <div class="card-body p-5">
                <div class="text-center mb-4">
                  <div class="result-stars mb-3">
                    ${StarRating.render(results.level, 'display-6')}
                  </div>
                  <h3 class="mb-2">${results.category}</h3>
                  <p class="text-muted mb-4">${results.description}</p>
                </div>

                <div class="row g-3 mb-4">
                  <div class="col-md-4">
                    <div class="stat-card text-center p-3 bg-light rounded">
                      <h4 class="text-primary mb-1">${results.level}</h4>
                      <small class="text-muted">Nivel TDAH</small>
                    </div>
                  </div>
                  <div class="col-md-4">
                    <div class="stat-card text-center p-3 bg-light rounded">
                      <h4 class="text-success mb-1">${results.score}</h4>
                      <small class="text-muted">Puntuación</small>
                    </div>
                  </div>
                  <div class="col-md-4">
                    <div class="stat-card text-center p-3 bg-light rounded">
                      <h4 class="text-info mb-1">${results.totalScore}/${results.maxScore}</h4>
                      <small class="text-muted">Total</small>
                    </div>
                  </div>
                </div>

                ${this.renderRecommendations(results.level)}
              </div>
            </div>

            <div class="text-center">
              <a href="#/modules" class="btn btn-primary btn-lg me-3">
                <i class="bi bi-book me-2"></i>Ver Módulos
              </a>
              <a href="#/test" class="btn btn-outline-primary btn-lg">
                <i class="bi bi-arrow-clockwise me-2"></i>Repetir Test
              </a>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderRecommendations(level) {
    const recommendations = {
      1: [
        "Mantén rutinas regulares de sueño y ejercicio",
        "Practica técnicas básicas de organización",
        "Continúa monitoreando tu bienestar mental"
      ],
      2: [
        "Implementa técnicas de gestión del tiempo",
        "Practica mindfulness y meditación",
        "Establece metas pequeñas y alcanzables"
      ],
      3: [
        "Desarrolla estrategias de autorregulación",
        "Considera técnicas de terapia cognitivo-conductual",
        "Busca apoyo de familiares y amigos",
        "Mantén un ambiente de trabajo organizado"
      ],
      4: [
        "Consulta con un profesional de salud mental",
        "Implementa técnicas avanzadas de manejo",
        "Considera grupos de apoyo",
        "Desarrolla un plan de tratamiento integral"
      ],
      5: [
        "Busca ayuda profesional inmediatamente",
        "Contacta a un psiquiatra especializado en TDAH",
        "Informa a familiares cercanos sobre tu situación",
        "Considera opciones de tratamiento médico",
        "Prioriza tu salud mental"
      ]
    }

    const userRecommendations = recommendations[level] || []

    return `
      <div class="recommendations-section">
        <h5 class="text-primary mb-3">
          <i class="bi bi-lightbulb me-2"></i>Recomendaciones Personalizadas
        </h5>
        <ul class="list-group list-group-flush">
          ${userRecommendations.map(rec => `
            <li class="list-group-item border-0 px-0">
              <i class="bi bi-check-circle text-success me-2"></i>
              ${rec}
            </li>
          `).join('')}
        </ul>
      </div>
    `
  }

  afterRender() {
    // Limpiar resultados de sessionStorage después de mostrarlos
    setTimeout(() => {
      sessionStorage.removeItem('testResults')
    }, 1000)

    window.handleLogout = () => {
      this.authService.logout()
    }
  }
}