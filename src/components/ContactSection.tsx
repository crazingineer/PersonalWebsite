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
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Clear Recruiter Call to Action */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono font-medium text-[#1D4ED8]">
                05. Contact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827] max-w-xl">
                {profile.contactHeadline}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-xl">
                {profile.contactSummary}
              </p>

              <div className="pt-2 space-y-1 text-xs sm:text-sm text-[#6B7280]">
                <p className="font-medium text-[#111827]">{profile.availabilityNote}</p>
                <p>{profile.workArrangement}</p>
                <p>{profile.hiringContextNote}</p>
              </div>
            </div>

            {/* Right: Direct Contact Details & Resume Action */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="space-y-3.5 text-sm">
                <div className="space-y-1">
                  <div className="text-xs text-[#6B7280]">Email</div>
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-mono text-xs sm:text-sm font-medium text-[#111827] hover:text-[#1D4ED8] truncate transition-colors"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-100 text-[#111827] transition-colors shrink-0 whitespace-nowrap"
                      aria-label="Copy email address"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1">
                  <div className="text-xs text-[#6B7280]">Phone</div>
                  <a
                    href={profile.phoneHref}
                    className="inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-[#111827] hover:text-[#1D4ED8] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                    <span>{profile.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1">
                  <div className="text-xs text-[#6B7280]">Location</div>
                  <div className="text-sm font-medium text-[#111827]">
                    {profile.locationLabel}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{profile.resumeButtonLabel} (PDF)</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${profile.email}?subject=Role%20Inquiry%20%E2%80%94%20Power%20Platform%20%26%20AI`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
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
