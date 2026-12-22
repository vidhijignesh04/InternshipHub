import { useContext } from 'react'
import RecruiterContext from './recruiterContext.js'

function useRecruiter() {
  const context = useContext(RecruiterContext)
  if (!context) {
    throw new Error('useRecruiter must be used within a RecruiterProvider.')
  }
  return context
}

export default useRecruiter
