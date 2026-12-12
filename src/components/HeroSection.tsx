import React, { useState } from 'react';
import { ArrowDownRight, Download, Mail, Phone, ExternalLink } from 'lucide-react';
import { RegionalProfile } from '../types';

interface HeroSectionProps {
  profile: RegionalProfile;
  onOpenResumeModal: () => void;
  onExploreCases: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onOpenResumeModal,
  onExploreCases,
}) => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="overview"
      className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#0B0F19] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column split balanced with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Clear Executive Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#4B5563] dark:text-slate-400">
                {profile.heroKicker}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] leading-[1.12] text-[#111827] dark:text-slate-50 max-w-2xl">
                {profile.heroHeadline}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.68] text-[#4B5563] dark:text-slate-300 max-w-2xl">
                {profile.heroSummary}
              </p>
            </div>

            <div className="space-y-4 pt-1">
              {/* Primary Action Hierarchy: 1 Primary CTA + 1 Secondary */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{profile.resumeButtonLabel} (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={onExploreCases}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111827] dark:text-slate-100 bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Case Studies</span>
                  <ArrowDownRight className="w-4 h-4 text-[#4B5563] dark:text-slate-400" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#6B7280] dark:text-slate-400 leading-relaxed">
                {profile.heroSecondaryNote}
              </p>
            </div>
          </div>

          {/* Right Column: Region-Tailored Visual & Recruiter Brief */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                {profile.showPortrait ? (
                  /* India Edition: Executive Avatar Header (photo if provided, crisp monogram otherwise) */
                  <div className="flex items-center gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F4F5F7] dark:bg-[#161E2E] border border-slate-200 dark:border-slate-700 shrink-0">
                      {profile.portraitSrc && !portraitFailed ? (
                        <img
                          src={profile.portraitSrc}
                          alt="Shubham Yadav — Power Platform Solution Architect"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitFailed(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold tracking-tight text-[#111827] dark:text-slate-100 bg-[#F4F5F7] dark:bg-[#161E2E]">
                          SY
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="font-display text-base font-bold text-[#111827] dark:text-slate-50 leading-tight">
                        Shubham Yadav
                      </div>
                      <div className="text-xs font-medium text-[#4B5563] dark:text-slate-400">
                        PL-600 Solution Architect · Azure AI
                      </div>
                      <div className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                        {profile.locationLabel}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Canada Edition: Anti-bias, Photo-Free Executive Profile Header */
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-display text-sm font-semibold text-[#111827] dark:text-slate-50">
                      Executive Profile
                    </span>
                    <span className="font-mono text-xs text-[#6B7280] dark:text-slate-400">
                      {profile.locationLabel}
                    </span>
                  </div>
                )}

                <dl className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {profile.recruiterHighlights.map((item) => (
                    <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs text-[#6B7280] dark:text-slate-400 mb-1">{item.label}</dt>
                      <dd className="text-sm font-medium text-[#111827] dark:text-slate-100 leading-snug">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5 text-sm">
                <a
                  href={profile.phoneHref}
                  className="flex items-center justify-between text-[#111827] dark:text-slate-100 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-[#4B5563] dark:text-slate-400">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums text-xs sm:text-sm text-[#111827] dark:text-slate-100">
                      {profile.phoneDisplay}
                    </span>
                  </span>
                  <span className="text-xs text-[#6B7280] dark:text-slate-400">Direct</span>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-between text-[#111827] dark:text-slate-100 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Mail className="w-4 h-4 text-[#4B5563] dark:text-slate-400 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs sm:text-sm truncate">
                      {profile.email}
                    </span>
                  </span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] pt-1"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Row Below Hero Split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {profile.impactMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-[#111827] dark:text-slate-50">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#111827] dark:text-slate-100">
                {metric.label}
              </div>
              <p className="text-xs text-[#6B7280] dark:text-slate-400 leading-relaxed">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
