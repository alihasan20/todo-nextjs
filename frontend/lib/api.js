import Cookies from 'js-cookie'

const STRAPI_URL = 'http://localhost:1337'

export const getToken = () => {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('jwt')
}

export const getUser = () => {
  if (typeof window === 'undefined') return null
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

export const saveAuth = (jwt, user) => {
  Cookies.set('jwt', jwt, { expires: 7 })
  localStorage.setItem('jwt', jwt)
  localStorage.setItem('user', JSON.stringify(user))
}

export const clearAuth = () => {
  Cookies.remove('jwt')
  localStorage.removeItem('jwt')
  localStorage.removeItem('user')
}

const authFetch = async (endpoint, options = {}) => {
  const token = getToken()
  const res = await fetch(`${STRAPI_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  if (res.status === 204 || res.headers.get('content-length') === '0') return {}
  const text = await res.text()
  if (!text) return {}
  const data = JSON.parse(text)
  if (!res.ok) throw new Error(data?.error?.message || 'Something went wrong')
  return data
}

export const signUp = async ({ username, email, password }) => {
  return authFetch('/api/auth/local/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  })
}

export const signIn = async ({ identifier, password }) => {
  return authFetch('/api/auth/local', {
    method: 'POST',
    body: JSON.stringify({ identifier, password }),
  })
}

export const getTodos = async () => {
  return authFetch(`/api/todos?populate=*`)
}

export const createTodo = async ({ title }) => {
  return authFetch('/api/todos', {
    method: 'POST',
    body: JSON.stringify({ data: { title } }),
  })
}

export const updateTodo = async (id, data) => {
  return authFetch(`/api/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ data }),
  })
}

export const deleteTodo = async (id) => {
  return authFetch(`/api/todos/${id}`, { method: 'DELETE' })
}
