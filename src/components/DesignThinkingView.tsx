import { useState } from 'react';
import { CheckCircle2, Download, Plus, Trash2 } from 'lucide-react';
import { DesignThinkingDoc, UsabilityTestScenario, WireframeProject } from '../types/studio';

interface DesignThinkingViewProps {
  project: WireframeProject;
  onUpdateProject: (updated: WireframeProject) => void;
  onExportBrief: () => void;
}

const STAGES: {
  key: keyof Pick<
    DesignThinkingDoc,
    'empathizeSummary' | 'definePov' | 'ideateConcepts' | 'prototypeDecisions' | 'testPlanNotes'
  >;
  step: string;
  title: string;
  prompt: string;
}[] = [
  {
    key: 'empathizeSummary',
    step: '01',
    title: 'Empathize — Field Research Synthesis',
    prompt: 'Summarize who you observed, how interviews were conducted, and key behavioral takeaways.'
  },
  {
    key: 'definePov',
    step: '02',
    title: 'Define — Point of View (POV) Statement',
    prompt: 'Frame the core problem: [User] needs [way to do X] because [surprising insight].'
  },
  {
    key: 'ideateConcepts',
    step: '03',
    title: 'Ideate — Solution Concepts & Trade-offs',
    prompt: 'Document alternative directions explored and why you selected your winning mobile architecture.'
  },
  {
    key: 'prototypeDecisions',
    step: '04',
    title: 'Prototype — Low-Fidelity Wireframing Rationale',
    prompt: 'Explain your layout hierarchy, touch-target choices, and what questions the lo-fi prototype tests.'
  },
  {
    key: 'testPlanNotes',
    step: '05',
    title: 'Test — Validation Protocol & Next Steps',
    prompt: 'Outline how you will moderate usability testing with participants using your clickable wireframes.'
  }
];

export function DesignThinkingView({
  project,
  onUpdateProject,
  onExportBrief
}: DesignThinkingViewProps) {
  const [newTask, setNewTask] = useState('');
  const [newMetric, setNewMetric] = useState('');

  const updateThinking = (patch: Partial<DesignThinkingDoc>) => {
    onUpdateProject({
      ...project,
      designThinking: {
        ...project.designThinking,
        ...patch
      }
    });
  };

  const handleAddScenario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const scenario: UsabilityTestScenario = {
      id: `uts-${Date.now()}`,
      task: newTask.trim(),
      successMetric: newMetric.trim() || 'Completed without moderator hints',
      status: 'Planned'
    };
    updateThinking({
      usabilityScenarios: [...project.designThinking.usabilityScenarios, scenario]
    });
    setNewTask('');
    setNewMetric('');
  };

  const handleStatusChange = (id: string, status: UsabilityTestScenario['status']) => {
    updateThinking({
      usabilityScenarios: project.designThinking.usabilityScenarios.map((s) =>
        s.id === id ? { ...s, status } : s
      )
    });
  };

  const handleDeleteScenario = (id: string) => {
    updateThinking({
      usabilityScenarios: project.designThinking.usabilityScenarios.filter((s) => s.id !== id)
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <div className="text-xs font-mono text-slate-500">05. Design Thinking Documentation</div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-1 text-balance">
            Document Your Early-Stage Design Thinking Process
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Synthesize every phase from Empathize through Test into a complete UX planning deliverable ready for stakeholder review.
          </p>
        </div>

        <button
          type="button"
          onClick={onExportBrief}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Case Study (.md)
        </button>
      </div>

      {/* Live Project Artifact Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Research Observations</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {project.researchNotes.length}
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            {project.userNeeds.length} HMW needs defined
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Target Personas</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {project.personas.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Grounded in mobile context
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">User Flow Architecture</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {project.flowNodes.length}
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            {project.flowEdges.length} connected transitions
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Lo-Fi Wireframes</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {project.screens.length}
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            {project.screens.reduce((acc, s) => acc + s.blocks.length, 0)} UI blocks composed
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 5-Stage Workbook */}
        <section className="lg:col-span-7 space-y-5">
          {STAGES.map((st) => (
            <div key={st.key} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900">
                  {st.step}. {st.title}
                </h2>
                {project.designThinking[st.key].trim().length > 0 && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Documented
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{st.prompt}</p>
              <textarea
                rows={3}
                value={project.designThinking[st.key]}
                onChange={(e) => updateThinking({ [st.key]: e.target.value })}
                placeholder={`Write your ${st.title.toLowerCase()} notes...`}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          ))}
        </section>

        {/* Usability Test Checklist */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Usability Test Scenarios
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Verify your low-fidelity prototype against concrete user tasks before high-fidelity visual design.
            </p>
          </div>

          <form onSubmit={handleAddScenario} className="space-y-2.5 border-b border-slate-200 pb-5">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Task scenario (e.g. Start a pinned route in <= 2 taps)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newMetric}
                onChange={(e) => setNewMetric(e.target.value)}
                placeholder="Success criteria..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Task
              </button>
            </div>
          </form>

          {project.designThinking.usabilityScenarios.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-500">
              No usability test tasks added yet. Add a scenario above to validate your wireframes.
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {project.designThinking.usabilityScenarios.map((item) => (
                <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-slate-900">{item.task}</p>
                    <button
                      type="button"
                      onClick={() => handleDeleteScenario(item.id)}
                      aria-label="Delete scenario"
                      className="text-slate-400 hover:text-red-600 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">Target: {item.successMetric}</span>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(
                          item.id,
                          e.target.value as UsabilityTestScenario['status']
                        )
                      }
                      className={`text-xs font-medium border rounded-md px-2 py-1 focus:outline-none ${
                        item.status === 'Validated'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : item.status === 'Needs Iteration'
                            ? 'bg-amber-50 border-amber-200 text-amber-800'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <option value="Planned">Planned</option>
                      <option value="Validated">Validated</option>
                      <option value="Needs Iteration">Needs Iteration</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
