import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navigation from '../components/Navigation'
import './Bienvenido.css'

/**
 * Bienvenido - Página de bienvenida (estudiante)
 * Props:
 *  - user: { username, role }
 *  - setUser: función para actualizar usuario / cerrar sesión
 */
export default function Bienvenido({ user, setUser }) {
    const navigate = useNavigate()
    const [view, setView] = useState('home')
    const initials = (user?.username || 'U')
        .split(' ')
        .map(s => s[0]?.toUpperCase())
        .slice(0, 2)
        .join('')

    const courses = [
        { id: 1, title: 'Estadistica', progress: 76 },
        { id: 2, title: 'Base de Datos', progress: 48 },
        { id: 3, title: 'Servidores', progress: 92 },
    ]
    const tasks = [
        { id: 't1', title: 'Tarea: Álgebra - Hoja 4', due: '2025-12-05' },
        { id: 't2', title: 'Proyecto de servidores', due: '2025-12-12' },
    ]
    const messages = [
        { id: 'm1', from: 'Profesor Pérez', text: 'Recuerda entregar el proyecto.' },
    ]

    // notas: añadidas para la nueva vista "notas"
    const notes = [
        { id: 'n1', title: 'Resumen Álgebra', content: 'Repasar factorización y ecuaciones cuadráticas.', date: '2025-11-30' },
        { id: 'n2', title: 'Idea Proyecto', content: 'Definir hipótesis y materiales.', date: '2025-12-02' },
    ]

    return (
        <div className="bienvenido-student-container">
            <Navigation user={user} setUser={setUser} />
            <div className="bienvenido-student-card">
                <header className="card-header">
                    <div className="user-avatar">{initials}</div>
                    <div className="user-meta">
                        <h1>¡Bienvenido{user?.username ? `, ${user.username}` : ''}!</h1>
                        <p className="muted">Panel de Estudiante — Accede a tus cursos y tareas</p>
                    </div>
                    <div className="header-actions">
                        <button
                            className="primary-button"
                            onClick={() => navigate('/dashboard-estudiante')}
                        >
                            Ir a mi panel
                        </button>
                        <button className="logout-button" onClick={() => {
                            setUser(null)
                            navigate('/')
                        }}>
                            Cerrar sesión
                        </button>
                    </div>
                </header>

                <section className="stats">
                    <div className="stat">
                        <div className="stat-value">{courses.length}</div>
                        <div className="stat-label">Cursos</div>
                    </div>
                    <div className="stat">
                        <div className="stat-value">{tasks.length}</div>
                        <div className="stat-label">Tareas</div>
                    </div>
                    <div className="stat">
                        <div className="stat-value">{messages.length}</div>
                        <div className="stat-label">Mensajes</div>
                    </div>
                </section>

                <nav className="local-nav">
                    <button className={`nav-button ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
                        Inicio
                    </button>
                    <button className={`nav-button ${view === 'tareas' ? 'active' : ''}`} onClick={() => setView('tareas')}>
                        Tareas
                    </button>
                    <button className={`nav-button ${view === 'mensajes' ? 'active' : ''}`} onClick={() => setView('mensajes')}>
                        Mensajes
                    </button>
                    {/* Botón de Notas */}
                    <button className={`nav-button ${view === 'notas' ? 'active' : ''}`} onClick={() => setView('notas')}>
                        Calificaciones
                    </button>
                </nav>

                <main className="card-body">
                    {view === 'home' && (
                        <>
                            <h2 className="section-title">Tus cursos</h2>
                            <div className="courses">
                                {courses.map(c => (
                                    <article className="course-card" key={c.id}>
                                        <div>
                                            <div className="course-title">{c.title}</div>
                                            <div className="course-progress">
                                                <div className="progress-bar"><div className="progress" style={{ width: `${c.progress}%` }} /></div>
                                                <div className="progress-label">{c.progress}%</div>
                                            </div>
                                        </div>
                                        <button className="secondary-button" onClick={() => alert(`Abrir curso: ${c.title}`)}>Abrir</button>
                                    </article>
                                ))}
                            </div>
                        </>
                    )}

                    {view === 'tareas' && (
                        <>
                            <h2 className="section-title">Tareas pendientes</h2>
                            <ul className="tasks-list">
                                {tasks.map(t => (
                                    <li className="task-item" key={t.id}>
                                        <div>
                                            <div className="task-title">{t.title}</div>
                                            <div className="task-due">Fecha límite: {t.due}</div>
                                        </div>
                                        <button className="secondary-button" onClick={() => alert(`Ver tarea: ${t.title}`)}>Ver</button>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                    {view === 'mensajes' && (
                        <>
                            <h2 className="section-title">Mensajes</h2>
                            <ul className="messages-list">
                                {messages.map(m => (
                                    <li className="message-item" key={m.id}>
                                        <div className="message-from">{m.from}</div>
                                        <div className="message-text">{m.text}</div>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                    {view === 'notas' && (
                        <>
                            <h2 className="section-title">Notas</h2>
                            <ul className="notes-list">
                                {notes.map(n => (
                                    <li className="note-item" key={n.id}>
                                        <div>
                                            <div className="note-title">{n.title}</div>
                                            <div className="note-content">{n.content}</div>
                                            <small className="note-date">{n.date}</small>
                                        </div>
                                        <div className="note-actions">
                                            <button className="secondary-button" onClick={() => alert(`Editar nota: ${n.title}`)}>Editar</button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </main>
            </div>
        </div>
    )
}