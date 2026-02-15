import React, { useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils.jsx/localStorage.jsx'
import { createContext } from 'react'

export const AuthContext = createContext(null)


 const AuthProvider = ({ children }) => {
  // localStorage.clear()

  const [userData, setUserData] = useState(null)
  useEffect(() => {
    setLocalStorage()
    const { employees, admin } = getLocalStorage()
    setUserData({ employees, admin })
  }, [])

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider