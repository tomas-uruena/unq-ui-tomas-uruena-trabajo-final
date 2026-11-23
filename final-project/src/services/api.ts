import axios from 'axios'
import type { ApiErrorBody } from '../types/game'

const BASE_URL =
  import.meta.env.VITE_WORD_API_URL || 'https://word-api-hmlg.vercel.app'

export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response.data,
  (error: unknown) => {
    if (!axios.isAxiosError<ApiErrorBody>(error)) {
      return Promise.reject(new ApiError('Error de conexion'))
    }

    const status = error.response?.status
    const message =
      error.response?.data?.error ||
      error.message ||
      'Error al validar la palabra'

    return Promise.reject(new ApiError(message, status))
  },
)

export default api
