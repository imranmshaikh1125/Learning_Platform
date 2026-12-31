import { useEffect, useState } from 'react'

export function useApprovedEmails(sourceUrl) {
  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!sourceUrl) return
    let active = true
    setLoading(true)
    setError('')

    const sep = sourceUrl.includes('?') ? '&' : '?'
    fetch(`${sourceUrl}${sep}t=${Date.now()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load approval list')
        return res.json()
      })
      .then((data) => {
        if (!active) return
        const list = Array.isArray(data) ? data : data.approved || []
        setEmails(list.map((e) => String(e).trim().toLowerCase()))
      })
      .catch(() => {
        if (active) setError('Approval list sync nahi ho paayi.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [sourceUrl])

  return { emails, loading, error }
}