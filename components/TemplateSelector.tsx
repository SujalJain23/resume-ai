'use client'

import { useState } from 'react'
import { resumeTemplates, ResumeTemplate, getTemplateById } from '@/lib/resumeTemplates'
import { TbLayoutTemplate, TbCheck } from 'react-icons/tb'

interface TemplateSelectorProps {
  selectedTemplate: string
  onSelect: (templateId: string) => void
}

const categoryLabels: Record<string, { label: string; color: string }> = {
  ats: { label: 'ATS-Friendly', color: 'bg-green-500/20 text-green-400' },
  modern: { label: 'Modern', color: 'bg-blue-500/20 text-blue-400' },
  creative: { label: 'Creative', color: 'bg-pink-500/20 text-pink-400' },
  executive: { label: 'Executive', color: 'bg-purple-500/20 text-purple-400' },
}

export default function TemplateSelector({ selectedTemplate, onSelect }: TemplateSelectorProps) {
  const [hoveredTemplate, setHoveredTemplate] = useState<ResumeTemplate | null>(null)
  const selected = getTemplateById(selectedTemplate)

  return (
    <div className="glass-card p-5 mb-6">
      <h3 className="text-sm font-semibold text-cyan-400 mb-4 flex items-center gap-2">
        <TbLayoutTemplate size={18} />
        Resume Template
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {resumeTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            onMouseEnter={() => setHoveredTemplate(template)}
            onMouseLeave={() => setHoveredTemplate(null)}
            className={`p-4 rounded-lg border text-left transition-all relative ${
              selectedTemplate === template.id
                ? 'border-purple-500 bg-purple-500/20'
                : 'border-purple-500/20 bg-dark-primary/40 hover:bg-purple-500/10'
            }`}
          >
            {selectedTemplate === template.id && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                <TbCheck size={12} className="text-white" />
              </div>
            )}

            <div className="flex items-start justify-between mb-2">
              <span className="font-semibold text-white text-sm">{template.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${categoryLabels[template.category].color}`}>
                {categoryLabels[template.category].label}
              </span>
            </div>

            <p className="text-xs text-gray-400 mb-2">{template.description}</p>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="px-2 py-1 rounded bg-dark-primary/60">{template.layout}</span>
              <span
                className="w-3 h-3 rounded-full border border-gray-600"
                style={{ backgroundColor: template.accentColor }}
              />
            </div>
          </button>
        ))}
      </div>

      {(hoveredTemplate || selected) && (
        <div className="mt-4 p-3 rounded-lg bg-dark-primary/60 text-xs text-gray-400">
          <span className="text-purple-400 font-medium">Format:</span>{' '}
          {(hoveredTemplate || selected)?.instructions.slice(0, 120)}...
        </div>
      )}
    </div>
  )
}