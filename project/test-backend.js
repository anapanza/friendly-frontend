// Script de prueba para verificar la conexión con el backend
// Ejecutar con: node test-backend.js

const API_URL = 'http://localhost:3000/api'

async function testBackend() {
  console.log('🧪 Probando conexión con el backend...\n')

  // Test 1: Verificar que el servidor esté corriendo
  try {
    const response = await fetch(`${API_URL}/health`)
    if (response.ok) {
      console.log('✅ Servidor backend está corriendo')
    } else {
      console.log('⚠️  Servidor responde pero sin endpoint /health')
    }
  } catch (error) {
    console.log('❌ No se puede conectar al servidor backend')
    console.log('   Asegúrate de que el servidor esté corriendo en http://localhost:3000')
    return
  }

  // Test 2: Probar registro de usuario
  console.log('\n📝 Probando registro de usuario...')
  try {
    const registerResponse = await fetch(`${API_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Usuario Test',
        email: 'test@example.com',
        password: 'password123'
      })
    })

    const registerData = await registerResponse.json()
    
    if (registerResponse.ok) {
      console.log('✅ Registro exitoso:', registerData)
    } else {
      console.log('❌ Error en registro:', registerData.error)
    }
  } catch (error) {
    console.log('❌ Error de conexión en registro:', error.message)
  }

  // Test 3: Probar login
  console.log('\n🔐 Probando login...')
  try {
    const loginResponse = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    })

    const loginData = await loginResponse.json()
    
    if (loginResponse.ok) {
      console.log('✅ Login exitoso:', loginData)
      
      // Test 4: Probar obtener perfil con X-User-Id
      console.log('\n👤 Probando obtener perfil...')
      try {
        const profileResponse = await fetch(`${API_URL}/users/me`, {
          headers: {
            'X-User-Id': loginData.id
          }
        })

        const profileData = await profileResponse.json()
        
        if (profileResponse.ok) {
          console.log('✅ Perfil obtenido exitosamente:', profileData)
        } else {
          console.log('❌ Error obteniendo perfil:', profileData.error)
        }
      } catch (error) {
        console.log('❌ Error de conexión obteniendo perfil:', error.message)
      }
      
    } else {
      console.log('❌ Error en login:', loginData.error)
    }
  } catch (error) {
    console.log('❌ Error de conexión en login:', error.message)
  }

  console.log('\n🎉 Pruebas completadas!')
}

// Ejecutar las pruebas
testBackend().catch(console.error)
