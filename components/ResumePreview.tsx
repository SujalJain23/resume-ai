'use client'

import { ResumeTemplate } from '@/lib/resumeTemplates'

interface ResumePreviewProps {
  resumeText: string
  template?: ResumeTemplate
  className?: string
}

export default function ResumePreview({ resumeText, template, className = '' }: ResumePreviewProps) {
  const fontClass = template?.fontFamily === 'serif' ? 'font-serif' : template?.fontFamily === 'mono' ? 'font-mono' : 'font-sans'
  const accentColor = template?.accentColor || '#000000'
  const isCompact = template?.formatting.compact || false

  // Split resume into lines
  const lines = resumeText.split('\n').filter(line => line.trim() !== '')

  // Identify likely header section (first few lines until a section heading)
  let headerEndIndex = 0
  for (let i = 0; i < Math.min(5, lines.length); i++) {
    const line = lines[i].trim()
    if (
      /^(SUMMARY|OBJECTIVE|EXPERIENCE|EDUCATION|SKILLS|CERTIFICATIONS|PROJECTS|ACHIEVEMENTS|LEADERSHIP|PORTFOLIO|EXECUTIVE)/i.test(line) ||
      /^[A-Z][A-Z\s]+[A-Z]$/.test(line)
    ) {
      headerEndIndex = i
      break
    }
    headerEndIndex = i + 1
  }

  const headerLines = lines.slice(0, headerEndIndex)
  const bodyLines = lines.slice(headerEndIndex)

  const isSectionHeading = (line: string): boolean => {
    const trimmed = line.trim()
    if (trimmed.length < 3 || trimmed.length > 40) return false
    if (/^[A-Z][A-Z\s\/&-]+[A-Z\s]$/.test(trimmed)) return true
    if (/^(Summary|Objective|Experience|Education|Skills|Certifications|Projects|Achievements|Leadership|Portfolio|Executive Summary|Contact|Professional)/i.test(trimmed)) return true
    return false
  }

  const renderHeader = () => {
    if (headerLines.length === 0) return null

    const centered = template?.formatting.headerStyle === 'centered'
    const twoColumn = template?.formatting.headerStyle === 'two-column'

    return (
      <div
        className={`mb-4 pb-3 ${template?.formatting.useBorders ? 'border-b-2' : ''}`}
        style={{ borderColor: template?.formatting.useBorders ? accentColor : 'transparent' }}
      >
        {headerLines.map((line, idx) => (
          <div
            key={idx}
            className={`${centered ? 'text-center' : ''} ${idx === 0 ? 'font-bold text-xl text-black' : 'text-sm text-gray-700'}`}
          >
            {line}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      className={`bg-white text-black p-8 shadow-lg ${fontClass} ${className}`}
      style={{ minHeight: '600px' }}
    >
      {renderHeader()}
      <div className={isCompact ? 'space-y-2' : 'space-y-3'}>
        {bodyLines.map((line, idx) => {
          if (isSectionHeading(line)) {
            const titleStyle = template?.formatting.sectionTitleStyle
            return (
              <div
                key={idx}
                className={`mt-4 mb-2 font-bold text-black ${template?.formatting.useBorders ? 'border-b' : ''}`}
                style={{
                  color: titleStyle === 'colored' ? accentColor : '#000000',
                  borderColor: titleStyle === 'colored' ? accentColor : '#000000',
                  fontSize: titleStyle === 'uppercase' ? '0.8rem' : '0.95rem',
                  textTransform: titleStyle === 'uppercase' ? 'uppercase' : 'none',
                  letterSpacing: titleStyle === 'uppercase' ? '0.05em' : 'normal',
                }}
              >
                {line}
              </div>
            )
          }

          // Bullet points
          if (line.trim().startsWith('•') || line.trim().startsWith('-') || line.trim().startsWith('→')) {
            return (
              <div key={idx} className="pl-4 text-sm text-gray-800 leading-relaxed">
                {template?.formatting.bulletStyle === 'arrow' ? '→' : template?.formatting.bulletStyle === 'dash' ? '-' : '•'} {line.replace(/^[•\-→]\s*/, '')}
              </div>
            )
          }

          // Job entries (Company - Role - Date)
          if (/^\d{4}|\b(Present|Current)\b/.test(line) || /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/.test(line)) {
            return (
              <div key={idx} className="font-semibold text-sm text-black mt-2">
                {line}
              </div>
            )
          }

          return (
            <div key={idx} className={`text-sm text-gray-800 leading-relaxed ${isCompact ? '' : 'mt-1'}`}>
              {line}
            </div>
          )
        })}
      </div>
    </div>
  )
}