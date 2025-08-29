export class Validators {
  
  // Validación de email
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Validación de contraseña
  static isValidPassword(password) {
    return password && password.length >= 6
  }

  // Validación de nombre
  static isValidName(name) {
    return name && name.trim().length >= 2
  }

  // Validación de respuestas del test
  static isValidTestAnswer(answer) {
    return Number.isInteger(answer) && answer >= 1 && answer <= 5
  }

  // Validación de nivel TDAH
  static isValidTDAHLevel(level) {
    return Number.isInteger(level) && level >= 1 && level <= 5
  }

  // Validación de formulario de registro
  static validateRegistrationForm(formData) {
    const errors = []

    if (!this.isValidName(formData.name)) {
      errors.push('El nombre debe tener al menos 2 caracteres')
    }

    if (!this.isValidEmail(formData.email)) {
      errors.push('El email no tiene un formato válido')
    }

    if (!this.isValidPassword(formData.password)) {
      errors.push('La contraseña debe tener al menos 6 caracteres')
    }

    if (formData.password !== formData.confirmPassword) {
      errors.push('Las contraseñas no coinciden')
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Validación de formulario de login
  static validateLoginForm(formData) {
    const errors = []

    if (!this.isValidEmail(formData.email)) {
      errors.push('El email no tiene un formato válido')
    }

    if (!formData.password) {
      errors.push('La contraseña es obligatoria')
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Validación de respuestas del test
  static validateTestAnswers(answers) {
    const errors = []

    if (!Array.isArray(answers)) {
      errors.push('Las respuestas deben ser un array')
      return { isValid: false, errors }
    }

    if (answers.length !== 8) {
      errors.push('Deben ser exactamente 8 respuestas')
    }

    answers.forEach((answer, index) => {
      if (!this.isValidTestAnswer(answer)) {
        errors.push(`La respuesta ${index + 1} no es válida`)
      }
    })

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Sanitización de entrada de texto
  static sanitizeText(text) {
    if (typeof text !== 'string') return ''
    
    return text
      .trim()
      .replace(/[<>]/g, '') // Remover caracteres peligrosos básicos
      .substring(0, 1000) // Limitar longitud
  }

  // Validar ID de módulo
  static isValidModuleId(id) {
    return Number.isInteger(id) && id >= 0
  }
}