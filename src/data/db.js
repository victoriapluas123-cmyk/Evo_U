const STORAGE_KEYS = {
  users: 'edu_users',
  courses: 'edu_courses',
  tasks: 'edu_tasks',
  submissions: 'edu_submissions',
  chat: 'edu_chat_messages'
}

const defaultUsers = [
  { username: 'admin', password: '123456', role: 'docente', fullName: 'Admin Escolar' },
  { username: 'alumno', password: '456789', role: 'estudiante', fullName: 'Estudiante Modelo' }
]

const defaultCourses = [
  {
    id: 1,
    title: 'Estadística',
    instructor: 'Dr. García',
    progress: 76,
    students: 28,
    description: 'Aprende estadística descriptiva e inferencial para análisis de datos.',
    bgImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 2,
    title: 'Base de Datos',
    instructor: 'Ing. López',
    progress: 48,
    students: 32,
    description: 'Diseña y gestiona bases de datos relacionales con buenas prácticas.',
    bgImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 3,
    title: 'Servidores Web',
    instructor: 'Ing. Martínez',
    progress: 92,
    students: 25,
    description: 'Configura y despliega aplicaciones web en servidores modernos.',
    bgImage: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: 4,
    title: 'Programación Avanzada',
    instructor: 'Dr. Rodríguez',
    progress: 65,
    students: 30,
    description: 'Domina patrones de diseño y arquitectura de software profesional.',
    bgImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  }
]

const defaultTasks = [
  {
    id: 1,
    title: 'Tarea: Álgebra - Hoja 4',
    course: 'Estadística',
    due: '2025-12-05',
    status: 'pending',
    description: 'Resolver ejercicios de probabilidad básica.',
    publishedBy: 'admin'
  },
  {
    id: 2,
    title: 'Proyecto de servidores',
    course: 'Servidores Web',
    due: '2025-12-12',
    status: 'in-progress',
    description: 'Desplegar una aplicación en un servidor cloud.',
    publishedBy: 'admin'
  },
  {
    id: 3,
    title: 'Quiz - Base de Datos',
    course: 'Base de Datos',
    due: '2025-12-03',
    status: 'completed',
    description: 'Responder preguntas sobre normalización de datos.',
    publishedBy: 'admin'
  },
  {
    id: 4,
    title: 'Laboratorio SQL',
    course: 'Base de Datos',
    due: '2025-12-10',
    status: 'pending',
    description: 'Crear procedimientos almacenados y consultas avanzadas.',
    publishedBy: 'admin'
  }
]

const defaultSubmissions = [
  {
    id: 1,
    taskId: 1,
    studentName: 'alumno',
    content: 'Adjunto mi solución del ejercicio 4, 5 y 6.',
    fileUrl: '',
    submittedAt: '2025-11-28T10:00:00.000Z',
    grade: 85,
    feedback: 'Buen trabajo, solo ajusta el segundo ejercicio.'
  }
]

const defaultMessages = [
  {
    id: 1,
    from: 'admin',
    to: 'alumno',
    text: 'Recuerda revisar la tarea de Estadística antes del viernes.',
    createdAt: '2025-11-28T09:30:00.000Z'
  }
]

const isBrowser = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

const getLocal = (key) => {
  if (!isBrowser) return null
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('db.getLocal error', e)
    return null
  }
}

const setLocal = (key, value) => {
  if (!isBrowser) return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error('db.setLocal error', e)
  }
}

const initDefault = (key, defaultValue) => {
  if (!isBrowser) return defaultValue
  const existing = getLocal(key)
  if (existing === null) {
    setLocal(key, defaultValue)
    return defaultValue
  }
  return existing
}

export const getUsers = () => initDefault(STORAGE_KEYS.users, defaultUsers)
export const authenticate = (username, password) => {
  const users = getUsers()
  return users.find((item) => item.username === username && item.password === password) || null
}

export const getCourses = () => initDefault(STORAGE_KEYS.courses, defaultCourses)
export const saveCourses = (courses) => setLocal(STORAGE_KEYS.courses, courses)

export const getTasks = () => initDefault(STORAGE_KEYS.tasks, defaultTasks)
export const saveTasks = (tasks) => setLocal(STORAGE_KEYS.tasks, tasks)

export const getSubmissions = () => initDefault(STORAGE_KEYS.submissions, defaultSubmissions)
export const saveSubmissions = (submissions) => setLocal(STORAGE_KEYS.submissions, submissions)

export const getChatMessages = () => initDefault(STORAGE_KEYS.chat, defaultMessages)
export const saveChatMessages = (messages) => setLocal(STORAGE_KEYS.chat, messages)

export const getCourseById = (id) => getCourses().find((course) => course.id === id)

export const getUserProfile = (username) => {
  const user = getUsers().find((item) => item.username === username)
  if (!user) return null
  return {
    username: user.username,
    fullName: user.fullName,
    role: user.role,
    email: `${user.username}@educativo.com`,
    phone: '+34 612 345 678',
    career: user.role === 'docente' ? 'Docencia digital' : 'Ingeniería en Sistemas',
    semester: user.role === 'docente' ? 'N/A' : '6to'
  }
}
