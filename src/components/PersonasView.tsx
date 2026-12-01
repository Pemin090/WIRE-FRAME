import { useState } from 'react';
import { Plus, Trash2, User } from 'lucide-react';
import { Persona, WireframeProject } from '../types/studio';

interface PersonasViewProps {
  project: WireframeProject;
  onUpdateProject: (updated: WireframeProject) => void;
}

const PORTRAIT_PRESETS = [
  '/src/assets/images/persona_maya_chen_1796102437005.jpg',
  '/src/assets/images/persona_marcus_vance_1796102437630.jpg',
  '/src/assets/images/persona_elena_rostova_1796102437961.jpg'
];

export function PersonasView({ project, onUpdateProject }: PersonasViewProps) {
  const [selectedId, setSelectedId] = useState<string>(project.personas[0]?.id || '');
  const [newGoal, setNewGoal] = useState('');
  const [newFrustration, setNewFrustration] = useState('');

  const activePersona =
    project.personas.find((p) => p.id === selectedId) || project.personas[0] || null;

  const updatePersona = (patch: Partial<Persona>) => {
    if (!activePersona) return;
    onUpdateProject({
      ...project,
      personas: project.personas.map((p) => (p.id === activePersona.id ? { ...p, ...patch } : p))
    });
  };

  const handleAddPersona = () => {
    const idx = project.personas.length;
    const newPersona: Persona = {
      id: `per-${Date.now()}`,
      name: `New Persona ${idx + 1}`,
      role: 'Primary Mobile User',
      age: 32,
      location: 'Austin, TX',
      avatarUrl: PORTRAIT_PRESETS[idx % PORTRAIT_PRESETS.length],
      quote: 'I want the primary task completed quickly with zero hidden navigation.',
      bio: 'Describe their daily routine, motivations, and how this mobile application fits into their workflow.',
      goals: ['Complete core mobile task in under 30 seconds'],
      frustrations: ['Small touch targets and unclear next steps'],
      mobileContext: 'One-handed portrait use while commuting or multitasking.',
      techComfort: 'Intermediate',
      linkedNeedIds: []
    };
    onUpdateProject({
      ...project,
      personas: [...project.personas, newPersona]
    });
    setSelectedId(newPersona.id);
  };

  const handleDeletePersona = (id: string) => {
    const remaining = project.personas.filter((p) => p.id !== id);
    onUpdateProject({ ...project, personas: remaining });
    if (selectedId === id) {
      setSelectedId(remaining[0]?.id || '');
    }
  };

  const toggleLinkedNeed = (needId: string) => {
    if (!activePersona) return;
    const exists = activePersona.linkedNeedIds.includes(needId);
    updatePersona({
      linkedNeedIds: exists
        ? activePersona.linkedNeedIds.filter((id) => id !== needId)
        : [...activePersona.linkedNeedIds, needId]
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <div className="text-xs font-mono text-slate-500">02. User Personas & Mobile Context</div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-1 text-balance">
            Synthesize User Personas from Research
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Define user goals, frustrations, physical mobile context, and linked research needs so wireframe hierarchy serves real people.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddPersona}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Persona
        </button>
      </div>

      {project.personas.length === 0 || !activePersona ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">
            <User className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-semibold text-slate-900">No Personas Created Yet</h2>
          <p className="text-sm text-slate-600 mt-1 mb-5">
            Create your first user persona to capture mobile usage context, goals, and pain points.
          </p>
          <button
            type="button"
            onClick={handleAddPersona}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create First Persona
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail: Persona List */}
          <aside className="lg:col-span-3 space-y-2">
            {project.personas.map((persona) => {
              const selected = persona.id === activePersona.id;
              return (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => setSelectedId(persona.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                    selected
                      ? 'bg-white border-blue-600'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <img
                      src={persona.avatarUrl}
                      alt={persona.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 truncate">{persona.name}</div>
                    <div className="text-xs text-slate-500 truncate">{persona.role}</div>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Main Persona Profile Editor */}
          <div className="lg:col-span-9 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <img
                    src={activePersona.avatarUrl}
                    alt={activePersona.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 w-full space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Persona Name</label>
                      <input
                        type="text"
                        value={activePersona.name}
                        onChange={(e) => updatePersona({ name: e.target.value })}
                        className="w-full font-display text-lg font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:bg-white focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Role / Archetype</label>
                      <input
                        type="text"
                        value={activePersona.role}
                        onChange={(e) => updatePersona({ role: e.target.value })}
                        className="w-full text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:bg-white focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Age</label>
                      <input
                        type="number"
                        value={activePersona.age}
                        onChange={(e) => updatePersona({ age: Number(e.target.value) || 25 })}
                        className="w-full text-xs tabular-nums text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:bg-white focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Location</label>
                      <input
                        type="text"
                        value={activePersona.location}
                        onChange={(e) => updatePersona({ location: e.target.value })}
                        className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:bg-white focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Tech Comfort</label>
                      <select
                        value={activePersona.techComfort}
                        onChange={(e) =>
                          updatePersona({ techComfort: e.target.value as Persona['techComfort'] })
                        }
                        className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:bg-white focus:outline-none focus:border-blue-600"
                      >
                        <option>Novice</option>
                        <option>Intermediate</option>
                        <option>Proficient</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDeletePersona(activePersona.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 border border-red-200 rounded-lg hover:bg-red-50 shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove
              </button>
            </div>

            {/* Quote & Bio */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Key Persona Quote</label>
                <textarea
                  rows={2}
                  value={activePersona.quote}
                  onChange={(e) => updatePersona({ quote: e.target.value })}
                  className="w-full text-sm italic text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Physical Mobile Context & Ergonomics
                </label>
                <textarea
                  rows={2}
                  value={activePersona.mobileContext}
                  onChange={(e) => updatePersona({ mobileContext: e.target.value })}
                  className="w-full text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Background Bio</label>
              <textarea
                rows={2}
                value={activePersona.bio}
                onChange={(e) => updatePersona({ bio: e.target.value })}
                className="w-full text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>

            {/* Goals & Frustrations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">User Goals</h3>
                <ul className="space-y-2">
                  {activePersona.goals.map((goal, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                      <span>{goal}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updatePersona({
                            goals: activePersona.goals.filter((_, i) => i !== idx)
                          })
                        }
                        aria-label="Remove goal"
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    placeholder="Add a goal..."
                    className="flex-1 text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newGoal.trim()) return;
                      updatePersona({ goals: [...activePersona.goals, newGoal.trim()] });
                      setNewGoal('');
                    }}
                    className="px-3 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Frustrations & Pain Points</h3>
                <ul className="space-y-2">
                  {activePersona.frustrations.map((frust, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                      <span>{frust}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updatePersona({
                            frustrations: activePersona.frustrations.filter((_, i) => i !== idx)
                          })
                        }
                        aria-label="Remove frustration"
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFrustration}
                    onChange={(e) => setNewFrustration(e.target.value)}
                    placeholder="Add a frustration..."
                    className="flex-1 text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newFrustration.trim()) return;
                      updatePersona({
                        frustrations: [...activePersona.frustrations, newFrustration.trim()]
                      });
                      setNewFrustration('');
                    }}
                    className="px-3 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Linked Research Needs */}
            {project.userNeeds.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="text-xs font-semibold text-slate-900">
                  Linked Research Needs (click to associate with {activePersona.name})
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.userNeeds.map((need) => {
                    const checked = activePersona.linkedNeedIds.includes(need.id);
                    return (
                      <button
                        key={need.id}
                        type="button"
                        onClick={() => toggleLinkedNeed(need.id)}
                        className={`text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                          checked
                            ? 'bg-blue-50 border-blue-600 text-slate-900'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <div className="font-semibold mb-0.5">
                          {checked ? 'Linked' : 'Unlinked'} · {need.priority} Priority
                        </div>
                        <div className="leading-relaxed">{need.hmwStatement}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
