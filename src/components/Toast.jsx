import { useState, useEffect } from 'react'

export default function Toast({ message, type = 'info', onClose, duration = 5000 }) {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false)
            setTimeout(onClose, 300) // Animation delay
        }, duration)

        return () => clearTimeout(timer)
    }, [duration, onClose])

    const typeStyles = {
        info: 'bg-blue-600',
        success: 'bg-green-600',
        warning: 'bg-yellow-500',
        danger: 'bg-red-600',
        booking: 'bg-indigo-700 shadow-indigo-200'
    }

    const icons = {
        info: 'ℹ️',
        success: '✅',
        warning: '⚠️',
        danger: '🚫',
        booking: '📅'
    }

    return (
        <div className={`transition-all duration-500 transform ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'} flex justify-center w-full`}>
            <div className={`${typeStyles[type]} text-white px-8 py-4 rounded-b-2xl shadow-2xl flex items-center gap-5 min-w-[350px] border-x border-b border-white/20 backdrop-blur-md cursor-default active:scale-95 transition-all`}>
                <div className="text-2xl">{icons[type]}</div>
                <div className="flex-1">
                    <p className="font-bold text-sm uppercase tracking-wider opacity-80 mb-0.5">New Notification</p>
                    <p className="text-sm font-medium leading-relaxed">{message}</p>
                </div>
                <button onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }} className="text-white/60 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    )
}
