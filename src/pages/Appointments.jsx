import { useState, useEffect } from 'react'
import { adminApi } from '../api/client'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const [selectedAppointment, setSelectedAppointment] = useState(null)

  useEffect(() => {
    loadAppointments()
  }, [])

  const loadAppointments = async () => {
    try {
      setLoading(true)
      const response = await adminApi.getAppointments()
      setAppointments(response.data)
    } catch (err) {
      console.error('Failed to load appointments:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await adminApi.updateAppointment(id, { status })
      loadAppointments()
      if (selectedAppointment && selectedAppointment.id === id) {
        setSelectedAppointment(prev => ({ ...prev, status }))
      }
    } catch (err) {
      alert('Failed to update appointment')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this appointment?')) return
    try {
      await adminApi.deleteAppointment(id)
      loadAppointments()
      if (selectedAppointment && selectedAppointment.id === id) {
        setSelectedAppointment(null)
      }
    } catch (err) {
      alert('Failed to delete appointment')
    }
  }

  const filteredAppointments = appointments.filter(apt => {
    const matchesStatus = filter === 'all' || apt.status === filter
    const searchLow = searchTerm.toLowerCase()
    const matchesSearch =
      apt.id.toLowerCase().includes(searchLow) ||
      apt.patient_name.toLowerCase().includes(searchLow) ||
      apt.doctor_name.toLowerCase().includes(searchLow) ||
      apt.service_name.toLowerCase().includes(searchLow)

    return matchesStatus && matchesSearch
  })

  const statusColors = {
    pending: 'bg-amber-100 text-amber-700 border-amber-200',
    confirmed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    completed: 'bg-blue-100 text-blue-700 border-blue-200',
    cancelled: 'bg-rose-100 text-rose-700 border-rose-200',
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Appointments</h2>
          <p className="text-gray-600 mt-1">Manage all patient appointments</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search Box */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search ID, Patient, Doctor..."
              className="input pl-10 pr-10 h-10 min-w-[280px] text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex gap-1 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
            {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 rounded-lg capitalize text-sm font-medium transition-all ${filter === status
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Doctor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-500">
                      <button
                        onClick={() => setSelectedAppointment(apt)}
                        className="hover:text-blue-600 hover:underline font-bold"
                      >
                        {apt.id}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">{apt.patient_name}</div>
                      <div className="text-xs text-gray-500">{apt.patient_email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-800">{apt.doctor_name}</div>
                      <div className="text-xs text-blue-600 font-medium">{apt.service_name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="font-medium text-gray-700">{new Date(apt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                      <div className="text-xs text-gray-500">{apt.time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={apt.status}
                        onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full border border-transparent cursor-pointer focus:ring-2 focus:ring-blue-200 outline-none transition-all ${statusColors[apt.status]}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setSelectedAppointment(apt)}
                          className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button
                          onClick={() => handleDelete(apt.id)}
                          className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition-colors"
                          title="Delete Appointment"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500 font-medium">
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-4xl shadow-sm p-4 bg-gray-50 rounded-full mb-2">🔍</span>
                      <p className="text-lg">No appointments found matching your criteria</p>
                      <button
                        onClick={() => { setSearchTerm(''); setFilter('all'); }}
                        className="text-blue-600 hover:underline font-bold"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" onClick={() => setSelectedAppointment(null)}>
              <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"></div>
            </div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen"></span>&#8203;

            <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-8 pt-8 pb-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-bold text-gray-900">Appointment Details</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[selectedAppointment.status]}`}>
                        {selectedAppointment.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-blue-600 font-mono text-sm mt-1">ID: {selectedAppointment.id}</p>
                  </div>
                  <button
                    onClick={() => setSelectedAppointment(null)}
                    className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-all"
                  >
                    <span className="text-2xl">✕</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Patient Info */}
                  <div className="space-y-4">
                    <h4 className="border-b border-gray-100 pb-2 text-sm font-bold text-gray-400 uppercase tracking-wider">Patient Information</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium text-gray-500">Full Name</label>
                        <p className="text-base font-bold text-gray-900">{selectedAppointment.patient_name}</p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Email Address</label>
                        <p className="text-sm text-gray-700">{selectedAppointment.patient_email}</p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Phone Number</label>
                        <p className="text-sm text-gray-700">{selectedAppointment.patient_phone || 'Not provided'}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-gray-500">Date of Birth</label>
                          <p className="text-sm text-gray-700">
                            {selectedAppointment.patient_dob ? new Date(selectedAppointment.patient_dob).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-500">Insurance Provider</label>
                          <p className="text-sm text-gray-700">{selectedAppointment.patient_insurance || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Info */}
                  <div className="space-y-4">
                    <h4 className="border-b border-gray-100 pb-2 text-sm font-bold text-gray-400 uppercase tracking-wider">Appointment Details</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium text-gray-500">Doctor</label>
                        <p className="text-base font-bold text-gray-900">{selectedAppointment.doctor_name}</p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Service</label>
                        <p className="text-sm text-blue-600 font-semibold">{selectedAppointment.service_name}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-gray-500">Date</label>
                          <p className="text-sm font-bold text-gray-700">
                            {new Date(selectedAppointment.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-500">Time Slot</label>
                          <p className="text-sm font-bold text-gray-700">{selectedAppointment.time}</p>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Status</label>
                        <div className="mt-1">
                          <select
                            value={selectedAppointment.status}
                            onChange={(e) => handleStatusChange(selectedAppointment.id, e.target.value)}
                            className={`text-sm font-bold px-3 py-1.5 rounded-xl border border-transparent transition-all outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer ${statusColors[selectedAppointment.status]}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <h4 className="border-b border-gray-100 pb-2 text-sm font-bold text-gray-400 uppercase tracking-wider">Additional Information</h4>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <label className="text-xs font-medium text-gray-500 block mb-1">Notes</label>
                    <p className="text-sm text-gray-600 italic whitespace-pre-line leading-relaxed">
                      {selectedAppointment.notes || 'No additional notes provided by the patient.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 px-8 py-6 flex justify-end gap-3 rounded-b-3xl mt-2">
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="px-6 py-2.5 bg-white text-gray-700 font-bold text-sm rounded-xl border border-gray-200 hover:bg-gray-50 transition-all shadow-sm"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDelete(selectedAppointment.id)}
                  className="px-6 py-2.5 bg-rose-50 text-rose-600 font-bold text-sm rounded-xl border border-rose-100 hover:bg-rose-100 transition-all shadow-sm"
                >
                  Delete Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
