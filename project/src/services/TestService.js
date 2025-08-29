export class TestService {
  constructor() {
    this.questions = [
      {
        id: 1,
        text: "¿Con qué frecuencia tienes dificultades para mantener la atención en tareas o actividades recreativas?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 2,
        text: "¿Con qué frecuencia cometes errores por descuido en el trabajo o en otras actividades?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 3,
        text: "¿Con qué frecuencia tienes dificultades para organizar tareas y actividades?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 4,
        text: "¿Con qué frecuencia evitas o eres reacio a involucrarte en tareas que requieren esfuerzo mental sostenido?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 5,
        text: "¿Con qué frecuencia pierdes objetos necesarios para tareas o actividades?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 6,
        text: "¿Con qué frecuencia te distraes fácilmente por estímulos externos?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 7,
        text: "¿Con qué frecuencia eres olvidadizo en las actividades diarias?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      },
      {
        id: 8,
        text: "¿Con qué frecuencia tienes dificultades para seguir instrucciones y terminar el trabajo?",
        options: [
          { value: 1, text: "Nunca" },
          { value: 2, text: "Rara vez" },
          { value: 3, text: "A veces" },
          { value: 4, text: "A menudo" },
          { value: 5, text: "Muy a menudo" }
        ]
      }
    ]
  }

  getQuestions() {
    return this.questions
  }

  calculateResult(answers) {
    const totalScore = answers.reduce((sum, score) => sum + score, 0)
    const averageScore = totalScore / answers.length
    
    let level, category, description

    if (averageScore <= 1.5) {
      level = 1
      category = "Nivel Bajo"
      description = "No se detectan indicadores significativos de TDAH. Mantén buenos hábitos de concentración."
    } else if (averageScore <= 2.5) {
      level = 2
      category = "Nivel Leve"
      description = "Algunos indicadores leves. Técnicas de organización pueden ser beneficiosas."
    } else if (averageScore <= 3.5) {
      level = 3
      category = "Nivel Moderado"
      description = "Indicadores moderados de TDAH. Se recomienda estrategias de manejo y seguimiento."
    } else if (averageScore <= 4.5) {
      level = 4
      category = "Nivel Alto"
      description = "Indicadores significativos de TDAH. Es recomendable consultar con un profesional."
    } else {
      level = 5
      category = "Nivel Crítico"
      description = "Indicadores fuertes de TDAH. Es importante buscar ayuda profesional inmediatamente."
    }

    return {
      level,
      category,
      description,
      score: Math.round(averageScore * 10) / 10,
      totalScore,
      maxScore: this.questions.length * 5
    }
  }

  getModulesForLevel(level) {
    const modules = {
      1: [
        { title: "Técnicas de Concentración Básicas", duration: "15 min", difficulty: "Fácil" },
        { title: "Organización Personal", duration: "20 min", difficulty: "Fácil" }
      ],
      2: [
        { title: "Gestión del Tiempo", duration: "25 min", difficulty: "Fácil" },
        { title: "Técnicas de Mindfulness", duration: "30 min", difficulty: "Intermedio" },
        { title: "Estrategias de Estudio", duration: "35 min", difficulty: "Intermedio" }
      ],
      3: [
        { title: "Control de Impulsos", duration: "40 min", difficulty: "Intermedio" },
        { title: "Técnicas de Relajación", duration: "30 min", difficulty: "Intermedio" },
        { title: "Planificación Avanzada", duration: "45 min", difficulty: "Intermedio" },
        { title: "Comunicación Efectiva", duration: "35 min", difficulty: "Intermedio" }
      ],
      4: [
        { title: "Manejo de Estrés Avanzado", duration: "50 min", difficulty: "Avanzado" },
        { title: "Técnicas Cognitivo-Conductuales", duration: "60 min", difficulty: "Avanzado" },
        { title: "Estrategias de Autorregulación", duration: "45 min", difficulty: "Avanzado" },
        { title: "Desarrollo de Rutinas", duration: "40 min", difficulty: "Avanzado" },
        { title: "Manejo de Relaciones", duration: "55 min", difficulty: "Avanzado" }
      ],
      5: [
        { title: "Preparación para Consulta Profesional", duration: "30 min", difficulty: "Crítico" },
        { title: "Técnicas de Crisis", duration: "25 min", difficulty: "Crítico" },
        { title: "Red de Apoyo", duration: "35 min", difficulty: "Crítico" },
        { title: "Recursos Profesionales", duration: "20 min", difficulty: "Crítico" },
        { title: "Plan de Acción Inmediato", duration: "40 min", difficulty: "Crítico" }
      ]
    }
    
    return modules[level] || []
  }
}