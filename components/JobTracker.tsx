'use client'

import { useState, useEffect } from 'react'
import { TbPlus, TbTrash, TbEdit, TbExternalLink, TbCalendar, TbMapPin, TbTag, TbX } from 'react-icons/tb'

type JobStatus = 'wishlist' | 'applied' | 'interview' | 'offer' | 'rejected'

interface Job {
  id: string
  company_name: string
  job_title: string
  job_url?: string
  job_description?: string
  location?: string
  salary?: string
  status: JobStatus
  applied_date?: string
  follow_up_date?: string
  notes?: string
}

interface JobTrackerProps {
  initialJobs?: Job[]
}

const columns: { id: JobStatus; label: string; color: string }[] = [
  { id: 'wishlist', label: 'Wishlist', color: 'bg-gray-500/20 border-gray-500/30' },
  { id: 'applied', label: 'Applied', color: 'bg-blue-500/20 border-blue-500/30' },
  { id: 'interview', label: 'Interview', color: 'bg-yellow-500/20 border-yellow-500/30' },
  { id: 'offer', label: 'Offer', color: 'bg-green-500/20 border-green-500/30' },
  { id: 'rejected', label: 'Rejected', color: 'bg-red-500/20 border-red-500/30' },
]

export default function JobTracker({ initialJobs = [] }: JobTrackerProps) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs)
  const [showForm, setShowForm] = useState(false)
  const [editingJob, setEditingJob] = useState<Job | null>(null)
  const [formData, setFormData] = useState<Partial<Job>>({
    status: 'wishlist',
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    if (initialJobs.length === 0) {
      fetchJobs()
    } else {
      setFetching(false)
    }
  }, [initialJobs.length])

  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs')
      const data = await response.json()
      if (response.ok) {
        setJobs(data.jobs || [])
      }
    } catch (err) {
      console.error('Failed to fetch jobs:', err)
    } finally {
      setFetching(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (editingJob) {
        const response = await fetch('/api/jobs', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingJob.id, ...formData }),
        })
        const data = await response.json()
        if (!response.ok) throw new Error(data.error)
        
        setJobs(jobs.map(j => j.id === editingJob.id ? data.job : j))
        setEditingJob(null)
      } else {
        const response = await fetch('/api/jobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
        const data = await response.json()
        if (!response.ok) throw new Error(data.error)
        
        setJobs([data.job, ...jobs])
      }
      
      setShowForm(false)
      setFormData({ status: 'wishlist' })
    } catch (err: any) {
      alert(err.message || 'Failed to save job')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this job application?')) return

    try {
      const response = await fetch(`/api/jobs?id=${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete')
      setJobs(jobs.filter(j => j.id !== id))
    } catch (err: any) {
      alert(err.message || 'Failed to delete')
    }
  }

  const moveJob = async (job: Job, newStatus: JobStatus) => {
    try {
      const response = await fetch('/api/jobs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: job.id, status: newStatus }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      
      setJobs(jobs.map(j => j.id === job.id ? { ...j, status: newStatus } : j))
    } catch (err: any) {
      alert(err.message || 'Failed to update status')
    }
  }

  const openEdit = (job: Job) => {
    setEditingJob(job)
    setFormData(job)
    setShowForm(true)
  }

  const openAdd = () => {
    setEditingJob(null)
    setFormData({ status: 'wishlist' })
    setShowForm(true)
  }

  if (fetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Job Tracker</h2>
        <button
          onClick={openAdd}
          className="btn-gradient px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
        >
          <TbPlus size={18} />
          Add Job
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <div key={column.id} className="min-w-[240px]">
            <div className={`p-3 rounded-lg border ${column.color} mb-3`}>
              <h3 className="font-semibold text-white">{column.label}</h3>
              <p className="text-xs text-gray-400">
                {jobs.filter(j => j.status === column.id).length} jobs
              </p>
            </div>

            <div className="space-y-3">
              {jobs
                .filter((job) => job.status === column.id)
                .map((job) => (
                  <div key={job.id} className="glass-card p-4 group">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-white text-sm">{job.company_name}</h4>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(job)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <TbEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(job.id)}
                          className="p-1 text-gray-400 hover:text-red-400"
                        >
                          <TbTrash size={16} />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300 mb-2">{job.job_title}</p>
                    
                    {(job.location || job.salary) && (
                      <div className="space-y-1 mb-2">
                        {job.location && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <TbMapPin size={12} /> {job.location}
                          </p>
                        )}
                        {job.salary && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <TbTag size={12} /> {job.salary}
                          </p>
                        )}
                      </div>
                    )}

                    {job.applied_date && (
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                        <TbCalendar size={12} /> Applied: {new Date(job.applied_date).toLocaleDateString('en-IN')}
                      </p>
                    )}

                    {job.job_url && (
                      <a
                        href={job.job_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-cyan-400 flex items-center gap-1 hover:underline"
                      >
                        <TbExternalLink size={12} /> View Job
                      </a>
                    )}

                    <div className="flex flex-wrap gap-1 mt-3">
                      {columns
                        .filter(c => c.id !== job.status)
                        .slice(0, 2)
                        .map((c) => (
                          <button
                            key={c.id}
                            onClick={() => moveJob(job, c.id)}
                            className="px-2 py-1 rounded text-xs bg-dark-primary/60 text-gray-400 hover:text-white transition-colors"
                          >
                            → {c.label}
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">
                {editingJob ? 'Edit Job' : 'Add Job Application'}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-white"
              >
                <TbX size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={formData.company_name || ''}
                  onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                  className="w-full input-dark p-3"
                  placeholder="e.g., Google"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={formData.job_title || ''}
                  onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                  className="w-full input-dark p-3"
                  placeholder="e.g., Software Engineer"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Status *</label>
                <select
                  value={formData.status || 'wishlist'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                  className="w-full input-dark p-3"
                >
                  {columns.map((c) => (
                    <option key={c.id} value={c.id} className="bg-dark-secondary">{c.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Job URL</label>
                <input
                  type="url"
                  value={formData.job_url || ''}
                  onChange={(e) => setFormData({ ...formData, job_url: e.target.value })}
                  className="w-full input-dark p-3"
                  placeholder="https://..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location || ''}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full input-dark p-3"
                    placeholder="e.g., Bangalore"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Salary</label>
                  <input
                    type="text"
                    value={formData.salary || ''}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    className="w-full input-dark p-3"
                    placeholder="e.g., ₹12 LPA"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Applied Date</label>
                  <input
                    type="date"
                    value={formData.applied_date || ''}
                    onChange={(e) => setFormData({ ...formData, applied_date: e.target.value })}
                    className="w-full input-dark p-3"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Follow-up Date</label>
                  <input
                    type="date"
                    value={formData.follow_up_date || ''}
                    onChange={(e) => setFormData({ ...formData, follow_up_date: e.target.value })}
                    className="w-full input-dark p-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Notes</label>
                <textarea
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full input-dark p-3"
                  rows={3}
                  placeholder="Interview notes, contact info, etc."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-gradient py-3 rounded-lg font-semibold"
              >
                {loading ? 'Saving...' : editingJob ? 'Update Job' : 'Add Job'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}