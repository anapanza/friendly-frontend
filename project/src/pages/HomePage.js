import { Navbar } from '../components/Navbar.js'
import { AuthService } from '../services/AuthService.js'
import { StarRating } from '../components/StarRating.js'

export class HomePage {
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

    return `
      ${this.navbar.render()}
      
      <div class="container mt-5 pt-5">
        <div class="row">
          <div class="col-12">
            <div class="hero-section text-center py-5 mb-5">
              <h1 class="display-4 fw-bold text-primary mb-3">
                ¡Hola, ${user.name}!
              </h1>
              <p class="lead text-muted mb-4">
                Bienvenido a MenteClara, tu plataforma personalizada para el bienestar mental
              </p>
              
              ${user.hasCompletedTest ? this.renderUserStatus(user) : this.renderGetStarted()}
            </div>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm hover-card">
              <div class="card-body text-center p-4">
                <div class="feature-icon mb-3">
                  <i class="bi bi-clipboard-check text-primary" style="font-size: 2.5rem;"></i>
                </div>
                <h5 class="card-title">Evaluación TDAH</h5>
                <p class="card-text text-muted">
                  Completa nuestro test especializado para identificar indicadores de TDAH
                </p>
                <a href="#/test" class="btn btn-outline-primary">
                  ${user.hasCompletedTest ? 'Repetir Test' : 'Comenzar Test'}
                </a>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm hover-card">
              <div class="card-body text-center p-4">
                <div class="feature-icon mb-3">
                  <i class="bi bi-book text-success" style="font-size: 2.5rem;"></i>
                </div>
                <h5 class="card-title">Módulos de Aprendizaje</h5>
                <p class="card-text text-muted">
                  Accede a contenido personalizado según tu nivel de evaluación
                </p>
                <a href="#/modules" class="btn btn-outline-success">
                  Ver Módulos
                </a>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm hover-card">
              <div class="card-body text-center p-4">
                <div class="feature-icon mb-3">
                  <i class="bi bi-bar-chart text-info" style="font-size: 2.5rem;"></i>
                </div>
                <h5 class="card-title">Mis Resultados</h5>
                <p class="card-text text-muted">
                  Revisa tu progreso y resultados de evaluaciones anteriores
                </p>
                <a href="#/results" class="btn btn-outline-info">
                  Ver Resultados
                </a>
              </div>
            </div>
          </div>
        </div>

        ${this.renderInfoSection()}
      </div>
    `
  }

  renderUserStatus(user) {
    if (!user.tdahLevel) {
      return `
        <div class="alert alert-info border-0 rounded-3">
          <i class="bi bi-info-circle me-2"></i>
          Completa tu primera evaluación para obtener recomendaciones personalizadas
        </div>
      `
    }

    return `
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card border-0 shadow-sm">
            <div class="card-body p-4">
              <h5 class="card-title text-center mb-3">Tu Nivel Actual</h5>
              <div class="text-center">
                <div class="mb-3">
                  ${StarRating.render(user.tdahLevel, 'fs-3')}
                </div>
                <h4>${StarRating.getLevelBadge(user.tdahLevel, this.getLevelCategory(user.tdahLevel))}</h4>
                <p class="text-muted mt-2">Nivel ${user.tdahLevel} de 5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderGetStarted() {
    return `
      <div class="alert alert-primary border-0 rounded-3 shadow-sm">
        <div class="row align-items-center">
          <div class="col-md-8">
            <h5 class="alert-heading mb-1">
              <i class="bi bi-rocket me-2"></i>¡Comencemos!
            </h5>
            <p class="mb-0">
              Inicia tu evaluación TDAH para obtener recomendaciones personalizadas
            </p>
          </div>
          <div class="col-md-4 text-md-end mt-3 mt-md-0">
            <a href="#/test" class="btn btn-primary">
              <i class="bi bi-play-circle me-2"></i>Comenzar Test
            </a>
          </div>
        </div>
      </div>
    `
  }

  renderInfoSection() {
    return `
      <div class="row mt-5">
        <div class="col-12">
          <div class="card border-0 bg-primary bg-gradient text-white">
            <div class="card-body p-5">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <h3 class="mb-3">¿Qué es el TDAH?</h3>
                  <p class="mb-0">
                    El Trastorno por Déficit de Atención e Hiperactividad (TDAH) es una condición neurobiológica 
                    que afecta la capacidad de concentración, control de impulsos y regulación de la actividad. 
                    Nuestra evaluación te ayuda a identificar posibles indicadores y te proporciona recursos 
                    personalizados para mejorar tu bienestar.
                  </p>
                </div>
                <div class="col-md-4 text-center">
                  <i class="bi bi-lightbulb" style="font-size: 4rem; opacity: 0.8;"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  getLevelCategory(level) {
    const categories = {
      1: "Nivel Bajo",
      2: "Nivel Leve", 
      3: "Nivel Moderado",
      4: "Nivel Alto",
      5: "Nivel Crítico"
    }
    return categories[level] || "Sin evaluar"
  }

  afterRender() {
    // Agregar función global para logout
    window.handleLogout = () => {
      this.authService.logout()
    }
  }
}