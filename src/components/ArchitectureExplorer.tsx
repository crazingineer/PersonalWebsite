import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ShieldAlert,
  GitBranch,
  Code2,
} from 'lucide-react';
import { ARCHITECTURE_FLOWS } from '../data/architectureFlows';
import { ArchitectureStep } from '../types';
import { findClosestChapterIndex } from '../utils/chapterScroll';
import { ArchitectureBlueprintSvg } from './ArchitectureBlueprintSvg';

interface ArchitectureExplorerProps {
  selectedFlowId: string;
  onFlowChange: (flowId: string) => void;
  isDark: boolean;
}

export const ArchitectureExplorer: React.FC<ArchitectureExplorerProps> = ({
  selectedFlowId,
  onFlowChange,
  isDark,
}) => {
  const selectedFlow =
    ARCHITECTURE_FLOWS.find((flow) => flow.id === selectedFlowId) ?? ARCHITECTURE_FLOWS[0];

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expandedCodeIds, setExpandedCodeIds] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const activeStepRef = useRef(0);
  const programmaticScrollUntilRef = useRef<number>(0);

  activeStepRef.current = activeStepIndex;

  // Respect user's OS reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // Reset active step and closed code drawers when switching blueprint
  useEffect(() => {
    setActiveStepIndex(0);
    setIsPlaying(false);
    setExpandedCodeIds({});
  }, [selectedFlow.id]);

  const scrollChapterIntoViewOnDesktop = useCallback(
    (index: number) => {
      if (typeof window === 'undefined') return;
      if (!window.matchMedia('(min-width: 1024px)').matches) return;
      const target = chapterRefs.current[index];
      if (!target) return;
      programmaticScrollUntilRef.current = Date.now() + 1000;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    },
    [prefersReducedMotion],
  );

  // Auto-play story mode: advances chapters AND smoothly scrolls them into view
  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      const current = activeStepRef.current;
      if (current >= selectedFlow.steps.length - 1) {
        setIsPlaying(false);
        return;
      }
      const next = current + 1;
      activeStepRef.current = next;
      setActiveStepIndex(next);
      scrollChapterIntoViewOnDesktop(next);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [isPlaying, selectedFlow.steps.length, scrollChapterIntoViewOnDesktop]);

  // Desktop scrollytelling: deterministic rAF scroll-sync over ALL 5 chapter rects simultaneously
  // (eliminates partial IntersectionObserver upward-scroll glitches such as 3 -> 1 -> 2)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      if (isPlaying || Date.now() < programmaticScrollUntilRef.current) return;
      if (!window.matchMedia('(min-width: 1024px)').matches) return;

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;
      const sectionRect = sectionEl.getBoundingClientRect();
      if (sectionRect.bottom < 80 || sectionRect.top > window.innerHeight - 80) return;

      const rects = chapterRefs.current
        .slice(0, selectedFlow.steps.length)
        .map((el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom };
        });

      if (rects.some((r) => r === null)) return;

      const focusY = window.innerHeight * 0.44;
      const nextIndex = findClosestChapterIndex(
        rects as { top: number; bottom: number }[],
        focusY,
        activeStepRef.current,
      );

      if (nextIndex !== activeStepRef.current) {
        activeStepRef.current = nextIndex;
        setActiveStepIndex(nextIndex);
      }
    };

    const scheduleSync = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncFromScroll);
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [selectedFlow.id, selectedFlow.steps.length, isPlaying]);

  const handleSelectStepFromBlueprint = useCallback(
    (index: number) => {
      setIsPlaying(false);
      activeStepRef.current = index;
      setActiveStepIndex(index);
      scrollChapterIntoViewOnDesktop(index);
    },
    [scrollChapterIntoViewOnDesktop],
  );

  const handleSelectStepFromChapter = useCallback((index: number) => {
    setIsPlaying(false);
    programmaticScrollUntilRef.current = Date.now() + 700;
    activeStepRef.current = index;
    setActiveStepIndex(index);
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    const startIndex = activeStepRef.current >= selectedFlow.steps.length - 1 ? 0 : activeStepRef.current;
    activeStepRef.current = startIndex;
    setActiveStepIndex(startIndex);
    scrollChapterIntoViewOnDesktop(startIndex);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    activeStepRef.current = 0;
    setActiveStepIndex(0);
    scrollChapterIntoViewOnDesktop(0);
  };

  const toggleCodeDrawer = (stepId: string) => {
    setExpandedCodeIds((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const renderChapterBody = (step: ArchitectureStep, idx: number, isActive: boolean) => {
    const isCodeOpen = Boolean(expandedCodeIds[step.id]);

    return (
      <div className="space-y-4">
        {/* Unboxed metadata header */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#6B7280] dark:text-slate-400">
          <span
            className={`font-semibold ${
              isActive
                ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                : 'text-[#111827] dark:text-slate-200'
            }`}
          >
            Chapter 0{idx + 1}
          </span>
          <span aria-hidden="true">·</span>
          <span>{step.layer}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#4B5563] dark:text-slate-300">{step.component}</span>
        </div>

        {/* Plain-English headline & narrative */}
        <div className="space-y-2">
          <h4 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111827] dark:text-slate-50">
            {step.storyTitle}
          </h4>
          <p className="text-sm sm:text-[15px] text-[#4B5563] dark:text-slate-300 leading-relaxed">
            {step.narrative}
          </p>
        </div>

        {/* Safeguard or Branch inline callout (text + icon, never hue-only) */}
        {(step.safeguardLabel || step.branchNote) && (
          <div
            className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs leading-relaxed ${
              step.safeguardLabel
                ? 'bg-[#FFFBEB] dark:bg-amber-950/35 border-[#FDE68A] dark:border-amber-700/60 text-[#92400E] dark:text-amber-200'
                : 'bg-[#EFF6FF]/70 dark:bg-blue-950/40 border-[#BFDBFE] dark:border-blue-800/70 text-[#1E40AF] dark:text-blue-200'
            }`}
          >
            {step.safeguardLabel ? (
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309] dark:text-amber-400" aria-hidden="true" />
            ) : (
              <GitBranch className="w-4 h-4 shrink-0 mt-0.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
            )}
            <span className="font-medium">{step.safeguardLabel ?? step.branchNote}</span>
          </div>
        )}

        {/* Business Impact & Output strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-xs">
          <div className="space-y-1">
            <div className="font-mono font-medium text-[#6B7280] dark:text-slate-400">Why it matters</div>
            <p className="text-[#111827] dark:text-slate-200 leading-relaxed">{step.businessImpact}</p>
          </div>
          <div className="space-y-1">
            <div className="font-mono font-medium text-[#6B7280] dark:text-slate-400">Stage output</div>
            <p className="text-[#111827] dark:text-slate-100 leading-relaxed font-medium">{step.output}</p>
          </div>
        </div>

        {/* Optional expandable technical pattern drawer (closed by default) */}
        {step.technicalArtifact && (
          <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/80">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleCodeDrawer(step.id);
              }}
              aria-expanded={isCodeOpen}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] transition-colors py-1"
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isCodeOpen
                  ? 'Hide technical pattern'
                  : `View technical pattern${step.technicalArtifactLabel ? ` · ${step.technicalArtifactLabel}` : ''}`}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  isCodeOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isCodeOpen && (
              <div className="mt-2.5 rounded-lg bg-[#0F172A] dark:bg-[#070B14] text-slate-100 p-4 overflow-x-auto border border-slate-800">
                {step.technicalArtifactLabel && (
                  <div className="text-[11px] font-mono text-slate-400 mb-2">
                    {step.technicalArtifactLabel} (sanitized)
                  </div>
                )}
                <pre className="text-xs font-mono leading-relaxed whitespace-pre">
                  <code>{step.technicalArtifact}</code>
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const mobileActiveStep = selectedFlow.steps[activeStepIndex] ?? selectedFlow.steps[0];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#0B0F19] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5 mb-8">
          <p className="text-xs font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            02. System Architecture
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827] dark:text-slate-50">
            Follow live data paths through production safeguards
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] dark:text-slate-300 leading-relaxed">
            Scroll through plain-English story chapters alongside the interactive blueprint, click any node in the diagram to jump straight there, or expand a chapter&apos;s technical pattern to inspect sanitized SQL and Power Automate logic.
          </p>
        </div>

        {/* Single-line Pipeline Selector + Playback Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200 dark:border-slate-800">
          <div
            role="tablist"
            aria-label="Select production architecture blueprint"
            className="inline-flex flex-nowrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#161E2E] rounded-lg max-w-full overflow-x-auto shrink-0 self-start"
          >
            {ARCHITECTURE_FLOWS.map((flow) => {
              const isSelected = flow.id === selectedFlow.id;
              return (
                <button
                  key={flow.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFlowChange(flow.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-white dark:bg-[#0B0F19] text-[#111827] dark:text-slate-50 shadow-sm'
                      : 'text-[#4B5563] dark:text-slate-400 hover:text-[#111827] dark:hover:text-slate-100'
                  }`}
                >
                  {flow.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#111827] dark:bg-[#2563EB] hover:bg-[#1D4ED8] dark:hover:bg-[#1D4ED8] text-white transition-colors whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause Story</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Auto-Play Story</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] hover:border-slate-400 dark:hover:border-slate-600 text-[#111827] dark:text-slate-100 transition-colors whitespace-nowrap"
              aria-label="Reset blueprint to chapter 1"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Selected Flow Context Strip */}
        <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-3 mb-8">
          <div className="space-y-1 max-w-3xl">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827] dark:text-slate-50">
              {selectedFlow.title}
            </h3>
            <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
              {selectedFlow.context}
            </p>
          </div>
          <p className="text-xs font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA] shrink-0">
            {selectedFlow.outcome}
          </p>
        </div>

        {/* DESKTOP SPLIT SCROLLYTELLING (>= 1024px) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
          {/* Left Column: Scrollable Plain-English Story Chapters */}
          <div className="lg:col-span-6 space-y-5">
            {selectedFlow.steps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <article
                  key={step.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-index={idx}
                  onClick={() => handleSelectStepFromChapter(idx)}
                  className={`rounded-xl border p-6 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#1D4ED8] dark:border-[#3B82F6] bg-white dark:bg-[#131B2E] shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-[#111827]/75 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-[#111827]'
                  }`}
                >
                  {renderChapterBody(step, idx, isActive)}
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Animated Blueprint Stage (Click any node to jump directly) */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 space-y-3">
            <ArchitectureBlueprintSvg
              flow={selectedFlow}
              activeStepIndex={activeStepIndex}
              onSelectStep={handleSelectStepFromBlueprint}
              prefersReducedMotion={prefersReducedMotion}
              isDark={isDark}
            />

            {/* Hard Architectural Safeguard Note */}
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#B45309] dark:text-amber-400">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{selectedFlow.constraintTitle}</span>
              </div>
              <p className="text-xs text-[#4B5563] dark:text-slate-300 leading-relaxed">
                {selectedFlow.constraintDetail}
              </p>
            </div>
          </div>
        </div>

        {/* MOBILE INLINE STORYTELLING (< 1024px — strictly non-sticky to respect 15% mobile sticky cap) */}
        <div className="lg:hidden space-y-5">
          <ArchitectureBlueprintSvg
            flow={selectedFlow}
            activeStepIndex={activeStepIndex}
            onSelectStep={(idx) => {
              setIsPlaying(false);
              activeStepRef.current = idx;
              setActiveStepIndex(idx);
            }}
            prefersReducedMotion={prefersReducedMotion}
            isDark={isDark}
          />

          {/* Synchronized Active Chapter Card */}
          <article className="bg-white dark:bg-[#131B2E] border border-[#1D4ED8] dark:border-[#3B82F6] rounded-xl p-5 shadow-sm">
            {renderChapterBody(mobileActiveStep, activeStepIndex, true)}
          </article>

          {/* Safeguard Summary */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#B45309] dark:text-amber-400">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{selectedFlow.constraintTitle}</span>
            </div>
            <p className="text-xs text-[#4B5563] dark:text-slate-300 leading-relaxed">
              {selectedFlow.constraintDetail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
