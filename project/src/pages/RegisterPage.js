import { AuthService } from '../services/AuthService.js'

export class RegisterPage {
  constructor() {
    this.authService = new AuthService()
  }

  render() {
    return `
      <div class="min-vh-100 d-flex align-items-center bg-light">
        <div class="container">
          <div class="row justify-content-center">
            <div class="col-md-6 col-lg-5">
              <div class="card shadow-lg border-0 rounded-4">
                <div class="card-body p-5">
                  <div class="text-center mb-4">
                    <i class="bi bi-brain text-primary" style="font-size: 3rem;"></i>
                    <h2 class="mt-3 fw-bold text-primary">Únete a MenteClara</h2>
                    <p class="text-muted">Comienza tu evaluación TDAH</p>
                  </div>

                  <form id="registerForm" class="needs-validation" novalidate>
                    <div class="mb-3">
                      <label for="name" class="form-label">Nombre Completo</label>
                      <div class="input-group">
                        <span class="input-group-text">
                          <i class="bi bi-person"></i>
                        </span>
                        <input 
                          type="text" 
                          class="form-control" 
                          id="name" 
                          placeholder="Tu nombre completo"
                          required
                          minlength="2"
                        />
                        <div class="invalid-feedback">
                          El nombre debe tener al menos 2 caracteres.
                        </div>
                      </div>
                    </div>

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

                    <div class="mb-3">
                      <label for="password" class="form-label">Contraseña</label>
                      <div class="input-group">
                        <span class="input-group-text">
                          <i class="bi bi-lock"></i>
                        </span>
                        <input 
                          type="password" 
                          class="form-control" 
                          id="password" 
                          placeholder="Mínimo 6 caracteres"
                          required
                          minlength="6"
                        />
                        <div class="invalid-feedback">
                          La contraseña debe tener al menos 6 caracteres.
                        </div>
                      </div>
                    </div>

                    <div class="mb-3">
                      <label for="confirmPassword" class="form-label">Confirmar Contraseña</label>
                      <div class="input-group">
                        <span class="input-group-text">
                          <i class="bi bi-lock-fill"></i>
                        </span>
                        <input 
                          type="password" 
                          class="form-control" 
                          id="confirmPassword" 
                          placeholder="Confirma tu contraseña"
                          required
                        />
                        <div class="invalid-feedback">
                          Las contraseñas no coinciden.
                        </div>
                      </div>
                    </div>

                    <div class="mb-4">
                      <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="terms" required>
                        <label class="form-check-label" for="terms">
                          Acepto los <a href="#" class="text-decoration-none">términos y condiciones</a>
                        </label>
                        <div class="invalid-feedback">
                          Debes aceptar los términos y condiciones.
                        </div>
                      </div>
                    </div>

                    <button type="submit" class="btn btn-primary w-100 py-2 mb-3">
                      <i class="bi bi-person-plus me-2"></i>Crear Cuenta
                    </button>
                  </form>

                  <div class="text-center">
                    <p class="mb-0">¿Ya tienes cuenta?</p>
                    <a href="#/login" class="text-decoration-none">
                      Inicia sesión aquí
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
    const form = document.getElementById('registerForm')
    form.addEventListener('submit', (e) => this.handleRegister(e))
    
    // Validación de contraseñas en tiempo real
    const password = document.getElementById('password')
    const confirmPassword = document.getElementById('confirmPassword')
    
    confirmPassword.addEventListener('input', () => {
      if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Las contraseñas no coinciden')
      } else {
        confirmPassword.setCustomValidity('')
      }
    })
  }

  async handleRegister(e) {
    e.preventDefault()
    
    const form = e.target
    if (!form.checkValidity()) {
      form.classList.add('was-validated')
      return
    }

    const formData = new FormData(form)
    const userData = {
      name: formData.get('name') || document.getElementById('name').value,
      email: formData.get('email') || document.getElementById('email').value,
      password: formData.get('password') || document.getElementById('password').value
    }

    try {
      const button = form.querySelector('button[type="submit"]')
      button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Creando cuenta...'
      button.disabled = true

      const result = await this.authService.register(userData)
      
      if (result.success) {
        this.showSuccess('¡Cuenta creada exitosamente! Bienvenido a MenteClara.')
        setTimeout(() => {
          window.location.hash = '#/home'
        }, 2000)
      } else {
        throw new Error(result.error || 'Error al crear la cuenta')
      }
    } catch (error) {
      this.showError('Error al registrar: ' + error.message)
    } finally {
      const button = form.querySelector('button[type="submit"]')
      button.innerHTML = '<i class="bi bi-person-plus me-2"></i>Crear Cuenta'
      button.disabled = false
    }
  }

  showSuccess(message) {
    this.showAlert(message, 'success')
  }

  showError(message) {
    this.showAlert(message, 'danger')
  }

  showAlert(message, type) {
    const existingAlert = document.querySelector('.alert')
    if (existingAlert) existingAlert.remove()

    const alert = document.createElement('div')
    alert.className = `alert alert-${type} alert-dismissible fade show`
    alert.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `
    
    const form = document.getElementById('registerForm')
    form.parentNode.insertBefore(alert, form)
  }
}