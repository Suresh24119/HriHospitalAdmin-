import { useState, useEffect } from 'react'
import { adminApi } from '../api/client'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Contacts() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedContact, setSelectedContact] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [isReplying, setIsReplying] = useState(false)

  useEffect(() => {
    loadContacts()
  }, [])

  const loadContacts = async () => {
    try {
      setLoading(true)
      const response = await adminApi.getContacts()
      setContacts(response.data)
      // Update selected contact if it exists
      if (selectedContact) {
        const updated = response.data.find(c => c.id === selectedContact.id)
        if (updated) setSelectedContact(updated)
      }
    } catch (err) {
      console.error('Failed to load contacts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReply = async () => {
    if (!replyText.trim()) return
    try {
      setIsReplying(true)
      await adminApi.updateContact(selectedContact.id, {
        status: 'replied',
        reply_content: replyText
      })
      setReplyText('')
      await loadContacts()
      alert('Reply saved successfully!')
    } catch (err) {
      alert('Failed to send reply')
    } finally {
      setIsReplying(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await adminApi.updateContact(id, { status })
      loadContacts()
    } catch (err) {
      alert('Failed to update contact')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return
    try {
      await adminApi.deleteContact(id)
      setSelectedContact(null)
      loadContacts()
    } catch (err) {
      alert('Failed to delete contact')
    }
  }

  const statusColors = {
    unread: 'badge-danger',
    read: 'badge-info',
    replied: 'badge-success',
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Contact Messages</h2>
        <p className="text-gray-600 mt-1">Manage all contact form submissions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {contacts.map((contact) => (
                  <tr
                    key={contact.id}
                    className={`hover:bg-gray-50 cursor-pointer ${selectedContact?.id === contact.id ? 'bg-blue-50' : ''
                      }`}
                    onClick={() => setSelectedContact(contact)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {contact.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {contact.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {contact.dept || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={contact.status}
                        onChange={(e) => {
                          e.stopPropagation()
                          handleStatusChange(contact.id, e.target.value)
                        }}
                        className={`${statusColors[contact.status]} border-0 cursor-pointer`}
                      >
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(contact.id)
                        }}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Message Detail */}
        <div className="card p-6">
          {selectedContact ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Message Details</h3>
                <span className={`${statusColors[selectedContact.status]}`}>
                  {selectedContact.status}
                </span>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Name</label>
                <p className="text-gray-900 mt-1">{selectedContact.name}</p>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Email</label>
                <p className="text-gray-900 mt-1">{selectedContact.email}</p>
              </div>

              {selectedContact.phone && (
                <div>
                  <label className="text-sm font-semibold text-gray-700">Phone</label>
                  <p className="text-gray-900 mt-1">{selectedContact.phone}</p>
                </div>
              )}

              {selectedContact.dept && (
                <div>
                  <label className="text-sm font-semibold text-gray-700">Department</label>
                  <p className="text-gray-900 mt-1">{selectedContact.dept}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-semibold text-gray-700">Message</label>
                <p className="text-gray-900 mt-1 whitespace-pre-wrap">{selectedContact.message}</p>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Reply to Message</label>

                {/* Templates (Format) */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {[
                    { label: 'General', text: 'Thank you for contacting Hari Urology. We have received your message and our team will get back to you shortly.' },
                    { label: 'Appointment', text: 'We have received your appointment inquiry. Our patient coordinator will contact you at ' + selectedContact.phone + ' to confirm the timing.' },
                    { label: 'Follow-up', text: 'Thank you for your follow-up. We are reviewing your previous records and will provide an update within 24 hours.' }
                  ].map(template => (
                    <button
                      key={template.label}
                      onClick={() => setReplyText(template.text)}
                      className="text-xs font-bold py-1 px-2 rounded-full border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {template.label} Template
                    </button>
                  ))}
                </div>

                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your response here..."
                  className="input min-h-[120px] text-sm mb-3"
                  disabled={isReplying}
                ></textarea>

                <button
                  onClick={handleReply}
                  disabled={isReplying || !replyText.trim()}
                  className="w-full btn-primary mb-2 flex items-center justify-center gap-2"
                >
                  {isReplying ? 'Saving...' : '🛡️ Save & Send Reply'}
                </button>

                {selectedContact.reply_content && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100">
                    <p className="text-xs font-bold text-green-700 uppercase mb-1">Previous Reply</p>
                    <p className="text-sm text-green-800 italic">"{selectedContact.reply_content}"</p>
                    {selectedContact.replied_at && (
                      <p className="text-[10px] text-green-600 mt-2">
                        Replied on: {new Date(selectedContact.replied_at).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-4 space-y-2">
                  <button
                    onClick={() => handleStatusChange(selectedContact.id, 'read')}
                    className="w-full btn-secondary text-sm"
                  >
                    Mark as Read
                  </button>
                  <button
                    onClick={() => handleDelete(selectedContact.id)}
                    className="w-full text-red-600 text-sm font-bold hover:bg-red-50 py-2 rounded-lg transition-colors"
                  >
                    Delete Message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-12">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p>Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
