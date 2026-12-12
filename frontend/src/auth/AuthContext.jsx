import { useCallback, useEffect, useMemo, useState } from 'react'
import AuthContext from './authContext.js'
import {
  DEMO_SESSION_LENGTH_MS,
  loadDemoSession,
  loginDemoUser,
  REMEMBERED_DEMO_SESSION_LENGTH_MS,
  logoutDemoUser,
  registerDemoUser,
  updateDemoProfile,
} from './authStore.js'

function getInitialSession() {
  try {
    return loadDemoSession()
  } catch (error) {
    return { user: null, notice: error.message }
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getInitialSession)

  const register = useCallback(async (values, password) => {
    const user = await registerDemoUser(values, password)
    setSession({
      user,
      notice: 'Your StayEase demo account is ready.',
      expiresAt: Date.now() + REMEMBERED_DEMO_SESSION_LENGTH_MS,
    })
    return user
  }, [])

  const login = useCallback(async (email, password, rememberMe) => {
    const user = await loginDemoUser(email, password, rememberMe)
    setSession({
      user,
      notice: `Signed in successfully. Welcome back, ${user.fullName}.`,
      expiresAt: Date.now() + (rememberMe ? REMEMBERED_DEMO_SESSION_LENGTH_MS : DEMO_SESSION_LENGTH_MS),
    })
    return user
  }, [])

  const logout = useCallback(() => {
    logoutDemoUser()
    setSession({ user: null, notice: 'You have signed out of your StayEase demo account.', expiresAt: null })
  }, [])

  const updateProfile = useCallback((values) => {
    if (!session.user) throw new Error('Sign in before updating your profile.')
    const user = updateDemoProfile(session.user.id, values)
    setSession((current) => ({ ...current, user }))
    return user
  }, [session.user])

  useEffect(() => {
    if (!session.user || !session.expiresAt) return undefined

    let timerId
    const expireSession = () => {
      const remaining = session.expiresAt - Date.now()
      if (remaining > 0) {
        timerId = window.setTimeout(expireSession, Math.min(remaining, 2147483647))
        return
      }

      try {
        logoutDemoUser()
        setSession({ user: null, notice: 'Your demo session expired. Please sign in again.', expiresAt: null })
      } catch (error) {
        setSession({ user: null, notice: error.message, expiresAt: null })
      }
    }

    expireSession()
    return () => window.clearTimeout(timerId)
  }, [session.user, session.expiresAt])

  const value = useMemo(() => ({
    user: session.user,
    notice: session.notice,
    register,
    login,
    logout,
    updateProfile,
  }), [session, register, login, logout, updateProfile])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
