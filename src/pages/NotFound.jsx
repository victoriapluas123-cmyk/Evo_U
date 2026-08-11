import { Link } from 'react-router-dom'
import '../styles/NotFound.css'

export default function NotFound({ setUser }) {
    return (
        <div className="notfound-container">
            <div className="notfound-content">
                <h1 className="notfound-code">404</h1>
                <h2>Página no encontrada</h2>
                <p>Lo sentimos, la página que buscas no existe.</p>

                <div className="notfound-actions">
                    <Link to="/" className="btn-back">
                        ← Volver al Inicio
                    </Link>
                    <button
                        onClick={() => setUser(null)}
                        className="btn-logout"
                    >
                        Cerrar sesión
                    </button>
                </div>
            </div>
        </div>
    )
}
