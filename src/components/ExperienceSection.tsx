import React from 'react';
import { RegionalProfile } from '../types';

interface ExperienceSectionProps {
  profile: RegionalProfile;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ profile }) => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Work Experience */}
        <div>
          <div className="max-w-2xl space-y-2.5 mb-12">
            <p className="text-xs font-mono font-medium text-[#1D4ED8]">
              03. Experience &amp; Projects
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827]">
              Enterprise delivery track record
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Four-plus years owning production Power Platform applications, cloud data pipelines, and governance across consulting, healthcare analytics, and higher education.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {profile.experience.map((item) => (
              <div
                key={item.id}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
              >
                {/* Left Column: Company, Period, Employment Type */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="font-mono tabular-nums text-xs font-medium text-[#6B7280]">
                    {item.period}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827]">
                    {item.company}
                  </h3>
                  <div className="text-sm font-medium text-[#1D4ED8]">
                    {item.role}
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    {[item.location, item.employmentType].filter(Boolean).join(' · ')}
                  </div>
                </div>

                {/* Right Column: Summary, Achievements, Stack */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#111827] leading-relaxed list-disc pl-4 marker:text-slate-400">
                    {item.achievements.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="pt-2 text-xs font-mono text-[#6B7280]">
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
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
              Selected Technical Projects
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280]">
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
                className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7280]">
                    <span className="tabular-nums">{project.period}</span>
                    <span className="text-[#1D4ED8] font-medium">{project.metric}</span>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-bold text-[#111827] leading-snug">
                      {project.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4B5563] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {project.overview}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#111827] leading-relaxed list-disc pl-4 marker:text-slate-400">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs font-mono text-[#6B7280]">
                  {project.stack.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="pt-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827] mb-6">
            Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.education.map((edu) => (
              <div
                key={edu.degree}
                className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-6 space-y-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#111827]">
                    {edu.degree}
                  </h4>
                  <span className="font-mono tabular-nums text-xs text-[#6B7280]">
                    {edu.period}
                  </span>
                </div>
                <div className="text-sm font-medium text-[#1D4ED8]">
                  {[edu.institution, edu.location].filter(Boolean).join(' · ')}
                </div>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  {edu.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
