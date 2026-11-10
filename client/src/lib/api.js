import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 8000,
})

export async function fetchServerHealth() {
  const response = await api.get('/health')
  return response.data
}
