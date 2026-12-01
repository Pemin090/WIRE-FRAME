import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, X } from 'lucide-react';
import { StudioStage } from '../types/studio';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToStage: (stage: StudioStage) => void;
}

interface TutorialChapter {
  id: string;
  stage: StudioStage;
  title: string;
  duration: string;
  objective: string;
  keyTakeaways: string[];
  toolShortcuts: { tool: string; shortcut: string; action: string }[];
}

const CHAPTERS: TutorialChapter[] = [
  {
    id: 'ch-1',
    stage: 'research',
    title: '01. Conduct User Research & Define Needs',
    duration: '01:45',
    objective:
      'Before drawing any mobile screen, interview target users or run contextual observations to uncover real friction rather than assumed features.',
    keyTakeaways: [
      'Separate raw observations and direct participant quotes from your proposed UI solutions.',
      'Synthesize recurring pain points into "How Might We" (HMW) statements prioritized by frequency.',
      'Capture physical mobile context: one-handed thumb reach, sunlight glare, or distracted walking.'
    ],
    toolShortcuts: [
      { tool: 'Affinity Note', shortcut: 'Category Tag', action: 'Group Pain Points vs. Needs' },
      { tool: 'HMW Framing', shortcut: 'Prioritize', action: 'Rank High / Medium / Low' }
    ]
  },
  {
    id: 'ch-2',
    stage: 'personas',
    title: '02. Create Actionable User Personas',
    duration: '01:30',
    objective:
      'Translate research patterns into concrete user archetypes with clear goals, frustrations, and device usage constraints.',
    keyTakeaways: [
      'Ground every persona in observed research interviews instead of fictional demographics.',
      'Include Mobile Context (e.g. one-handed transit, dim bedside light) to guide touch-target sizing.',
      'Link each persona directly to prioritized User Needs so every screen traces back to a real person.'
    ],
    toolShortcuts: [
      { tool: 'Persona Card', shortcut: 'Goals + Pain', action: 'Anchor screen priorities' },
      { tool: 'Thumb Zone', shortcut: '44px Target', action: 'Validate bottom-half reach' }
    ]
  },
  {
    id: 'ch-3',
    stage: 'flows',
    title: '03. Map End-to-End User Flows',
    duration: '02:10',
    objective:
      'Plot the exact sequence of entry points, screens, decisions, and completion states before investing time in individual layouts.',
    keyTakeaways: [
      'Start from an explicit Entry Trigger (notification, app launch, deep link) and end at a clear Outcome.',
      'Use Decision Diamonds whenever a user branches (e.g. Pinned Route vs. New Search).',
      'Link each Flow Screen node directly to a corresponding Wireframe Screen ID.'
    ],
    toolShortcuts: [
      { tool: 'Flow Canvas', shortcut: 'Drag Node', action: 'Arrange left-to-right hierarchy' },
      { tool: 'Simulator', shortcut: 'Step Flow', action: 'Verify zero dead-end screens' }
    ]
  },
  {
    id: 'ch-4',
    stage: 'wireframes',
    title: '04. Design Low-Fidelity Wireframes (Figma / Adobe XD)',
    duration: '03:00',
    objective:
      'Draft grayscale structural wireframes focusing strictly on information hierarchy, navigation, and tap flows—never premature colors or polish.',
    keyTakeaways: [
      'Use standard mobile artboards: 390×844 (iOS) or 360×800 (Android) with an 8pt spatial grid.',
      'Represent imagery with simple crossed-X boxes and toggle skeleton bars to test visual hierarchy.',
      'Wire tap targets between screens in Prototype Mode and export clean SVG layers directly into Figma or Adobe XD.'
    ],
    toolShortcuts: [
      { tool: 'Figma', shortcut: 'F / R / T', action: 'Frame · Rectangle · Text' },
      { tool: 'Figma', shortcut: 'Shift + A', action: 'Auto Layout vertical stack' },
      { tool: 'Adobe XD', shortcut: 'A / R', action: 'Artboard · Repeat Grid' }
    ]
  },
  {
    id: 'ch-5',
    stage: 'thinking',
    title: '05. Document the Design Thinking Process',
    duration: '01:50',
    objective:
      'Synthesize Empathize, Define, Ideate, Prototype, and Test evidence into a clear, shareable early-stage UX planning brief.',
    keyTakeaways: [
      'Write a concise Point-of-View (POV) statement linking User + Need + Insight.',
      'Record why certain concepts were rejected during Ideation to preserve team rationale.',
      'Define measurable usability test scenarios (e.g. "Complete task in <= 2 taps") before high-fidelity UI.'
    ],
    toolShortcuts: [
      { tool: 'Case Study', shortcut: 'Export .md', action: 'Download complete UX brief' },
      { tool: 'Test Plan', shortcut: '3 Scenarios', action: 'Track Validated vs. Iterate' }
    ]
  }
];

export function TutorialModal({ isOpen, onClose, onJumpToStage }: TutorialModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= CHAPTERS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const chapter = CHAPTERS[activeIndex];
  const progressPercent = Math.round(((activeIndex + 1) / CHAPTERS.length) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 id="tutorial-modal-title" className="font-display text-lg font-bold text-slate-900">
              Mobile App Wireframing — Task Tutorial
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Interactive 5-chapter guide to early-stage UX planning, user flows, and Figma/Adobe XD wireframing
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              onClose();
            }}
            aria-label="Close tutorial"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 p-5 space-y-3">
            <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-200 aspect-video">
              <img
                src="/src/assets/images/tutorial_wireframe_desk_1796102439193.jpg"
                alt="Hand-drawn mobile wireframe sketches and architectural drafting tools"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex flex-col justify-end p-4">
                <div className="flex items-center justify-between text-white">
                  <span className="text-xs font-mono tabular-nums">
                    Chapter {activeIndex + 1} / {CHAPTERS.length} · {chapter.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'Pause Guide' : 'Auto-Play'}
                  </button>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              {CHAPTERS.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-white border-blue-600 text-slate-900 font-semibold'
                        : 'bg-transparent border-transparent text-slate-600 hover:bg-white hover:border-slate-200'
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                      {item.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="text-xs font-mono text-blue-600 tabular-nums">
                  Lesson {activeIndex + 1} of {CHAPTERS.length}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                  {chapter.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">
                  {chapter.objective}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold text-slate-900 tracking-wide">
                  Core Deliverables & Best Practices
                </h4>
                <ul className="space-y-2">
                  {chapter.keyTakeaways.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-slate-200 rounded-lg bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-900 mb-2.5">
                  Figma & Adobe XD Workflow Reference
                </div>
                <div className="divide-y divide-slate-200">
                  {chapter.toolShortcuts.map((s, idx) => (
                    <div key={idx} className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-xs">
                      <span className="font-medium text-slate-800">{s.tool}</span>
                      <span className="font-mono text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded">
                        {s.shortcut}
                      </span>
                      <span className="text-slate-600 text-right">{s.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeIndex === CHAPTERS.length - 1}
                  onClick={() => setActiveIndex((i) => Math.min(CHAPTERS.length - 1, i + 1))}
                  className="px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Chapter
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  onJumpToStage(chapter.stage);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Practice in Workspace
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
