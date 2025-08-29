import { Navbar } from '../components/Navbar.js'
import { AuthService } from '../services/AuthService.js'
import { TestService } from '../services/TestService.js'

export class TestPage {
  constructor() {
    this.authService = new AuthService()
    this.testService = new TestService()
    this.navbar = new Navbar()
    this.currentQuestion = 0
    this.answers = []
    this.questions = this.testService.getQuestions()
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
        <div class="row justify-content-center">
          <div class="col-md-8 col-lg-6">
            <div class="card border-0 shadow-lg">
              <div class="card-header bg-primary text-white text-center py-4">
                <h3 class="mb-1">
                  <i class="bi bi-clipboard-check me-2"></i>Evaluación TDAH
                </h3>
                <p class="mb-0">Responde honestamente para obtener resultados precisos</p>
              </div>
              
              <div class="card-body p-4">
                <div class="progress mb-4" style="height: 8px;">
                  <div class="progress-bar bg-success" id="progressBar" style="width: 0%"></div>
                </div>
                
                <div id="questionContainer">
                  ${this.renderQuestion()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderQuestion() {
    if (this.currentQuestion >= this.questions.length) {
      return this.renderTestComplete()
    }

    const question = this.questions[this.currentQuestion]
    
    return `
      <div class="question-slide fade-in">
        <div class="mb-4">
          <h5 class="text-primary mb-3">
            Pregunta ${this.currentQuestion + 1} de ${this.questions.length}
          </h5>
          <h4 class="mb-4">${question.text}</h4>
        </div>
        
        <div class="options-container">
          ${question.options.map(option => `
            <div class="form-check mb-3">
              <input 
                class="form-check-input" 
                type="radio" 
                name="answer" 
                id="option${option.value}" 
                value="${option.value}"
              />
              <label class="form-check-label w-100 p-3 rounded border option-label" for="option${option.value}">
                <div class="d-flex align-items-center">
                  <div class="option-number me-3">
                    <span class="badge bg-primary rounded-circle">${option.value}</span>
                  </div>
                  <div class="option-text">
                    ${option.text}
                  </div>
                </div>
              </label>
            </div>
          `).join('')}
        </div>
        
        <div class="d-flex justify-content-between mt-4">
          <button 
            type="button" 
            class="btn btn-outline-secondary" 
            onclick="goToPreviousQuestion()"
            ${this.currentQuestion === 0 ? 'disabled' : ''}
          >
            <i class="bi bi-arrow-left me-2"></i>Anterior
          </button>
          
          <button 
            type="button" 
            class="btn btn-primary" 
            onclick="goToNextQuestion()"
            disabled
            id="nextButton"
          >
            ${this.currentQuestion === this.questions.length - 1 ? 'Finalizar' : 'Siguiente'}
            <i class="bi bi-arrow-right ms-2"></i>
          </button>
        </div>
      </div>
    `
  }

  renderTestComplete() {
    return `
      <div class="text-center">
        <div class="mb-4">
          <i class="bi bi-check-circle-fill text-success" style="font-size: 4rem;"></i>
        </div>
        <h3 class="text-success mb-3">¡Test Completado!</h3>
        <p class="text-muted mb-4">
          Calculando tus resultados y preparando recomendaciones personalizadas...
        </p>
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
      </div>
    `
  }

  afterRender() {
    this.updateProgress()
    this.setupEventListeners()
    
    // Funciones globales para la navegación
    window.goToNextQuestion = () => this.nextQuestion()
    window.goToPreviousQuestion = () => this.previousQuestion()
  }

  setupEventListeners() {
    const options = document.querySelectorAll('input[name="answer"]')
    options.forEach(option => {
      option.addEventListener('change', () => {
        document.getElementById('nextButton').disabled = false
        
        // Agregar efecto visual a la opción seleccionada
        document.querySelectorAll('.option-label').forEach(label => {
          label.classList.remove('border-primary', 'bg-light')
        })
        
        const selectedLabel = document.querySelector(`label[for="${option.id}"]`)
        selectedLabel.classList.add('border-primary', 'bg-light')
      })
    })
  }

  nextQuestion() {
    const selectedOption = document.querySelector('input[name="answer"]:checked')
    
    if (!selectedOption) {
      return
    }

    this.answers[this.currentQuestion] = parseInt(selectedOption.value)
    this.currentQuestion++
    
    if (this.currentQuestion >= this.questions.length) {
      this.completeTest()
    } else {
      this.updateQuestion()
    }
  }

  previousQuestion() {
    if (this.currentQuestion > 0) {
      this.currentQuestion--
      this.updateQuestion()
    }
  }

  updateQuestion() {
    const container = document.getElementById('questionContainer')
    container.innerHTML = this.renderQuestion()
    this.updateProgress()
    this.setupEventListeners()
    
    // Restaurar respuesta anterior si existe
    if (this.answers[this.currentQuestion]) {
      const previousAnswer = document.getElementById(`option${this.answers[this.currentQuestion]}`)
      if (previousAnswer) {
        previousAnswer.checked = true
        document.getElementById('nextButton').disabled = false
        const selectedLabel = document.querySelector(`label[for="option${this.answers[this.currentQuestion]}"]`)
        selectedLabel.classList.add('border-primary', 'bg-light')
      }
    }
  }

  updateProgress() {
    const progress = ((this.currentQuestion) / this.questions.length) * 100
    const progressBar = document.getElementById('progressBar')
    if (progressBar) {
      progressBar.style.width = `${progress}%`
    }
  }

  async completeTest() {
    const container = document.getElementById('questionContainer')
    container.innerHTML = this.renderTestComplete()
    
    // Simular cálculo de resultados
    setTimeout(() => {
      const result = this.testService.calculateResult(this.answers)
      
      // Actualizar usuario con resultados
      this.authService.updateUser({
        hasCompletedTest: true,
        tdahLevel: result.level,
        testResults: result,
        completedAt: new Date().toISOString()
      })
      
      // Guardar resultados en sessionStorage para la página de resultados
      sessionStorage.setItem('testResults', JSON.stringify(result))
      
      // Redirigir a resultados
      window.location.hash = '#/results'
    }, 3000)
  }

  cleanup() {
    // Limpiar funciones globales
    delete window.goToNextQuestion
    delete window.goToPreviousQuestion
  }
}