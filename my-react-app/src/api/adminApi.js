import { getAuthToken } from './authApi'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function adminRequest(path, options = {}) {
  const token = getAuthToken()
  const res = await fetch(`${API_URL}${path}`, {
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
    throw new Error(`Non-JSON response (${res.status}) from ${path}`)
  }

  if (!res.ok) {
    throw new Error(data.message || `Admin request failed (${res.status})`)
  }
  return data
}

export const fetchAdminOverview = () => adminRequest('/api/progress/admin/overview')

export const updateCertificateStatus = (userId, statusOrApproved) => {
  const status =
    typeof statusOrApproved === 'boolean'
      ? statusOrApproved
        ? 'approved'
        : 'pending'
      : statusOrApproved

  return adminRequest(`/api/progress/admin/certificates/${userId}`, {
    method: 'PATCH',
    body: JSON.stringify({
      status,
      approved: status === 'approved',
    }),
  })
}