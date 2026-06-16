'use client'

import { useState } from 'react'
import { TbPalette, TbCheck } from 'react-icons/tb'

export type ResumeTheme = 'modern' | 'minimal' | 'professional' | 'bold'
export type ResumeColor = 'purple' | 'blue' | 'green' | 'pink' | 'orange'
export type ResumeFont = 'sans' | 'serif' | 'mono'

export interface ThemeConfig {
  theme: ResumeTheme
  color: ResumeColor
  font: ResumeFont
}

interface DesignStudioProps {
  onThemeChange?: (config: ThemeConfig) => void
}

const themes: { id: ResumeTheme; name: string; description: string }[] = [
  { id: 'modern', name: 'Modern', description: 'Clean with subtle colors' },
  { id: 'minimal', name: 'Minimal', description: 'Black and white, simple' },
  { id: 'professional', name: 'Professional', description: 'Conservative and formal' },
  { id: 'bold', name: 'Bold', description: 'Strong headers and colors' },
]

const colors: { id: ResumeColor; name: string; class: string; hex: string }[] = [
  { id: 'purple', name: 'Purple', class: 'bg-purple-500', hex: '#7c3aed' },
  { id: 'blue', name: 'Blue', class: 'bg-blue-500', hex: '#3b82f6' },
  { id: 'green', name: 'Green', class: 'bg-green-500', hex: '#10b981' },
  { id: 'pink', name: 'Pink', class: 'bg-pink-500', hex: '#ec4899' },
  { id: 'orange', name: 'Orange', class: 'bg-orange-500', hex: '#f97316' },
]

const fonts: { id: ResumeFont; name: string; class: string }[] = [
  { id: 'sans', name: 'Sans-serif', class: 'font-sans' },
  { id: 'serif', name: 'Serif', class: 'font-serif' },
  { id: 'mono', name: 'Monospace', class: 'font-mono' },
]

export default function DesignStudio({ onThemeChange }: DesignStudioProps) {
  const [config, setConfig] = useState<ThemeConfig>({
    theme: 'modern',
    color: 'purple',
    font: 'sans',
  })

  const updateConfig = (updates: Partial<ThemeConfig>) => {
    const newConfig = { ...config, ...updates }
    setConfig(newConfig)
    onThemeChange?.(newConfig)
  }

  return (
    <div className="glass-card p-5">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
        <TbPalette size={20} />
        Design Studio
      </h3>

      <div className="space-y-5">
        {/* Theme */}
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Theme</label>
          <div className="grid grid-cols-2 gap-2">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => updateConfig({ theme: theme.id })}
                className={`p-2 rounded-lg text-xs text-left transition-all ${
                  config.theme === theme.id
                    ? 'bg-purple-500/20 border border-purple-500/50 text-white'
                    : 'bg-dark-primary/60 text-gray-400 hover:text-white'
                }`}
              >
                <span className="font-semibold block">{theme.name}</span>
                <span className="text-gray-500">{theme.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Color */}
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Accent Color</label>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => updateConfig({ color: color.id })}
                className={`w-8 h-8 rounded-full ${color.class} flex items-center justify-center transition-transform hover:scale-110 ${
                  config.color === color.id ? 'ring-2 ring-white' : ''
                }`}
                title={color.name}
              >
                {config.color === color.id && <TbCheck size={14} className="text-white" />}
              </button>
            ))}
          </div>
        </div>

        {/* Font */}
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Font</label>
          <div className="flex gap-2">
            {fonts.map((font) => (
              <button
                key={font.id}
                onClick={() => updateConfig({ font: font.id })}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  config.font === font.id
                    ? 'bg-purple-500/20 border border-purple-500/50 text-white'
                    : 'bg-dark-primary/60 text-gray-400 hover:text-white'
                } ${font.class}`}
              >
                {font.name}
              </button>
            ))}
          </div>
        </div>

        {/* Preview mini */}
        <div className="p-3 rounded-lg bg-dark-primary/60">
          <p className="text-xs text-gray-500 mb-2">Preview</p>
          <div className={`bg-white text-gray-900 p-3 rounded text-xs ${fonts.find(f => f.id === config.font)?.class}`}>
            <div
              className="h-2 w-16 rounded mb-2"
              style={{ backgroundColor: colors.find(c => c.id === config.color)?.hex }}
            />
            <p className="font-bold">Your Name</p>
            <p className="text-gray-600 text-xs">Software Engineer</p>
          </div>
        </div>
      </div>
    </div>
  )
}