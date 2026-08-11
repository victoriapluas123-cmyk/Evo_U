import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { getTasks, getSubmissions } from '../data/db'
import '../styles/DashboardDocente.css'

export default function DashboardDocente({ user, setUser }) {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const [submissions, setSubmissions] = useState([])

  const pendingGrades = useMemo(
    () => submissions.filter((submission) => submission.grade === null).length,
    [submissions]
  )

  const totalStudents = useMemo(
    () => new Set(submissions.map((submission) => submission.studentName)).size,
    [submissions]
  )

  useEffect(() => {
    if (!user) return

    const allTasks = getTasks()
    const myTasks = allTasks.filter((task) => task.publishedBy === user.username)
    setTasks(myTasks)

    const allSubmissions = getSubmissions()
    const myTaskIds = new Set(myTasks.map((task) => task.id))
    const mySubmissions = allSubmissions.filter((submission) => myTaskIds.has(submission.taskId))
    setSubmissions(mySubmissions)
  }, [user])

  return (
    <div className="dashboard-docente-container">
      <Navigation user={user} setUser={setUser} />

      <main className="dashboard-docente-content">
        <header className="dashboard-header">
          <h1>👨‍🏫 Panel Docente</h1>
          <p>Bienvenido, {user?.username}</p>
        </header>

        {/* Tarjetas de estadísticas */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h3>{tasks.length}</h3>
              <p>Tareas Publicadas</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📤</div>
            <div className="stat-info">
              <h3>{submissions.length}</h3>
              <p>Entregas Recibidas</p>
            </div>
          </div>

          <div className="stat-card highlight">
            <div className="stat-icon">✏️</div>
            <div className="stat-info">
              <h3>{pendingGrades}</h3>
              <p>Por Calificar</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{totalStudents}</h3>
              <p>Estudiantes Activos</p>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <section className="quick-actions">
          <h2>Acciones Rápidas</h2>
          <div className="actions-grid">
            <button
              className="action-btn"
              onClick={() => navigate('/tareas')}
            >
              <span className="btn-icon">➕</span>
              <span className="btn-text">Publicar Nueva Tarea</span>
              <span className="btn-desc">Crear y asignar tarea a estudiantes</span>
            </button>

            <button
              className="action-btn"
              onClick={() => navigate('/tareas')}
            >
              <span className="btn-icon">👥</span>
              <span className="btn-text">Ver Entregas</span>
              <span className="btn-desc">Revisar y calificar entregas de estudiantes</span>
            </button>

            <button
              className="action-btn"
              onClick={() => navigate('/chat')}
            >
              <span className="btn-icon">💬</span>
              <span className="btn-text">Ir al Chat</span>
              <span className="btn-desc">Responder mensajes de los estudiantes</span>
            </button>

            <button
              className="action-btn"
              onClick={() => navigate('/calificaciones')}
            >
              <span className="btn-icon">📊</span>
              <span className="btn-text">Calificaciones</span>
              <span className="btn-desc">Gestionar notas de estudiantes por curso</span>
            </button>
          </div>
        </section>

        {pendingGrades > 0 && (
          <section className="pending-section">
            <h2>⚠️ Entregas Pendientes de Calificar ({pendingGrades})</h2>
            <p className="section-desc">Accede a la sección de Tareas para calificar estas entregas</p>
            <button
              className="btn-goto"
              onClick={() => navigate('/tareas')}
            >
              Ir a Calificar →
            </button>
          </section>
        )}

        {/* Resumen de tareas */}
        {tasks.length > 0 && (
          <section className="tasks-summary">
            <h2>Tareas Publicadas</h2>
            <div className="tasks-list">
              {tasks.map(task => {
                const taskSubmissions = submissions.filter(s => s.taskId === task.id)
                const ungradedCount = taskSubmissions.filter(s => s.grade === null).length
                return (
                  <div key={task.id} className="task-summary-item">
                    <div className="task-summary-header">
                      <h3>{task.title}</h3>
                      <span className="task-course">{task.course}</span>
                    </div>
                    <p className="task-description">{task.description}</p>
                    <div className="task-stats">
                      <span>📅 {new Date(task.due).toLocaleDateString('es-ES')}</span>
                      <span>📤 {taskSubmissions.length} entregas</span>
                      <span className={ungradedCount > 0 ? 'ungraded' : 'graded'}>
                        {ungradedCount > 0 ? `⏳ ${ungradedCount} por calificar` : '✓ Todas calificadas'}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}