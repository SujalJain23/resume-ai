'use client'

import { useState } from 'react'
import Link from 'next/link'
import LogoutButton from './LogoutButton'
import PaymentModal from './PaymentModal'
import { downloadAsPDF } from '@/lib/utils'
import { TbCrown, TbRocket, TbFileText, TbCreditCard, TbCalendar, TbDownload, TbTrash, TbArrowLeft } from 'react-icons/tb'

interface AccountPageProps {
  user: any
  subscription: any
  payments: any[]
  resumes: any[]
}

export default function AccountPage({ user, subscription, payments, resumes }: AccountPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | null>(null)

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const formatAmount = (amount: number) => {
    return `₹${(amount / 100).toFixed(0)}`
  }

  const getPlanIcon = (plan: string) => {
    if (plan === 'pro') return <TbCrown size={20} className="text-pink-400" />
    if (plan === 'starter') return <TbRocket size={20} className="text-purple-400" />
    return <TbFileText size={20} className="text-cyan-400" />
  }

  const getPlanName = (plan: string) => {
    if (plan === 'pro') return 'Pro Monthly'
    if (plan === 'starter') return 'Starter Pack'
    return 'Free Plan'
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg bg-dark-primary/60 hover:bg-purple-600/20 transition-all">
              <TbArrowLeft size={20} className="text-gray-400" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold gradient-text">My Account</h1>
              <p className="text-sm text-gray-400">{user.email}</p>
            </div>
          </div>
          <LogoutButton />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Subscription Card */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
              {getPlanIcon(subscription?.plan || 'free')}
              Current Plan
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Plan</span>
                <span className="font-semibold text-white">{getPlanName(subscription?.plan || 'free')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Status</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  subscription?.status === 'active'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {subscription?.status || 'active'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Credits</span>
                <span className="font-semibold text-white">
                  {subscription?.plan === 'pro' && subscription?.status === 'active' && new Date(subscription?.ends_at || '') > new Date()
                    ? 'Unlimited'
                    : subscription?.credits || 0}
                </span>
              </div>
              {subscription?.ends_at && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Expires</span>
                  <span className="font-semibold text-white">{formatDate(subscription.ends_at)}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => setSelectedPlan('starter')}
                className="py-2.5 rounded-lg bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 font-medium text-sm transition-all"
              >
                + ₹99 Pack
              </button>
              <button
                onClick={() => setSelectedPlan('pro')}
                className="py-2.5 rounded-lg bg-pink-600/20 text-pink-400 hover:bg-pink-600/30 font-medium text-sm transition-all"
              >
                ₹499/Month
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 text-cyan-400">Activity Summary</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
                <p className="text-2xl font-bold text-cyan-400">{resumes.length}</p>
                <p className="text-xs text-gray-500">Resumes Generated</p>
              </div>
              <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
                <p className="text-2xl font-bold text-purple-400">{payments.length}</p>
                <p className="text-xs text-gray-500">Payments</p>
              </div>
              <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
                <p className="text-2xl font-bold text-pink-400">
                  {payments.reduce((sum, p) => p.status === 'success' ? sum + p.amount : sum, 0) / 100}
                </p>
                <p className="text-xs text-gray-500">Total Spent (₹)</p>
              </div>
              <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
                <p className="text-2xl font-bold text-green-400">
                  {resumes.length > 0 ? Math.round(resumes.reduce((sum, r) => sum + (r.ats_score || 0), 0) / resumes.length) : 0}
                </p>
                <p className="text-xs text-gray-500">Avg ATS Score</p>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 text-cyan-400">Pro Tips</h2>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                ₹99 pack gives 5 resumes, never expires
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                ₹499/month = unlimited resumes
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                Pro renews same date every month
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                Download resumes before they expire from history
              </li>
            </ul>
          </div>
        </div>

        {/* Payment History */}
        <div className="glass-card p-6 mt-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
            <TbCreditCard size={20} />
            Payment History
          </h2>
          {payments.length === 0 ? (
            <p className="text-gray-400 text-sm">No payments yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-purple-500/20">
                    <th className="text-left py-3 text-gray-400 font-medium">Plan</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment.id} className="border-b border-purple-500/10">
                      <td className="py-3 text-white">{getPlanName(payment.plan)}</td>
                      <td className="py-3 text-white">{formatAmount(payment.amount)}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          payment.status === 'success'
                            ? 'bg-green-500/20 text-green-400'
                            : payment.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {payment.status}
                        </span>
                      </td>
                      <td className="py-3 text-gray-400">{formatDate(payment.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Resume History */}
        <div className="glass-card p-6 mt-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
            <TbCalendar size={20} />
            Resume History
          </h2>
          {resumes.length === 0 ? (
            <p className="text-gray-400 text-sm">No resumes generated yet.</p>
          ) : (
            <div className="space-y-3">
              {resumes.map((resume) => (
                <div key={resume.id} className="p-4 rounded-lg bg-dark-primary/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{resume.company_name}</p>
                    <p className="text-xs text-gray-400">ATS Score: {resume.ats_score || 'N/A'} • {formatDate(resume.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => downloadAsPDF(resume.generated_resume, `${resume.company_name}-resume`)}
                      className="p-2 rounded-lg bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 transition-all"
                      title="Download PDF"
                    >
                      <TbDownload size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <PaymentModal
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        plan={selectedPlan}
      />
    </div>
  )
}