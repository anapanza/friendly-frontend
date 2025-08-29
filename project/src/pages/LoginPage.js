import { AuthService } from '../services/AuthService.js'

export class LoginPage {
  constructor() {
    this.authService = new AuthService()
  }

  render() {
    return `
      <div class="min-vh-100 d-flex align-items-center bg-light">
        <div class="container">
          <div class="row justify-content-center">
            <div class="col-md-6 col-lg-4">
              <div class="card shadow-lg border-0 rounded-4">
                <div class="card-body p-5">
                  <div class="text-center mb-4">
                    <i class="bi bi-brain text-primary" style="font-size: 3rem;"></i>
                    <h2 class="mt-3 fw-bold text-primary">MenteClara</h2>
                    <p class="text-muted">Evaluación TDAH</p>
                  </div>

                  <form id="loginForm" class="needs-validation" novalidate>
                    <div class="mb-3">
                      <label for="email" class="form-label">Correo Electrónico</label>
                      <div class="input-group">
                        <span class="input-group-text">
                          <i class="bi bi-envelope"></i>
                        </span>
                        <input 
                          type="email" 
                          class="form-control" 
                          id="email" 
                          placeholder="tu@email.com"
                          required
                        />
                        <div class="invalid-feedback">
                          Por favor ingresa un email válido.
                        </div>
                      </div>
                    </div>

                    <div class="mb-4">
                      <label for="password" class="form-label">Contraseña</label>
                      <div class="input-group">
                        <span class="input-group-text">
                          <i class="bi bi-lock"></i>
                        </span>
                        <input 
                          type="password" 
                          class="form-control" 
                          id="password" 
                          placeholder="Tu contraseña"
                          required
                        />
                        <div class="invalid-feedback">
                          La contraseña es obligatoria.
                        </div>
                      </div>
                    </div>

                    <button type="submit" class="btn btn-primary w-100 py-2 mb-3">
                      <i class="bi bi-box-arrow-in-right me-2"></i>Iniciar Sesión
                    </button>
                  </form>

                  <div class="text-center">
                    <p class="mb-0">¿No tienes cuenta?</p>
                    <a href="#/register" class="text-decoration-none">
                      Regístrate aquí
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  afterRender() {
    const form = document.getElementById('loginForm')
    form.addEventListener('submit', (e) => this.handleLogin(e))
  }

  async handleLogin(e) {
    e.preventDefault()
    
    const form = e.target
    if (!form.checkValidity()) {
      form.classList.add('was-validated')
      return
    }

    const formData = new FormData(form)
    const credentials = {
      email: formData.get('email') || document.getElementById('email').value,
      password: formData.get('password') || document.getElementById('password').value
    }

    try {
      const button = form.querySelector('button[type="submit"]')
      button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Iniciando...'
      button.disabled = true

      const result = await this.authService.login(credentials)
      
      if (result.success) {
        window.location.hash = '#/home'
      } else {
        throw new Error(result.error || 'Error al iniciar sesión')
      }
    } catch (error) {
      this.showError('Error al iniciar sesión: ' + error.message)
    } finally {
      const button = form.querySelector('button[type="submit"]')
      button.innerHTML = '<i class="bi bi-box-arrow-in-right me-2"></i>Iniciar Sesión'
      button.disabled = false
    }
  }

  showError(message) {
    const existingAlert = document.querySelector('.alert')
    if (existingAlert) existingAlert.remove()

    const alert = document.createElement('div')
    alert.className = 'alert alert-danger alert-dismissible fade show'
    alert.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `
    
    const form = document.getElementById('loginForm')
    form.parentNode.insertBefore(alert, form)
  }
}