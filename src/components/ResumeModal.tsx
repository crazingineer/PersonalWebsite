import React, { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';
import { RegionalProfile } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: RegionalProfile;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl rounded-xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAFA] dark:bg-[#0B0F19]">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-base sm:text-lg font-bold text-[#111827] dark:text-slate-50"
            >
              Shubham Yadav — Official Resume
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-slate-400">
              {profile.locationLabel} · {profile.phoneDisplay}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumePdfPath}
              download={profile.resumeDownloadName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={profile.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume PDF in a new tab"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 text-[#4B5563] dark:text-slate-300 hover:text-[#111827] dark:hover:text-white transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 text-[#4B5563] dark:text-slate-300 hover:text-[#111827] dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-grow flex flex-col p-4 sm:p-5 bg-[#F4F5F7] dark:bg-[#0E1422]">
          <div className="w-full h-[65vh] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-white">
            <iframe
              src={`${profile.resumePdfPath}#toolbar=1`}
              className="w-full h-full border-0"
              title={`Shubham Yadav Resume (${profile.regionName})`}
            />
          </div>

          <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-slate-400">
            <span>ATS-formatted official PDF document</span>
            <a
              href={profile.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] inline-flex items-center gap-1"
            >
              <span>Open PDF directly in browser</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
