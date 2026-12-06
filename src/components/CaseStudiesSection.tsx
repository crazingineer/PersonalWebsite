import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/regionalData';
import { CaseStudy } from '../types';

interface CaseStudiesSectionProps {
  onSelectArchitectureFlow: (flowId: string) => void;
}

const DOMAIN_FILTERS: { id: 'All' | CaseStudy['domain']; label: string }[] = [
  { id: 'All', label: 'All Work' },
  { id: 'Healthcare', label: 'Healthcare' },
  { id: 'Cloud & Data', label: 'Cloud & Data' },
  { id: 'Higher Ed', label: 'Higher Ed' },
  { id: 'Enterprise Migration', label: 'Migration & RPA' },
];

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectArchitectureFlow,
}) => {
  const [activeDomain, setActiveDomain] = useState<'All' | CaseStudy['domain']>('All');
  const [expandedAdrIds, setExpandedAdrIds] = useState<Record<string, boolean>>({
    'vital-signs-clinical-platform': true,
  });

  const filteredStudies =
    activeDomain === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.domain === activeDomain);

  const toggleAdr = (id: string) => {
    setExpandedAdrIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="case-studies"
      className="py-16 sm:py-24 border-b border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2.5">
            <p className="text-xs font-mono font-medium text-[#1D4ED8]">
              01. Production Case Studies
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827]">
              Systems built under real enterprise constraints
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Sanitized, NDA-safe accounts of production systems shipped across clinical research, financial compliance, banking, and higher education — including the architectural trade-offs made along the way.
            </p>
          </div>

          {/* Interactive Filter Tabs (strictly single-line) */}
          <div
            role="tablist"
            aria-label="Filter case studies by domain"
            className="inline-flex flex-nowrap items-center gap-1 p-1 bg-[#F4F5F7] rounded-lg max-w-full overflow-x-auto shrink-0 self-start lg:self-end"
          >
            {DOMAIN_FILTERS.map((filter) => {
              const isActive = activeDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDomain(filter.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Studies Editorial List */}
        <div className="space-y-8">
          {filteredStudies.map((study) => {
            const isAdrOpen = Boolean(expandedAdrIds[study.id]);
            return (
              <article
                key={study.id}
                className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-6 sm:p-8 transition-colors hover:border-slate-300"
              >
                {/* Unboxed Metadata Line */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B7280] mb-3">
                  <span className="font-medium text-[#1D4ED8]">{study.domainLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#111827]">{study.organization}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{study.period}</span>
                </div>

                {/* Title & Summary */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-6 border-b border-slate-200">
                  <div className="lg:col-span-8 space-y-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
                      {study.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                      {study.summary}
                    </p>
                  </div>

                  {/* Verified Outcomes (Clean unboxed tabular strip) */}
                  <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3 lg:border-l lg:border-slate-200 lg:pl-6">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#111827]">
                          {metric.value}
                        </div>
                        <div className="text-xs text-[#6B7280] leading-snug">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Problem & Implementation */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 py-6">
                  <div className="lg:col-span-4 space-y-2">
                    <h4 className="text-xs font-mono font-medium text-[#6B7280]">
                      Business Constraint
                    </h4>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {study.problem}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-2">
                    <h4 className="text-xs font-mono font-medium text-[#6B7280]">
                      What Was Engineered
                    </h4>
                    <ul className="space-y-2.5 text-sm text-[#111827] leading-relaxed list-disc pl-4 marker:text-slate-400">
                      {study.solution.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Expandable Architectural Decision Record (Trade-offs) */}
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleAdr(study.id)}
                      aria-expanded={isAdrOpen}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <span>Architectural Decision &amp; Trade-off</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          isAdrOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="flex flex-wrap items-center gap-4">
                      {study.architectureFlowId && (
                        <button
                          type="button"
                          onClick={() => onSelectArchitectureFlow(study.architectureFlowId!)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap"
                        >
                          <span>Inspect pipeline flow</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {isAdrOpen && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 pb-1 text-sm">
                      <div className="space-y-1">
                        <div className="text-xs font-mono font-medium text-[#6B7280]">
                          Decision
                        </div>
                        <p className="text-[#111827] leading-relaxed">{study.adr.decision}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-mono font-medium text-[#6B7280]">
                          Alternative Considered
                        </div>
                        <p className="text-[#4B5563] leading-relaxed">
                          {study.adr.alternativesConsidered}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-mono font-medium text-[#6B7280]">
                          Explicit Trade-off
                        </div>
                        <p className="text-[#4B5563] leading-relaxed">{study.adr.tradeoff}</p>
                      </div>
                    </div>
                  )}

                  {/* Clean Unboxed Stack Metadata */}
                  <div className="pt-3 border-t border-slate-200/70 text-xs text-[#6B7280] font-mono">
                    {study.stack.join(' · ')}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
