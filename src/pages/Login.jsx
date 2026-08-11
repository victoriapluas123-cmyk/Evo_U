/**
 * Login.jsx
 *
 * Componente de inicio de sesión simple para la aplicación docente-alumno.
 *
 * Props:
 *  - setUser: función (user: object|null) => void
 *      Se llama con el objeto del usuario cuando el login es correcto.
 *
 * Comportamiento:
 *  - Mantiene estado local para username, password y mensajes de error.
 *  - Valida que los campos no estén vacíos.
 *  - Busca credenciales en una lista estática `users` (ejemplo local).
 *  - Si son correctas llama a setUser({ username }).
 *
 * Notas:
 *  - Este componente usa una "base de datos" ficticia en `users`.
 *  - Para producción sustituir la verificación por una llamada a API segura.
 */

import { useState } from "react";
import { authenticate } from "../data/db";
import './Login.css';

function Login({ setUser }) {
    // Estado de los campos del formulario
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Estado para recuperar contraseña
    const [recoverMode, setRecoverMode] = useState(false);
    const [recoverEmail, setRecoverEmail] = useState('');
    const [recoverMsg, setRecoverMsg] = useState('');

    const handleRecover = (e) => {
        e.preventDefault();
        if (!recoverEmail.trim()) {
            setRecoverMsg('Ingrese su correo electrónico.');
            return;
        }
        // Simulación: en producción aquí harías una llamada a la API
        setRecoverMsg(`Si existe una cuenta asociada, se ha enviado un correo a ${recoverEmail}.`);
        setRecoverEmail('');
        setRecoverMode(false);
    };

    /**
     * validarDatos
     * Handler para el submit del formulario.
     * - Previene comportamiento por defecto.
     * - Valida campos no vacíos.
     * - Comprueba credenciales contra la base de datos local.
     * - Actualiza estado de error o llama a setUser.
     */
    const validarDatos = (e) => {
        e.preventDefault();
        if (!username.trim() || !password.trim()) {
            setError('Todos los campos son obligatorios');
            return;
        }
        const found = authenticate(username.trim(), password.trim());
        if (!found) {
            setError('Usuario o contraseña incorrectos');
            return;
        }
        setError('');
        setUser({ username: found.username, role: found.role, fullName: found.fullName });
    };

    return (
        <div className="login-page">
            <div className="login-panel">
                <div className="login-branding">
                    <span className="brand-icon">📘</span>
                    <div>
                        <h1>Plataforma Educativa</h1>
                        <p>Accede a tu espacio de docente o estudiante.</p>
                    </div>
                </div>

                {!recoverMode ? (
                    <form className="login-form" onSubmit={validarDatos}>
                        <label className="login-label">
                            Usuario
                            <input
                                className="login-input"
                                type="text"
                                placeholder="admin o alumno"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                name="username"
                                autoComplete="username"
                            />
                        </label>

                        <label className="login-label">
                            Contraseña
                            <input
                                className="login-input"
                                type="password"
                                placeholder="Escribe tu contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                name="password"
                                autoComplete="current-password"
                            />
                        </label>

                        {error && <p className="login-error">{error}</p>}

                        <button type="submit" className="login-button">Entrar</button>

                        <button
                            type="button"
                            className="link-button"
                            onClick={() => {
                                setRecoverMode(true)
                                setError('')
                                setRecoverMsg('')
                            }}
                        >
                            ¿Olvidó su contraseña?
                        </button>
                    </form>
                ) : (
                    <form className="login-form" onSubmit={handleRecover}>
                        <h2>Recuperar contraseña</h2>

                        <label className="login-label">
                            Correo electrónico
                            <input
                                className="login-input"
                                type="email"
                                placeholder="correo@ejemplo.com"
                                value={recoverEmail}
                                onChange={(e) => setRecoverEmail(e.target.value)}
                                name="recoverEmail"
                                autoComplete="email"
                            />
                        </label>

                        {recoverMsg && <p className="login-info">{recoverMsg}</p>}

                        <div className="recover-actions">
                            <button type="submit" className="login-button">Enviar enlace</button>
                            <button
                                type="button"
                                className="secondary-button"
                                onClick={() => {
                                    setRecoverMode(false)
                                    setRecoverMsg('')
                                }}
                            >
                                Volver
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Login;




