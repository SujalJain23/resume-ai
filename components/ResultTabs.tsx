'use client';

import { useState } from 'react';
import { TbFileText, TbChartBar, TbEdit, TbDownload, TbCopy, TbCheck, TbRefresh } from 'react-icons/tb';
import ATSScoreCircle from './ATSScoreCircle';
import ResumePreview from './ResumePreview';
import { downloadAsPDF, copyToClipboard } from '@/lib/utils';
import { Company } from '@/lib/companies';
import { getTemplateById } from '@/lib/resumeTemplates';

interface ATSAnalysis {
  score: number;
  keywordMatch: number;
  sectionStructure: number;
  formatting: number;
  length: number;
  issues: Array<{
    type: 'critical' | 'warning' | 'info';
    title: string;
    description: string;
    fix: string;
  }>;
  matchedKeywords: string[];
  missingKeywords: string[];
  overusedKeywords: string[];
  suggestions: string[];
}

interface ResultTabsProps {
  generatedResume: string;
  atsAnalysis: ATSAnalysis;
  company: Company;
  templateId?: string;
  onRegenerate: () => void;
  onResumeChange: (resume: string) => void;
}

export default function ResultTabs({
  generatedResume,
  atsAnalysis,
  company,
  templateId,
  onRegenerate,
  onResumeChange,
}: ResultTabsProps) {
  const template = templateId ? getTemplateById(templateId) : undefined;
  const [activeTab, setActiveTab] = useState<'resume' | 'ats' | 'edit'>('resume');
  const [editedResume, setEditedResume] = useState(generatedResume);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    copyToClipboard(activeTab === 'edit' ? editedResume : generatedResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    downloadAsPDF(activeTab === 'edit' ? editedResume : generatedResume, `${company.name}-resume`, template);
  };

  const handleEditChange = (value: string) => {
    setEditedResume(value);
    onResumeChange(value);
  };

  const renderIssues = () => {
    if (!atsAnalysis.issues || atsAnalysis.issues.length === 0) {
      return (
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
          <p className="text-green-400 font-medium">No major issues found!</p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {atsAnalysis.issues.map((issue, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-lg border ${
              issue.type === 'critical'
                ? 'bg-red-500/10 border-red-500/30'
                : issue.type === 'warning'
                ? 'bg-yellow-500/10 border-yellow-500/30'
                : 'bg-blue-500/10 border-blue-500/30'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium ${
                  issue.type === 'critical'
                    ? 'bg-red-500 text-white'
                    : issue.type === 'warning'
                    ? 'bg-yellow-500 text-black'
                    : 'bg-blue-500 text-white'
                }`}
              >
                {issue.type}
              </span>
              <h4 className="font-semibold text-sm">{issue.title}</h4>
            </div>
            <p className="text-sm text-gray-400 mb-2">{issue.description}</p>
            <p className="text-xs text-cyan-400">
              <span className="font-medium">Fix:</span> {issue.fix}
            </p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="glass-card p-6 mt-8 animate-slideDown">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 bg-dark-primary/60 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('resume')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'resume' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <TbFileText size={16} />
            Generated Resume
          </button>
          <button
            onClick={() => setActiveTab('ats')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'ats' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <TbChartBar size={16} />
            ATS Analysis
          </button>
          <button
            onClick={() => setActiveTab('edit')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'edit' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <TbEdit size={16} />
            Edit
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-lg bg-dark-primary/60 text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-2"
          >
            {copied ? <TbCheck size={16} className="text-green-400" /> : <TbCopy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded-lg bg-dark-primary/60 text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-2"
          >
            <TbDownload size={16} />
            PDF
          </button>
          <button
            onClick={onRegenerate}
            className="px-4 py-2 rounded-lg bg-dark-primary/60 text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-2"
          >
            <TbRefresh size={16} />
            Regenerate
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'resume' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <ResumePreview
              resumeText={generatedResume}
              template={template}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
              <p className="text-2xl font-bold text-cyan-400">
                {atsAnalysis.matchedKeywords?.length || 0}
              </p>
              <p className="text-xs text-gray-500">Keywords Matched</p>
            </div>
            <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
              <p className="text-2xl font-bold text-purple-400">{atsAnalysis.score || 0}/100</p>
              <p className="text-xs text-gray-500">ATS Score</p>
            </div>
            <div className="p-4 rounded-lg bg-dark-primary/60 text-center">
              <p className="text-2xl font-bold text-pink-400">{generatedResume.split(' ').length}</p>
              <p className="text-xs text-gray-500">Word Count</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'ats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="glass-card p-4 flex flex-col items-center justify-center">
              <ATSScoreCircle score={atsAnalysis.score || 0} size={120} label="Overall Score" />
            </div>
            <div className="glass-card p-4 flex flex-col items-center justify-center">
              <p className="text-3xl font-bold text-cyan-400">{atsAnalysis.keywordMatch || 0}%</p>
              <p className="text-xs text-gray-500 mt-1">Keyword Match</p>
            </div>
            <div className="glass-card p-4 flex flex-col items-center justify-center">
              <p className="text-3xl font-bold text-purple-400">{atsAnalysis.sectionStructure || 0}%</p>
              <p className="text-xs text-gray-500 mt-1">Structure</p>
            </div>
            <div className="glass-card p-4 flex flex-col items-center justify-center">
              <p className="text-3xl font-bold text-pink-400">{atsAnalysis.formatting || 0}%</p>
              <p className="text-xs text-gray-500 mt-1">Formatting</p>
            </div>
            <div className="glass-card p-4 flex flex-col items-center justify-center">
              <p className="text-3xl font-bold text-green-400">{atsAnalysis.length || 0}%</p>
              <p className="text-xs text-gray-500 mt-1">Length</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-cyan-400">Issues & Fixes</h3>
              {renderIssues()}
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Matched Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {(atsAnalysis.matchedKeywords || []).map((kw) => (
                    <span key={kw} className="keyword-tag">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Missing Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {(atsAnalysis.missingKeywords || []).length === 0 ? (
                    <p className="text-sm text-green-400">All important keywords matched!</p>
                  ) : (
                    atsAnalysis.missingKeywords.map((kw) => (
                      <span key={kw} className="px-3 py-1 rounded-full text-xs bg-red-500/20 text-red-400 border border-red-500/30">
                        {kw}
                      </span>
                    ))
                  )}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Suggestions</h3>
                <ul className="space-y-2">
                  {(atsAnalysis.suggestions || []).map((s, idx) => (
                    <li key={idx} className="text-sm text-gray-400 flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">•</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'edit' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <textarea
              value={editedResume}
              onChange={(e) => handleEditChange(e.target.value)}
              rows={25}
              className="w-full input-dark p-4 font-mono text-sm leading-relaxed"
            />
            <p className="text-right text-xs text-gray-500 mt-2">
              {editedResume.length} characters | {editedResume.split(' ').length} words
            </p>
          </div>
          <div className="space-y-4">
            <div className="glass-card p-5 text-center">
              <p className="text-3xl font-bold gradient-text">{editedResume.split(' ').length}</p>
              <p className="text-xs text-gray-500">Words</p>
            </div>
            <div className="glass-card p-5">
              <h4 className="font-semibold mb-2 text-cyan-400">Editing Tips</h4>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Keep bullets under 2 lines</li>
                <li>• Start with action verbs</li>
                <li>• Add numbers to achievements</li>
                <li>• Match job description keywords</li>
              </ul>
            </div>
            <button
              onClick={handleDownloadPDF}
              className="w-full btn-gradient py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <TbDownload size={18} />
              Download Edited PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}