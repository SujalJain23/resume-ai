'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import CompanySelector from '@/components/CompanySelector'
import TemplateSelector from '@/components/TemplateSelector'
import InputSection from '@/components/InputSection'
import RightPanel from '@/components/RightPanel'
import ResultTabs from '@/components/ResultTabs'
import CoverLetterGenerator from '@/components/CoverLetterGenerator'
import DesignStudio from '@/components/DesignStudio'
import Toast from '@/components/Toast'
import { getCompanyById } from '@/lib/companies'
import { defaultTemplate, getTemplateById } from '@/lib/resumeTemplates'
import { TbBriefcase, TbUser, TbSparkles, TbCreditCard, TbArrowRight } from 'react-icons/tb'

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

interface CustomCompany {
  name: string
  industry: string
}

export default function DashboardClient() {
  const router = useRouter()
  const [selectedCompanyId, setSelectedCompanyId] = useState('')
  const [customCompany, setCustomCompany] = useState<CustomCompany>({ name: '', industry: '' })
  const [selectedTemplate, setSelectedTemplate] = useState(defaultTemplate.id)
  const [jd, setJd] = useState('')
  const [resume, setResume] = useState('')
  const [loadingResume, setLoadingResume] = useState(false)
  const [resumeResult, setResumeResult] = useState<{
    generatedResume: string
    atsAnalysis: ATSAnalysis
    company: any
  } | null>(null)
  const [credits, setCredits] = useState<number | null>(null)
  const [plan, setPlan] = useState<string>('free')
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null)

  const selectedCompany = getCompanyById(selectedCompanyId)
  const selectedTemplateData = getTemplateById(selectedTemplate) || defaultTemplate
  const isCustomCompany = selectedCompanyId === 'custom'
  const isPro = plan === 'pro' && credits === 999999

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const getCompanyName = () => {
    if (isCustomCompany) return customCompany.name
    return selectedCompany?.name || ''
  }

  const handleGenerateResume = async () => {
    if (!selectedCompanyId) {
      showToast('Please select a target company', 'warning')
      return
    }
    if (isCustomCompany && !customCompany.name.trim()) {
      showToast('Please enter custom company name', 'warning')
      return
    }
    if (!jd.trim()) {
      showToast('Please enter a job description', 'warning')
      return
    }
    if (!resume.trim()) {
      showToast('Please enter your resume', 'warning')
      return
    }

    setLoadingResume(true)
    try {
      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jd,
          resume,
          companyId: selectedCompanyId,
          customCompany: isCustomCompany ? customCompany : undefined,
          templateId: selectedTemplate,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        if (response.status === 401) {
          router.push('/auth/login')
          return
        }
        if (response.status === 403 && data.code === 'NO_CREDITS') {
          showToast(data.error || 'No credits left', 'warning')
          return
        }
        throw new Error(data.error || 'Failed to generate resume')
      }

      setResumeResult(data)
      setCredits(data.remainingCredits)
      setPlan(data.plan)
      showToast('Resume generated successfully!', 'success')
    } catch (error: any) {
      showToast(error.message || 'Something went wrong', 'error')
    } finally {
      setLoadingResume(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          <span className="gradient-text">Application Kit</span>
          <span className="text-white"> Generator</span>
        </h1>
        <p className="text-gray-400">Generate tailored resume + cover letter for any job in 60 seconds.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <CompanySelector
            selectedCompany={selectedCompanyId}
            onSelect={setSelectedCompanyId}
            customCompany={customCompany}
            onCustomCompanyChange={setCustomCompany}
          />

          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelect={setSelectedTemplate}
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

          <button
            onClick={handleGenerateResume}
            disabled={loadingResume || !selectedCompanyId || (isCustomCompany && !customCompany.name.trim()) || !jd.trim() || !resume.trim()}
            className="w-full btn-gradient py-4 px-6 rounded-xl text-lg font-semibold flex items-center justify-center gap-2"
          >
            {loadingResume ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                <span>Generating Resume...</span>
              </>
            ) : (
              <>
                <TbSparkles size={22} />
                <span>Generate Resume</span>
              </>
            )}
          </button>

          {resumeResult && (
            <div className="mt-6">
              <ResultTabs
                generatedResume={resumeResult.generatedResume}
                atsAnalysis={resumeResult.atsAnalysis}
                company={resumeResult.company}
                templateId={selectedTemplate}
                onRegenerate={handleGenerateResume}
                onResumeChange={(newResume) => setResumeResult({ ...resumeResult, generatedResume: newResume })}
              />
            </div>
          )}

          <div className="mt-6">
            <CoverLetterGenerator
              jd={jd}
              resume={resume}
              companyId={selectedCompanyId}
              companyName={getCompanyName()}
              onCreditUsed={() => {}}
            />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <RightPanel
            selectedCompany={selectedCompany}
            onJDUpload={setJd}
            onResumeUpload={setResume}
            jdText={jd}
            resumeText={resume}
            onClearJD={() => setJd('')}
            onClearResume={() => setResume('')}
          />

          <div className="glass-card p-5 mt-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
              <TbCreditCard size={20} />
              Your Plan
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Plan</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  isPro ? 'bg-pink-500/20 text-pink-400' : plan === 'starter' ? 'bg-purple-500/20 text-purple-400' : 'bg-cyan-500/20 text-cyan-400'
                }`}>
                  {isPro ? 'Pro' : plan === 'starter' ? 'Starter' : 'Free'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Credits</span>
                <span className="font-semibold text-white">{credits !== null ? (isPro ? '∞' : credits) : '—'}</span>
              </div>
            </div>
            <Link
              href="/pricing"
              className="mt-4 w-full py-2.5 rounded-lg bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 font-medium text-sm transition-all flex items-center justify-center gap-2"
            >
              Upgrade Plan
              <TbArrowRight size={16} />
            </Link>
          </div>

          <DesignStudio />
        </div>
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
