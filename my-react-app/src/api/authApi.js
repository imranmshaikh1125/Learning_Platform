const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
const TOKEN_KEY = 'learnpro_token'
const USER_STORAGE_KEY = 'learnpro_user_v1'

export const getAuthToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export const logoutUser = () => {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

async function postJson(path, payload) {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not configured')
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const res = await fetch(`${API_URL}${normalizedPath}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const raw = await res.text()
  let data = {}
  try {
    data = raw ? JSON.parse(raw) : {}
  } catch {
    throw new Error(`Non-JSON response (${res.status}) from ${API_URL}${normalizedPath}`)
  }

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`)
  }

  const token = data.token || data.accessToken || data.data?.token
  if (token) {
    try {
      localStorage.setItem(TOKEN_KEY, token)
    } catch {
      // ignore storage errors
    }
  }
  return data
}

export const registerUser = (payload) => postJson('/api/auth/signup', payload)
export const loginUser = (payload) => postJson('/api/auth/login', payload)