import { useState } from 'react'
import Navigation from '../components/Navigation'
import '../styles/Configuracion.css'

export default function Configuracion({ user, setUser }) {
    const [settings, setSettings] = useState({
        notifications: true,
        emailUpdates: true,
        darkMode: false,
        language: 'es',
        privacy: 'private'
    })

    const handleToggle = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setSettings(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSave = () => {
        alert('Configuración guardada exitosamente')
        // Aquí se podría llamar a una API
    }

    return (
        <div className="configuracion-container">
            <Navigation user={user} setUser={setUser} />

            <main className="configuracion-content">
                <header className="config-header">
                    <h1>Configuración</h1>
                    <p>Personaliza tu experiencia en la plataforma</p>
                </header>

                <div className="config-sections">
                    {/* Notificaciones */}
                    <section className="config-section">
                        <h2>Notificaciones</h2>
                        <div className="config-item">
                            <div className="item-info">
                                <h3>Notificaciones Push</h3>
                                <p>Recibe alertas sobre tareas y calificaciones</p>
                            </div>
                            <label className="toggle">
                                <input
                                    type="checkbox"
                                    checked={settings.notifications}
                                    onChange={() => handleToggle('notifications')}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="config-item">
                            <div className="item-info">
                                <h3>Actualizaciones por Email</h3>
                                <p>Recibe resumen semanal de actividades</p>
                            </div>
                            <label className="toggle">
                                <input
                                    type="checkbox"
                                    checked={settings.emailUpdates}
                                    onChange={() => handleToggle('emailUpdates')}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>
                    </section>

                    {/* Apariencia */}
                    <section className="config-section">
                        <h2>Apariencia</h2>
                        <div className="config-item">
                            <div className="item-info">
                                <h3>Modo Oscuro</h3>
                                <p>Cambia a tema oscuro para la noche</p>
                            </div>
                            <label className="toggle">
                                <input
                                    type="checkbox"
                                    checked={settings.darkMode}
                                    onChange={() => handleToggle('darkMode')}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="config-item">
                            <div className="item-info">
                                <h3>Idioma</h3>
                                <p>Selecciona tu idioma preferido</p>
                            </div>
                            <select
                                name="language"
                                value={settings.language}
                                onChange={handleChange}
                            >
                                <option value="es">Español</option>
                                <option value="en">English</option>
                                <option value="pt">Português</option>
                            </select>
                        </div>
                    </section>

                    {/* Privacidad */}
                    <section className="config-section">
                        <h2>Privacidad</h2>
                        <div className="config-item">
                            <div className="item-info">
                                <h3>Nivel de Privacidad</h3>
                                <p>Controla quién puede ver tu perfil</p>
                            </div>
                            <select
                                name="privacy"
                                value={settings.privacy}
                                onChange={handleChange}
                            >
                                <option value="public">Público</option>
                                <option value="private">Privado</option>
                                <option value="friends">Solo mis cursos</option>
                            </select>
                        </div>
                    </section>

                    {/* Cuenta */}
                    <section className="config-section">
                        <h2>Cuenta</h2>
                        <div className="config-danger">
                            <h3>Cambiar Contraseña</h3>
                            <button className="btn-secondary">Cambiar Contraseña</button>
                        </div>

                        <div className="config-danger">
                            <h3>Descargar mis Datos</h3>
                            <button className="btn-secondary">Descargar Datos</button>
                        </div>

                        <div className="config-danger">
                            <h3>Eliminar Cuenta</h3>
                            <p style={{ color: '#ff6b6b', marginBottom: '10px' }}>
                                Esta acción no se puede deshacer
                            </p>
                            <button className="btn-danger">Eliminar Cuenta</button>
                        </div>
                    </section>
                </div>

                <div className="config-actions">
                    <button className="btn-save" onClick={handleSave}>💾 Guardar Cambios</button>
                </div>
            </main>
        </div>
    )
}
