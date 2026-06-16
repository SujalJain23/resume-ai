'use client';

import { useState } from 'react';
import { TbFileText, TbUpload } from 'react-icons/tb';
import FileUploadZone from './FileUploadZone';

interface InputSectionProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
  accentColor?: string;
}

export default function InputSection({
  label,
  placeholder,
  value,
  onChange,
  icon,
}: InputSectionProps) {
  const [activeTab, setActiveTab] = useState<'text' | 'upload'>('text');
  const [uploadedText, setUploadedText] = useState<string>('');

  const handleUpload = (text: string) => {
    setUploadedText(text);
    onChange(text);
    setActiveTab('text');
  };

  const handleClear = () => {
    setUploadedText('');
    onChange('');
  };

  return (
    <div className="glass-card p-5 mb-6">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
          {icon}
          {label}
        </label>
        
        <div className="flex items-center gap-1 bg-dark-primary/60 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('text')}
            className={`px-3 py-1.5 text-xs rounded-md transition-all flex items-center gap-1 ${
              activeTab === 'text'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <TbFileText size={14} />
            Paste Text
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-3 py-1.5 text-xs rounded-md transition-all flex items-center gap-1 ${
              activeTab === 'upload'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <TbUpload size={14} />
            Upload File
          </button>
        </div>
      </div>

      {activeTab === 'text' ? (
        <>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={8}
            className="w-full input-dark p-4 resize-none"
          />
          <p className="text-right text-xs text-gray-500 mt-2">
            {value.length} characters
          </p>
        </>
      ) : (
        <FileUploadZone
          label={`Upload ${label}`}
          onFileUpload={handleUpload}
          uploadedText={uploadedText}
          onClear={handleClear}
        />
      )}
    </div>
  );
}