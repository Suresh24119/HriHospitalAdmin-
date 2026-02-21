const AUTH_KEY = 'admin_auth'

export const setCredentials = (username, password) => {
  const credentials = btoa(`${username}:${password}`)
  localStorage.setItem(AUTH_KEY, credentials)
  return credentials
}

export const getCredentials = () => {
  return localStorage.getItem(AUTH_KEY)
}

export const clearCredentials = () => {
  localStorage.removeItem(AUTH_KEY)
}

export const isAuthenticated = () => {
  return !!getCredentials()
}

export const getAuthHeaders = () => {
  const credentials = getCredentials()
  if (!credentials) {
    return {
      'Content-Type': 'application/json',
    }
  }
  return {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json',
  }
}
