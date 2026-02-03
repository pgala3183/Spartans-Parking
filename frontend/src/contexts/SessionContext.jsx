import { createContext, useContext, useState, useEffect } from 'react'
import { getUserId } from '../utils/session'

const SessionContext = createContext(null)

export const useSession = () => {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error('useSession must be used within SessionProvider')
  }
  return context
}

export const SessionProvider = ({ children }) => {
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    setUserId(getUserId())
  }, [])

  return (
    <SessionContext.Provider value={{ userId }}>
      {children}
    </SessionContext.Provider>
  )
}
