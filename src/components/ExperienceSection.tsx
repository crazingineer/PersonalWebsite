import React from 'react';
import { RegionalProfile } from '../types';
import {
  CompanyLogo,
  InstitutionBanner,
  InstitutionCrest,
} from './BrandMarks';

interface ExperienceSectionProps {
  profile: RegionalProfile;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ profile }) => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1422] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Work Experience */}
        <div>
          <div className="max-w-2xl space-y-2.5 mb-12">
            <p className="text-xs font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              03. Experience &amp; Projects
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827] dark:text-slate-50">
              Enterprise delivery track record
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] dark:text-slate-300 leading-relaxed">
              Four-plus years owning production Power Platform applications, cloud data pipelines, and governance across consulting, healthcare analytics, and higher education.
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
            {profile.experience.map((item) => (
              <div
                key={item.id}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
              >
                {/* Left Column: Official Company Logo, Period, Company Name, Role */}
                <div className="lg:col-span-4 space-y-3">
                  <CompanyLogo
                    brandKey={item.brandKey}
                    companyName={item.company}
                    size="md"
                  />
                  <div className="space-y-1.5">
                    <div className="font-mono tabular-nums text-xs font-medium text-[#6B7280] dark:text-slate-400">
                      {item.period}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827] dark:text-slate-50 leading-snug">
                      {item.company}
                    </h3>
                    <div className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                      {item.role}
                    </div>
                    <div className="text-xs text-[#6B7280] dark:text-slate-400">
                      {[item.location, item.employmentType].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Right Column: Summary, Achievements, Stack */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm sm:text-[15px] text-[#4B5563] dark:text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#111827] dark:text-slate-200 leading-relaxed list-disc pl-4 marker:text-slate-400 dark:marker:text-slate-600">
                    {item.achievements.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="pt-2 text-xs font-mono text-[#6B7280] dark:text-slate-400">
                    {item.stack.join(' · ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Technical Projects */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827] dark:text-slate-50">
              Selected Technical Projects
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] dark:text-slate-400">
              Applied AI, data engineering, and content migration
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              profile.projects.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {profile.projects.map((project) => (
              <article
                key={project.id}
                className="bg-[#FAFAFA] dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7280] dark:text-slate-400">
                    <span className="tabular-nums">{project.period}</span>
                    <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
                      {project.metric}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-bold text-[#111827] dark:text-slate-50 leading-snug">
                      {project.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-300 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
                    {project.overview}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#111827] dark:text-slate-200 leading-relaxed list-disc pl-4 marker:text-slate-400 dark:marker:text-slate-600">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-[#6B7280] dark:text-slate-400">
                  {project.stack.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="pt-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827] dark:text-slate-50 mb-6">
            Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.education.map((edu) => (
              <article
                key={edu.degree}
                className="bg-[#FAFAFA] dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
              >
                <InstitutionBanner
                  institutionKey={edu.institutionKey}
                  institutionName={edu.institution}
                  alt={edu.campusImageAlt}
                />

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3.5">
                      <InstitutionCrest
                        institutionKey={edu.institutionKey}
                        institutionName={edu.institution}
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-base sm:text-lg font-bold text-[#111827] dark:text-slate-50 leading-snug">
                            {edu.degree}
                          </h4>
                          <span className="font-mono tabular-nums text-xs text-[#6B7280] dark:text-slate-400 shrink-0">
                            {edu.period}
                          </span>
                        </div>
                        <div className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                          {[edu.institution, edu.location].filter(Boolean).join(' · ')}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed pt-1">
                      {edu.focus}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
