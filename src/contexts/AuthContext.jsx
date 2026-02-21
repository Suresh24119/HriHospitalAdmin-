import { createContext, useContext, useState, useEffect } from 'react'
import { isAuthenticated, setCredentials as saveCreds, clearCredentials as deleteCreds, getCredentials } from '../utils/auth'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [isAuth, setIsAuth] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Initial check
        const creds = getCredentials()
        if (creds) {
            try {
                const username = atob(creds).split(':')[0]
                setUser({ username })
                setIsAuth(true)
            } catch (e) {
                console.error('Failed to decode credentials', e)
                deleteCreds()
            }
        }
        setLoading(false)

        // Listen for storage changes (e.g. logout in another tab)
        const handleStorageChange = () => {
            setIsAuth(isAuthenticated())
        }

        const handleGlobalLogout = () => {
            logout()
        }

        window.addEventListener('storage', handleStorageChange)
        window.addEventListener('admin_logout', handleGlobalLogout)

        return () => {
            window.removeEventListener('storage', handleStorageChange)
            window.removeEventListener('admin_logout', handleGlobalLogout)
        }
    }, [])

    const login = (username, password) => {
        saveCreds(username, password)
        setUser({ username })
        setIsAuth(true)
    }

    const logout = () => {
        deleteCreds()
        setUser(null)
        setIsAuth(false)
    }

    return (
        <AuthContext.Provider value={{ isAuth, user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
