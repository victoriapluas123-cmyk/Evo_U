import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { getCourses, getTasks, getSubmissions } from '../data/db'
import '../styles/DashboardDocente.css'

export default function DashboardEstudiante({ user, setUser }) {
  const navigate = useNavigate()
  const courses = useMemo(() => getCourses(), [])
  const tasks = useMemo(() => getTasks(), [])
  const submissions = useMemo(() => getSubmissions(), [])

  useEffect(() => {
    if (!user) return
    console.log('DashboardEstudiante cargado', user)
  }, [user])

  const enrolledCourses = courses.slice(0, 3)
  const pendingTasks = tasks.filter((task) => task.status === 'pending').length
  const recentMessages = 1

  return (
    <div className="dashboard-student-page">
      <Navigation user={user} setUser={setUser} />
      <main className="dashboard-student-content">
        <section className="dashboard-welcome-card">
          <div>
            <p className="eyebrow">Bienvenido</p>
            <h1>{user?.username ? `${user.username}` : 'Estudiante'}</h1>
            <p>Accede rápido a tus cursos, tareas y calificaciones.</p>
          </div>
          <div className="student-actions">
            <button className="btn-primary" onClick={() => navigate('/cursos')}>
              Ver Cursos
            </button>
            <button className="btn-secondary" onClick={() => navigate('/tareas')}>
              Mis Tareas
            </button>
          </div>
        </section>

        <section className="stats-grid student-stats">
          <article className="stat-card">
            <span className="stat-icon">📚</span>
            <div>
              <h2>{enrolledCourses.length}</h2>
              <p>Cursos activos</p>
            </div>
          </article>
          <article className="stat-card">
            <span className="stat-icon">📝</span>
            <div>
              <h2>{pendingTasks}</h2>
              <p>Tareas pendientes</p>
            </div>
          </article>
          <article className="stat-card">
            <span className="stat-icon">💬</span>
            <div>
              <h2>{recentMessages}</h2>
              <p>Mensajes nuevos</p>
            </div>
          </article>
        </section>

        <section className="cards-grid">
          <article className="overview-card">
            <header>
              <h2>Cursos activos</h2>
              <button className="btn-link" onClick={() => navigate('/cursos')}>
                Ver todos
              </button>
            </header>
            <div className="course-list">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="course-card-small">
                  <h3>{course.title}</h3>
                  <p>{course.instructor}</p>
                  <span>{course.progress}% completado</span>
                </div>
              ))}
            </div>
          </article>

          <article className="overview-card">
            <header>
              <h2>Tareas recientes</h2>
              <button className="btn-link" onClick={() => navigate('/tareas')}>
                Revisar
              </button>
            </header>
            <div className="activity-list">
              {tasks.slice(0, 3).map((task) => (
                <div key={task.id} className="activity-item">
                  <strong>{task.title}</strong>
                  <span>{new Date(task.due).toLocaleDateString('es-ES')}</span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}
