import { useCallback, useEffect, useMemo, useState } from 'react'
import api from '../services/api.js'
import RecruiterContext from './recruiterContext.js'

const emptyStats = {
  totalInternships: 0,
  totalApplications: 0,
  applicationStatuses: {
    Pending: 0,
    Reviewed: 0,
    Shortlisted: 0,
    Rejected: 0,
  },
}

export function RecruiterProvider({ children }) {
  const [stats, setStats] = useState(emptyStats)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  const refreshStats = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const response = await api.get('/dashboard/stats')
      setStats(response.data.data)
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Dashboard statistics are unavailable. Check the API connection and retry.',
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    api.get('/dashboard/stats')
      .then((response) => {
        if (active) setStats(response.data.data)
      })
      .catch((error) => {
        if (!active) return
        setErrorMessage(
          error.response?.data?.message || 'Dashboard statistics are unavailable. Check the API connection and retry.',
        )
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const value = useMemo(
    () => ({ stats, isLoading, errorMessage, refreshStats }),
    [stats, isLoading, errorMessage, refreshStats],
  )

  return <RecruiterContext.Provider value={value}>{children}</RecruiterContext.Provider>
}
