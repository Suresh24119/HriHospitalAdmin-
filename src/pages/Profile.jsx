import { useAuth } from '../contexts/AuthContext'
import { useState } from 'react'

export default function Profile() {
    const { user } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)

    const [formData, setFormData] = useState({
        username: user?.username || '',
        email: 'admin@healthcare.com', // In real app, this would come from user object
    })
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: ''
    })

    const handleUpdateAccount = async () => {
        try {
            await adminApi.updateProfile(formData)
            alert('Account updated successfully!')
            setIsEditing(false)
        } catch (err) {
            alert('Failed to update account: ' + err.message)
        }
    }

    const handleUpdatePassword = async () => {
        if (!passwordData.currentPassword || !passwordData.newPassword) {
            alert('Please fill in both password fields')
            return
        }
        try {
            await adminApi.changePassword(passwordData.currentPassword, passwordData.newPassword)
            alert('Password updated successfully!')
            setPasswordData({ currentPassword: '', newPassword: '' })
        } catch (err) {
            alert('Failed to update password: ' + err.message)
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <span>👤</span> My Profile
                    </h2>
                    <p className="text-gray-600 mt-1">Manage your administrator account details</p>
                </div>
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`btn-${isEditing ? 'secondary' : 'primary'} transition-all`}
                >
                    {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Info Card */}
                <div className="md:col-span-1 border border-gray-200 bg-white rounded-xl p-6 shadow-sm overflow-hidden">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white text-4xl font-black shadow-xl mb-4 ring-4 ring-blue-50">
                            {(user?.username || 'A').charAt(0).toUpperCase()}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{user?.username || 'Admin'}</h3>
                        <p className="text-sm text-blue-600 font-bold mt-1">Hospital Administrator</p>
                        <div className="mt-4 pt-4 border-t border-gray-100 w-full space-y-3">
                            <div className="flex justify-between text-xs p-2 bg-gray-50 rounded-lg">
                                <span className="text-gray-500">Member since</span>
                                <span className="font-bold text-gray-900">Feb 2025</span>
                            </div>
                            <div className="flex justify-between text-xs p-2 bg-gray-50 rounded-lg">
                                <span className="text-gray-500">Status</span>
                                <span className="text-green-600 font-bold flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    Active
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Detailed Info Card */}
                <div className="md:col-span-2 space-y-6">
                    <div className="border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span>📄</span> Account Details
                        </h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="profile-username" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Username</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">👤</span>
                                        {isEditing ? (
                                            <input
                                                id="profile-username"
                                                name="username"
                                                type="text"
                                                className="input text-sm pl-8"
                                                value={formData.username}
                                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                                autoComplete="username"
                                            />
                                        ) : (
                                            <p className="text-sm font-semibold text-gray-900 bg-gray-50 px-3 py-2 pl-8 rounded-lg border border-transparent">{formData.username || 'admin'}</p>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="profile-email" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">✉️</span>
                                        {isEditing ? (
                                            <input
                                                id="profile-email"
                                                name="email"
                                                type="email"
                                                className="input text-sm pl-8"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                autoComplete="email"
                                            />
                                        ) : (
                                            <p className="text-sm font-semibold text-gray-900 bg-gray-50 px-3 py-2 pl-8 rounded-lg border border-transparent">{formData.email}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Department</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">🏥</span>
                                        <p className="text-sm font-semibold text-gray-900 bg-gray-50 px-3 py-2 pl-8 rounded-lg border border-transparent">Administration</p>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Role</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">⭐</span>
                                        <p className="text-sm font-semibold text-gray-900 bg-gray-50 px-3 py-2 pl-8 rounded-lg border border-transparent">Super Admin</p>
                                    </div>
                                </div>
                            </div>
                            {isEditing && (
                                <div className="pt-4 border-t border-gray-50 mt-4">
                                    <button
                                        onClick={handleUpdateAccount}
                                        className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
                                    >
                                        <span>💾</span> Update Account
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="border border-gray-200 bg-white rounded-xl p-6 shadow-sm overflow-hidden group">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span>🛡️</span> Security
                        </h3>
                        <div className="space-y-4">
                            <p className="text-sm text-gray-600 mb-4">Change your password to keep your account secure.</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="current-password" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Current Password</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">🔒</span>
                                        <input
                                            id="current-password"
                                            name="currentPassword"
                                            type={showCurrentPassword ? "text" : "password"}
                                            className="input text-sm pl-8 pr-8"
                                            placeholder="••••••••"
                                            value={passwordData.currentPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showCurrentPassword ? "👁️" : "👁️‍🗨️"}
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="new-password" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">New Password</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">🔑</span>
                                        <input
                                            id="new-password"
                                            name="newPassword"
                                            type={showNewPassword ? "text" : "password"}
                                            className="input text-sm pl-8 pr-8"
                                            placeholder="••••••••"
                                            value={passwordData.newPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                            autoComplete="new-password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showNewPassword ? "👁️" : "👁️‍🗨️"}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleUpdatePassword}
                                className="btn-secondary text-sm w-full sm:w-auto mt-2 flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                            >
                                <span>🔄</span> Update Password
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
