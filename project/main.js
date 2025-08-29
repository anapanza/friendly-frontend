import './style.css'
import { Router } from './src/router/Router.js'
import { AuthService } from './src/services/AuthService.js'

// Inicializar la aplicación
class App {
  constructor() {
    this.router = new Router()
    this.authService = new AuthService()
    this.init()
  }

  init() {
    // Verificar si hay una sesión activa
    const currentUser = this.authService.getCurrentUser()
    
    // Configurar el router
    this.router.init()
    
    // Si hay usuario logueado y está en login/register, redirigir a home
    if (currentUser && (window.location.hash === '#/login' || window.location.hash === '#/register' || window.location.hash === '')) {
      this.router.navigate('/home')
    } else if (!currentUser && window.location.hash !== '#/login' && window.location.hash !== '#/register' && window.location.hash !== '') {
      this.router.navigate('/login')
    }
  }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new App()
})