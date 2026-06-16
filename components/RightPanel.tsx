import { Company } from '@/lib/companies';
import FileUploadZone from './FileUploadZone';
import { TbTemplate, TbBulb, TbChartBar } from 'react-icons/tb';

interface RightPanelProps {
  selectedCompany?: Company;
  onJDUpload: (text: string) => void;
  onResumeUpload: (text: string) => void;
  jdText: string;
  resumeText: string;
  onClearJD: () => void;
  onClearResume: () => void;
}

export default function RightPanel({
  selectedCompany,
  onJDUpload,
  onResumeUpload,
  jdText,
  resumeText,
  onClearJD,
  onClearResume,
}: RightPanelProps) {
  return (
    <div className="lg:sticky lg:top-24 space-y-6">
      {/* Quick Uploads */}
      <div className="glass-card p-5">
        <h3 className="text-lg font-semibold mb-4 gradient-text">Quick Uploads</h3>
        <div className="space-y-4">
          <FileUploadZone
            label="Upload Job Description"
            onFileUpload={onJDUpload}
            uploadedText={jdText ? 'JD uploaded' : ''}
            onClear={onClearJD}
          />
          <FileUploadZone
            label="Upload Resume"
            onFileUpload={onResumeUpload}
            uploadedText={resumeText ? 'Resume uploaded' : ''}
            onClear={onClearResume}
          />
        </div>
      </div>

      {/* Company Template */}
      {selectedCompany && (
        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
            <TbTemplate size={20} />
            Template Guide
          </h3>
          <div className="space-y-3">
            <p className="text-sm text-gray-300">
              <span className="text-purple-400 font-medium">{selectedCompany.name}</span> prefers:
            </p>
            <p className="text-sm text-gray-400">{selectedCompany.format}</p>
            <div className="pt-2">
              <p className="text-xs font-medium text-gray-500 mb-2">Key sections:</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedCompany.preferredSections.map((section) => (
                  <span key={section} className="keyword-tag text-xs">
                    {section}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Stats */}
      <div className="glass-card p-5">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
          <TbChartBar size={20} />
          Live Stats
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-dark-primary/60 text-center">
            <p className="text-lg font-bold text-purple-400">{selectedCompany ? selectedCompany.keywords.length : 0}</p>
            <p className="text-xs text-gray-500">Keywords</p>
          </div>
          <div className="p-3 rounded-lg bg-dark-primary/60 text-center">
            <p className="text-lg font-bold text-cyan-400">{selectedCompany?.preferredSections.length || 0}</p>
            <p className="text-xs text-gray-500">Sections</p>
          </div>
          <div className="p-3 rounded-lg bg-dark-primary/60 text-center">
            <p className="text-lg font-bold text-pink-400">{jdText ? (jdText.length > 0 ? 'Ready' : '-') : '-'}</p>
            <p className="text-xs text-gray-500">JD Status</p>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="glass-card p-5">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-cyan-400">
          <TbBulb size={20} />
          Pro Tips
        </h3>
        <ul className="space-y-2 text-sm text-gray-400">
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">•</span>
            Use exact keywords from the job description
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">•</span>
            Keep formatting simple - no tables or images
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">•</span>
            Quantify achievements with numbers
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">•</span>
            1 page for freshers, 2 pages max for experienced
          </li>
        </ul>
      </div>
    </div>
  );
}