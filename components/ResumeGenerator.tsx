'use client'

import { useState } from 'react'
import CompanySelector from '@/components/CompanySelector'
import InputSection from '@/components/InputSection'
import GenerateButton from '@/components/GenerateButton'
import RightPanel from '@/components/RightPanel'
import ResultTabs from '@/components/ResultTabs'
import Toast from '@/components/Toast'
import PricingSection from '@/components/PricingSection'
import { getCompanyById } from '@/lib/companies'
import { TbBriefcase, TbUser } from 'react-icons/tb'

interface ATSAnalysis {
  score: number
  keywordMatch: number
  sectionStructure: number
  formatting: number
  length: number
  issues: Array<{
    type: 'critical' | 'warning' | 'info'
    title: string
    description: string
    fix: string
  }>
  matchedKeywords: string[]
  missingKeywords: string[]
  overusedKeywords: string[]
  suggestions: string[]
}

interface ResumeGeneratorProps {
  user: any
  subscription: any
}

export default function ResumeGenerator({ user, subscription }: ResumeGeneratorProps) {
  const [selectedCompanyId, setSelectedCompanyId] = useState('')
  const [jd, setJd] = useState('')
  const [resume, setResume] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{
    generatedResume: string
    atsAnalysis: ATSAnalysis
    company: any
  } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null)

  const selectedCompany = getCompanyById(selectedCompanyId)
  const credits = subscription?.credits || 0
  const isPro = subscription?.plan === 'pro' && subscription?.status === 'active' && new Date(subscription?.ends_at || '') > new Date()

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleGenerate = async () => {
    if (!selectedCompanyId) {
      showToast('Please select a target company', 'warning')
      return
    }
    if (!jd.trim()) {
      showToast('Please enter or upload a job description', 'warning')
      return
    }
    if (!resume.trim()) {
      showToast('Please enter or upload your resume', 'warning')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jd, resume, companyId: selectedCompanyId }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 403 && data.code === 'NO_CREDITS') {
          showToast(data.error || 'No credits left. Buy a plan.', 'warning')
          return
        }
        throw new Error(data.error || 'Failed to generate resume')
      }

      setResult(data)
      showToast(`Resume generated! ${isPro ? 'Unlimited plan active.' : `Credits left: ${data.remainingCredits}`}`, 'success')
      
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } catch (error: any) {
      console.error('Generation error:', error)
      showToast(error.message || 'Something went wrong', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = () => {
    handleGenerate()
  }

  const handleResumeChange = (newResume: string) => {
    if (result) {
      setResult({ ...result, generatedResume: newResume })
    }
  }

  return (
    <div>
      {/* Credits Banner */}
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-card p-4">
        <div>
          <p className="text-sm text-gray-400">
            Welcome back, <span className="text-white font-medium">{user.email}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Plan:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            isPro ? 'bg-pink-500/20 text-pink-400' : subscription?.plan === 'starter' ? 'bg-purple-500/20 text-purple-400' : 'bg-cyan-500/20 text-cyan-400'
          }`}>
            {isPro ? 'Pro Unlimited' : subscription?.plan === 'starter' ? 'Starter Pack' : 'Free'}
          </span>
          <span className="text-sm text-gray-400">
            Credits: <span className="text-white font-medium">{isPro ? '∞' : credits}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <CompanySelector
            selectedCompany={selectedCompanyId}
            onSelect={setSelectedCompanyId}
          />

          <InputSection
            label="Job Description"
            placeholder="Paste the job description here..."
            value={jd}
            onChange={setJd}
            icon={<TbBriefcase size={18} />}
          />

          <InputSection
            label="Your Current Resume"
            placeholder="Paste your current resume here..."
            value={resume}
            onChange={setResume}
            icon={<TbUser size={18} />}
          />

          <GenerateButton
            onClick={handleGenerate}
            loading={loading}
            disabled={!selectedCompanyId || !jd.trim() || !resume.trim()}
          />

          {!isPro && credits === 0 && (
            <div className="mt-4 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
              <p className="text-sm text-yellow-400">
                No credits left. Buy the ₹99 starter pack or ₹499/month pro plan to continue.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <RightPanel
            selectedCompany={selectedCompany}
            onJDUpload={setJd}
            onResumeUpload={setResume}
            jdText={jd}
            resumeText={resume}
            onClearJD={() => setJd('')}
            onClearResume={() => setResume('')}
          />
        </div>
      </div>

      <div id="results">
        {result && (
          <ResultTabs
            generatedResume={result.generatedResume}
            atsAnalysis={result.atsAnalysis}
            company={result.company}
            onRegenerate={handleRegenerate}
            onResumeChange={handleResumeChange}
          />
        )}
      </div>

      <div className="mt-16">
        <PricingSection isLoggedIn={true} />
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}