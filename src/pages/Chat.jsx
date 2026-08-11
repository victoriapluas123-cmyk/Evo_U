import { useEffect, useState } from 'react'
import Navigation from '../components/Navigation'
import { getChatMessages, saveChatMessages } from '../data/db'
import '../styles/Chat.css'

export default function Chat({ user, setUser }) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  const partner = user?.role === 'docente'
    ? { username: 'alumno', label: 'Estudiante' }
    : { username: 'admin', label: 'Docente' }

  const loadMessages = () => {
    const allMessages = getChatMessages()
    const conversation = allMessages
      .filter(
        (msg) =>
          (msg.from === user?.username && msg.to === partner.username) ||
          (msg.from === partner.username && msg.to === user?.username)
      )
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    setMessages(conversation)
  }

  useEffect(() => {
    if (!user) return
    loadMessages()
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed || !user) return

    const newMessage = {
      from: user.username,
      to: partner.username,
      text: trimmed,
      createdAt: new Date().toISOString()
    }

    const allMessages = getChatMessages()
    const updatedMessages = [...allMessages, newMessage]
    saveChatMessages(updatedMessages)
    setMessages((prev) => [...prev, newMessage])
    setMessage('')
  }

  return (
    <div className="chat-page">
      <Navigation user={user} setUser={setUser} />
      <main className="chat-container">
        <header className="chat-header">
          <h1>Chat con {partner.label}</h1>
          <p>Aquí puedes conversar directamente con tu {partner.label.toLowerCase()}.</p>
        </header>

        <section className="chat-window">
          {messages.length === 0 ? (
            <div className="chat-empty">
              <p>No hay mensajes aún. Escribe el primero.</p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.from === user.username ? 'me' : 'partner'}`}>
                <div className="chat-meta">
                  <strong>{msg.from === user.username ? 'Tú' : partner.label}</strong>
                  <span>{new Date(msg.createdAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            ))
          )}
        </section>

        <form className="chat-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Escribe tu mensaje..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Enviar</button>
        </form>
      </main>
    </div>
  )
}
