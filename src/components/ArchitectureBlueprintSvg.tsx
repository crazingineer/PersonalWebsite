import React from 'react';
import { ArchitectureFlow, ArchitectureStep } from '../types';

interface ArchitectureBlueprintSvgProps {
  flow: ArchitectureFlow;
  activeStepIndex: number;
  onSelectStep: (index: number) => void;
  prefersReducedMotion: boolean;
  isDark: boolean;
}

const NODE_X = 24;
const NODE_W = 286;
const NODE_H = 54;
const NODE_START_Y = 20;
const NODE_STRIDE = 78;
const SPINE_X = NODE_X + NODE_W / 2; // 167

const CALLOUT_X = 352;
const CALLOUT_W = 186;

function getNodeY(index: number): number {
  return NODE_START_Y + index * NODE_STRIDE;
}

function getNodeCenterY(index: number): number {
  return getNodeY(index) + NODE_H / 2;
}

function getCalloutY(centerY: number, boxH: number): number {
  const ideal = centerY - boxH / 2;
  return Math.max(16, Math.min(406 - boxH, ideal));
}

function getCalloutTitle(step: ArchitectureStep): {
  tag: string;
  line1: string;
  line2: string;
  tone: 'cobalt' | 'amber' | 'teal';
} {
  switch (step.visualMode) {
    case 'ingest':
      return {
        tag: 'INGRESS',
        line1: 'Delta Source Pull',
        line2: 'Scoped batch only',
        tone: 'cobalt',
      };
    case 'split':
      return {
        tag: 'BRANCH SPLIT',
        line1: step.id === 'ract-2' ? '100-Item Chunks' : 'New vs Changed',
        line2: step.id === 'ract-2' ? 'Capped sub-arrays' : 'Dual prompt paths',
        tone: 'cobalt',
      };
    case 'ai-eval':
      return {
        tag: 'STRUCTURED AI',
        line1: step.id === 'fnd-3' ? 'Confidence >= 95%' : 'Typed JSON Output',
        line2: step.id === 'fnd-3' ? 'Auto-route low score' : 'dm + medical queries',
        tone: 'cobalt',
      };
    case 'gate-block':
      return {
        tag: 'SAFEGUARD GATE',
        line1: step.id === 'wave-4' ? 'RC 0 + modify_date' : 'Blocked: No Insert',
        line2: step.id === 'wave-4' ? 'Catches silent no-op' : 'Update-only SQL path',
        tone: 'amber',
      };
    case 'retry-loop':
      return {
        tag: 'RESILIENCE LOOP',
        line1: 'HTTP 429 Backoff',
        line2: '5s delay x 60 retries',
        tone: 'amber',
      };
    case 'freshness-gate':
      return {
        tag: 'PRE-FLIGHT GATE',
        line1: 'Freshness <= 24h',
        line2: 'Blocks stale refresh',
        tone: 'amber',
      };
    case 'gateway-handoff':
      return {
        tag: 'HYBRID BRIDGE',
        line1: 'TLS 1.2 Gateway',
        line2: '<110s Sync | >110s Poll',
        tone: 'cobalt',
      };
    case 'wave-sequence':
      return {
        tag: 'ORDERED WAVES',
        line1: 'Wave 1 -> 2 -> 3',
        line2: 'Strict DoP = 1 lock',
        tone: 'cobalt',
      };
    case 'recovery-loop':
      return {
        tag: 'RECOVERY LOOP',
        line1: '18h Outlook Card',
        line2: 'Rerun | Cancel | Stop',
        tone: 'amber',
      };
    case 'parallel-fanout':
      return {
        tag: 'CONCURRENCY',
        line1: '20 Parallel Lanes',
        line2: 'Concurrent AI threads',
        tone: 'cobalt',
      };
    case 'atomic-merge':
      return {
        tag: 'ATOMIC COMMIT',
        line1: 'Single MERGE INTO',
        line2: 'Zero table lock loop',
        tone: 'teal',
      };
    case 'finops-scale':
      return {
        tag: 'FINOPS CONTROL',
        line1: step.id === 'fnd-5' ? '70% Cost Reduction' : 'Dynamic Auto-Scale',
        line2: step.id === 'fnd-5' ? 'Managed Azure AI' : 'Pause idle Fabric',
        tone: 'teal',
      };
    case 'corpus-train':
      return {
        tag: 'GROUND TRUTH',
        line1: '70 Labeled Docs',
        line2: '20 MSAs + 50 Invoices',
        tone: 'cobalt',
      };
    case 'audit-compare':
      return {
        tag: 'AUDIT ENGINE',
        line1: 'Rate-Cap Match',
        line2: 'Flag overcharges fast',
        tone: 'amber',
      };
  }
}

export const ArchitectureBlueprintSvg: React.FC<ArchitectureBlueprintSvgProps> = ({
  flow,
  activeStepIndex,
  onSelectStep,
  prefersReducedMotion,
  isDark,
}) => {
  const activeStep = flow.steps[activeStepIndex] ?? flow.steps[0];
  const activeCy = getNodeCenterY(activeStepIndex);
  const calloutMeta = getCalloutTitle(activeStep);

  const calloutBoxH =
    activeStep.visualMode === 'parallel-fanout' ||
    activeStep.visualMode === 'wave-sequence' ||
    activeStep.visualMode === 'split' ||
    activeStep.visualMode === 'audit-compare'
      ? 104
      : 92;
  const calloutY = getCalloutY(activeCy, calloutBoxH);
  const calloutMidY = calloutY + calloutBoxH / 2;

  const colors = isDark
    ? {
        guide: '#1E293B',
        mutedTrack: '#334155',
        completedTrackBase: '#1E3A8A',
        arrowMuted: '#64748B',
        cobalt: '#60A5FA',
        cobaltSolid: '#3B82F6',
        cobaltHalo: '#1D4ED8',
        amber: '#F59E0B',
        teal: '#2DD4BF',
        nodeFillDefault: '#111827',
        nodeFillActive: '#172554',
        nodeStrokeDefault: '#334155',
        nodeStrokeCompleted: '#475569',
        badgeDefaultFill: '#1E293B',
        badgeDefaultText: '#94A3B8',
        badgeCompletedFill: '#134E4A',
        badgeCompletedStroke: '#115E59',
        badgeCompletedText: '#5EEAD4',
        layerDefaultText: '#94A3B8',
        nodeTitleText: '#F8FAFC',
        calloutSubText: '#CBD5E1',
        subCardFill: '#0F172A',
        subCardText: '#F1F5F9',
        legendText: '#94A3B8',
        legendHint: '#64748B',
        fanoutLine: '#1D4ED8',
        divider: '#1E293B',
      }
    : {
        guide: '#E2E8F0',
        mutedTrack: '#CBD5E1',
        completedTrackBase: '#BFDBFE',
        arrowMuted: '#94A3B8',
        cobalt: '#1D4ED8',
        cobaltSolid: '#1D4ED8',
        cobaltHalo: '#93C5FD',
        amber: '#B45309',
        teal: '#0F766E',
        nodeFillDefault: '#FFFFFF',
        nodeFillActive: '#EFF6FF',
        nodeStrokeDefault: '#CBD5E1',
        nodeStrokeCompleted: '#94A3B8',
        badgeDefaultFill: '#F1F5F9',
        badgeDefaultText: '#475569',
        badgeCompletedFill: '#F0FDFA',
        badgeCompletedStroke: '#99F6E4',
        badgeCompletedText: '#0F766E',
        layerDefaultText: '#64748B',
        nodeTitleText: '#111827',
        calloutSubText: '#4B5563',
        subCardFill: '#FFFFFF',
        subCardText: '#111827',
        legendText: '#64748B',
        legendHint: '#94A3B8',
        fanoutLine: '#93C5FD',
        divider: '#E2E8F0',
      };

  const tonePalette = isDark
    ? {
        cobalt: {
          stroke: '#3B82F6',
          fill: '#172554',
          tagColor: '#93C5FD',
          dot: '#60A5FA',
        },
        amber: {
          stroke: '#D97706',
          fill: '#2A1905',
          tagColor: '#FBBF24',
          dot: '#F59E0B',
        },
        teal: {
          stroke: '#14B8A6',
          fill: '#0D2B2A',
          tagColor: '#5EEAD4',
          dot: '#2DD4BF',
        },
      }[calloutMeta.tone]
    : {
        cobalt: {
          stroke: '#1D4ED8',
          fill: '#EFF6FF',
          tagColor: '#1D4ED8',
          dot: '#1D4ED8',
        },
        amber: {
          stroke: '#B45309',
          fill: '#FFFBEB',
          tagColor: '#B45309',
          dot: '#B45309',
        },
        teal: {
          stroke: '#0F766E',
          fill: '#F0FDFA',
          tagColor: '#0F766E',
          dot: '#0F766E',
        },
      }[calloutMeta.tone];

  const branchPathD = `M ${NODE_X + NODE_W} ${activeCy} C ${NODE_X + NODE_W + 18} ${activeCy}, ${CALLOUT_X - 18} ${calloutMidY}, ${CALLOUT_X} ${calloutMidY}`;

  const isLoopMode =
    activeStep.visualMode === 'retry-loop' || activeStep.visualMode === 'recovery-loop';
  const returnLoopPathD = `M ${CALLOUT_X + CALLOUT_W / 2} ${calloutY + calloutBoxH} C ${CALLOUT_X + CALLOUT_W / 2} ${Math.min(420, calloutY + calloutBoxH + 16)}, ${NODE_X + NODE_W + 24} ${Math.min(420, activeCy + 26)}, ${NODE_X + NODE_W} ${activeCy + 14}`;

  return (
    <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
      <div className="px-4 py-2 border-b border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-[#0B0F19]/85 flex items-center justify-between gap-2 text-[11px] font-mono text-[#6B7280] dark:text-slate-400">
        <span className="truncate font-medium text-[#111827] dark:text-slate-100">
          {flow.shortTitle} · Blueprint
        </span>
        <span className="shrink-0 tabular-nums text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
          Stage 0{activeStepIndex + 1} / 0{flow.steps.length}
        </span>
      </div>

      <svg
        viewBox="0 0 560 448"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Interactive architectural blueprint for ${flow.title}, highlighting stage ${activeStepIndex + 1}: ${activeStep.shortNodeLabel}`}
      >
        <defs>
          <marker
            id="bp-arrow-muted"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={colors.arrowMuted} />
          </marker>
          <marker
            id="bp-arrow-cobalt"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={colors.cobalt} />
          </marker>
          <marker
            id="bp-arrow-amber"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={colors.amber} />
          </marker>
          <marker
            id="bp-arrow-teal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={colors.teal} />
          </marker>
        </defs>

        {/* Subtle lane guide line separating main pipeline spine and architectural callout rail */}
        <line
          x1="332"
          y1="14"
          x2="332"
          y2="420"
          stroke={colors.guide}
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Ingress pulse above Stage 01 */}
        <line
          x1={SPINE_X}
          y1="6"
          x2={SPINE_X}
          y2={NODE_START_Y - 2}
          stroke={activeStepIndex === 0 ? colors.cobalt : colors.mutedTrack}
          strokeWidth={activeStepIndex === 0 ? 2 : 1.5}
          markerEnd={activeStepIndex === 0 ? 'url(#bp-arrow-cobalt)' : 'url(#bp-arrow-muted)'}
        />
        {activeStepIndex === 0 && !prefersReducedMotion && (
          <circle r="3.2" fill={colors.cobalt}>
            <animateMotion
              dur="1.2s"
              repeatCount="indefinite"
              path={`M ${SPINE_X} 6 L ${SPINE_X} ${NODE_START_Y - 3}`}
            />
          </circle>
        )}

        {/* Spine Connectors between consecutive stages */}
        {flow.steps.map((step, idx) => {
          if (idx === 0) return null;
          const y1 = getNodeY(idx - 1) + NODE_H;
          const y2 = getNodeY(idx) - 2;
          const isCompletedEdge = idx <= activeStepIndex;
          const isActiveIncoming = idx === activeStepIndex;
          const pathD = `M ${SPINE_X} ${y1} L ${SPINE_X} ${y2}`;

          return (
            <g key={`edge-${step.id}`}>
              <path
                d={pathD}
                fill="none"
                stroke={isCompletedEdge ? colors.completedTrackBase : colors.mutedTrack}
                strokeWidth={isCompletedEdge ? 2.5 : 1.5}
                markerEnd={isCompletedEdge ? undefined : 'url(#bp-arrow-muted)'}
              />

              {isCompletedEdge && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={colors.cobalt}
                  strokeWidth={2}
                  className={isActiveIncoming && !prefersReducedMotion ? 'blueprint-trail-active' : undefined}
                  markerEnd="url(#bp-arrow-cobalt)"
                />
              )}

              {isActiveIncoming && !prefersReducedMotion && (
                <g>
                  <circle r="5.5" fill={colors.cobalt} opacity="0.24">
                    <animateMotion dur="1.15s" repeatCount="indefinite" path={pathD} />
                  </circle>
                  <circle r="3" fill={colors.cobalt}>
                    <animateMotion dur="1.15s" repeatCount="indefinite" path={pathD} />
                  </circle>
                </g>
              )}
            </g>
          );
        })}

        {/* Main 5 Pipeline Stage Nodes (Interactive — click to jump directly to chapter) */}
        {flow.steps.map((step, idx) => {
          const y = getNodeY(idx);
          const isActive = idx === activeStepIndex;
          const isCompleted = idx < activeStepIndex;
          const hasSafeguard = Boolean(step.safeguardLabel);

          return (
            <g
              key={step.id}
              role="button"
              tabIndex={0}
              aria-label={`Stage ${idx + 1}: ${step.shortNodeLabel} (${step.layer})`}
              aria-pressed={isActive}
              onClick={() => onSelectStep(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStep(idx);
                }
              }}
              style={{ cursor: 'pointer' }}
            >
              {isActive && (
                <rect
                  x={NODE_X - 3}
                  y={y - 3}
                  width={NODE_W + 6}
                  height={NODE_H + 6}
                  rx="12"
                  fill="none"
                  stroke={colors.cobaltHalo}
                  strokeWidth="1.5"
                />
              )}

              <rect
                x={NODE_X}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx="9"
                fill={isActive ? colors.nodeFillActive : colors.nodeFillDefault}
                stroke={
                  isActive
                    ? colors.cobaltSolid
                    : isCompleted
                      ? colors.nodeStrokeCompleted
                      : colors.nodeStrokeDefault
                }
                strokeWidth={isActive ? 1.75 : 1.15}
              />

              <rect
                x={NODE_X + 10}
                y={y + 10}
                width="26"
                height="20"
                rx="4"
                fill={
                  isActive
                    ? colors.cobaltSolid
                    : isCompleted
                      ? colors.badgeCompletedFill
                      : colors.badgeDefaultFill
                }
                stroke={isCompleted && !isActive ? colors.badgeCompletedStroke : 'none'}
              />
              <text
                x={NODE_X + 23}
                y={y + 23.5}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize="10.5"
                fontWeight="600"
                fill={
                  isActive
                    ? '#FFFFFF'
                    : isCompleted
                      ? colors.badgeCompletedText
                      : colors.badgeDefaultText
                }
              >
                0{idx + 1}
              </text>

              <text
                x={NODE_X + 46}
                y={y + 19}
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize="9.5"
                fontWeight="500"
                fill={isActive ? colors.cobalt : colors.layerDefaultText}
              >
                {step.layer.toUpperCase()}
              </text>

              {hasSafeguard && (
                <text
                  x={NODE_X + NODE_W - 12}
                  y={y + 19}
                  textAnchor="end"
                  fontFamily="IBM Plex Mono, ui-monospace, monospace"
                  fontSize="8.8"
                  fontWeight="600"
                  fill={colors.amber}
                >
                  GATE
                </text>
              )}

              <text
                x={NODE_X + 46}
                y={y + 37}
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                fontSize="13.5"
                fontWeight="700"
                fill={colors.nodeTitleText}
              >
                {step.shortNodeLabel}
              </text>

              {isCompleted && (
                <circle cx={NODE_X + NODE_W - 14} cy={y + 34} r="4" fill={colors.teal} />
              )}
              {isActive && (
                <circle cx={NODE_X + NODE_W - 14} cy={y + 34} r="4" fill={colors.cobalt} />
              )}
            </g>
          );
        })}

        {/* Right-Hand Contextual Architectural Callout Conduit & Schematic */}
        <g key={`callout-${activeStep.id}`}>
          <path
            d={branchPathD}
            fill="none"
            stroke={tonePalette.stroke}
            strokeWidth="1.75"
            className={!prefersReducedMotion ? 'blueprint-trail-active' : undefined}
            markerEnd={
              calloutMeta.tone === 'amber'
                ? 'url(#bp-arrow-amber)'
                : calloutMeta.tone === 'teal'
                  ? 'url(#bp-arrow-teal)'
                  : 'url(#bp-arrow-cobalt)'
            }
          />

          {!prefersReducedMotion && (
            <circle r="3" fill={tonePalette.dot}>
              <animateMotion dur="1.45s" repeatCount="indefinite" path={branchPathD} />
            </circle>
          )}

          {isLoopMode && (
            <g>
              <path
                d={returnLoopPathD}
                fill="none"
                stroke={colors.amber}
                strokeWidth="1.5"
                strokeDasharray="5 4"
                markerEnd="url(#bp-arrow-amber)"
              />
              {!prefersReducedMotion && (
                <circle r="2.75" fill={colors.amber}>
                  <animateMotion dur="2s" repeatCount="indefinite" path={returnLoopPathD} />
                </circle>
              )}
            </g>
          )}

          <rect
            x={CALLOUT_X}
            y={calloutY}
            width={CALLOUT_W}
            height={calloutBoxH}
            rx="10"
            fill={tonePalette.fill}
            stroke={tonePalette.stroke}
            strokeWidth="1.4"
            strokeDasharray={calloutMeta.tone === 'amber' ? '5 3' : undefined}
          />

          <text
            x={CALLOUT_X + 12}
            y={calloutY + 19}
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
            fontSize="9"
            fontWeight="700"
            fill={tonePalette.tagColor}
          >
            {calloutMeta.tag}
          </text>

          <text
            x={CALLOUT_X + 12}
            y={calloutY + 38}
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="12.5"
            fontWeight="700"
            fill={colors.nodeTitleText}
          >
            {calloutMeta.line1}
          </text>

          <text
            x={CALLOUT_X + 12}
            y={calloutY + 54}
            fontFamily="DM Sans, system-ui, sans-serif"
            fontSize="10.8"
            fill={colors.calloutSubText}
          >
            {calloutMeta.line2}
          </text>

          {activeStep.visualMode === 'parallel-fanout' && (
            <g>
              {[0, 1, 2, 3, 4].map((lane) => {
                const ly = calloutY + 67 + lane * 6.5;
                return (
                  <g key={lane}>
                    <line
                      x1={CALLOUT_X + 12}
                      y1={ly}
                      x2={CALLOUT_X + CALLOUT_W - 14}
                      y2={ly}
                      stroke={colors.fanoutLine}
                      strokeWidth="1.5"
                    />
                    {!prefersReducedMotion && (
                      <circle r="2" fill={colors.cobalt}>
                        <animateMotion
                          dur={`${0.95 + lane * 0.14}s`}
                          repeatCount="indefinite"
                          path={`M ${CALLOUT_X + 12} ${ly} L ${CALLOUT_X + CALLOUT_W - 14} ${ly}`}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {activeStep.visualMode === 'wave-sequence' && (
            <g>
              {['W1', 'W2', 'W3'].map((waveLabel, wIdx) => {
                const wx = CALLOUT_X + 12 + wIdx * 56;
                const wy = calloutY + 68;
                return (
                  <g key={waveLabel}>
                    <rect
                      x={wx}
                      y={wy}
                      width="44"
                      height="22"
                      rx="5"
                      fill={colors.subCardFill}
                      stroke={colors.cobalt}
                      strokeWidth="1.2"
                    />
                    <text
                      x={wx + 22}
                      y={wy + 14.5}
                      textAnchor="middle"
                      fontFamily="IBM Plex Mono, ui-monospace, monospace"
                      fontSize="9.5"
                      fontWeight="600"
                      fill={colors.cobalt}
                    >
                      {waveLabel}
                    </text>
                    {wIdx < 2 && (
                      <line
                        x1={wx + 44}
                        y1={wy + 11}
                        x2={wx + 55}
                        y2={wy + 11}
                        stroke={colors.cobalt}
                        strokeWidth="1.3"
                      />
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {(activeStep.visualMode === 'split' || activeStep.visualMode === 'audit-compare') && (
            <g>
              <rect
                x={CALLOUT_X + 12}
                y={calloutY + 67}
                width="76"
                height="22"
                rx="4"
                fill={colors.subCardFill}
                stroke={tonePalette.stroke}
                strokeWidth="1"
              />
              <text
                x={CALLOUT_X + 50}
                y={calloutY + 81.5}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize="8.8"
                fontWeight="600"
                fill={colors.subCardText}
              >
                {activeStep.visualMode === 'audit-compare'
                  ? 'PASS CAP'
                  : activeStep.id === 'ract-2'
                    ? 'CHUNK 01'
                    : 'NEW PATH'}
              </text>

              <rect
                x={CALLOUT_X + 96}
                y={calloutY + 67}
                width="78"
                height="22"
                rx="4"
                fill={colors.subCardFill}
                stroke={tonePalette.stroke}
                strokeWidth="1"
              />
              <text
                x={CALLOUT_X + 135}
                y={calloutY + 81.5}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize="8.8"
                fontWeight="600"
                fill={tonePalette.tagColor}
              >
                {activeStep.visualMode === 'audit-compare'
                  ? 'FLAG DIFF'
                  : activeStep.id === 'ract-2'
                    ? 'CHUNK N'
                    : 'DELTA %'}
              </text>
            </g>
          )}

          {activeStep.visualMode !== 'parallel-fanout' &&
            activeStep.visualMode !== 'wave-sequence' &&
            activeStep.visualMode !== 'split' &&
            activeStep.visualMode !== 'audit-compare' && (
              <g>
                <line
                  x1={CALLOUT_X + 12}
                  y1={calloutY + 71}
                  x2={CALLOUT_X + CALLOUT_W - 12}
                  y2={calloutY + 71}
                  stroke={colors.divider}
                  strokeWidth="1"
                />
                <text
                  x={CALLOUT_X + 12}
                  y={calloutY + 84}
                  fontFamily="IBM Plex Mono, ui-monospace, monospace"
                  fontSize="8.8"
                  fill={tonePalette.tagColor}
                >
                  {isLoopMode
                    ? 'LOOPBACK VERIFIED'
                    : activeStep.visualMode === 'gate-block'
                      ? 'STRICT GUARDRAIL'
                      : 'PRODUCTION ACTIVE'}
                </text>
              </g>
            )}
        </g>

        {/* Quiet blueprint legend footer */}
        <line x1="20" y1="424" x2="540" y2="424" stroke={colors.divider} strokeWidth="1" />
        <g transform="translate(24, 432)">
          <circle cx="4" cy="4" r="3" fill={colors.cobalt} />
          <text
            x="12"
            y="7.5"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
            fontSize="8.8"
            fill={colors.legendText}
          >
            ACTIVE TRAIL
          </text>

          <circle cx="106" cy="4" r="3" fill={colors.teal} />
          <text
            x="114"
            y="7.5"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
            fontSize="8.8"
            fill={colors.legendText}
          >
            COMPLETED
          </text>

          <circle cx="194" cy="4" r="3" fill={colors.amber} />
          <text
            x="202"
            y="7.5"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
            fontSize="8.8"
            fill={colors.legendText}
          >
            SAFEGUARD / RETRY
          </text>

          <text
            x="512"
            y="7.5"
            textAnchor="end"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
            fontSize="8.8"
            fill={colors.legendHint}
          >
            CLICK ANY NODE TO JUMP
          </text>
        </g>
      </svg>
    </div>
  );
};
