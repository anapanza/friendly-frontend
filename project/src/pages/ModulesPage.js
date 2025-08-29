import { Navbar } from '../components/Navbar.js'
import { AuthService } from '../services/AuthService.js'
import { TestService } from '../services/TestService.js'
import { StarRating } from '../components/StarRating.js'

export class ModulesPage {
  constructor() {
    this.authService = new AuthService()
    this.testService = new TestService()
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
            <div class="text-center mb-5">
              <h2 class="display-5 fw-bold text-primary mb-3">
                <i class="bi bi-book me-3"></i>Módulos de Aprendizaje
              </h2>
              <p class="lead text-muted">
                Contenido personalizado según tu nivel de evaluación
              </p>
            </div>
          </div>
        </div>

        ${this.renderUserLevelStatus(user)}
        ${this.renderModules(user)}
      </div>
    `
  }

  renderUserLevelStatus(user) {
    if (!user.hasCompletedTest) {
      return `
        <div class="row justify-content-center mb-5">
          <div class="col-md-8">
            <div class="alert alert-warning border-0 rounded-4 shadow-sm">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <h5 class="alert-heading mb-1">
                    <i class="bi bi-exclamation-triangle me-2"></i>Evaluación Pendiente
                  </h5>
                  <p class="mb-0">
                    Completa tu evaluación TDAH para acceder a módulos personalizados
                  </p>
                </div>
                <div class="col-md-4 text-md-end mt-3 mt-md-0">
                  <a href="#/test" class="btn btn-warning">
                    <i class="bi bi-clipboard-check me-2"></i>Hacer Test
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    }

    return `
      <div class="row justify-content-center mb-5">
        <div class="col-md-8">
          <div class="card border-0 shadow-sm bg-primary bg-gradient text-white">
            <div class="card-body p-4">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <h5 class="mb-2">Tu Nivel Actual</h5>
                  <div class="d-flex align-items-center">
                    <div class="me-3">
                      ${StarRating.render(user.tdahLevel, 'fs-4')}
                    </div>
                    <div>
                      <span class="badge bg-light text-dark">${this.getLevelCategory(user.tdahLevel)}</span>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 text-md-end mt-3 mt-md-0">
                  <a href="#/results" class="btn btn-light">
                    <i class="bi bi-bar-chart me-2"></i>Ver Detalles
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderModules(user) {
    if (!user.hasCompletedTest) {
      return ''
    }

    const modules = this.testService.getModulesForLevel(user.tdahLevel)
    
    if (modules.length === 0) {
      return `
        <div class="text-center">
          <i class="bi bi-info-circle text-info" style="font-size: 3rem;"></i>
          <h4 class="mt-3">No hay módulos disponibles</h4>
          <p class="text-muted">Contacta a soporte para más información</p>
        </div>
      `
    }

    return `
      <div class="row">
        <div class="col-12">
          <h4 class="mb-4">
            <i class="bi bi-mortarboard me-2 text-primary"></i>
            Módulos Recomendados para tu Nivel
          </h4>
        </div>
        
        ${modules.map((module, index) => `
          <div class="col-lg-6 col-xl-4 mb-4">
            <div class="card h-100 border-0 shadow-sm hover-card module-card" data-module-id="${index}">
              <div class="card-body p-4">
                <div class="d-flex justify-content-between align-items-start mb-3">
                  <div class="module-icon">
                    <i class="bi ${this.getModuleIcon(module.difficulty)} text-primary" style="font-size: 2rem;"></i>
                  </div>
                  <span class="badge ${this.getDifficultyBadgeClass(module.difficulty)}">
                    ${module.difficulty}
                  </span>
                </div>
                
                <h5 class="card-title mb-3">${module.title}</h5>
                
                <div class="module-meta mb-3">
                  <div class="d-flex align-items-center text-muted mb-2">
                    <i class="bi bi-clock me-2"></i>
                    <span>${module.duration}</span>
                  </div>
                  <div class="d-flex align-items-center text-muted">
                    <i class="bi bi-speedometer2 me-2"></i>
                    <span>${module.difficulty}</span>
                  </div>
                </div>

                <div class="progress mb-3" style="height: 6px;">
                  <div class="progress-bar bg-success" style="width: ${Math.floor(Math.random() * 100)}%"></div>
                </div>

                <button class="btn btn-primary w-100" onclick="startModule(${index})">
                  <i class="bi bi-play-circle me-2"></i>Comenzar Módulo
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Modal para módulos -->
      <div class="modal fade" id="moduleModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">
                <i class="bi bi-book me-2"></i><span id="modalModuleTitle"></span>
              </h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="modalModuleContent">
              <!-- Contenido del módulo se carga aquí -->
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
              <button type="button" class="btn btn-success" onclick="completeCurrentModule()">
                <i class="bi bi-check-circle me-2"></i>Marcar como Completado
              </button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  getModuleIcon(difficulty) {
    const icons = {
      'Fácil': 'bi-brightness-high',
      'Intermedio': 'bi-lightning',
      'Avanzado': 'bi-gear',
      'Crítico': 'bi-exclamation-triangle'
    }
    return icons[difficulty] || 'bi-book'
  }

  getDifficultyBadgeClass(difficulty) {
    const classes = {
      'Fácil': 'bg-success',
      'Intermedio': 'bg-warning',
      'Avanzado': 'bg-info',
      'Crítico': 'bg-danger'
    }
    return classes[difficulty] || 'bg-secondary'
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
    const user = this.authService.getCurrentUser()
    
    // Funciones globales para el manejo de módulos
    window.startModule = (moduleIndex) => this.startModule(moduleIndex, user)
    window.completeCurrentModule = () => this.completeCurrentModule()
    window.handleLogout = () => this.authService.logout()

    // Agregar efectos hover a las cards
    this.addHoverEffects()
  }

  startModule(moduleIndex, user) {
    const modules = this.testService.getModulesForLevel(user.tdahLevel)
    const module = modules[moduleIndex]
    
    if (!module) return

    // Establecer módulo actual
    this.currentModuleIndex = moduleIndex

    // Configurar modal
    document.getElementById('modalModuleTitle').textContent = module.title
    document.getElementById('modalModuleContent').innerHTML = this.getModuleContent(module)

    // Mostrar modal
    const modal = new bootstrap.Modal(document.getElementById('moduleModal'))
    modal.show()
  }

  getModuleContent(module) {
    // Contenido de ejemplo para diferentes tipos de módulos
    const contents = {
      'Técnicas de Concentración Básicas': `
        <h6 class="text-primary mb-3">Objetivos del Módulo</h6>
        <ul class="list-group list-group-flush mb-4">
          <li class="list-group-item border-0">✓ Aprender técnicas básicas de concentración</li>
          <li class="list-group-item border-0">✓ Implementar rutinas diarias</li>
          <li class="list-group-item border-0">✓ Identificar distractores comunes</li>
        </ul>
        
        <h6 class="text-primary mb-3">Contenido</h6>
        <p>Este módulo te enseñará técnicas fundamentales para mejorar tu concentración y mantener el foco en tareas importantes.</p>
        
        <div class="alert alert-info">
          <i class="bi bi-lightbulb me-2"></i>
          <strong>Tip:</strong> Practica estas técnicas durante 10-15 minutos diarios para ver mejores resultados.
        </div>
      `,
      
      'Gestión del Tiempo': `
        <h6 class="text-primary mb-3">Técnicas de Gestión del Tiempo</h6>
        <div class="row g-3 mb-4">
          <div class="col-md-6">
            <div class="card bg-light">
              <div class="card-body text-center">
                <i class="bi bi-clock text-primary fs-1"></i>
                <h6 class="mt-2">Técnica Pomodoro</h6>
                <small>25 min trabajo + 5 min descanso</small>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="card bg-light">
              <div class="card-body text-center">
                <i class="bi bi-list-task text-success fs-1"></i>
                <h6 class="mt-2">Lista de Prioridades</h6>
                <small>Organiza tareas por importancia</small>
              </div>
            </div>
          </div>
        </div>
        
        <div class="alert alert-success">
          <i class="bi bi-check-circle me-2"></i>
          <strong>Recomendación:</strong> Comienza con sesiones cortas y aumenta gradualmente.
        </div>
      `,
      
      'Control de Impulsos': `
        <h6 class="text-primary mb-3">Estrategias de Autocontrol</h6>
        <p>Aprende técnicas avanzadas para manejar impulsos y tomar decisiones más reflexivas.</p>
        
        <h6 class="text-secondary mb-2">Técnica de la Pausa</h6>
        <ol class="mb-4">
          <li>Identifica el impulso</li>
          <li>Toma una respiración profunda</li>
          <li>Cuenta hasta 10</li>
          <li>Evalúa las consecuencias</li>
          <li>Decide conscientemente</li>
        </ol>
        
        <div class="alert alert-warning">
          <i class="bi bi-exclamation-triangle me-2"></i>
          <strong>Importante:</strong> La práctica constante es clave para dominar estas técnicas.
        </div>
      `
    }

    return contents[module.title] || `
      <h6 class="text-primary mb-3">Módulo: ${module.title}</h6>
      <p>Este módulo te ayudará a desarrollar habilidades específicas para manejar los síntomas del TDAH.</p>
      
      <div class="text-center py-4">
        <i class="bi bi-gear text-muted" style="font-size: 3rem;"></i>
        <p class="text-muted mt-2">Contenido en desarrollo</p>
      </div>
      
      <div class="alert alert-info">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Duración estimada:</strong> ${module.duration}
      </div>
    `
  }

  completeCurrentModule() {
    if (this.currentModuleIndex === undefined) return

    // Simular completar módulo
    const alert = document.createElement('div')
    alert.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3'
    alert.style.zIndex = '9999'
    alert.innerHTML = `
      <i class="bi bi-check-circle me-2"></i>
      ¡Módulo completado exitosamente!
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `
    
    document.body.appendChild(alert)
    
    // Cerrar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('moduleModal'))
    modal.hide()
    
    // Remover alerta después de 3 segundos
    setTimeout(() => {
      if (alert.parentNode) {
        alert.remove()
      }
    }, 3000)
  }

  addHoverEffects() {
    const moduleCards = document.querySelectorAll('.module-card')
    moduleCards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)'
        this.style.transition = 'transform 0.3s ease'
      })
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)'
      })
    })
  }

  afterRender() {
    window.handleLogout = () => {
      this.authService.logout()
    }
  }
}