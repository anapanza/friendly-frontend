// Configuración centralizada de endpoints del backend
export const API_ENDPOINTS = {
  // Base URL - se puede configurar según el entorno
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  
  // Autenticación - actualizado para coincidir con el backend real
  AUTH: {
    LOGIN: '/users/login',
    REGISTER: '/users/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email'
  },

  // Usuario - actualizado para coincidir con el backend real
  USER: {
    PROFILE: '/users/me',
    UPDATE_PROFILE: '/user/profile',
    DELETE_ACCOUNT: '/user/account',
    STATS: '/user/stats',
    PROGRESS: '/user/progress',
    PREFERENCES: '/user/preferences'
  },

  // Test TDAH
  TEST: {
    QUESTIONS: '/test/questions',
    SUBMIT: '/test/submit',
    RESULTS: '/test/results',
    LATEST_RESULT: '/test/results/latest',
    HISTORY: '/test/history',
    RETAKE: '/test/retake'
  },

  // Módulos de aprendizaje
  MODULES: {
    LIST: '/modules',
    BY_LEVEL: (level) => `/modules?level=${level}`,
    CONTENT: (id) => `/modules/${id}/content`,
    COMPLETE: (id) => `/modules/${id}/complete`,
    PROGRESS: (id) => `/modules/${id}/progress`,
    FAVORITES: '/modules/favorites'
  },

  // Recursos adicionales
  RESOURCES: {
    ARTICLES: '/resources/articles',
    VIDEOS: '/resources/videos',
    TOOLS: '/resources/tools',
    PROFESSIONALS: '/resources/professionals'
  },

  // Administración (si aplica)
  ADMIN: {
    USERS: '/admin/users',
    USER_DETAILS: (id) => `/admin/users/${id}`,
    UPDATE_USER: (id) => `/admin/users/${id}`,
    DELETE_USER: (id) => `/admin/users/${id}`,
    ANALYTICS: '/admin/analytics',
    SYSTEM_STATS: '/admin/stats',
    ACTIVITY_LOG: '/admin/activity',
    EXPORT_USERS: '/admin/export/users',
    MODULES: '/admin/modules',
    CREATE_MODULE: '/admin/modules',
    UPDATE_MODULE: (id) => `/admin/modules/${id}`,
    DELETE_MODULE: (id) => `/admin/modules/${id}`,
    MODULE_STATS: '/admin/modules/stats',
    REPORTS: '/admin/reports',
    WEEKLY_REPORT: '/admin/reports/weekly',
    MONTHLY_REPORT: '/admin/reports/monthly',
    BACKUP: '/admin/backup',
    SETTINGS: '/admin/settings'
  },

  // Utilidades
  UTILS: {
    HEALTH: '/health',
    VERSION: '/version',
    UPLOAD: '/upload'
  }
}

// Configuración de headers por defecto
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}

// Configuración de timeouts
export const API_CONFIG = {
  TIMEOUT: 10000, // 10 segundos
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000 // 1 segundo
}

// Códigos de estado HTTP comunes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
}