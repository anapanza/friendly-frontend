export class AdminService {
  constructor() {
    this.storageKey = 'menteclara_admin_data'
    this.initializeMockData()
  }

  initializeMockData() {
    // Generar datos de ejemplo si no existen
    if (!localStorage.getItem(this.storageKey)) {
      const mockData = this.generateMockData()
      localStorage.setItem(this.storageKey, JSON.stringify(mockData))
    }
  }

  generateMockData() {
    const names = [
      'Ana García', 'Carlos López', 'María Rodríguez', 'José Martínez', 'Laura Sánchez',
      'David González', 'Carmen Pérez', 'Miguel Torres', 'Isabel Ruiz', 'Francisco Morales',
      'Elena Jiménez', 'Antonio Álvarez', 'Pilar Romero', 'Manuel Navarro', 'Rosa Herrera'
    ]

    const patients = names.map((name, index) => ({
      id: `patient_${index + 1}`,
      name,
      email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      hasCompletedTest: Math.random() > 0.3,
      tdahLevel: Math.random() > 0.3 ? Math.floor(Math.random() * 5) + 1 : null,
      completedModules: Math.floor(Math.random() * 8),
      totalModules: Math.floor(Math.random() * 12) + 5,
      lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      isActive: Math.random() > 0.1
    }))

    const modules = [
      {
        id: 'mod_1',
        title: 'Técnicas de Concentración Básicas',
        level: 1,
        difficulty: 'Fácil',
        duration: '15 min',
        description: 'Aprende técnicas fundamentales para mejorar tu concentración',
        status: 'active',
        completions: 45,
        content: '<h6>Contenido del módulo...</h6>',
        createdAt: new Date().toISOString()
      },
      {
        id: 'mod_2',
        title: 'Gestión del Tiempo Avanzada',
        level: 3,
        difficulty: 'Intermedio',
        duration: '30 min',
        description: 'Estrategias avanzadas para la gestión efectiva del tiempo',
        status: 'active',
        completions: 32,
        content: '<h6>Contenido del módulo...</h6>',
        createdAt: new Date().toISOString()
      },
      {
        id: 'mod_3',
        title: 'Control de Impulsos',
        level: 4,
        difficulty: 'Avanzado',
        duration: '45 min',
        description: 'Técnicas para el control de impulsos y autorregulación',
        status: 'draft',
        completions: 18,
        content: '<h6>Contenido del módulo...</h6>',
        createdAt: new Date().toISOString()
      }
    ]

    return { patients, modules }
  }

  getAdminData() {
    const data = localStorage.getItem(this.storageKey)
    return data ? JSON.parse(data) : { patients: [], modules: [] }
  }

  saveAdminData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data))
  }

  // Métodos para estadísticas del sistema
  getSystemStats() {
    const data = this.getAdminData()
    const patients = data.patients || []
    
    const completedTests = patients.filter(p => p.hasCompletedTest).length
    const newUsersThisWeek = patients.filter(p => {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      return new Date(p.createdAt) > weekAgo
    }).length

    const totalModulesCompleted = patients.reduce((sum, p) => sum + (p.completedModules || 0), 0)
    const averageLevel = patients
      .filter(p => p.tdahLevel)
      .reduce((sum, p, _, arr) => sum + p.tdahLevel / arr.length, 0) || 0

    return {
      totalUsers: patients.length,
      completedTests,
      newUsersThisWeek,
      totalModules: data.modules?.length || 0,
      modulesCompleted: Math.floor(totalModulesCompleted / 7), // Simulado para "hoy"
      averageLevel
    }
  }

  // Métodos para gestión de pacientes
  getAllPatients() {
    const data = this.getAdminData()
    return data.patients || []
  }

  getPatientById(patientId) {
    const patients = this.getAllPatients()
    return patients.find(p => p.id === patientId)
  }

  updatePatient(patientId, updates) {
    const data = this.getAdminData()
    const patientIndex = data.patients.findIndex(p => p.id === patientId)
    
    if (patientIndex !== -1) {
      data.patients[patientIndex] = { ...data.patients[patientIndex], ...updates }
      this.saveAdminData(data)
      return data.patients[patientIndex]
    }
    
    return null
  }

  // Métodos para gestión de módulos
  getAllModules() {
    const data = this.getAdminData()
    return data.modules || []
  }

  getModuleById(moduleId) {
    const modules = this.getAllModules()
    return modules.find(m => m.id === moduleId)
  }

  createModule(moduleData) {
    const data = this.getAdminData()
    const newModule = {
      id: `mod_${Date.now()}`,
      ...moduleData,
      createdAt: new Date().toISOString(),
      completions: 0,
      status: 'draft'
    }
    
    data.modules = data.modules || []
    data.modules.push(newModule)
    this.saveAdminData(data)
    
    return newModule
  }

  updateModule(moduleId, updates) {
    const data = this.getAdminData()
    const moduleIndex = data.modules.findIndex(m => m.id === moduleId)
    
    if (moduleIndex !== -1) {
      data.modules[moduleIndex] = { ...data.modules[moduleIndex], ...updates }
      this.saveAdminData(data)
      return data.modules[moduleIndex]
    }
    
    return null
  }

  deleteModule(moduleId) {
    const data = this.getAdminData()
    data.modules = data.modules.filter(m => m.id !== moduleId)
    this.saveAdminData(data)
  }

  // Métodos para actividad y logs
  getRecentActivity() {
    return [
      {
        icon: 'bi-person-plus',
        type: 'success',
        title: 'Nuevo usuario registrado',
        description: 'María González se registró en la plataforma',
        time: 'Hace 5 min'
      },
      {
        icon: 'bi-clipboard-check',
        type: 'info',
        title: 'Test completado',
        description: 'Carlos López completó la evaluación TDAH',
        time: 'Hace 15 min'
      },
      {
        icon: 'bi-book',
        type: 'warning',
        title: 'Módulo completado',
        description: 'Ana García completó "Técnicas de Concentración"',
        time: 'Hace 1 hora'
      },
      {
        icon: 'bi-gear',
        type: 'secondary',
        title: 'Módulo actualizado',
        description: 'Se actualizó el módulo "Control de Impulsos"',
        time: 'Hace 2 horas'
      },
      {
        icon: 'bi-shield-check',
        type: 'success',
        title: 'Backup completado',
        description: 'Respaldo automático de datos realizado',
        time: 'Hace 3 horas'
      }
    ]
  }

  getLevelDistribution() {
    const patients = this.getAllPatients()
    const distribution = [1, 2, 3, 4, 5].map(level => {
      const count = patients.filter(p => p.tdahLevel === level).length
      const percentage = patients.length > 0 ? Math.round((count / patients.length) * 100) : 0
      
      return {
        level,
        category: this.getLevelCategory(level),
        count,
        percentage
      }
    })
    
    return distribution
  }

  getActivityLog() {
    return [
      {
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        userName: 'María González',
        action: 'Registro',
        actionType: 'login',
        details: 'Nuevo usuario registrado',
        ip: '192.168.1.100'
      },
      {
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        userName: 'Carlos López',
        action: 'Test Completado',
        actionType: 'test',
        details: 'Evaluación TDAH finalizada - Nivel 3',
        ip: '192.168.1.101'
      },
      {
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        userName: 'Ana García',
        action: 'Módulo Completado',
        actionType: 'module',
        details: 'Técnicas de Concentración Básicas',
        ip: '192.168.1.102'
      },
      {
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        userName: 'José Martínez',
        action: 'Login',
        actionType: 'login',
        details: 'Inicio de sesión exitoso',
        ip: '192.168.1.103'
      }
    ]
  }

  getPatientTimeline(patientId) {
    return [
      {
        icon: 'bi-person-plus',
        type: 'success',
        title: 'Usuario registrado',
        description: 'Se registró en la plataforma',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        icon: 'bi-clipboard-check',
        type: 'info',
        title: 'Test completado',
        description: 'Completó la evaluación TDAH',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        icon: 'bi-book',
        type: 'warning',
        title: 'Primer módulo',
        description: 'Completó "Técnicas de Concentración"',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        icon: 'bi-trophy',
        type: 'success',
        title: 'Progreso significativo',
        description: 'Completó 3 módulos consecutivos',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]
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

  // Método para exportar datos
  exportToCsv(patients) {
    const headers = ['Nombre', 'Email', 'Nivel TDAH', 'Test Completado', 'Módulos Completados', 'Fecha Registro', 'Última Actividad']
    const csvRows = [headers.join(',')]
    
    patients.forEach(patient => {
      const row = [
        patient.name,
        patient.email,
        patient.tdahLevel || 'Sin evaluar',
        patient.hasCompletedTest ? 'Sí' : 'No',
        patient.completedModules || 0,
        new Date(patient.createdAt).toLocaleDateString('es-ES'),
        patient.lastActivity ? new Date(patient.lastActivity).toLocaleDateString('es-ES') : 'Nunca'
      ]
      csvRows.push(row.join(','))
    })
    
    return csvRows.join('\n')
  }

  // Métodos para estadísticas avanzadas
  getPatientsByLevel(level) {
    const patients = this.getAllPatients()
    return patients.filter(p => p.tdahLevel === level)
  }

  getActivePatients() {
    const patients = this.getAllPatients()
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    return patients.filter(p => p.lastActivity && new Date(p.lastActivity) > weekAgo)
  }

  getModuleCompletionStats() {
    const patients = this.getAllPatients()
    const modules = this.getAllModules()
    
    return modules.map(module => ({
      ...module,
      completionRate: this.calculateModuleCompletionRate(module.id),
      averageTime: this.calculateAverageCompletionTime(module.id)
    }))
  }

  calculateModuleCompletionRate(moduleId) {
    // Simular cálculo de tasa de finalización
    return Math.floor(Math.random() * 100)
  }

  calculateAverageCompletionTime(moduleId) {
    // Simular tiempo promedio de finalización
    const times = ['12 min', '18 min', '25 min', '32 min', '40 min']
    return times[Math.floor(Math.random() * times.length)]
  }

  // Métodos para búsqueda y filtrado
  searchPatients(query) {
    const patients = this.getAllPatients()
    const lowercaseQuery = query.toLowerCase()
    
    return patients.filter(patient => 
      patient.name.toLowerCase().includes(lowercaseQuery) ||
      patient.email.toLowerCase().includes(lowercaseQuery)
    )
  }

  filterPatientsByLevel(level) {
    const patients = this.getAllPatients()
    return patients.filter(p => p.tdahLevel === level)
  }

  filterPatientsByTestStatus(hasCompleted) {
    const patients = this.getAllPatients()
    return patients.filter(p => p.hasCompletedTest === hasCompleted)
  }

  // Métodos para reportes
  generateWeeklyReport() {
    const patients = this.getAllPatients()
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    
    const newPatients = patients.filter(p => new Date(p.createdAt) > weekAgo)
    const activePatients = patients.filter(p => p.lastActivity && new Date(p.lastActivity) > weekAgo)
    const completedTests = patients.filter(p => p.hasCompletedTest && new Date(p.lastActivity) > weekAgo)
    
    return {
      period: 'Última semana',
      newPatients: newPatients.length,
      activePatients: activePatients.length,
      completedTests: completedTests.length,
      averageLevel: this.calculateAverageLevel(completedTests)
    }
  }

  generateMonthlyReport() {
    const patients = this.getAllPatients()
    const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    
    const newPatients = patients.filter(p => new Date(p.createdAt) > monthAgo)
    const activePatients = patients.filter(p => p.lastActivity && new Date(p.lastActivity) > monthAgo)
    const completedTests = patients.filter(p => p.hasCompletedTest)
    
    return {
      period: 'Último mes',
      newPatients: newPatients.length,
      activePatients: activePatients.length,
      completedTests: completedTests.length,
      averageLevel: this.calculateAverageLevel(completedTests)
    }
  }

  calculateAverageLevel(patients) {
    const patientsWithLevel = patients.filter(p => p.tdahLevel)
    if (patientsWithLevel.length === 0) return 0
    
    const sum = patientsWithLevel.reduce((total, p) => total + p.tdahLevel, 0)
    return sum / patientsWithLevel.length
  }

  // Métodos para gestión de usuarios admin
  promoteToAdmin(patientId) {
    return this.updatePatient(patientId, { isAdmin: true })
  }

  revokeAdminAccess(patientId) {
    return this.updatePatient(patientId, { isAdmin: false })
  }

  // Método para backup de datos
  backupData() {
    const data = this.getAdminData()
    const backup = {
      ...data,
      backupDate: new Date().toISOString(),
      version: '1.0'
    }
    
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `menteclara_backup_${new Date().toISOString().split('T')[0]}.json`
    a.click()
    window.URL.revokeObjectURL(url)
  }
}