import { AuthService } from '../services/AuthService.js'

export class Navbar {
  constructor() {
    this.authService = new AuthService()
  }

  render() {
    const user = this.authService.getCurrentUser()
    
    if (!user) return ''

    return `
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
        <div class="container">
          <a class="navbar-brand fw-bold" href="#/home">
            <i class="bi bi-brain me-2"></i>MenteClara
          </a>
          
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav me-auto">
              <li class="nav-item">
                <a class="nav-link" href="#/home">
                  <i class="bi bi-house me-1"></i>Inicio
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#/test">
                  <i class="bi bi-clipboard-check me-1"></i>Evaluación
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#/modules">
                  <i class="bi bi-book me-1"></i>Módulos
                </a>
              </li>
              ${user.isAdmin ? `
              <li class="nav-item">
                <a class="nav-link" href="#/admin">
                  <i class="bi bi-gear me-1"></i>Admin
                </a>
              </li>
              ` : ''}
            </ul>
            
            <div class="navbar-nav">
              <div class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  <i class="bi bi-person-circle me-1"></i>${user.name}
                </a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="#/results">
                    <i class="bi bi-bar-chart me-1"></i>Mis Resultados
                  </a></li>
                  <li><hr class="dropdown-divider"></li>
                  <li><a class="dropdown-item" href="#" onclick="handleLogout()">
                    <i class="bi bi-box-arrow-right me-1"></i>Cerrar Sesión
                  </a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    `
  }
}