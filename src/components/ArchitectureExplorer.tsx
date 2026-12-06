import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { ARCHITECTURE_FLOWS } from '../data/architectureFlows';

interface ArchitectureExplorerProps {
  selectedFlowId: string;
  onFlowChange: (flowId: string) => void;
}

export const ArchitectureExplorer: React.FC<ArchitectureExplorerProps> = ({
  selectedFlowId,
  onFlowChange,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isAutoStepping, setIsAutoStepping] = useState(false);

  const activeFlow =
    ARCHITECTURE_FLOWS.find((flow) => flow.id === selectedFlowId) ||
    ARCHITECTURE_FLOWS[0];

  useEffect(() => {
    setStepIndex(0);
    setIsAutoStepping(false);
  }, [selectedFlowId]);

  useEffect(() => {
    if (!isAutoStepping) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev + 1 < activeFlow.steps.length) {
          return prev + 1;
        }
        setIsAutoStepping(false);
        return prev;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isAutoStepping, activeFlow.steps.length]);

  const currentStep = activeFlow.steps[stepIndex] || activeFlow.steps[0];

  return (
    <section
      id="architecture"
      className="py-16 sm:py-24 border-b border-slate-200 bg-[#FAFAFA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-xs font-mono font-medium text-[#1D4ED8]">
            02. System Architecture Walkthrough
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827]">
            How data, AI, and governance connect end to end
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Interactive breakdown of three production pipelines — detailing extraction queries, retry loops, parallel batching, and persistence safeguards.
          </p>
        </div>

        {/* Main Architecture Surface */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-8">
          {/* Top Controls Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Select architecture pipeline"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F5F7] rounded-lg"
            >
              {ARCHITECTURE_FLOWS.map((flow) => {
                const isSelected = flow.id === activeFlow.id;
                return (
                  <button
                    key={flow.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onFlowChange(flow.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white text-[#111827] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#111827]'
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
                onClick={() => setIsAutoStepping((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-[#111827] transition-colors whitespace-nowrap shrink-0"
              >
                {isAutoStepping ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause Walkthrough</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    <span>Step Through</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStepIndex(0);
                  setIsAutoStepping(false);
                }}
                aria-label="Reset walkthrough to step 1"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-[#4B5563] hover:text-[#111827] transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Pipeline Context Summary */}
          <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827]">
                {activeFlow.title}
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                {activeFlow.context}
              </p>
            </div>
            <div className="text-xs sm:text-sm font-medium text-[#1D4ED8] shrink-0">
              {activeFlow.outcome}
            </div>
          </div>

          {/* 5-Stage Pipeline Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {activeFlow.steps.map((step, index) => {
              const isActive = index === stepIndex;
              const isCompleted = index < stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setStepIndex(index);
                    setIsAutoStepping(false);
                  }}
                  aria-current={isActive ? 'step' : undefined}
                  className={`text-left p-4 rounded-lg border transition-colors flex flex-col justify-between gap-3 ${
                    isActive
                      ? 'border-[#1D4ED8] bg-[#EFF6FF]/60'
                      : isCompleted
                        ? 'border-slate-300 bg-[#FAFAFA]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                      <span className={isActive ? 'font-semibold text-[#1D4ED8]' : 'text-[#6B7280]'}>
                        0{index + 1}
                      </span>
                      <span className="text-[11px] text-[#6B7280]">{step.layer}</span>
                    </div>
                    <div className="text-sm font-semibold text-[#111827] leading-snug">
                      {step.component}
                    </div>
                    <p className="text-xs text-[#4B5563] leading-relaxed">
                      {step.action}
                    </p>
                  </div>

                  <div className="text-[11px] font-mono text-[#6B7280] pt-2 border-t border-slate-200/80">
                    {isActive ? 'Active Stage' : isCompleted ? 'Completed' : 'Next'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Specification Panel */}
          <div className="bg-[#FAFAFA] border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#1D4ED8]">
                  Stage 0{stepIndex + 1} / 0{activeFlow.steps.length}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-display text-base font-bold text-[#111827]">
                  {currentStep.component}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => {
                    setIsAutoStepping(false);
                    setStepIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-[#111827] hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={stepIndex === activeFlow.steps.length - 1}
                  onClick={() => {
                    setIsAutoStepping(false);
                    setStepIndex((prev) => Math.min(activeFlow.steps.length - 1, prev + 1));
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md bg-[#111827] text-white hover:bg-[#1D4ED8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-2">
                <div className="text-xs font-mono font-medium text-[#6B7280]">
                  Implementation Detail
                </div>
                <p className="text-sm text-[#111827] leading-relaxed">
                  {currentStep.detail}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-2">
                <div className="text-xs font-mono font-medium text-[#6B7280]">
                  Downstream Output
                </div>
                <p className="font-mono text-xs sm:text-[13px] text-[#111827] bg-white border border-slate-200 rounded-md p-3">
                  {currentStep.output}
                </p>
              </div>
            </div>

            {currentStep.technicalArtifact && (
              <div className="space-y-1.5">
                <div className="text-xs font-mono font-medium text-[#6B7280]">
                  Sanitized Production Pattern
                </div>
                <pre className="overflow-x-auto bg-[#111827] text-slate-100 rounded-lg p-4 text-xs font-mono leading-relaxed">
                  <code>{currentStep.technicalArtifact}</code>
                </pre>
              </div>
            )}

            {/* Hard Architectural Constraint Note */}
            <div className="pt-4 border-t border-slate-200 text-xs sm:text-sm">
              <span className="font-semibold text-[#111827]">
                {activeFlow.constraintTitle}:{' '}
              </span>
              <span className="text-[#4B5563]">{activeFlow.constraintDetail}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
