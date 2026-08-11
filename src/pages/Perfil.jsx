import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import '../styles/Perfil.css'

export default function Perfil({ user, setUser }) {
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        fullName: 'Juan ' + (user?.username || ''),
        email: user?.username + '@educativo.com',
        phone: '+34 612 345 678',
        carrera: 'Ingeniería en Sistemas',
        semester: '6to',
        bio: 'Estudiante dedicado en Ingeniería en Sistemas'
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSave = () => {
        setIsEditing(false)
        // Aquí se podría llamar a una API para guardar cambios
    }

    const initials = (user?.username || 'U')
        .split(' ')
        .map(s => s[0]?.toUpperCase())
        .slice(0, 2)
        .join('')

    return (
        <div className="perfil-container">
            <Navigation user={user} setUser={setUser} />

            <main className="perfil-content">
                <div className="perfil-header">
                    <div className="perfil-avatar-large">{initials}</div>
                    <div className="perfil-info">
                        <h1>{formData.fullName}</h1>
                        <p className="role">{user?.role === 'docente' ? 'Docente' : 'Estudiante'}</p>
                    </div>
                </div>

                {!isEditing ? (
                    <div className="perfil-display">
                        <div className="perfil-section">
                            <h2>Información Personal</h2>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="label">Nombre Completo:</span>
                                    <span className="value">{formData.fullName}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Email:</span>
                                    <span className="value">{formData.email}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Teléfono:</span>
                                    <span className="value">{formData.phone}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Carrera:</span>
                                    <span className="value">{formData.carrera}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Semestre:</span>
                                    <span className="value">{formData.semester}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Biografía:</span>
                                    <span className="value">{formData.bio}</span>
                                </div>
                            </div>
                        </div>

                        <div className="perfil-actions">
                            <Link to="/chat" className="btn-save">💬 Ir al Chat</Link>
                            <button className="btn-edit" onClick={() => setIsEditing(true)}>
                                ✏️ Editar Perfil
                            </button>
                        </div>
                    </div>
                ) : (
                    <form className="perfil-form">
                        <div className="form-group">
                            <label>Nombre Completo:</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Email:</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Teléfono:</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Carrera:</label>
                            <input
                                type="text"
                                name="carrera"
                                value={formData.carrera}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Semestre:</label>
                            <input
                                type="text"
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Biografía:</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                rows="4"
                            />
                        </div>

                        <div className="form-actions">
                            <button type="button" className="btn-save" onClick={handleSave}>
                                💾 Guardar
                            </button>
                            <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>
                                ❌ Cancelar
                            </button>
                        </div>
                    </form>
                )}
            </main>
        </div>
    )
}
