import { useState, useEffect } from 'react'
import { adminApi } from '../api/client'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationContext'
import StatCard from '../components/StatCard'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Dashboard() {
  const { user } = useAuth()
  const { addNotification } = useNotifications()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  // const [error, setError] = useState(null) // Removed error state as per instruction

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)
      const response = await adminApi.getStats()
      setStats(response.data)
    } catch (err) {
      console.error('Failed to load stats:', err) // Changed error handling
      // setError(err.message) // Removed error state as per instruction
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />
  // if (error) return <div className="text-red-600">Error: {error}</div> // Removed error display as per instruction

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative group">
        <div className="relative z-10 text-left">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent underline decoration-blue-200 decoration-4 underline-offset-4">{user?.username || 'Admin'}</span>! 👋
          </h2>
          <p className="text-gray-500 mt-2 font-medium flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            System status: <span className="text-green-600 font-bold uppercase text-xs tracking-widest">Optimal Performance</span>
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => addNotification('System test notification triggered!', 'info')}
            className="btn-secondary text-xs flex items-center gap-2 bg-gray-50 border-gray-200 hover:bg-white"
          >
            <span>🔔</span> Test Info
          </button>
          <button
            onClick={() => addNotification('Simulation: New appointment for Cardiology incoming!', 'booking')}
            className="btn-primary text-xs flex items-center gap-2 shadow-lg shadow-blue-100"
          >
            <span>📅</span> Test Booking Alert
          </button>
        </div>

        {/* Abstract background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-blue-100/50 transition-colors"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Appointments"
          value={stats?.totalAppointments || 0}
          icon="📅"
          color="blue"
          trend="+12%"
        />
        <StatCard
          title="Pending Appointments"
          value={stats?.pendingAppointments || 0}
          icon="⏳"
          color="yellow"
        />
        <StatCard
          title="Confirmed Appointments"
          value={stats?.confirmedAppointments || 0}
          icon="✅"
          color="green"
          trend="+8%"
        />
        <StatCard
          title="Total Doctors"
          value={stats?.totalDoctors || 0}
          icon="👨‍⚕️"
          color="indigo"
        />
        <StatCard
          title="Contact Messages"
          value={stats?.totalContacts || 0}
          icon="✉️"
          color="purple"
        />
        <StatCard
          title="Unread Messages"
          value={stats?.unreadContacts || 0}
          icon="🔔"
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  {i}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New appointment booked</p>
                  <p className="text-xs text-gray-500 mt-1">{i} hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
              <div className="text-3xl mb-2">📅</div>
              <div className="text-sm font-medium text-gray-700">View Appointments</div>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
              <div className="text-3xl mb-2">✉️</div>
              <div className="text-sm font-medium text-gray-700">Check Messages</div>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
              <div className="text-3xl mb-2">👨‍⚕️</div>
              <div className="text-sm font-medium text-gray-700">Manage Doctors</div>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
              <div className="text-3xl mb-2">⚙️</div>
              <div className="text-sm font-medium text-gray-700">Settings</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
