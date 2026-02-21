import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { adminApi } from '../api/client'
import { useAuth } from './AuthContext'
import Toast from '../components/Toast'

const NotificationContext = createContext()

export function NotificationProvider({ children }) {
    const { isAuth } = useAuth()
    const [notifications, setNotifications] = useState([])
    const [lastAppointmentId, setLastAppointmentId] = useState(localStorage.getItem('last_appointment_id') || null)
    const [lastContactId, setLastContactId] = useState(localStorage.getItem('last_contact_id') || null)

    const playNotificationSound = useCallback(() => {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)()
            const playTone = (freq, startTime, duration) => {
                const oscillator = audioContext.createOscillator()
                const gainNode = audioContext.createGain()
                oscillator.connect(gainNode)
                gainNode.connect(audioContext.destination)
                oscillator.type = 'sine'
                oscillator.frequency.setValueAtTime(freq, startTime)
                gainNode.gain.setValueAtTime(0, startTime)
                gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.05)
                gainNode.gain.linearRampToValueAtTime(0, startTime + duration)
                oscillator.start(startTime)
                oscillator.stop(startTime + duration)
            }
            // Dual-tone "Medical Alert" Chime
            playTone(783.99, audioContext.currentTime, 0.3) // G5
            playTone(1046.50, audioContext.currentTime + 0.1, 0.4) // C6
        } catch (e) {
            console.warn('Audio feedback failed', e)
        }
    }, [])

    const addNotification = useCallback((message, type = 'info') => {
        const id = Date.now()
        setNotifications(prev => [...prev, { id, message, type }])
        if (type === 'booking' || type === 'info') {
            playNotificationSound()
        }
    }, [playNotificationSound])

    const removeNotification = useCallback((id) => {
        setNotifications(prev => prev.filter(n => n.id !== id))
    }, [])

    const checkRealtimeData = useCallback(async () => {
        if (!isAuth) return

        try {
            // Check Appoitments
            const apptResponse = await adminApi.getAppointments()
            const appointments = apptResponse.data

            if (appointments && appointments.length > 0) {
                const latest = appointments[0]
                if (lastAppointmentId && latest.id !== lastAppointmentId) {
                    addNotification(`New appointment: ${latest.patient_name} (${latest.appointment_id || latest.id})`, 'booking')
                }
                if (latest.id !== lastAppointmentId) {
                    setLastAppointmentId(latest.id)
                    localStorage.setItem('last_appointment_id', latest.id)
                }
            }

            // Check Contact Messages
            const contactResponse = await adminApi.getContacts()
            const contacts = contactResponse.data

            if (contacts && contacts.length > 0) {
                const latest = contacts[0]
                if (lastContactId && latest.id !== lastContactId) {
                    addNotification(`New message from ${latest.name}`, 'info')
                }
                if (latest.id !== lastContactId) {
                    setLastContactId(latest.id)
                    localStorage.setItem('last_contact_id', latest.id)
                }
            }
        } catch (err) {
            console.error('Failed to poll realtime data:', err)
        }
    }, [lastAppointmentId, lastContactId, addNotification, isAuth])

    useEffect(() => {
        if (!isAuth) return

        // Poll every 8 seconds for faster updates
        const interval = setInterval(checkRealtimeData, 8000)

        // Initial check
        const timeout = setTimeout(checkRealtimeData, 2000)

        return () => {
            clearInterval(interval)
            clearTimeout(timeout)
        }
    }, [checkRealtimeData, isAuth])

    return (
        <NotificationContext.Provider value={{ addNotification }}>
            {children}
            <div className="notification-container">
                {notifications.map(notification => (
                    <Toast
                        key={notification.id}
                        message={notification.message}
                        type={notification.type}
                        onClose={() => removeNotification(notification.id)}
                    />
                ))}
            </div>
        </NotificationContext.Provider>
    )
}

export function useNotifications() {
    const context = useContext(NotificationContext)
    if (!context) {
        throw new Error('useNotifications must be used within a NotificationProvider')
    }
    return context
}
