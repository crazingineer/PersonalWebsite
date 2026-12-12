import React, { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { RegionalProfile, RegionCode } from '../types';
import { buildRegionShareUrl } from '../utils/regionDetection';

interface FooterProps {
  profile: RegionalProfile;
  region: RegionCode;
  onChangeRegion: (nextRegion: RegionCode) => void;
  onOpenResumeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  profile,
  region,
  onChangeRegion,
  onOpenResumeModal,
}) => {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyDirectLink = async () => {
    try {
      await navigator.clipboard.writeText(buildRegionShareUrl(region));
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#0B0F19] py-10 text-xs text-[#6B7280] dark:text-slate-400 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-display text-sm font-bold text-[#111827] dark:text-slate-50">
              Shubham Yadav
            </div>
            <p>
              Power Platform Solution Architect (PL-600) · {profile.footerLocation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-medium text-[#4B5563] dark:text-slate-400">
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="hover:text-[#111827] dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              Resume PDF
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111827] dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-[#111827] dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              Email
            </a>
            <a
              href="#overview"
              className="hover:text-[#111827] dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              Back to top
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Shubham Yadav. All rights reserved.</p>

          {/* Discreet Regional Edition Switcher + Direct Share Link */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#6B7280] dark:text-slate-400">Edition:</span>
            <div
              role="group"
              aria-label="Regional edition selector"
              className="inline-flex items-center p-0.5 bg-slate-200/70 dark:bg-[#161E2E] rounded-md"
            >
              <button
                type="button"
                onClick={() => onChangeRegion('CA')}
                aria-pressed={region === 'CA'}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  region === 'CA'
                    ? 'bg-white dark:bg-[#0B0F19] text-[#111827] dark:text-slate-50 shadow-sm'
                    : 'text-[#4B5563] dark:text-slate-400 hover:text-[#111827] dark:hover:text-slate-100'
                }`}
              >
                Canada
              </button>
              <button
                type="button"
                onClick={() => onChangeRegion('IN')}
                aria-pressed={region === 'IN'}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  region === 'IN'
                    ? 'bg-white dark:bg-[#0B0F19] text-[#111827] dark:text-slate-50 shadow-sm'
                    : 'text-[#4B5563] dark:text-slate-400 hover:text-[#111827] dark:hover:text-slate-100'
                }`}
              >
                India
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyDirectLink}
              className="inline-flex items-center gap-1 text-xs text-[#4B5563] dark:text-slate-400 hover:text-[#111827] dark:hover:text-slate-100 transition-colors whitespace-nowrap"
              aria-label={`Copy direct URL for ${profile.regionName} edition`}
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy direct link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
