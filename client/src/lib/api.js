
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 8000,
})


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('protrack_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const url = error.config?.url || ''

    if (status === 401 && !url.startsWith('/auth/')) {
      localStorage.removeItem('protrack_token')
      localStorage.removeItem('protrack_user')

      if (window.location.pathname !== '/login') {
        window.location.assign('/login')
      }
    }

    return Promise.reject(error)
  }
)

// Server health
export async function fetchServerHealth() {
  const response = await api.get('/health')
  return response.data
}

// Projects API
export async function fetchProjects() {
  const response = await api.get('/projects')

  return response.data.map((project) => ({
    ...project,
    id: project._id,
    deadline: project.deadline?.slice(0, 10),
  }))
}

export async function createProject(projectData) {
  const response = await api.post('/projects', projectData)
  return response.data
}

export async function updateProject(id, projectData) {
  const response = await api.put(`/projects/${id}`, projectData)
  return response.data
}

export async function deleteProject(id) {
  const response = await api.delete(`/projects/${id}`)
  return response.data
}

// Tasks API
export async function fetchTasks() {
  const response = await api.get('/tasks')

  return response.data.map((task) => ({
    ...task,
    id: task._id,
    projectId: task.projectId?._id,
    projectName: task.projectId?.name || 'Unknown project',
    dueDate: task.dueDate?.slice(0, 10),
  }))
}

export async function createTask(taskData) {
  const response = await api.post('/tasks', taskData)
  return response.data
}

export async function updateTask(id, taskData) {
  const response = await api.put(`/tasks/${id}`, taskData)
  return response.data
}

export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`)
  return response.data
}


export async function loginUser(credentials) {
  const response = await api.post('/auth/login', credentials)
  return response.data
}

export async function registerUser(userData) {
  const response = await api.post('/auth/register', userData)
  return response.data
}
