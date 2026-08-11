import { useEffect, useMemo, useState } from 'react'
import Navigation from '../components/Navigation'
import { getSubmissions, getTasks } from '../data/db'
import '../styles/Calificaciones.css'

export default function Calificaciones({ user, setUser }) {
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [selectedCourseFilter, setSelectedCourseFilter] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    setSubmissions(getSubmissions())
    setTasks(getTasks())
  }, [])

  const courseOptions = useMemo(
    () => [...new Set(tasks.map((task) => task.course))],
    [tasks]
  )

  const studentCourses = useMemo(() => {
    const grouped = {}
    submissions
      .filter((submission) => submission.studentName === 'alumno')
      .forEach((submission) => {
        const task = tasks.find((taskItem) => taskItem.id === submission.taskId)
        const course = task?.course || 'Sin curso'
        if (!grouped[course]) grouped[course] = []
        grouped[course].push(submission)
      })

    return Object.entries(grouped).map(([course, entries]) => {
      const average = entries.reduce((sum, entry) => sum + (entry.grade || 0), 0) / entries.length
      return {
        course,
        activities: entries.map((entry) => ({
          name: tasks.find((taskItem) => taskItem.id === entry.taskId)?.title || 'Tarea',
          grade: entry.grade ?? 0,
          total: 100,
          date: entry.submittedAt
        })),
        average: Number(average.toFixed(1))
      }
    })
  }, [submissions, tasks])

  const filteredCourseData = useMemo(() => {
    if (!selectedCourseFilter) return studentCourses
    return studentCourses.filter((course) => course.course === selectedCourseFilter)
  }, [selectedCourseFilter, studentCourses])

  const teacherSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const matchingTask = tasks.find((taskItem) => taskItem.id === submission.taskId)
      if (!matchingTask) return false
      if (!selectedCourseFilter) return true
      return matchingTask.course === selectedCourseFilter
    })
  }, [selectedCourseFilter, submissions, tasks])

  const getGradeColor = (grade) => {
    if (grade === null || grade === undefined) return '#ddd'
    if (grade >= 90) return '#28a745'
    if (grade >= 80) return '#007bff'
    if (grade >= 70) return '#ffc107'
    if (grade >= 60) return '#fd7e14'
    return '#dc3545'
  }

  if (user?.role === 'docente') {
    return (
      <div className="calificaciones-container">
        <Navigation user={user} setUser={setUser} />
        <main className="calificaciones-content">
          <header className="calificaciones-header">
            <div>
              <h1>📊 Calificaciones</h1>
              <p>Consulta y filtra entregas por curso.</p>
            </div>
          </header>

          <div className="teacher-grades">
            <div className="course-filter">
              <h3>Filtrar por curso</h3>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${!selectedCourseFilter ? 'active' : ''}`}
                  onClick={() => setSelectedCourseFilter(null)}
                >
                  Todos
                </button>
                {courseOptions.map((course) => (
                  <button
                    key={course}
                    className={`filter-btn ${selectedCourseFilter === course ? 'active' : ''}`}
                    onClick={() => setSelectedCourseFilter(course)}
                  >
                    {course}
                  </button>
                ))}
              </div>
            </div>

            <div className="grades-table">
              <div className="table-info">
                <p>Ve a <strong>Tareas</strong> para calificar entregas y actualiza las notas en tiempo real.</p>
              </div>

              {teacherSubmissions.length === 0 ? (
                <div className="empty-state">No hay entregas para este filtro.</div>
              ) : (
                <div className="grades-list-teacher">
                  {teacherSubmissions.map((submission) => {
                    const task = tasks.find((taskItem) => taskItem.id === submission.taskId)
                    return (
                      <article key={submission.id} className="grade-card-teacher">
                        <div className="grade-card-header">
                          <div>
                            <h4>{task?.title || 'Tarea'}</h4>
                            <p>{task?.course || 'Curso no asignado'} • {submission.studentName}</p>
                          </div>
                          <span className="grade-badge" style={{ backgroundColor: getGradeColor(submission.grade) }}>
                            {submission.grade ?? 'Pendiente'}
                          </span>
                        </div>
                        <p>{submission.feedback || 'Aún no hay comentarios.'}</p>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="calificaciones-container">
      <Navigation user={user} setUser={setUser} />
      <main className="calificaciones-content">
        <header className="calificaciones-header">
          <div>
            <h1>Mis calificaciones</h1>
            <p>Revisa tu rendimiento en cada curso.</p>
          </div>
        </header>

        <div className="calificaciones-grid">
          {filteredCourseData.length === 0 ? (
            <div className="empty-state">Aún no tienes calificaciones disponibles.</div>
          ) : (
            filteredCourseData.map((courseGrade, index) => (
              <div key={`${courseGrade.course}-${index}`} className="grade-card">
                <div className="grade-header">
                  <h3>{courseGrade.course}</h3>
                  <div className="grade-average" style={{ backgroundColor: getGradeColor(courseGrade.average) }}>
                    {courseGrade.average.toFixed(1)}
                  </div>
                </div>
                <div className="grade-list">
                  {courseGrade.activities.map((activity, idx) => (
                    <div key={idx} className="grade-item">
                      <div className="activity-info">
                        <span className="activity-name">{activity.name}</span>
                        <span className="activity-date">{new Date(activity.date).toLocaleDateString('es-ES')}</span>
                      </div>
                      <div className="grade-value">
                        <span style={{ color: getGradeColor(activity.grade) }}>
                          {activity.grade} / {activity.total}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn-view" onClick={() => setSelectedCourse(courseGrade)}>
                  Ver detalle
                </button>
              </div>
            ))
          )}
        </div>

        {selectedCourse && (
          <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedCourse.course}</h2>
              <p>
                <strong>Promedio:</strong>{' '}
                <span style={{ fontSize: '1.2rem', color: getGradeColor(selectedCourse.average) }}>
                  {selectedCourse.average.toFixed(1)}
                </span>
              </p>
              <div className="course-activities">
                {selectedCourse.activities.map((activity, idx) => (
                  <div key={idx} className="activity-summary">
                    <strong>{activity.name}</strong>
                    <p>{activity.grade} / {activity.total}</p>
                    <small>{new Date(activity.date).toLocaleDateString('es-ES')}</small>
                  </div>
                ))}
              </div>
              <button className="btn-close" onClick={() => setSelectedCourse(null)}>
                Cerrar
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
