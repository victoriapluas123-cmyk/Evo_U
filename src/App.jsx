import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import DashboardDocente from './pages/DashboardDocente'
import DashboardEstudiante from './pages/DashboardEstudiante'
import Bienvenido from './pages/Bienvenido'
import Cursos from './pages/Cursos'
import Calificaciones from './pages/Calificaciones'
import Tareas from './pages/Tareas'
import Perfil from './pages/Perfil'
import Configuracion from './pages/Configuracion'
import Chat from './pages/Chat'
import NotFound from './pages/NotFound'
import './App.css'

/**
 * COMPONENTE PRINCIPAL - App.jsx
 * 
 * Este es el componente raíz de la aplicación que:
 * 1. Gestiona el estado global del usuario autenticado
 * 2. Define todas las rutas disponibles en la aplicación
 * 3. Protege rutas según el rol del usuario (docente/estudiante)
 * 4. Redirige automáticamente según el estado de autenticación
 * 
 * ESTRUCTURA:
 * - Estado: user (null si no está autenticado)
 * - Rutas públicas: Login (accesible sin autenticación)
 * - Rutas protegidas: Requieren usuario autenticado
 * - Rutas por rol: Dashboards específicos por tipo de usuario
 * - Fallback: Página 404 para rutas no encontradas
 */
function App() {
  const [user, setUser] = useState(null)

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                user.role === 'docente' ? (
                  <Navigate to="/dashboard-docente" replace />
                ) : (
                  <Navigate to="/bienvenido" replace />
                )
              ) : (
                <Login setUser={setUser} />
              )
            }
          />

          <Route
            path="/dashboard-docente"
            element={
              user && user.role === 'docente' ? (
                <DashboardDocente user={user} setUser={setUser} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="/dashboard-estudiante"
            element={
              user && user.role === 'estudiante' ? (
                <DashboardEstudiante user={user} setUser={setUser} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="/bienvenido"
            element={
              user && user.role === 'estudiante' ? (
                <Bienvenido user={user} setUser={setUser} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route path="/cursos" element={user ? <Cursos user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
          <Route path="/calificaciones" element={user ? <Calificaciones user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
          <Route path="/tareas" element={user ? <Tareas user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
          <Route path="/perfil" element={user ? <Perfil user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
          <Route path="/configuracion" element={user ? <Configuracion user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
          <Route path="/chat" element={user ? <Chat user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
          <Route path="*" element={<NotFound setUser={setUser} />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
