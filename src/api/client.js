import { getAuthHeaders } from '../utils/auth'

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001/api'

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`
    const config = {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options.headers,
      },
    }

    const response = await fetch(url, config)

    if (response.status === 401) {
      localStorage.removeItem('admin_auth')
      window.dispatchEvent(new Event('admin_logout'))
      throw new Error('Unauthorized')
    }

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    return await response.json()
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, options)
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options
    })
  }

  put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options
    })
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, {
      method: 'DELETE',
      ...options
    })
  }
}

export const api = new ApiClient()

// Admin API endpoints
export const adminApi = {
  // Auth
  async login(username, password) {
    // Manually construct auth header for verification
    const credentials = btoa(`${username}:${password}`)
    return api.get('/admin/stats', {
      headers: {
        'Authorization': `Basic ${credentials}`
      }
    })
  },

  // Dashboard
  getStats: () => api.get('/admin/stats'),

  // Appointments
  getAppointments: () => api.get('/admin/appointments'),
  updateAppointment: (id, data) => api.put(`/admin/appointments/${id}`, data),
  deleteAppointment: (id) => api.delete(`/admin/appointments/${id}`),

  // Contacts
  getContacts: () => api.get('/admin/contacts'),
  updateContact: (id, data) => api.put(`/admin/contacts/${id}`, data),
  deleteContact: (id) => api.delete(`/admin/contacts/${id}`),

  // Profile
  updateProfile: (data) => api.put('/admin/profile', data),
  changePassword: (currentPassword, newPassword) => api.put('/admin/profile', { currentPassword, newPassword }),

  // Doctors
  getDoctors: () => api.get('/admin/doctors'),
  getDoctor: (id) => api.get(`/admin/doctors/${id}`),
  addDoctor: (data) => api.post('/admin/doctors', data),
  updateDoctor: (id, data) => api.put(`/admin/doctors/${id}`, data),
  deleteDoctor: (id) => api.delete(`/admin/doctors/${id}`),
}
