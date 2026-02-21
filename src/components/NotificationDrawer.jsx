import { useNavigate } from 'react-router-dom';

const mockNotifications = [
    {
        id: 1,
        type: 'appointment',
        title: 'New Appointment Booking',
        message: 'Sarah Johnson has booked a heart checkup with Dr. Michael Chen.',
        time: '2 mins ago',
        path: '/appointments',
        unread: true
    },
    {
        id: 2,
        type: 'message',
        title: 'New Contact Message',
        message: 'John Doe sent a message regarding urology services.',
        time: '1 hour ago',
        path: '/contacts',
        unread: true
    },
    {
        id: 3,
        type: 'appointment',
        title: 'Appointment Cancelled',
        message: 'Dr. Elena Rodriguez has cancelled an appointment for today.',
        time: '3 hours ago',
        path: '/appointments',
        unread: false
    }
];

export default function NotificationDrawer({ isOpen, onClose }) {
    const navigate = useNavigate();

    const handleNotificationClick = (path) => {
        navigate(path);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] overflow-hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
                <div className="w-screen max-w-md transform transition-transform duration-300 ease-in-out shadow-2xl">
                    <div className="h-full flex flex-col bg-white">
                        {/* Header */}
                        <div className="px-6 py-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold">Notifications</h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                                >
                                    <span className="text-2xl">✕</span>
                                </button>
                            </div>
                            <p className="mt-2 text-blue-100 text-sm">You have 2 unread messages</p>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                            {mockNotifications.map((notif) => (
                                <div
                                    key={notif.id}
                                    onClick={() => handleNotificationClick(notif.path)}
                                    className={`p-4 rounded-2xl border transition-all cursor-pointer group hover:shadow-md ${notif.unread
                                        ? 'bg-blue-50/50 border-blue-100'
                                        : 'bg-white border-gray-100'
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notif.type === 'appointment' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                                            }`}>
                                            {notif.type === 'appointment' ? '📅' : '✉️'}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start gap-2">
                                                <h4 className={`text-sm font-bold truncate ${notif.unread ? 'text-blue-900' : 'text-gray-900'}`}>
                                                    {notif.title}
                                                </h4>
                                                <span className="text-[11px] text-gray-400 whitespace-nowrap font-medium">{notif.time}</span>
                                            </div>
                                            <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                                                {notif.message}
                                            </p>
                                        </div>
                                        {notif.unread && (
                                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 ring-4 ring-blue-50" />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="px-6 py-6 border-t border-gray-100 bg-gray-50">
                            <button
                                onClick={onClose}
                                className="w-full py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all shadow-sm"
                            >
                                Mark all as read
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
