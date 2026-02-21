import { useAuth } from '../contexts/AuthContext'
import { adminApi } from '../api/client'
import { useState } from 'react'

export default function Settings() {
  const { user } = useAuth()
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: 'admin@healthcare.com',
  })

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  })

  const handleUpdateProfile = async () => {
    try {
      await adminApi.updateProfile(formData)
      alert('Profile updated successfully!')
    } catch (err) {
      alert('Failed to update profile: ' + err.message)
    }
  }

  const handleUpdatePassword = async () => {
    if (passwords.new !== passwords.confirm) {
      alert('New passwords do not match')
      return
    }
    try {
      await adminApi.changePassword(passwords.current, passwords.new)
      alert('Password updated successfully!')
      setPasswords({ current: '', new: '', confirm: '' })
    } catch (err) {
      alert('Failed to update password: ' + err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <span>⚙️</span> Settings
        </h2>
        <p className="text-gray-600 mt-1">Manage your admin panel settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <div className="card p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>👤</span> Profile Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="settings-username" className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">👤</span>
                <input
                  id="settings-username"
                  name="username"
                  type="text"
                  className="input pl-10"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  autoComplete="username"
                />
              </div>
            </div>
            <div>
              <label htmlFor="settings-email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">✉️</span>
                <input
                  id="settings-email"
                  name="email"
                  type="email"
                  className="input pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  autoComplete="email"
                />
              </div>
            </div>
            <button
              onClick={handleUpdateProfile}
              className="btn-primary w-full sm:w-auto"
            >
              Save Changes
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="card p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>🛡️</span> Security
          </h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="current-pass" className="block text-sm font-semibold text-gray-700 mb-2">
                Current Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔒</span>
                <input
                  id="current-pass"
                  name="currentPassword"
                  type={showCurrentPassword ? "text" : "password"}
                  className="input pl-10 pr-10"
                  placeholder="••••••••"
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showCurrentPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="new-pass" className="block text-sm font-semibold text-gray-700 mb-2">
                New Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔑</span>
                <input
                  id="new-pass"
                  name="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  className="input pl-10 pr-10"
                  placeholder="••••••••"
                  value={passwords.new}
                  onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showNewPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="confirm-pass" className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">✅</span>
                <input
                  id="confirm-pass"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  className="input pl-10 pr-10"
                  placeholder="••••••••"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>
            <button
              onClick={handleUpdatePassword}
              className="btn-primary w-full sm:w-auto"
            >
              Update Password
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>🔔</span> Notifications
          </h3>
          <div className="space-y-4">
            {[
              { id: 'notify-appointments', label: 'Email notifications for new appointments' },
              { id: 'notify-contacts', label: 'Email notifications for new contacts' },
              { id: 'notify-daily', label: 'Daily summary reports' },
              { id: 'notify-weekly', label: 'Weekly analytics reports' },
            ].map((setting) => (
              <label key={setting.id} htmlFor={setting.id} className="flex items-center gap-3 cursor-pointer group">
                <input
                  id={setting.id}
                  name={setting.id}
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  defaultChecked
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{setting.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* System Info */}
        <div className="card p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>ℹ️</span> System Information
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Version</span>
              <span className="font-bold text-gray-900">1.0.0</span>
            </div>
            <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Last Updated</span>
              <span className="font-bold text-gray-900">2025-02-18</span>
            </div>
            <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded-lg">
              <span className="text-gray-600">API Status</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
