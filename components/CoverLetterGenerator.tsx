'use client'

import { useState } from 'react'
import { TbMail, TbSparkles, TbDownload, TbCopy, TbCheck } from 'react-icons/tb'
import { downloadAsPDF, copyToClipboard } from '@/lib/utils'
import GenerateButton from './GenerateButton'
import LoadingSpinner from './LoadingSpinner'

interface CoverLetterGeneratorProps {
  jd: string
  resume: string
  companyId: string
  companyName: string
  onCreditUsed?: () => void
}

export default function CoverLetterGenerator({
  jd,
  resume,
  companyId,
  companyName,
  onCreditUsed,
}: CoverLetterGeneratorProps) {
  const [coverLetter, setCoverLetter] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!jd.trim() || !resume.trim() || !companyId) {
      setError('Please fill resume, job description, and select a company first.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jd, resume, companyId }),
      })

      const data = await response.json()
      if (!response.ok) {
        if (response.status === 403 && data.code === 'NO_CREDITS') {
          setError(data.error || 'No credits left. Buy a plan.')
          return
        }
        throw new Error(data.error || 'Failed to generate cover letter')
      }

      setCoverLetter(data.coverLetter)
      onCreditUsed?.()
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    copyToClipboard(coverLetter)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    downloadAsPDF(coverLetter, `${companyName}-cover-letter`)
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
          <TbMail size={24} className="text-purple-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Cover Letter</h3>
          <p className="text-sm text-gray-400">AI-generated cover letter matching your resume and job</p>
        </div>
      </div>

      <GenerateButton
        onClick={handleGenerate}
        loading={loading}
        disabled={!jd.trim() || !resume.trim() || !companyId}
      />

      {error && (
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      {coverLetter && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-cyan-400 flex items-center gap-2">
              <TbSparkles size={18} />
              Generated Cover Letter
            </h4>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-dark-primary/60 text-sm text-gray-300 hover:text-white flex items-center gap-1"
              >
                {copied ? <TbCheck size={16} className="text-green-400" /> : <TbCopy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={handleDownload}
                className="px-3 py-1.5 rounded-lg bg-dark-primary/60 text-sm text-gray-300 hover:text-white flex items-center gap-1"
              >
                <TbDownload size={16} />
                PDF
              </button>
            </div>
          </div>
          <div className="bg-white text-gray-900 rounded-lg p-6 sm:p-8 font-serif text-sm leading-relaxed">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-6">
              {coverLetter}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}