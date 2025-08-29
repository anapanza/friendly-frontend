# MenteClara - Evaluación TDAH

Una aplicación web SPA (Single Page Application) para la evaluación y seguimiento del Trastorno por Déficit de Atención e Hiperactividad (TDAH).

## 🎯 Características Principales

- **Sistema de Autenticación**: Registro e inicio de sesión seguro
- **Panel de Administración**: Gestión completa de usuarios y módulos
- **Evaluación TDAH**: Test especializado de 8 preguntas
- **Sistema de Niveles**: Clasificación del 1 al 5 según severidad
- **Módulos Personalizados**: Contenido adaptado según nivel detectado
- **Dashboard Intuitivo**: Seguimiento de progreso y resultados
- **Diseño Responsive**: Optimizado para todos los dispositivos

## 🏗️ Arquitectura

### Frontend (SPA)
- **Vanilla JavaScript** con ES6 modules
- **Bootstrap 5** para UI/UX
- **Router personalizado** para navegación SPA
- **Servicios modulares** para lógica de negocio

### Estructura de Archivos

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.js       # Barra de navegación
│   └── StarRating.js   # Sistema de calificación por estrellas
├── pages/              # Páginas de la aplicación
│   ├── HomePage.js     # Dashboard principal
│   ├── LoginPage.js    # Página de inicio de sesión
│   ├── RegisterPage.js # Página de registro
│   ├── TestPage.js     # Evaluación TDAH
│   ├── ResultsPage.js  # Resultados del test
│   ├── ModulesPage.js  # Módulos de aprendizaje
│   └── AdminPage.js    # Panel de administración
├── services/           # Lógica de negocio
│   ├── AuthService.js  # Autenticación (mock)
│   ├── TestService.js  # Lógica del test TDAH
│   ├── ApiService.js   # Cliente API (para backend)
│   └── AdminService.js # Servicios de administración
├── utils/              # Utilidades
│   ├── ApiConnector.js # Conector mejorado para backend
│   ├── validators.js   # Validaciones de formularios
│   └── storage.js      # Gestión de almacenamiento local
├── config/             # Configuraciones
│   └── endpoints.js    # Endpoints del backend
└── router/
    └── Router.js       # Router SPA personalizado
```

## 🚀 Desarrollo

### Requisitos
- Node.js 16+
- npm o yarn

### Instalación
```bash
npm install
npm run dev
```

### Scripts Disponibles
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run preview` - Preview del build

## 🔌 Integración con Backend

La aplicación está configurada para conectarse con un backend REST API. Los servicios están configurados para:

### Configuración del Backend

1. **Copia el archivo de configuración:**
```bash
cp env.example .env
```

2. **Configura la URL del backend en `.env`:**
```env
VITE_API_URL=http://localhost:3000/api
```

3. **El `ApiConnector` se encargará automáticamente de:**
   - Gestión de autenticación basada en `X-User-Id`
   - Manejo de errores HTTP
   - Redirección en sesiones expiradas
   - Persistencia de datos de usuario

### Endpoints del Backend Real

#### Autenticación
- `POST /api/users/register` - Registro de usuario
- `POST /api/users/login` - Inicio de sesión
- `GET /api/users/me` - Obtener perfil (requiere `X-User-Id`)

#### Estructura de Respuestas
```json
// Registro exitoso
{
  "id": 1,
  "name": "Juan Pérez",
  "email": "juan@email.com"
}

// Login exitoso
{
  "id": 1,
  "name": "Juan Pérez",
  "email": "juan@email.com"
}

// Error
{
  "error": "Mensaje de error"
}
```

### Autenticación

El sistema usa autenticación basada en `X-User-Id` header:
- El `userId` se almacena en localStorage
- Se envía automáticamente en todas las peticiones autenticadas
- Se limpia automáticamente en logout o errores 401

### Endpoints Esperados (Futuros)

#### Test TDAH
- `GET /api/test/questions` - Obtener preguntas
- `POST /api/test/submit` - Enviar respuestas
- `GET /api/test/results` - Obtener resultados
- `GET /api/test/history` - Historial de tests

#### Módulos
- `GET /api/modules` - Listar módulos
- `GET /api/modules/:id/content` - Contenido del módulo
- `POST /api/modules/:id/complete` - Marcar como completado

#### Administración
- `GET /api/admin/stats` - Estadísticas del sistema
- `GET /api/admin/users` - Listar todos los usuarios
- `GET /api/admin/users/:id` - Detalles de usuario específico
- `PUT /api/admin/users/:id` - Actualizar usuario
- `DELETE /api/admin/users/:id` - Eliminar usuario
- `GET /api/admin/activity` - Log de actividad
- `POST /api/admin/modules` - Crear módulo
- `PUT /api/admin/modules/:id` - Actualizar módulo
- `DELETE /api/admin/modules/:id` - Eliminar módulo
- `GET /api/admin/reports/:type` - Generar reportes
- `GET /api/admin/export/users` - Exportar usuarios

## 🧠 Sistema de Evaluación TDAH

### Niveles de Clasificación
1. **Nivel 1 - Bajo**: Indicadores mínimos
2. **Nivel 2 - Leve**: Síntomas ocasionales
3. **Nivel 3 - Moderado**: Síntomas frecuentes
4. **Nivel 4 - Alto**: Síntomas significativos
5. **Nivel 5 - Crítico**: Requiere atención profesional

### Módulos por Nivel
- **Nivel 1-2**: Técnicas básicas de concentración y organización
- **Nivel 3**: Estrategias intermedias de autorregulación
- **Nivel 4**: Técnicas avanzadas y manejo de estrés
- **Nivel 5**: Preparación para consulta profesional

## 🎨 Tecnologías Utilizadas

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **UI Framework**: Bootstrap 5.3
- **Icons**: Bootstrap Icons
- **Build Tool**: Vite
- **Storage**: LocalStorage + SessionStorage

## 📱 Características de UX

- **Diseño Responsive** para móvil, tablet y desktop
- **Animaciones suaves** y micro-interacciones
- **Feedback visual** en tiempo real
- **Navegación intuitiva** con breadcrumbs
- **Estados de carga** y spinners
- **Validación en vivo** de formularios

## 🔒 Seguridad

- Validación de entrada en cliente y servidor
- Sanitización de datos
- Gestión segura de tokens
- Timeouts de sesión automáticos
- Protección contra XSS básica
- **Panel de Admin**: Control de acceso basado en roles
- **Logs de Actividad**: Seguimiento completo de acciones
- **Exportación Segura**: Datos encriptados en exportaciones

## 🌐 Compatibilidad

- **Navegadores**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Dispositivos**: Móvil, tablet, desktop
- **Resoluciones**: 320px - 1920px+

---

## 👨‍💼 Panel de Administración
### Funcionalidades Admin
- **Dashboard**: Estadísticas en tiempo real del sistema
- **Gestión de Pacientes**: Vista completa de todos los usuarios registrados
- **Gestión de Módulos**: Crear, editar y administrar contenido
- **Analíticas**: Reportes detallados y métricas de uso
- **Logs de Actividad**: Seguimiento completo de acciones del sistema
- **Exportación**: Datos en CSV y JSON para análisis externo

### Acceso de Administrador
Para acceder al panel de administración, usa las credenciales:
- **Email**: admin@menteclara.com
- **Contraseña**: cualquier contraseña

### Métricas Disponibles
- Total de usuarios registrados
- Tests completados y pendientes
- Distribución por niveles TDAH
- Actividad de usuarios en tiempo real
- Estadísticas de módulos completados
- Reportes semanales y mensuales

**Nota**: Esta es la versión frontend de MenteClara. Para el backend completo, consulta la documentación del API REST correspondiente.