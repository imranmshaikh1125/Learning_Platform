const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export function getToken() {
  try {
    return localStorage.getItem('learnpro_token')
  } catch {
    return null
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem('learnpro_token', token)
    else localStorage.removeItem('learnpro_token')
  } catch {
    // ignore storage errors
  }
}

export async function apiRequest(path, options = {}) {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not configured')
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const token = getToken()
  const res = await fetch(`${API_URL}${normalizedPath}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  })

  const raw = await res.text()
  let data = {}
  try {
    data = raw ? JSON.parse(raw) : {}
  } catch {
    throw new Error(`Non-JSON response (${res.status}) from ${API_URL}${normalizedPath}`)
  }

  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`)
  return data
}