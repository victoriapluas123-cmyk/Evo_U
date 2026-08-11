import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { getCourses, saveCourses } from '../data/db'
import '../styles/Cursos.css'

/**
 * @component Cursos
 * @description Página de gestión de cursos con capacidad de personalización de fondos.
 * 
 * **Funcionalidad:**
 * - ESTUDIANTES: Ver listado de cursos inscritos con detalles
 * - DOCENTES: Editar fondo/imagen de cada curso (9 presets + URL personalizada)
 * - Persistencia: Guardados en localStorage con key 'coursesBackgrounds'
 * 
 * @param {object} user - Usuario autenticado: { username, role }
 * @param {function} setUser - Función para actualizar usuario (de App.jsx)
 * 
 * @example
 * <Cursos user={{ username: 'admin', role: 'docente' }} setUser={setUser} />
 */
export default function Cursos({ user, setUser }) {
    const navigate = useNavigate()

    /**
     * @state {null|object} selectedCourse
     * @description Curso actualmente seleccionado para ver detalles
     * Cuando no es null, abre un modal con info del curso
     */
    const [selectedCourse, setSelectedCourse] = useState(null)

    /**
     * @state {null|object} editingCourse
     * @description Curso en modo edición para cambiar fondo
     * Solo visible si user.role === 'docente'
     */
    const [editingCourse, setEditingCourse] = useState(null)

    /**
     * @state {string} imageUrl
     * @description URL temporal para imagen personalizada en fondo de curso
     * Se limpia después de guardar
     */
    const [imageUrl, setImageUrl] = useState('')

    /**
     * @state {array} courses
     * @description Array de objetos curso con estructura:
     * {
     *   id: number - Identificador único del curso
     *   title: string - Nombre del curso (Estadística, Base de Datos, etc.)
     *   instructor: string - Nombre del docente
     *   progress: number - Porcentaje de avance (0-100)
     *   students: number - Cantidad de estudiantes inscritos
     *   description: string - Descripción breve del curso
     *   bgImage: string - CSS background (gradiente o URL de imagen)
     * }
     * 
     * Inicialmente tiene 4 cursos por defecto, se actualiza desde localStorage
     */
    const [courses, setCourses] = useState([
        {
            id: 1,
            title: 'Estadística',
            instructor: 'Dr. García',
            progress: 76,
            students: 28,
            description: 'Curso de estadística descriptiva e inferencial',
            bgImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        },
        {
            id: 2,
            title: 'Base de Datos',
            instructor: 'Ing. López',
            progress: 48,
            students: 32,
            description: 'Diseño y gestión de bases de datos relacionales',
            bgImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        },
        {
            id: 3,
            title: 'Servidores Web',
            instructor: 'Ing. Martínez',
            progress: 92,
            students: 25,
            description: 'Administración de servidores web y cloud',
            bgImage: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        },
        {
            id: 4,
            title: 'Programación Avanzada',
            instructor: 'Dr. Rodríguez',
            progress: 65,
            students: 30,
            description: 'Patrones de diseño y arquitectura de software',
            bgImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        }
    ])

    /**
     * @effect Cargar personalización de fondos desde localStorage
     * @description Al montar el componente:
     * 1. Busca 'coursesBackgrounds' en localStorage (guardado por handleSaveBackground)
     * 2. Si existe y es JSON válido, actualiza el bgImage de cada curso
     * 3. Si algún curso no tiene personalización guardada, usa el bgImage por defecto
     * 4. En caso de error de JSON, log en consola y continúa con valores default
     * 
     * Dependencies: [] (solo en montaje)
     */
    useEffect(() => {
        const savedCourses = getCourses()
        setCourses(savedCourses)
    }, [])

    /**
     * @function handleSaveBackground
     * @description Guarda la personalización del fondo de un curso
     * 
     * @param {number} courseId - ID del curso a actualizar
     * @param {string} newBg - CSS background (gradiente lineal o URL de imagen)
     * 
     * @process
     * 1. Actualiza el estado local (courses)
     * 2. Construye objeto con todos los fondos personalizados: { courseId: bgImage }
     * 3. Guarda en localStorage con key 'coursesBackgrounds'
     * 4. Cierra el modal de edición
     * 5. Limpia el input de URL
     * 
     * @example
     * handleSaveBackground(1, 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')
     * handleSaveBackground(2, "url('https://example.com/img.jpg') center/cover no-repeat")
     */
    const handleSaveBackground = (courseId, newBg) => {
        const updated = courses.map(c => c.id === courseId ? { ...c, bgImage: newBg } : c)
        setCourses(updated)
        saveCourses(updated)
        setEditingCourse(null)
        setImageUrl('')
    }

    /**
     * @const sqlBgImage
     * @description SVG codificado en base64 que muestra un diagrama de base de datos SQL
     * Contiene dos tablas (USERS y ORDERS) con conexión visual entre ellas
     * Se usa como una de las opciones de fondo personalizado
     */
    // SVG para Base de Datos SQL
    const sqlBgImage = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2dyYWQpIi8+CjxkZWZzPgogIDxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDI1MUJBO3N0b3Atb3BhY2l0eToxIiAvPgogICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAxRjNGO3N0b3Atb3BhY2l0eToxIiAvPgogIDwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPCEtLSBUYWJsYXMgLS0+CjwgcmVjdCB4PSI1MCIgeT0iOTAiIHdpZHRoPSI5MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRkZGIiBzdHJva2Utd2lkdGg9IjIiLz4KPHN0eXRlIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNGRkYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE2Ij48L3N0eWxlPgo8dGV4dCB4PSI5NSIgeT0iMTEwIj5VU0VSUzwvdGV4dD4KPGN0ZXh0IHg9Ijk1IiB5PSIxMzAiPkkEPC90ZXh0PgpLPHRleHQgeD0iOTUiIHk9IjE1MCIgc3R5bGU9ImZvbnQtc2l6ZTogMTI7Ij5OYW1lPC90ZXh0PgoKPHJlY3QgeD0iMjAwIiB5PSI5MCIgd2lkdGg9IjkwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIiBzdHJva2U9IiNGRkYiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSIyNDUiIHk9IjExMCIgc3R5bGU9ImZvbnQtd2VpZ2h0OiBib2xkOyBmb250LXNpemU6IDE2OyI+T1JERVJTPC90ZXh0Pgo8dGV4dCB4PSIyNDUiIHk9IjEzMCIgc3R5bGU9ImZvbnQtc2l6ZTogMTI7Ij5JRDwvdGV4dD4KPHR0ZXh0IHg9IjI0NSIgeT0iMTUwIiBzdHlsZT0iZm9udC1zaXplOiAxMjsiPkRhdGU8L3RleHQ+CjwhLS0gQ29uZXhjY2lvbmVzIC0tPgo8bGluZSB4MT0iMTQwIiB5MT0iMTIwIiB4Mj0iMjAwIiB5Mj0iMTIwIiBzdHJva2U9IiNGRkYiIHN0cm9rZS13aWR0aD0iMiIvPgo8Y2lyY2xlIGN4PSIxNDAiIGN5PSIxMjAiIHI9IjMiIGZpbGw9IiNGRkYiLz4KPCBJAEXL2lyY2xlIGN4PSIyMDAiIGN5PSIxMjAiIHI9IjMiIGZpbGw9IiNGRkYiLz4KCjwvc3ZnPg==`

    return (
        <div className="cursos-container">
            <Navigation user={user} setUser={setUser} />

            <main className="cursos-content">
                <header className="cursos-header">
                    <h1>Mis Cursos</h1>
                    <p>Total de cursos inscritos: {courses.length}</p>
                </header>

                <div className="cursos-grid">
                    {courses.map(course => (
                        <div key={course.id} className="course-card" style={{ background: course.bgImage }}>
                            <div className="course-overlay">
                                <div className="course-header">
                                    <h3>{course.title}</h3>
                                    <span className="course-badge">{course.progress}%</span>
                                </div>

                                <p className="course-instructor">👨‍🏫 {course.instructor}</p>
                                <p className="course-description">{course.description}</p>

                                <div className="course-stats">
                                    <div className="stat">
                                        <span className="stat-label">Estudiantes:</span>
                                        <span className="stat-value">{course.students}</span>
                                    </div>
                                    <div className="stat">
                                        <span className="stat-label">Progreso:</span>
                                        <span className="stat-value">{course.progress}%</span>
                                    </div>
                                </div>

                                <div className="course-actions">
                                    <button className="btn-view" onClick={() => setSelectedCourse(course)}>
                                        Ver detalles
                                    </button>
                                    {user?.role === 'docente' && (
                                        <button className="btn-edit" onClick={() => setEditingCourse(course)}>
                                            🎨 Cambiar fondo
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {selectedCourse && (
                    <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <h2>{selectedCourse.title}</h2>
                            <p><strong>Instructor:</strong> {selectedCourse.instructor}</p>
                            <p><strong>Descripción:</strong> {selectedCourse.description}</p>
                            <p><strong>Estudiantes:</strong> {selectedCourse.students}</p>
                            <p><strong>Progreso:</strong> {selectedCourse.progress}%</p>
                            <button onClick={() => setSelectedCourse(null)} className="btn-close">Cerrar</button>
                        </div>
                    </div>
                )}

                {editingCourse && (
                    <div className="modal-overlay" onClick={() => setEditingCourse(null)}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <h2>Cambiar fondo: {editingCourse.title}</h2>
                            <p style={{ marginBottom: '1rem', color: '#666' }}>Selecciona un color/gradiente para el curso</p>

                            <div className="bg-presets">
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')}
                                >
                                    Púrpura
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)')}
                                >
                                    Rosa
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)')}
                                >
                                    Azul
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)')}
                                >
                                    Naranja
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)')}
                                >
                                    Cian
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)')}
                                >
                                    Pastel
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ backgroundImage: `url(${sqlBgImage})`, backgroundSize: 'cover' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, `url(${sqlBgImage})`)}
                                    title="SQL Database"
                                >
                                    SQL 🗄️
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)')}
                                >
                                    Verde
                                </button>
                                <button
                                    className="bg-option"
                                    style={{ background: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)' }}
                                    onClick={() => handleSaveBackground(editingCourse.id, 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)')}
                                >
                                    Fuego
                                </button>
                            </div>

                            <div style={{ marginTop: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                                    📸 URL de imagen personalizada:
                                </label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input
                                        type="text"
                                        placeholder="https://ejemplo.com/imagen.jpg"
                                        value={imageUrl}
                                        onChange={(e) => setImageUrl(e.target.value)}
                                        style={{
                                            flex: 1,
                                            padding: '0.75rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '8px',
                                            boxSizing: 'border-box',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                    <button
                                        onClick={() => {
                                            if (imageUrl.trim()) {
                                                handleSaveBackground(editingCourse.id, `url('${imageUrl}') center/cover no-repeat`)
                                            }
                                        }}
                                        style={{
                                            padding: '0.75rem 1.5rem',
                                            background: '#667eea',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            fontWeight: 'bold'
                                        }}
                                    >
                                        ✓ Aplicar
                                    </button>
                                </div>
                                <small style={{ color: '#999', marginTop: '0.5rem', display: 'block' }}>
                                    Usa una URL de imagen (PNG, JPG, etc.)
                                </small>
                            </div>

                            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                                <button onClick={() => setEditingCourse(null)} className="btn-close" style={{ flex: 1 }}>Cerrar</button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}
