import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { SHARED_CERTIFICATIONS, SHARED_SKILL_GROUPS } from '../data/regionalData';
import { Certification, RegionalProfile } from '../types';

interface CredentialsSectionProps {
  profile: RegionalProfile;
}

const CERT_FILTERS: { id: 'All' | Certification['category']; label: string }[] = [
  { id: 'All', label: 'All (8)' },
  { id: 'Architect', label: 'Architect' },
  { id: 'Developer', label: 'Developer' },
  { id: 'Cloud', label: 'Azure Cloud' },
  { id: 'AI', label: 'AI' },
  { id: 'Fundamentals', label: 'Fundamentals' },
];

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({ profile }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | Certification['category']>('All');

  const filteredCerts =
    activeCategory === 'All'
      ? SHARED_CERTIFICATIONS
      : SHARED_CERTIFICATIONS.filter((cert) => cert.category === activeCategory);

  return (
    <section
      id="credentials"
      className="py-16 sm:py-24 border-b border-slate-200 bg-[#FAFAFA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Microsoft Certifications */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-mono font-medium text-[#1D4ED8]">
                04. Verified Credentials &amp; Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827]">
                Eight active Microsoft certifications
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Spanning Power Platform solution architecture (PL-600), custom development (PL-400), Azure cloud engineering (AZ-204), AI, and security governance.
              </p>
            </div>

            {/* Interactive Category Filter (strictly single-line) */}
            <div
              role="tablist"
              aria-label="Filter certifications by track"
              className="inline-flex flex-nowrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg max-w-full overflow-x-auto shrink-0 self-start lg:self-end"
            >
              {CERT_FILTERS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#111827] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCerts.map((cert) => (
              <div
                key={cert.code}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold text-[#1D4ED8]">{cert.code}</span>
                    <span className="text-[#6B7280]">{cert.category}</span>
                  </div>
                  <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#111827] leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {cert.focus}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-[#6B7280]">
                  Microsoft Certified · Active
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B7280]">
            <span>Official Microsoft Learn credential transcript available on request.</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
            >
              <span>Verify licenses on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Technical Capabilities Directory (Zero Pill Soup) */}
        <div className="pt-2">
          <div className="max-w-2xl space-y-2 mb-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
              Technical Capabilities
            </h3>
            <p className="text-sm text-[#4B5563]">
              Core platforms, cloud services, and languages used in production.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {SHARED_SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
              >
                <div className="lg:col-span-4 space-y-1">
                  <h4 className="font-display text-base font-bold text-[#111827]">
                    {group.category}
                  </h4>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="lg:col-span-8 flex items-center">
                  <p className="text-sm text-[#111827] leading-7">
                    {group.items.map((skill, idx) => (
                      <React.Fragment key={skill}>
                        <span className="font-medium">{skill}</span>
                        {idx < group.items.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-slate-300">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
