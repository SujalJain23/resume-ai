'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { TbUpload, TbFile, TbX } from 'react-icons/tb';

interface FileUploadZoneProps {
  label: string;
  sublabel?: string;
  onFileUpload: (text: string) => void;
  uploadedText?: string;
  onClear?: () => void;
  accept?: string;
}

export default function FileUploadZone({
  label,
  sublabel,
  onFileUpload,
  uploadedText,
  onClear,
  accept,
}: FileUploadZoneProps) {
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;
      const file = acceptedFiles[0];

      try {
        const { extractTextFromFile } = await import('@/lib/utils');
        const text = await extractTextFromFile(file);
        onFileUpload(text);
      } catch (error) {
        alert('Failed to extract text. Please paste manually.');
      }
    },
    [onFileUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept ? { [accept]: [] } : undefined,
    multiple: false,
  });

  return (
    <div className="w-full">
      <p className="text-sm font-medium text-gray-300 mb-2">{label}</p>
      
      {!uploadedText ? (
        <div
          {...getRootProps()}
          className={`upload-zone p-6 text-center transition-all ${
            isDragActive ? 'drag-active border-cyan-400 bg-cyan-500/5' : ''
          }`}
        >
          <input {...getInputProps()} />
          <TbUpload size={32} className="mx-auto text-purple-400 mb-3" />
          <p className="text-sm text-gray-300">
            {isDragActive ? 'Drop file here...' : 'Drag & drop file or click to browse'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {sublabel || 'PDF, DOCX, TXT (max 5MB)'}
          </p>
        </div>
      ) : (
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <TbFile size={22} className="text-green-400 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm text-green-400 font-medium truncate">File uploaded</p>
              <p className="text-xs text-gray-400 truncate">
                {uploadedText.slice(0, 60)}...
              </p>
            </div>
          </div>
          <button
            onClick={onClear}
            className="p-1 hover:bg-red-500/20 rounded transition-colors flex-shrink-0"
          >
            <TbX size={18} className="text-gray-400 hover:text-red-400" />
          </button>
        </div>
      )}
    </div>
  );
}