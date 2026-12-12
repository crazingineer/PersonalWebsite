import React, { useState } from 'react';
import { Copy, Check, Download, Mail, Phone, ExternalLink } from 'lucide-react';
import { RegionalProfile } from '../types';

interface ContactSectionProps {
  profile: RegionalProfile;
  onOpenResumeModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  onOpenResumeModal,
}) => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white dark:bg-[#0E1422] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAFAFA] dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Clear Recruiter Call to Action */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                05. Contact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827] dark:text-slate-50 max-w-xl">
                {profile.contactHeadline}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] dark:text-slate-300 leading-relaxed max-w-xl">
                {profile.contactSummary}
              </p>

              <div className="pt-2 space-y-1 text-xs sm:text-sm text-[#6B7280] dark:text-slate-400">
                <p className="font-medium text-[#111827] dark:text-slate-100">{profile.availabilityNote}</p>
                <p>{profile.workArrangement}</p>
                <p>{profile.hiringContextNote}</p>
              </div>
            </div>

            {/* Right: Direct Contact Details & Resume Action */}
            <div className="lg:col-span-5 bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
              <div className="space-y-3.5 text-sm">
                <div className="space-y-1">
                  <div className="text-xs text-[#6B7280] dark:text-slate-400">Email</div>
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-mono text-xs sm:text-sm font-medium text-[#111827] dark:text-slate-100 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] truncate transition-colors"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#111827] dark:text-slate-100 transition-colors shrink-0 whitespace-nowrap"
                      aria-label="Copy email address"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#4B5563] dark:text-slate-400" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-xs text-[#6B7280] dark:text-slate-400">Phone</div>
                  <a
                    href={profile.phoneHref}
                    className="inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-[#111827] dark:text-slate-100 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#4B5563] dark:text-slate-400" aria-hidden="true" />
                    <span>{profile.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-xs text-[#6B7280] dark:text-slate-400">Location</div>
                  <div className="text-sm font-medium text-[#111827] dark:text-slate-100">
                    {profile.locationLabel}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{profile.resumeButtonLabel} (PDF)</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${profile.email}?subject=Role%20Inquiry%20%E2%80%94%20Power%20Platform%20%26%20AI`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] dark:text-slate-100 bg-[#FAFAFA] dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#4B5563] dark:text-slate-400" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] dark:text-slate-100 bg-[#FAFAFA] dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#4B5563] dark:text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
