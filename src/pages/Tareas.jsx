import { useState, useEffect } from 'react'
import Navigation from '../components/Navigation'
import { getTasks, saveTasks, getSubmissions, saveSubmissions } from '../data/db'
import '../styles/Tareas.css'

/**
 * PÁGINA DE TAREAS - Tareas.jsx
 * 
 * FUNCIÓN PRINCIPAL: Gestionar el ciclo completo de tareas
 * 
 * PARA DOCENTES:
 * 1. Publicar nuevas tareas para los estudiantes
 * 2. Ver todas las entregas de estudiantes
 * 3. Calificar entregas (nota 0-100 + comentarios)
 * 
 * PARA ESTUDIANTES:
 * 1. Ver tareas publicadas por docentes
 * 2. Entregar tareas antes de la fecha de vencimiento
 * 3. Ver calificaciones y comentarios de docentes
 * 4. Filtrar tareas por estado (pendiente, en progreso, completada)
 * 
 * ALMACENAMIENTO:
 * - 'coursesTasks': Tareas publicadas en localStorage
 * - 'taskSubmissions': Entregas de estudiantes en localStorage
 */
export default function Tareas({ user, setUser }) {

    // ============ ESTADOS (State Management) ============

    // Filtro actual de tareas (all, pending, in-progress, completed)
    const [filter, setFilter] = useState('all')

    // Controla visibilidad del formulario de nueva tarea (docentes)
    const [showNewTaskForm, setShowNewTaskForm] = useState(false)

    // Tarea seleccionada para ver entregas
    const [selectedTask, setSelectedTask] = useState(null)

    // Controla visibilidad del modal para entregar tarea (estudiantes)
    const [showSubmissionForm, setShowSubmissionForm] = useState(false)

    // Lista de todas las entregas de estudiantes
    const [submissions, setSubmissions] = useState([])
    const [gradeDrafts, setGradeDrafts] = useState({})

    // Datos del formulario de entrega de tarea
    const [submissionData, setSubmissionData] = useState({
        content: '',      // Respuesta/descripción del estudiante
        fileUrl: ''       // Enlace a archivo (opcional)
    })

    // Controla qué tareas muestran sus entregas expandidas
    const [showSubmissions, setShowSubmissions] = useState({})

    // Lista de todas las tareas
    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: 'Tarea: Álgebra - Hoja 4',
            course: 'Estadística',
            due: '2025-12-05',
            status: 'pending',
            description: 'Resolver ejercicios de probabilidad básica',
            publishedBy: 'Dr. García'
        },
        {
            id: 2,
            title: 'Proyecto de Servidores',
            course: 'Servidores Web',
            due: '2025-12-12',
            status: 'in-progress',
            description: 'Desplegar aplicación en servidor cloud',
            publishedBy: 'Ing. Martínez'
        },
        {
            id: 3,
            title: 'Quiz - Base de Datos',
            course: 'Base de Datos',
            due: '2025-12-03',
            status: 'completed',
            description: 'Cuestionario sobre normalización',
            publishedBy: 'Ing. López'
        },
        {
            id: 4,
            title: 'Laboratorio SQL',
            course: 'Base de Datos',
            due: '2025-12-10',
            status: 'pending',
            description: 'Crear procedimientos almacenados',
            publishedBy: 'Ing. López'
        }
    ])

    // Datos para crear una nueva tarea (formulario)
    const [newTask, setNewTask] = useState({
        title: '',              // Título de la tarea
        course: 'Estadística',  // Curso seleccionado
        due: '',                // Fecha de vencimiento
        description: ''         // Descripción detallada
    })

    // ============ EFECTOS (Lifecycle) ============

    /**
     * EFECTO: Cargar datos del localStorage
     * Se ejecuta una sola vez cuando el componente monta
     * Acciones:
     * 1. Carga tareas guardadas (coursesTasks)
     * 2. Carga entregas guardadas (taskSubmissions)
     */
    useEffect(() => {
        setTasks(getTasks())
        setSubmissions(getSubmissions())
    }, [])

    // ============ FUNCIONES DE MANEJO ============

    /**
     * FUNCIÓN: handleAddTask
     * Crea y guarda una nueva tarea (solo docentes)
     * 
     * Validación:
     * - Título no puede estar vacío
     * - Fecha de vencimiento es obligatoria
     * 
     * Proceso:
     * 1. Valida datos del formulario
     * 2. Crea objeto de tarea con ID único
     * 3. Guarda en localStorage
     * 4. Limpia formulario y lo oculta
     * 5. Los estudiantes ven la tarea inmediatamente
     */
    const handleAddTask = () => {
        if (!newTask.title.trim() || !newTask.due) {
            alert('Completa todos los campos')
            return
        }

        const task = {
            id: Math.max(...tasks.map(t => t.id), 0) + 1,
            ...newTask,
            status: 'pending',
            publishedBy: user?.username || 'Docente'
        }

        const updated = [...tasks, task]
        setTasks(updated)
        saveTasks(updated)
        setNewTask({ title: '', course: 'Estadística', due: '', description: '' })
        setShowNewTaskForm(false)
    }

    /**
     * FUNCIÓN: handleSubmitTask
     * Registra la entrega de una tarea (solo estudiantes)
     * 
     * Validación:
     * - Contenido/respuesta es obligatorio
     * - Archivo es opcional
     * 
     * Proceso:
     * 1. Valida que estudiante escribió algo
     * 2. Crea objeto de entrega con timestamp
     * 3. Guarda en localStorage (taskSubmissions)
     * 4. Marca tarea como "entregada"
     * 5. Limpia formulario
     */
    const handleSubmitTask = () => {
        if (!submissionData.content.trim()) {
            alert('Escribe algo en tu entrega')
            return
        }

        const submission = {
            id: Math.max(...submissions.map(s => s.id), 0) + 1,
            taskId: selectedTask.id,
            studentName: user?.username || 'Estudiante',
            studentRole: 'estudiante',
            content: submissionData.content,
            fileUrl: submissionData.fileUrl,
            submittedAt: new Date().toISOString(),
            grade: null,
            feedback: ''
        }

        const updated = [...submissions, submission]
        setSubmissions(updated)
        saveSubmissions(updated)
        setSubmissionData({ content: '', fileUrl: '' })
        setShowSubmissionForm(false)
        alert('¡Tarea entregada exitosamente!')
    }

    /**
     * FUNCIÓN: getTaskSubmissions
     * Retorna todas las entregas para una tarea específica
     * Usado por docentes para ver quién entregó qué
     */
    const getTaskSubmissions = (taskId) => {
        return submissions.filter(s => s.taskId === taskId)
    }

    /**
     * FUNCIÓN: handleGradeSubmission
     * Guarda la calificación de una entrega (docentes)
     * 
     * Parámetros:
     * - submissionId: ID de la entrega a calificar
     * - grade: Nota numérica (0-100)
     * - feedback: Comentarios del docente
     * 
     * Proceso:
     * 1. Encuentra la entrega específica
     * 2. Actualiza su calificación y comentarios
     * 3. Guarda en localStorage
     * 4. El estudiante ve la calificación inmediatamente
     */
    const handleGradeSubmission = (submissionId, grade, feedback) => {
        const updated = submissions.map((s) =>
            s.id === submissionId
                ? { ...s, grade: parseFloat(grade), feedback }
                : s
        )
        setSubmissions(updated)
        saveSubmissions(updated)
        setGradeDrafts((prev) => ({
            ...prev,
            [submissionId]: { grade: '', feedback: '' }
        }))
        alert('Calificación guardada')
    }

    /**
     * FUNCIÓN: filteredTasks
     * Filtra las tareas según el estado seleccionado
     * Filtros disponibles:
     * - all: Todas las tareas
     * - pending: Solo tareas pendientes
     * - in-progress: Solo en progreso
     * - completed: Solo completadas
     */
    const filteredTasks = tasks.filter(task => {
        if (filter === 'pending') return task.status === 'pending'
        if (filter === 'in-progress') return task.status === 'in-progress'
        if (filter === 'completed') return task.status === 'completed'
        return true
    })

    /**
     * FUNCIÓN: getStatusLabel
     * Convierte el estado de tarea a etiqueta legible
     * pending → "Pendiente"
     * in-progress → "En Progreso"
     * completed → "Completada"
     */
    const getStatusLabel = (status) => {
        switch (status) {
            case 'pending': return 'Pendiente'
            case 'in-progress': return 'En Progreso'
            case 'completed': return 'Completada'
            default: return status
        }
    }

    /**
     * FUNCIÓN: getStatusColor
     * Retorna color HEX según el estado de la tarea
     * pending → Rojo (#ff6b6b)
     * in-progress → Amarillo (#ffd93d)
     * completed → Verde (#6bcf7f)
     */
    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return '#ff6b6b'
            case 'in-progress': return '#ffd93d'
            case 'completed': return '#6bcf7f'
            default: return '#999'
        }
    }

    return (
    <div className="tareas-container">
        <Navigation user={user} setUser={setUser} />

        <main className="tareas-content">
            <header className="tareas-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Mis Tareas</h1>
                        <p>Total de tareas: {tasks.length}</p>
                    </div>
                    {user?.role === 'docente' && (
                        <button
                            className="btn-new-task"
                            onClick={() => setShowNewTaskForm(!showNewTaskForm)}
                        >
                            ➕ Publicar Tarea
                        </button>
                    )}
                </div>
            </header>

            {showNewTaskForm && user?.role === 'docente' && (
                <div className="new-task-form">
                    <h3>📝 Nueva Tarea</h3>
                    <div className="form-group">
                        <label>Título de la tarea</label>
                        <input
                            type="text"
                            placeholder="Ej: Tarea: Ejercicios de SQL"
                            value={newTask.title}
                            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Curso</label>
                            <select
                                value={newTask.course}
                                onChange={(e) => setNewTask({ ...newTask, course: e.target.value })}
                            >
                                <option value="Estadística">Estadística</option>
                                <option value="Base de Datos">Base de Datos</option>
                                <option value="Servidores Web">Servidores Web</option>
                                <option value="Programación Avanzada">Programación Avanzada</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Fecha de Vencimiento</label>
                            <input
                                type="date"
                                value={newTask.due}
                                onChange={(e) => setNewTask({ ...newTask, due: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Descripción</label>
                        <textarea
                            placeholder="Describe la tarea..."
                            value={newTask.description}
                            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                            rows="3"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={handleAddTask} className="btn-save">✓ Publicar</button>
                        <button onClick={() => setShowNewTaskForm(false)} className="btn-cancel">✕ Cancelar</button>
                    </div>
                </div>
            )}

            <div className="tareas-filter" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    Todas ({tasks.length})
                </button>
                <button
                    className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                    onClick={() => setFilter('pending')}
                >
                    Pendientes ({tasks.filter(t => t.status === 'pending').length})
                </button>
                <button
                    className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}
                    onClick={() => setFilter('in-progress')}
                >
                    En Progreso ({tasks.filter(t => t.status === 'in-progress').length})
                </button>
                <button
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completadas ({tasks.filter(t => t.status === 'completed').length})
                </button>
            </div>

            <div className="tareas-list">
                {filteredTasks.length === 0 ? (
                    <p className="no-tasks">No hay tareas en esta categoría</p>
                ) : (
                    filteredTasks.map(task => {
                        const taskSubmissions = getTaskSubmissions(task.id)
                        const userSubmission = submissions.find(s => s.taskId === task.id && s.studentName === user?.username)
                        return (
                            <div key={task.id} className="task-card">
                                <div className="task-header">
                                    <h3>{task.title}</h3>
                                    <span
                                        className="task-status"
                                        style={{ backgroundColor: getStatusColor(task.status) }}
                                    >
                                        {getStatusLabel(task.status)}
                                    </span>
                                </div>

                                <p className="task-course">📚 {task.course}</p>
                                <p className="task-description">{task.description}</p>

                                <div className="task-footer">
                                    <span className="task-due">📅 Vence: {new Date(task.due).toLocaleDateString('es-ES')}</span>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {user?.role === 'estudiante' && (
                                            <button
                                                className="btn-submit"
                                                onClick={() => {
                                                    setSelectedTask(task)
                                                    setShowSubmissionForm(true)
                                                }}
                                            >
                                                📤 Entregar
                                            </button>
                                        )}
                                        {user?.role === 'docente' && taskSubmissions.length > 0 && (
                                            <button
                                                className="btn-view"
                                                onClick={() => setShowSubmissions({
                                                    ...showSubmissions,
                                                    [task.id]: !showSubmissions[task.id]
                                                })}
                                            >
                                                👥 Entregas ({taskSubmissions.length})
                                            </button>
                                        )}
                                        {user?.role === 'docente' && taskSubmissions.length === 0 && (
                                            <span className="no-submissions">Sin entregas</span>
                                        )}
                                    </div>
                                </div>

                                {/* Mostrar entregas para docente */}
                                {user?.role === 'docente' && showSubmissions[task.id] && taskSubmissions.length > 0 && (
                                    <div className="submissions-section">
                                        <h4>📋 Entregas recibidas:</h4>
                                        {taskSubmissions.map(submission => (
                                            <div key={submission.id} className="submission-item">
                                                <div className="submission-header">
                                                    <strong>👤 {submission.studentName}</strong>
                                                    <span className="submission-date">
                                                        {new Date(submission.submittedAt).toLocaleDateString('es-ES')}
                                                    </span>
                                                </div>
                                                <p className="submission-content">{submission.content}</p>
                                                {submission.fileUrl && (
                                                    <a href={submission.fileUrl} target="_blank" rel="noopener noreferrer" className="submission-link">
                                                        📎 Ver archivo
                                                    </a>
                                                )}
                                                <div className="grading-section">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max="100"
                                                        placeholder="Calificación (0-100)"
                                                        value={gradeDrafts[submission.id]?.grade ?? submission.grade ?? ''}
                                                        onChange={(e) =>
                                                            setGradeDrafts((prev) => ({
                                                                ...prev,
                                                                [submission.id]: {
                                                                    ...prev[submission.id],
                                                                    grade: e.target.value
                                                                }
                                                            }))
                                                        }
                                                        className="grade-input"
                                                    />
                                                    <textarea
                                                        placeholder="Comentario del docente..."
                                                        value={gradeDrafts[submission.id]?.feedback ?? submission.feedback ?? ''}
                                                        onChange={(e) =>
                                                            setGradeDrafts((prev) => ({
                                                                ...prev,
                                                                [submission.id]: {
                                                                    ...prev[submission.id],
                                                                    feedback: e.target.value
                                                                }
                                                            }))
                                                        }
                                                        className="feedback-input"
                                                    />
                                                    <button
                                                        className="btn-grade"
                                                        onClick={() => {
                                                            const draft = gradeDrafts[submission.id] || {}
                                                            handleGradeSubmission(
                                                                submission.id,
                                                                draft.grade || submission.grade || 0,
                                                                draft.feedback || submission.feedback || ''
                                                            )
                                                        }}
                                                    >
                                                        ✓ Guardar Calificación
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Mostrar si el estudiante ya entregó */}
                                {user?.role === 'estudiante' && userSubmission && (
                                    <div className="student-submission-status">
                                        <div className="submission-status-header">
                                            <span className="status-submitted">✓ Entregada</span>
                                            {userSubmission.grade !== null && (
                                                <span className="status-graded">📊 Calificada: {userSubmission.grade}/100</span>
                                            )}
                                        </div>
                                        {userSubmission.feedback && (
                                            <p className="feedback-text">💬 {userSubmission.feedback}</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        )
                    })
                )}
            </div>
        </main>

        {/* Modal de entrega de tarea para estudiantes */}
        {showSubmissionForm && selectedTask && user?.role === 'estudiante' && (
            <div className="modal-overlay">
                <div className="modal-content">
                    <h3>📤 Entregar Tarea: {selectedTask.title}</h3>
                    <div className="form-group">
                        <label>Tu respuesta / Descripción</label>
                        <textarea
                            placeholder="Escribe tu respuesta aquí..."
                            value={submissionData.content}
                            onChange={(e) => setSubmissionData({ ...submissionData, content: e.target.value })}
                            rows="5"
                        />
                    </div>
                    <div className="form-group">
                        <label>Enlace a archivo (opcional)</label>
                        <input
                            type="url"
                            placeholder="https://ejemplo.com/archivo"
                            value={submissionData.fileUrl}
                            onChange={(e) => setSubmissionData({ ...submissionData, fileUrl: e.target.value })}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button
                            className="btn-cancel"
                            onClick={() => {
                                setShowSubmissionForm(false)
                                setSubmissionData({ content: '', fileUrl: '' })
                            }}
                        >
                            ✕ Cancelar
                        </button>
                        <button
                            className="btn-save"
                            onClick={handleSubmitTask}
                        >
                            ✓ Entregar
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
)
}
