import { Navbar } from '../components/Navbar.js'
import { AuthService } from '../services/AuthService.js'
import { AdminService } from '../services/AdminService.js'
import { StarRating } from '../components/StarRating.js'

export class AdminPage {
  constructor() {
    this.authService = new AuthService()
    this.adminService = new AdminService()
    this.navbar = new Navbar()
    this.currentView = 'dashboard'
  }

  render() {
    const user = this.authService.getCurrentUser()
    
    if (!user || !user.isAdmin) {
      return `
        <div class="container mt-5 pt-5">
          <div class="text-center">
            <i class="bi bi-shield-exclamation text-danger" style="font-size: 4rem;"></i>
            <h3 class="mt-3 text-danger">Acceso Denegado</h3>
            <p class="text-muted">No tienes permisos para acceder al panel de administración</p>
            <a href="#/home" class="btn btn-primary">Volver al Inicio</a>
          </div>
        </div>
      `
    }

    return `
      ${this.navbar.render()}
      
      <div class="container-fluid mt-5 pt-4">
        <div class="row">
          <!-- Sidebar -->
          <div class="col-md-3 col-lg-2">
            <div class="admin-sidebar bg-white shadow-sm rounded p-3 sticky-top" style="top: 80px;">
              <h5 class="text-primary mb-3">
                <i class="bi bi-gear me-2"></i>Panel Admin
              </h5>
              
              <nav class="nav flex-column">
                <a class="nav-link admin-nav-link ${this.currentView === 'dashboard' ? 'active' : ''}" 
                   href="#" onclick="switchAdminView('dashboard')">
                  <i class="bi bi-speedometer2 me-2"></i>Dashboard
                </a>
                <a class="nav-link admin-nav-link ${this.currentView === 'patients' ? 'active' : ''}" 
                   href="#" onclick="switchAdminView('patients')">
                  <i class="bi bi-people me-2"></i>Pacientes
                </a>
                <a class="nav-link admin-nav-link ${this.currentView === 'modules' ? 'active' : ''}" 
                   href="#" onclick="switchAdminView('modules')">
                  <i class="bi bi-book me-2"></i>Módulos
                </a>
                <a class="nav-link admin-nav-link ${this.currentView === 'analytics' ? 'active' : ''}" 
                   href="#" onclick="switchAdminView('analytics')">
                  <i class="bi bi-bar-chart me-2"></i>Analíticas
                </a>
                <a class="nav-link admin-nav-link ${this.currentView === 'settings' ? 'active' : ''}" 
                   href="#" onclick="switchAdminView('settings')">
                  <i class="bi bi-sliders me-2"></i>Configuración
                </a>
              </nav>
            </div>
          </div>

          <!-- Main Content -->
          <div class="col-md-9 col-lg-10">
            <div id="adminContent">
              ${this.renderCurrentView()}
            </div>
          </div>
        </div>
      </div>

      <!-- Modal para crear/editar módulos -->
      ${this.renderModuleModal()}
      
      <!-- Modal para ver detalles de paciente -->
      ${this.renderPatientModal()}
    `
  }

  renderCurrentView() {
    switch (this.currentView) {
      case 'dashboard':
        return this.renderDashboard()
      case 'patients':
        return this.renderPatients()
      case 'modules':
        return this.renderModulesManagement()
      case 'analytics':
        return this.renderAnalytics()
      case 'settings':
        return this.renderSettings()
      default:
        return this.renderDashboard()
    }
  }

  renderDashboard() {
    const stats = this.adminService.getSystemStats()
    
    return `
      <div class="admin-dashboard">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold text-primary">Dashboard Administrativo</h2>
          <div class="text-muted">
            <i class="bi bi-calendar me-1"></i>
            ${new Date().toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="row g-4 mb-5">
          <div class="col-md-3">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="stat-icon mb-3">
                  <i class="bi bi-people-fill text-primary" style="font-size: 2.5rem;"></i>
                </div>
                <h3 class="fw-bold text-primary">${stats.totalUsers}</h3>
                <p class="text-muted mb-0">Total Usuarios</p>
                <small class="text-success">
                  <i class="bi bi-arrow-up"></i> +${stats.newUsersThisWeek} esta semana
                </small>
              </div>
            </div>
          </div>

          <div class="col-md-3">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="stat-icon mb-3">
                  <i class="bi bi-clipboard-check-fill text-success" style="font-size: 2.5rem;"></i>
                </div>
                <h3 class="fw-bold text-success">${stats.completedTests}</h3>
                <p class="text-muted mb-0">Tests Completados</p>
                <small class="text-info">
                  ${Math.round((stats.completedTests / stats.totalUsers) * 100)}% de usuarios
                </small>
              </div>
            </div>
          </div>

          <div class="col-md-3">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="stat-icon mb-3">
                  <i class="bi bi-book-fill text-warning" style="font-size: 2.5rem;"></i>
                </div>
                <h3 class="fw-bold text-warning">${stats.totalModules}</h3>
                <p class="text-muted mb-0">Módulos Activos</p>
                <small class="text-muted">
                  ${stats.modulesCompleted} completados hoy
                </small>
              </div>
            </div>
          </div>

          <div class="col-md-3">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="stat-icon mb-3">
                  <i class="bi bi-graph-up text-info" style="font-size: 2.5rem;"></i>
                </div>
                <h3 class="fw-bold text-info">${stats.averageLevel.toFixed(1)}</h3>
                <p class="text-muted mb-0">Nivel Promedio</p>
                <small class="text-muted">
                  De 5.0 máximo
                </small>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="row">
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white border-bottom">
                <h5 class="mb-0">
                  <i class="bi bi-activity me-2"></i>Actividad Reciente
                </h5>
              </div>
              <div class="card-body p-0">
                ${this.renderRecentActivity()}
              </div>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white border-bottom">
                <h5 class="mb-0">
                  <i class="bi bi-pie-chart me-2"></i>Distribución por Niveles
                </h5>
              </div>
              <div class="card-body">
                ${this.renderLevelDistribution()}
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderPatients() {
    const patients = this.adminService.getAllPatients()
    
    return `
      <div class="patients-management">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold text-primary">Gestión de Pacientes</h2>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-primary" onclick="exportPatients()">
              <i class="bi bi-download me-2"></i>Exportar
            </button>
            <div class="input-group" style="width: 300px;">
              <span class="input-group-text">
                <i class="bi bi-search"></i>
              </span>
              <input type="text" class="form-control" placeholder="Buscar pacientes..." 
                     id="patientSearch" onkeyup="filterPatients()">
            </div>
          </div>
        </div>

        <!-- Filtros -->
        <div class="card border-0 shadow-sm mb-4">
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-3">
                <label class="form-label">Filtrar por Nivel</label>
                <select class="form-select" id="levelFilter" onchange="filterPatients()">
                  <option value="">Todos los niveles</option>
                  <option value="1">Nivel 1 - Bajo</option>
                  <option value="2">Nivel 2 - Leve</option>
                  <option value="3">Nivel 3 - Moderado</option>
                  <option value="4">Nivel 4 - Alto</option>
                  <option value="5">Nivel 5 - Crítico</option>
                </select>
              </div>
              <div class="col-md-3">
                <label class="form-label">Estado del Test</label>
                <select class="form-select" id="testStatusFilter" onchange="filterPatients()">
                  <option value="">Todos</option>
                  <option value="completed">Test Completado</option>
                  <option value="pending">Test Pendiente</option>
                </select>
              </div>
              <div class="col-md-3">
                <label class="form-label">Fecha de Registro</label>
                <input type="date" class="form-control" id="dateFilter" onchange="filterPatients()">
              </div>
              <div class="col-md-3 d-flex align-items-end">
                <button class="btn btn-outline-secondary w-100" onclick="clearFilters()">
                  <i class="bi bi-x-circle me-2"></i>Limpiar Filtros
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabla de Pacientes -->
        <div class="card border-0 shadow-sm">
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover mb-0">
                <thead class="table-light">
                  <tr>
                    <th class="border-0 ps-4">Paciente</th>
                    <th class="border-0">Nivel TDAH</th>
                    <th class="border-0">Estado Test</th>
                    <th class="border-0">Módulos</th>
                    <th class="border-0">Registro</th>
                    <th class="border-0">Última Actividad</th>
                    <th class="border-0 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody id="patientsTableBody">
                  ${patients.map(patient => this.renderPatientRow(patient)).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Paginación -->
        <nav class="mt-4">
          <ul class="pagination justify-content-center">
            <li class="page-item disabled">
              <a class="page-link" href="#">Anterior</a>
            </li>
            <li class="page-item active">
              <a class="page-link" href="#">1</a>
            </li>
            <li class="page-item">
              <a class="page-link" href="#">2</a>
            </li>
            <li class="page-item">
              <a class="page-link" href="#">3</a>
            </li>
            <li class="page-item">
              <a class="page-link" href="#">Siguiente</a>
            </li>
          </ul>
        </nav>
      </div>
    `
  }

  renderPatientRow(patient) {
    const statusBadge = patient.hasCompletedTest 
      ? '<span class="badge bg-success">Completado</span>'
      : '<span class="badge bg-warning">Pendiente</span>'
    
    const levelDisplay = patient.tdahLevel 
      ? `
        <div class="d-flex align-items-center">
          ${StarRating.render(patient.tdahLevel, 'fs-6')}
          <span class="ms-2 small text-muted">Nivel ${patient.tdahLevel}</span>
        </div>
      `
      : '<span class="text-muted">Sin evaluar</span>'

    return `
      <tr class="patient-row" data-patient-id="${patient.id}">
        <td class="ps-4">
          <div class="d-flex align-items-center">
            <div class="avatar-circle me-3">
              <i class="bi bi-person-fill text-primary"></i>
            </div>
            <div>
              <div class="fw-semibold">${patient.name}</div>
              <small class="text-muted">${patient.email}</small>
            </div>
          </div>
        </td>
        <td>${levelDisplay}</td>
        <td>${statusBadge}</td>
        <td>
          <span class="badge bg-info">${patient.completedModules || 0}</span>
          <small class="text-muted">/ ${patient.totalModules || 0}</small>
        </td>
        <td>
          <small class="text-muted">
            ${new Date(patient.createdAt).toLocaleDateString('es-ES')}
          </small>
        </td>
        <td>
          <small class="text-muted">
            ${patient.lastActivity ? new Date(patient.lastActivity).toLocaleDateString('es-ES') : 'Nunca'}
          </small>
        </td>
        <td class="text-center">
          <div class="btn-group btn-group-sm">
            <button class="btn btn-outline-primary" onclick="viewPatientDetails('${patient.id}')" 
                    title="Ver detalles">
              <i class="bi bi-eye"></i>
            </button>
            <button class="btn btn-outline-info" onclick="sendMessage('${patient.id}')" 
                    title="Enviar mensaje">
              <i class="bi bi-envelope"></i>
            </button>
            <button class="btn btn-outline-secondary" onclick="generateReport('${patient.id}')" 
                    title="Generar reporte">
              <i class="bi bi-file-text"></i>
            </button>
          </div>
        </td>
      </tr>
    `
  }

  renderModulesManagement() {
    const modules = this.adminService.getAllModules()
    
    return `
      <div class="modules-management">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold text-primary">Gestión de Módulos</h2>
          <button class="btn btn-primary" onclick="createNewModule()">
            <i class="bi bi-plus-circle me-2"></i>Crear Módulo
          </button>
        </div>

        <!-- Filtros de módulos -->
        <div class="card border-0 shadow-sm mb-4">
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-4">
                <label class="form-label">Filtrar por Nivel</label>
                <select class="form-select" id="moduleLevel">
                  <option value="">Todos los niveles</option>
                  <option value="1">Nivel 1</option>
                  <option value="2">Nivel 2</option>
                  <option value="3">Nivel 3</option>
                  <option value="4">Nivel 4</option>
                  <option value="5">Nivel 5</option>
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label">Dificultad</label>
                <select class="form-select" id="moduleDifficulty">
                  <option value="">Todas</option>
                  <option value="Fácil">Fácil</option>
                  <option value="Intermedio">Intermedio</option>
                  <option value="Avanzado">Avanzado</option>
                  <option value="Crítico">Crítico</option>
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label">Estado</label>
                <select class="form-select" id="moduleStatus">
                  <option value="">Todos</option>
                  <option value="active">Activo</option>
                  <option value="draft">Borrador</option>
                  <option value="archived">Archivado</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Lista de Módulos -->
        <div class="row g-4">
          ${modules.map(module => this.renderModuleCard(module)).join('')}
        </div>
      </div>
    `
  }

  renderModuleCard(module) {
    const statusBadge = {
      'active': 'bg-success',
      'draft': 'bg-warning',
      'archived': 'bg-secondary'
    }[module.status] || 'bg-secondary'

    return `
      <div class="col-lg-6 col-xl-4">
        <div class="card border-0 shadow-sm h-100 module-admin-card">
          <div class="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
            <span class="badge ${statusBadge}">${module.status}</span>
            <div class="dropdown">
              <button class="btn btn-sm btn-outline-secondary" data-bs-toggle="dropdown">
                <i class="bi bi-three-dots"></i>
              </button>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#" onclick="editModule('${module.id}')">
                  <i class="bi bi-pencil me-2"></i>Editar
                </a></li>
                <li><a class="dropdown-item" href="#" onclick="duplicateModule('${module.id}')">
                  <i class="bi bi-copy me-2"></i>Duplicar
                </a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item text-danger" href="#" onclick="deleteModule('${module.id}')">
                  <i class="bi bi-trash me-2"></i>Eliminar
                </a></li>
              </ul>
            </div>
          </div>
          
          <div class="card-body">
            <h6 class="card-title">${module.title}</h6>
            <p class="card-text text-muted small">${module.description}</p>
            
            <div class="module-meta mb-3">
              <div class="row g-2 text-center">
                <div class="col-4">
                  <div class="bg-light rounded p-2">
                    <small class="text-muted d-block">Nivel</small>
                    <strong class="text-primary">${module.level}</strong>
                  </div>
                </div>
                <div class="col-4">
                  <div class="bg-light rounded p-2">
                    <small class="text-muted d-block">Duración</small>
                    <strong class="text-success">${module.duration}</strong>
                  </div>
                </div>
                <div class="col-4">
                  <div class="bg-light rounded p-2">
                    <small class="text-muted d-block">Completados</small>
                    <strong class="text-info">${module.completions}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-center">
              <span class="badge ${this.getDifficultyBadgeClass(module.difficulty)}">
                ${module.difficulty}
              </span>
              <button class="btn btn-sm btn-primary" onclick="previewModule('${module.id}')">
                <i class="bi bi-eye me-1"></i>Vista Previa
              </button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderAnalytics() {
    return `
      <div class="analytics-dashboard">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold text-primary">Analíticas y Reportes</h2>
          <div class="btn-group">
            <button class="btn btn-outline-primary" onclick="generateReport('weekly')">
              <i class="bi bi-file-earmark-bar-graph me-2"></i>Reporte Semanal
            </button>
            <button class="btn btn-outline-success" onclick="generateReport('monthly')">
              <i class="bi bi-calendar-month me-2"></i>Reporte Mensual
            </button>
          </div>
        </div>

        <div class="row g-4 mb-4">
          <!-- Gráfico de Tendencias -->
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
                <h5 class="mb-0">
                  <i class="bi bi-graph-up me-2"></i>Tendencias de Registro
                </h5>
              </div>
              <div class="card-body">
                <div class="chart-placeholder text-center py-5">
                  <i class="bi bi-bar-chart text-muted" style="font-size: 4rem;"></i>
                  <p class="text-muted mt-3">Gráfico de tendencias</p>
                  <small class="text-muted">Integrar con Chart.js o similar</small>
                </div>
              </div>
            </div>
          </div>

          <!-- Métricas Clave -->
          <div class="col-lg-4">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
                <h5 class="mb-0">
                  <i class="bi bi-bullseye me-2"></i>Métricas Clave
                </h5>
              </div>
              <div class="card-body">
                <div class="metric-item mb-3">
                  <div class="d-flex justify-content-between">
                    <span class="text-muted">Tasa de Finalización</span>
                    <strong class="text-success">78%</strong>
                  </div>
                  <div class="progress mt-1" style="height: 4px;">
                    <div class="progress-bar bg-success" style="width: 78%"></div>
                  </div>
                </div>

                <div class="metric-item mb-3">
                  <div class="d-flex justify-content-between">
                    <span class="text-muted">Engagement Rate</span>
                    <strong class="text-info">65%</strong>
                  </div>
                  <div class="progress mt-1" style="height: 4px;">
                    <div class="progress-bar bg-info" style="width: 65%"></div>
                  </div>
                </div>

                <div class="metric-item">
                  <div class="d-flex justify-content-between">
                    <span class="text-muted">Retención 7 días</span>
                    <strong class="text-warning">45%</strong>
                  </div>
                  <div class="progress mt-1" style="height: 4px;">
                    <div class="progress-bar bg-warning" style="width: 45%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabla de Actividad Detallada -->
        <div class="card border-0 shadow-sm">
          <div class="card-header bg-white">
            <h5 class="mb-0">
              <i class="bi bi-list-ul me-2"></i>Log de Actividad Detallado
            </h5>
          </div>
          <div class="card-body p-0">
            ${this.renderActivityLog()}
          </div>
        </div>
      </div>
    `
  }

  renderRecentActivity() {
    const activities = this.adminService.getRecentActivity()
    
    return `
      <div class="list-group list-group-flush">
        ${activities.map(activity => `
          <div class="list-group-item border-0 py-3">
            <div class="d-flex align-items-center">
              <div class="activity-icon me-3">
                <i class="bi ${activity.icon} text-${activity.type}"></i>
              </div>
              <div class="flex-grow-1">
                <div class="fw-semibold">${activity.title}</div>
                <small class="text-muted">${activity.description}</small>
              </div>
              <small class="text-muted">${activity.time}</small>
            </div>
          </div>
        `).join('')}
      </div>
    `
  }

  renderLevelDistribution() {
    const distribution = this.adminService.getLevelDistribution()
    
    return `
      <div class="level-distribution">
        ${distribution.map(level => `
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div class="d-flex align-items-center">
              ${StarRating.render(level.level, 'fs-6')}
              <span class="ms-2">${level.category}</span>
            </div>
            <div class="text-end">
              <div class="fw-bold">${level.count}</div>
              <small class="text-muted">${level.percentage}%</small>
            </div>
          </div>
          <div class="progress mb-3" style="height: 6px;">
            <div class="progress-bar bg-${StarRating.getLevelColor(level.level)}" 
                 style="width: ${level.percentage}%"></div>
          </div>
        `).join('')}
      </div>
    `
  }

  renderActivityLog() {
    const logs = this.adminService.getActivityLog()
    
    return `
      <div class="table-responsive">
        <table class="table table-sm mb-0">
          <thead class="table-light">
            <tr>
              <th class="border-0">Timestamp</th>
              <th class="border-0">Usuario</th>
              <th class="border-0">Acción</th>
              <th class="border-0">Detalles</th>
              <th class="border-0">IP</th>
            </tr>
          </thead>
          <tbody>
            ${logs.map(log => `
              <tr>
                <td class="text-muted small">${new Date(log.timestamp).toLocaleString('es-ES')}</td>
                <td>${log.userName}</td>
                <td>
                  <span class="badge bg-${log.actionType === 'login' ? 'success' : log.actionType === 'test' ? 'info' : 'secondary'}">
                    ${log.action}
                  </span>
                </td>
                <td class="small text-muted">${log.details}</td>
                <td class="small text-muted">${log.ip}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `
  }

  renderModuleModal() {
    return `
      <!-- Modal para Crear/Editar Módulo -->
      <div class="modal fade" id="moduleModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">
                <i class="bi bi-book me-2"></i><span id="moduleModalTitle">Crear Módulo</span>
              </h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <form id="moduleForm">
                <div class="row g-3">
                  <div class="col-md-8">
                    <label class="form-label">Título del Módulo</label>
                    <input type="text" class="form-control" id="moduleTitle" required>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Nivel TDAH</label>
                    <select class="form-select" id="moduleTargetLevel" required>
                      <option value="">Seleccionar</option>
                      <option value="1">Nivel 1 - Bajo</option>
                      <option value="2">Nivel 2 - Leve</option>
                      <option value="3">Nivel 3 - Moderado</option>
                      <option value="4">Nivel 4 - Alto</option>
                      <option value="5">Nivel 5 - Crítico</option>
                    </select>
                  </div>
                  
                  <div class="col-md-6">
                    <label class="form-label">Dificultad</label>
                    <select class="form-select" id="moduleDifficultySelect" required>
                      <option value="">Seleccionar</option>
                      <option value="Fácil">Fácil</option>
                      <option value="Intermedio">Intermedio</option>
                      <option value="Avanzado">Avanzado</option>
                      <option value="Crítico">Crítico</option>
                    </select>
                  </div>
                  
                  <div class="col-md-6">
                    <label class="form-label">Duración Estimada</label>
                    <input type="text" class="form-control" id="moduleDuration" 
                           placeholder="ej: 30 min" required>
                  </div>

                  <div class="col-12">
                    <label class="form-label">Descripción</label>
                    <textarea class="form-control" id="moduleDescription" rows="3" 
                              placeholder="Breve descripción del módulo"></textarea>
                  </div>

                  <div class="col-12">
                    <label class="form-label">Contenido del Módulo</label>
                    <textarea class="form-control" id="moduleContent" rows="8" 
                              placeholder="Contenido HTML del módulo"></textarea>
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Objetivos de Aprendizaje</label>
                    <textarea class="form-control" id="moduleObjectives" rows="4" 
                              placeholder="Lista de objetivos (uno por línea)"></textarea>
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Recursos Adicionales</label>
                    <textarea class="form-control" id="moduleResources" rows="4" 
                              placeholder="Enlaces y recursos (uno por línea)"></textarea>
                  </div>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
              <button type="button" class="btn btn-primary" onclick="saveModule()">
                <i class="bi bi-save me-2"></i>Guardar Módulo
              </button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderPatientModal() {
    return `
      <!-- Modal para Detalles de Paciente -->
      <div class="modal fade" id="patientModal" tabindex="-1">
        <div class="modal-dialog modal-xl">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">
                <i class="bi bi-person me-2"></i>Detalles del Paciente
              </h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="patientModalContent">
              <!-- Contenido se carga dinámicamente -->
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
              <button type="button" class="btn btn-primary" onclick="generatePatientReport()">
                <i class="bi bi-file-text me-2"></i>Generar Reporte
              </button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderSettings() {
    return `
      <div class="settings-management">
        <h2 class="fw-bold text-primary mb-4">Configuración del Sistema</h2>

        <div class="row g-4">
          <div class="col-lg-6">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
                <h5 class="mb-0">
                  <i class="bi bi-gear me-2"></i>Configuración General
                </h5>
              </div>
              <div class="card-body">
                <form id="generalSettings">
                  <div class="mb-3">
                    <label class="form-label">Nombre de la Aplicación</label>
                    <input type="text" class="form-control" value="MenteClara">
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Email de Contacto</label>
                    <input type="email" class="form-control" value="admin@menteclara.com">
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Máximo Intentos de Test</label>
                    <input type="number" class="form-control" value="3" min="1" max="10">
                  </div>
                  <button type="submit" class="btn btn-primary">
                    <i class="bi bi-save me-2"></i>Guardar Cambios
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
                <h5 class="mb-0">
                  <i class="bi bi-shield-check me-2"></i>Configuración de Seguridad
                </h5>
              </div>
              <div class="card-body">
                <form id="securitySettings">
                  <div class="mb-3">
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="requireEmailVerification" checked>
                      <label class="form-check-label" for="requireEmailVerification">
                        Requerir verificación de email
                      </label>
                    </div>
                  </div>
                  <div class="mb-3">
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="enableTwoFactor">
                      <label class="form-check-label" for="enableTwoFactor">
                        Autenticación de dos factores
                      </label>
                    </div>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Duración de Sesión (horas)</label>
                    <input type="number" class="form-control" value="24" min="1" max="168">
                  </div>
                  <button type="submit" class="btn btn-success">
                    <i class="bi bi-shield-check me-2"></i>Actualizar Seguridad
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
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

  afterRender() {
    // Funciones globales para el panel admin
    window.switchAdminView = (view) => this.switchView(view)
    window.viewPatientDetails = (patientId) => this.viewPatientDetails(patientId)
    window.createNewModule = () => this.createNewModule()
    window.editModule = (moduleId) => this.editModule(moduleId)
    window.saveModule = () => this.saveModule()
    window.filterPatients = () => this.filterPatients()
    window.clearFilters = () => this.clearFilters()
    window.exportPatients = () => this.exportPatients()
    window.generateReport = (type) => this.generateReport(type)
    window.handleLogout = () => this.authService.logout()
  }

  switchView(view) {
    this.currentView = view
    
    // Actualizar navegación activa
    document.querySelectorAll('.admin-nav-link').forEach(link => {
      link.classList.remove('active')
    })
    document.querySelector(`[onclick="switchAdminView('${view}')"]`).classList.add('active')
    
    // Actualizar contenido
    document.getElementById('adminContent').innerHTML = this.renderCurrentView()
    
    // Re-inicializar event listeners si es necesario
    if (view === 'patients') {
      this.initializePatientFilters()
    }
  }

  viewPatientDetails(patientId) {
    const patient = this.adminService.getPatientById(patientId)
    
    if (!patient) return

    const modalContent = `
      <div class="row">
        <div class="col-md-4">
          <div class="card bg-light">
            <div class="card-body text-center">
              <div class="avatar-large mb-3">
                <i class="bi bi-person-circle text-primary" style="font-size: 4rem;"></i>
              </div>
              <h5>${patient.name}</h5>
              <p class="text-muted">${patient.email}</p>
              
              ${patient.tdahLevel ? `
                <div class="mb-3">
                  ${StarRating.render(patient.tdahLevel)}
                  <div class="mt-2">
                    ${StarRating.getLevelBadge(patient.tdahLevel, this.getLevelCategory(patient.tdahLevel))}
                  </div>
                </div>
              ` : '<p class="text-muted">Sin evaluación</p>'}
            </div>
          </div>
        </div>
        
        <div class="col-md-8">
          <div class="row g-3">
            <div class="col-md-6">
              <div class="card border-primary">
                <div class="card-body text-center">
                  <i class="bi bi-clipboard-check text-primary fs-1"></i>
                  <h6 class="mt-2">Estado del Test</h6>
                  <span class="badge ${patient.hasCompletedTest ? 'bg-success' : 'bg-warning'}">
                    ${patient.hasCompletedTest ? 'Completado' : 'Pendiente'}
                  </span>
                </div>
              </div>
            </div>
            
            <div class="col-md-6">
              <div class="card border-info">
                <div class="card-body text-center">
                  <i class="bi bi-book text-info fs-1"></i>
                  <h6 class="mt-2">Módulos</h6>
                  <span class="fw-bold">${patient.completedModules || 0}</span>
                  <small class="text-muted">/ ${patient.totalModules || 0}</small>
                </div>
              </div>
            </div>
            
            <div class="col-12">
              <div class="card">
                <div class="card-header">
                  <h6 class="mb-0">Historial de Actividad</h6>
                </div>
                <div class="card-body">
                  <div class="timeline">
                    ${this.renderPatientTimeline(patient)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderPatientTimeline(patient) {
    const timeline = this.adminService.getPatientTimeline(patient.id)
    
    return timeline.map(event => `
      <div class="timeline-item mb-3">
        <div class="d-flex">
          <div class="timeline-marker me-3">
            <i class="bi ${event.icon} text-${event.type}"></i>
          </div>
          <div class="flex-grow-1">
            <div class="fw-semibold">${event.title}</div>
            <small class="text-muted">${event.description}</small>
            <div class="small text-muted mt-1">${new Date(event.timestamp).toLocaleString('es-ES')}</div>
          </div>
        </div>
      </div>
    `).join('')
  }

  createNewModule() {
    document.getElementById('moduleModalTitle').textContent = 'Crear Nuevo Módulo'
    document.getElementById('moduleForm').reset()
    
    const modal = new bootstrap.Modal(document.getElementById('moduleModal'))
    modal.show()
  }

  editModule(moduleId) {
    const module = this.adminService.getModuleById(moduleId)
    
    if (!module) return

    document.getElementById('moduleModalTitle').textContent = 'Editar Módulo'
    document.getElementById('moduleTitle').value = module.title
    document.getElementById('moduleTargetLevel').value = module.level
    document.getElementById('moduleDifficultySelect').value = module.difficulty
    document.getElementById('moduleDuration').value = module.duration
    document.getElementById('moduleDescription').value = module.description || ''
    document.getElementById('moduleContent').value = module.content || ''
    
    const modal = new bootstrap.Modal(document.getElementById('moduleModal'))
    modal.show()
  }

  saveModule() {
    const form = document.getElementById('moduleForm')
    
    if (!form.checkValidity()) {
      form.classList.add('was-validated')
      return
    }

    const moduleData = {
      title: document.getElementById('moduleTitle').value,
      level: parseInt(document.getElementById('moduleTargetLevel').value),
      difficulty: document.getElementById('moduleDifficultySelect').value,
      duration: document.getElementById('moduleDuration').value,
      description: document.getElementById('moduleDescription').value,
      content: document.getElementById('moduleContent').value,
      objectives: document.getElementById('moduleObjectives')?.value.split('\n').filter(obj => obj.trim()),
      resources: document.getElementById('moduleResources')?.value.split('\n').filter(res => res.trim())
    }

    // Simular guardado
    console.log('Guardando módulo:', moduleData)
    
    // Mostrar confirmación
    this.showToast('Módulo guardado exitosamente', 'success')
    
    // Cerrar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('moduleModal'))
    modal.hide()
    
    // Actualizar vista si estamos en módulos
    if (this.currentView === 'modules') {
      this.switchView('modules')
    }
  }

  filterPatients() {
    const searchTerm = document.getElementById('patientSearch')?.value.toLowerCase() || ''
    const levelFilter = document.getElementById('levelFilter')?.value || ''
    const statusFilter = document.getElementById('testStatusFilter')?.value || ''
    
    const rows = document.querySelectorAll('.patient-row')
    
    rows.forEach(row => {
      const patientName = row.querySelector('.fw-semibold').textContent.toLowerCase()
      const patientEmail = row.querySelector('.text-muted').textContent.toLowerCase()
      const patientLevel = row.dataset.level || ''
      const hasTest = row.dataset.hasTest === 'true'
      
      let showRow = true
      
      // Filtro de búsqueda
      if (searchTerm && !patientName.includes(searchTerm) && !patientEmail.includes(searchTerm)) {
        showRow = false
      }
      
      // Filtro de nivel
      if (levelFilter && patientLevel !== levelFilter) {
        showRow = false
      }
      
      // Filtro de estado del test
      if (statusFilter === 'completed' && !hasTest) {
        showRow = false
      } else if (statusFilter === 'pending' && hasTest) {
        showRow = false
      }
      
      row.style.display = showRow ? '' : 'none'
    })
  }

  clearFilters() {
    document.getElementById('patientSearch').value = ''
    document.getElementById('levelFilter').value = ''
    document.getElementById('testStatusFilter').value = ''
    document.getElementById('dateFilter').value = ''
    this.filterPatients()
  }

  exportPatients() {
    const patients = this.adminService.getAllPatients()
    const csvContent = this.adminService.exportToCsv(patients)
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pacientes_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    
    this.showToast('Datos exportados exitosamente', 'success')
  }

  generateReport(type) {
    this.showToast(`Generando reporte ${type}...`, 'info')
    
    // Simular generación de reporte
    setTimeout(() => {
      this.showToast(`Reporte ${type} generado exitosamente`, 'success')
    }, 2000)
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

  showToast(message, type = 'info') {
    const toast = document.createElement('div')
    toast.className = `toast align-items-center text-white bg-${type} border-0 position-fixed top-0 end-0 m-3`
    toast.style.zIndex = '9999'
    toast.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">
          <i class="bi bi-check-circle me-2"></i>${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `
    
    document.body.appendChild(toast)
    const bsToast = new bootstrap.Toast(toast)
    bsToast.show()
    
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove()
      }
    }, 5000)
  }
}