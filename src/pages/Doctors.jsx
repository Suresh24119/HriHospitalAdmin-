import { useState, useEffect } from 'react'
import { adminApi } from '../api/client'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState(null)
  const [viewingDoctor, setViewingDoctor] = useState(null)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileEditData, setProfileEditData] = useState(null)
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: '',
    dept: '',
    rating: 0,
    reviews: 0,
    exp: 0,
    available: '',
    badge: '',
    badge_color: '',
    img: '',
    bio: '',
    education: [],
  })

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    try {
      setLoading(true)
      const response = await adminApi.getDoctors()
      setDoctors(response.data)
    } catch (err) {
      console.error('Failed to load doctors:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.dept.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddDoctor = async () => {
    try {
      await adminApi.addDoctor(newDoctor)
      setShowAddModal(false)
      setNewDoctor({
        name: '',
        specialty: '',
        dept: '',
        rating: 0,
        reviews: 0,
        exp: 0,
        available: '',
        badge: '',
        badge_color: '',
        img: '',
        bio: '',
        education: [],
      })
      loadDoctors()
      alert('Doctor added successfully!')
    } catch (err) {
      alert('Failed to add doctor')
    }
  }

  const handleEditDoctor = (doctor) => {
    setEditingDoctor({
      ...doctor,
      badge_color: doctor.badge_color || doctor.badgeColor || '',
    })
    setShowEditModal(true)
  }

  const handleUpdateDoctor = async () => {
    try {
      await adminApi.updateDoctor(editingDoctor.id, editingDoctor)
      setShowEditModal(false)
      setEditingDoctor(null)
      loadDoctors()
      alert('Doctor updated successfully!')
    } catch (err) {
      alert('Failed to update doctor')
    }
  }

  const handleDeleteDoctor = async (id) => {
    if (!confirm('Are you sure you want to delete this doctor?')) return
    try {
      await adminApi.deleteDoctor(id)
      loadDoctors()
      alert('Doctor deleted successfully!')
    } catch (err) {
      alert('Failed to delete doctor')
    }
  }

  const handleViewProfile = (doctor) => {
    setViewingDoctor(doctor)
    setProfileEditData(doctor)
    setIsEditingProfile(false)
    setShowProfileModal(true)
  }

  const handleToggleProfileEdit = () => {
    if (isEditingProfile) {
      // Cancel
      setProfileEditData(viewingDoctor)
    }
    setIsEditingProfile(!isEditingProfile)
  }

  const handleSaveProfileEdit = async () => {
    try {
      await adminApi.updateDoctor(profileEditData.id, profileEditData)
      setViewingDoctor(profileEditData)
      setIsEditingProfile(false)
      loadDoctors()
      alert('Profile updated successfully!')
    } catch (err) {
      alert('Failed to update profile')
    }
  }

  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Doctors</h2>
          <p className="text-gray-600 mt-1">Manage all doctors in the system</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary">
          + Add New Doctor
        </button>
      </div>

      <div className="card p-4">
        <label htmlFor="doctor-search" className="sr-only">Search doctors</label>
        <input
          id="doctor-search"
          name="doctor-search"
          type="text"
          placeholder="Search doctors by name, specialty, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="card p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <img
                src={doctor.img}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover bg-gray-100"
                onError={handleImageError}
              />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{doctor.name}</h3>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
                <p className="text-xs text-gray-500 mt-1">{doctor.dept}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Experience</span>
                <span className="font-semibold text-gray-900">{doctor.exp} years</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Rating</span>
                <span className="font-semibold text-gray-900">
                  ⭐ {doctor.rating} ({doctor.reviews})
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Available</span>
                <span className="font-semibold text-gray-900">{doctor.available}</span>
              </div>
            </div>

            {doctor.badge && (
              <div className="mt-4">
                <span className={`badge ${doctor.badgeColor === 'green' ? 'badge-success' :
                  doctor.badgeColor === 'blue' ? 'badge-info' :
                    doctor.badgeColor === 'amber' ? 'badge-warning' :
                      'badge-danger'
                  }`}>
                  {doctor.badge}
                </span>
              </div>
            )}

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleViewProfile(doctor)}
                className="flex-1 bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Profile
              </button>
              <button
                onClick={() => handleEditDoctor(doctor)}
                className="flex-1 btn-secondary text-sm py-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteDoctor(doctor.id)}
                className="flex-1 bg-red-600 text-white text-sm py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Modal */}
      {showProfileModal && viewingDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header with Image */}
            <div className="relative h-48 bg-gradient-to-r from-blue-600 to-blue-800">
              <button
                onClick={() => setShowProfileModal(false)}
                className="absolute top-4 right-4 bg-white text-gray-700 rounded-full p-2 hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute -bottom-16 left-8">
                <img
                  src={isEditingProfile ? profileEditData.img : viewingDoctor.img}
                  alt={viewingDoctor.name}
                  className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg bg-gray-100"
                  onError={handleImageError}
                />
              </div>
            </div>

            {/* Profile Content */}
            <div className="pt-20 px-8 pb-8">
              {isEditingProfile ? (
                /* Edit Mode */
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profileEditData.name}
                        onChange={e => setProfileEditData({ ...profileEditData, name: e.target.value })}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Specialty</label>
                      <input
                        type="text"
                        value={profileEditData.specialty}
                        onChange={e => setProfileEditData({ ...profileEditData, specialty: e.target.value })}
                        className="input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Department</label>
                      <select
                        value={profileEditData.dept}
                        onChange={e => setProfileEditData({ ...profileEditData, dept: e.target.value })}
                        className="input"
                      >
                        <option value="Cardiology">Cardiology</option>
                        <option value="Neurology">Neurology</option>
                        <option value="Pediatrics">Pediatrics</option>
                        <option value="Orthopedics">Orthopedics</option>
                        <option value="Oncology">Oncology</option>
                        <option value="Radiology">Radiology</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Availability</label>
                      <input
                        type="text"
                        value={profileEditData.available}
                        onChange={e => setProfileEditData({ ...profileEditData, available: e.target.value })}
                        className="input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                    <input
                      type="text"
                      value={profileEditData.img}
                      onChange={e => setProfileEditData({ ...profileEditData, img: e.target.value })}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Professional Bio</label>
                    <textarea
                      value={profileEditData.bio}
                      onChange={e => setProfileEditData({ ...profileEditData, bio: e.target.value })}
                      className="input min-h-[120px]"
                      rows="4"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-bold text-gray-700">Areas of Specialization</label>
                      <button
                        onClick={() => setProfileEditData({ ...profileEditData, specialties: [...(profileEditData.specialties || []), 'New Specialty'] })}
                        className="text-xs text-blue-600 font-bold hover:underline"
                      >
                        + Add Tag
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {profileEditData.specialties?.map((spec, idx) => (
                        <div key={idx} className="flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100">
                          <input
                            type="text"
                            value={spec}
                            onChange={e => {
                              const newList = [...profileEditData.specialties]
                              newList[idx] = e.target.value
                              setProfileEditData({ ...profileEditData, specialties: newList })
                            }}
                            className="bg-transparent border-none p-0 text-sm font-medium text-blue-700 focus:ring-0 w-max min-w-[80px]"
                            style={{ width: `${Math.max(spec.length * 8, 80)}px` }}
                          />
                          <button
                            onClick={() => {
                              const newList = profileEditData.specialties.filter((_, i) => i !== idx)
                              setProfileEditData({ ...profileEditData, specialties: newList })
                            }}
                            className="text-blue-400 hover:text-red-500"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-bold text-gray-700">Education & Training</label>
                      <button
                        onClick={() => setProfileEditData({ ...profileEditData, education: [...(profileEditData.education || []), 'New Qualification'] })}
                        className="text-xs text-blue-600 font-bold hover:underline"
                      >
                        + Add More
                      </button>
                    </div>
                    <div className="space-y-2">
                      {profileEditData.education?.map((edu, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={edu}
                            onChange={e => {
                              const newList = [...profileEditData.education]
                              newList[idx] = e.target.value
                              setProfileEditData({ ...profileEditData, education: newList })
                            }}
                            className="input text-sm"
                          />
                          <button
                            onClick={() => {
                              const newList = profileEditData.education.filter((_, i) => i !== idx)
                              setProfileEditData({ ...profileEditData, education: newList })
                            }}
                            className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-6 border-t">
                    <button onClick={handleSaveProfileEdit} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                      Save Changes
                    </button>
                    <button onClick={() => setIsEditingProfile(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* View Mode (Original Content) */
                <>
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-gray-900">{viewingDoctor.name}</h2>
                    <p className="text-lg text-blue-600 font-semibold mt-1">{viewingDoctor.specialty}</p>
                    <p className="text-gray-600 mt-1">{viewingDoctor.dept} Department</p>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-8">
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{viewingDoctor.exp}</div>
                      <div className="text-sm text-gray-600 mt-1">Years Experience</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">⭐ {viewingDoctor.rating}</div>
                      <div className="text-sm text-gray-600 mt-1">Rating</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">{viewingDoctor.reviews}</div>
                      <div className="text-sm text-gray-600 mt-1">Reviews</div>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4 text-center">
                      <div className="text-sm font-bold text-amber-600 truncate">{viewingDoctor.available}</div>
                      <div className="text-sm text-gray-600 mt-1">Next Available</div>
                    </div>
                  </div>

                  {viewingDoctor.badge && (
                    <div className="mb-6">
                      <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${viewingDoctor.badgeColor === 'green' ? 'bg-green-100 text-green-700' :
                        viewingDoctor.badgeColor === 'blue' ? 'bg-blue-100 text-blue-700' :
                          viewingDoctor.badgeColor === 'amber' ? 'bg-amber-100 text-amber-700' :
                            'bg-red-100 text-red-700'
                        }`}>
                        {viewingDoctor.badge}
                      </span>
                    </div>
                  )}

                  {viewingDoctor.bio && (
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">About</h3>
                      <p className="text-gray-600 leading-relaxed">{viewingDoctor.bio}</p>
                    </div>
                  )}

                  {viewingDoctor.education && viewingDoctor.education.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Education & Training</h3>
                      <div className="space-y-3">
                        {viewingDoctor.education.map((edu, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                            <p className="text-gray-700">{edu}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={() => setShowProfileModal(false)}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Add New Doctor</h3>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="add-name" className="block text-sm font-semibold text-gray-700 mb-1">Name *</label>
                  <input
                    id="add-name"
                    name="name"
                    type="text"
                    value={newDoctor.name}
                    onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                    className="input"
                    placeholder="Dr. John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="add-specialty" className="block text-sm font-semibold text-gray-700 mb-1">Specialty *</label>
                  <input
                    id="add-specialty"
                    name="specialty"
                    type="text"
                    value={newDoctor.specialty}
                    onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
                    className="input"
                    placeholder="Senior Cardiologist"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="add-dept" className="block text-sm font-semibold text-gray-700 mb-1">Department *</label>
                  <select
                    id="add-dept"
                    name="dept"
                    value={newDoctor.dept}
                    onChange={(e) => setNewDoctor({ ...newDoctor, dept: e.target.value })}
                    className="input"
                  >
                    <option value="">Select Department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Radiology">Radiology</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="add-exp" className="block text-sm font-semibold text-gray-700 mb-1">Experience (years) *</label>
                  <input
                    id="add-exp"
                    name="exp"
                    type="number"
                    value={newDoctor.exp}
                    onChange={(e) => setNewDoctor({ ...newDoctor, exp: parseInt(e.target.value) })}
                    className="input"
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label htmlFor="add-rating" className="block text-sm font-semibold text-gray-700 mb-1">Rating</label>
                  <input
                    id="add-rating"
                    name="rating"
                    type="number"
                    step="0.1"
                    max="5"
                    value={newDoctor.rating}
                    onChange={(e) => setNewDoctor({ ...newDoctor, rating: parseFloat(e.target.value) })}
                    className="input"
                    placeholder="4.5"
                  />
                </div>
                <div>
                  <label htmlFor="add-reviews" className="block text-sm font-semibold text-gray-700 mb-1">Reviews</label>
                  <input
                    id="add-reviews"
                    name="reviews"
                    type="number"
                    value={newDoctor.reviews}
                    onChange={(e) => setNewDoctor({ ...newDoctor, reviews: parseInt(e.target.value) })}
                    className="input"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label htmlFor="add-available" className="block text-sm font-semibold text-gray-700 mb-1">Available</label>
                  <input
                    id="add-available"
                    name="available"
                    type="text"
                    value={newDoctor.available}
                    onChange={(e) => setNewDoctor({ ...newDoctor, available: e.target.value })}
                    className="input"
                    placeholder="Today, 2:30 PM"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="add-img" className="block text-sm font-semibold text-gray-700 mb-1">Image URL</label>
                <input
                  id="add-img"
                  name="img"
                  type="text"
                  value={newDoctor.img}
                  onChange={(e) => setNewDoctor({ ...newDoctor, img: e.target.value })}
                  className="input"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label htmlFor="add-bio" className="block text-sm font-semibold text-gray-700 mb-1">Bio</label>
                <textarea
                  id="add-bio"
                  name="bio"
                  value={newDoctor.bio}
                  onChange={(e) => setNewDoctor({ ...newDoctor, bio: e.target.value })}
                  className="input"
                  rows="3"
                  placeholder="Brief description of the doctor's expertise..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="add-badge" className="block text-sm font-semibold text-gray-700 mb-1">Badge</label>
                  <input
                    id="add-badge"
                    name="badge"
                    type="text"
                    value={newDoctor.badge}
                    onChange={(e) => setNewDoctor({ ...newDoctor, badge: e.target.value })}
                    className="input"
                    placeholder="Available Today"
                  />
                </div>
                <div>
                  <label htmlFor="add-badge-color" className="block text-sm font-semibold text-gray-700 mb-1">Badge Color</label>
                  <select
                    id="add-badge-color"
                    name="badge_color"
                    value={newDoctor.badge_color}
                    onChange={(e) => setNewDoctor({ ...newDoctor, badge_color: e.target.value })}
                    className="input"
                  >
                    <option value="">None</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="amber">Amber</option>
                    <option value="red">Red</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDoctor}
                className="flex-1 btn-primary"
                disabled={!newDoctor.name || !newDoctor.specialty || !newDoctor.dept || !newDoctor.exp}
              >
                Add Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Doctor Modal */}
      {showEditModal && editingDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Edit Doctor</h3>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-name" className="block text-sm font-semibold text-gray-700 mb-1">Name *</label>
                  <input
                    id="edit-name"
                    name="name"
                    type="text"
                    value={editingDoctor.name}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, name: e.target.value })}
                    className="input"
                    placeholder="Dr. John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="edit-specialty" className="block text-sm font-semibold text-gray-700 mb-1">Specialty *</label>
                  <input
                    id="edit-specialty"
                    name="specialty"
                    type="text"
                    value={editingDoctor.specialty}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, specialty: e.target.value })}
                    className="input"
                    placeholder="Senior Cardiologist"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-dept" className="block text-sm font-semibold text-gray-700 mb-1">Department *</label>
                  <select
                    id="edit-dept"
                    name="dept"
                    value={editingDoctor.dept}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, dept: e.target.value })}
                    className="input"
                  >
                    <option value="">Select Department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Radiology">Radiology</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="edit-exp" className="block text-sm font-semibold text-gray-700 mb-1">Experience (years) *</label>
                  <input
                    id="edit-exp"
                    name="exp"
                    type="number"
                    value={editingDoctor.exp}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, exp: parseInt(e.target.value) })}
                    className="input"
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label htmlFor="edit-rating" className="block text-sm font-semibold text-gray-700 mb-1">Rating</label>
                  <input
                    id="edit-rating"
                    name="rating"
                    type="number"
                    step="0.1"
                    max="5"
                    value={editingDoctor.rating}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, rating: parseFloat(e.target.value) })}
                    className="input"
                    placeholder="4.5"
                  />
                </div>
                <div>
                  <label htmlFor="edit-reviews" className="block text-sm font-semibold text-gray-700 mb-1">Reviews</label>
                  <input
                    id="edit-reviews"
                    name="reviews"
                    type="number"
                    value={editingDoctor.reviews}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, reviews: parseInt(e.target.value) })}
                    className="input"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label htmlFor="edit-available" className="block text-sm font-semibold text-gray-700 mb-1">Available</label>
                  <input
                    id="edit-available"
                    name="available"
                    type="text"
                    value={editingDoctor.available}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, available: e.target.value })}
                    className="input"
                    placeholder="Today, 2:30 PM"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-img" className="block text-sm font-semibold text-gray-700 mb-1">Image URL</label>
                <input
                  id="edit-img"
                  name="img"
                  type="text"
                  value={editingDoctor.img}
                  onChange={(e) => setEditingDoctor({ ...editingDoctor, img: e.target.value })}
                  className="input"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label htmlFor="edit-bio" className="block text-sm font-semibold text-gray-700 mb-1">Bio</label>
                <textarea
                  id="edit-bio"
                  name="bio"
                  value={editingDoctor.bio}
                  onChange={(e) => setEditingDoctor({ ...editingDoctor, bio: e.target.value })}
                  className="input"
                  rows="3"
                  placeholder="Brief description of the doctor's expertise..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-badge" className="block text-sm font-semibold text-gray-700 mb-1">Badge</label>
                  <input
                    id="edit-badge"
                    name="badge"
                    type="text"
                    value={editingDoctor.badge || ''}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, badge: e.target.value })}
                    className="input"
                    placeholder="Available Today"
                  />
                </div>
                <div>
                  <label htmlFor="edit-badge-color" className="block text-sm font-semibold text-gray-700 mb-1">Badge Color</label>
                  <select
                    id="edit-badge-color"
                    name="badge_color"
                    value={editingDoctor.badge_color || ''}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, badge_color: e.target.value })}
                    className="input"
                  >
                    <option value="">None</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="amber">Amber</option>
                    <option value="red">Red</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditingDoctor(null)
                }}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateDoctor}
                className="flex-1 btn-primary"
                disabled={!editingDoctor.name || !editingDoctor.specialty || !editingDoctor.dept || !editingDoctor.exp}
              >
                Update Doctor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
