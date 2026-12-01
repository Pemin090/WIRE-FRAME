import { useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { ResearchCategory, ResearchNote, UserNeed, WireframeProject } from '../types/studio';

interface ResearchViewProps {
  project: WireframeProject;
  onUpdateProject: (updated: WireframeProject) => void;
}

const CATEGORY_LABELS: Record<ResearchCategory, string> = {
  'pain-point': 'Pain Point',
  need: 'User Need',
  behavior: 'Behavior',
  opportunity: 'Opportunity'
};

export function ResearchView({ project, onUpdateProject }: ResearchViewProps) {
  const [filterCat, setFilterCat] = useState<'all' | ResearchCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // New research note state
  const [participant, setParticipant] = useState('');
  const [method, setMethod] = useState('User Interview');
  const [category, setCategory] = useState<ResearchCategory>('pain-point');
  const [observation, setObservation] = useState('');
  const [quote, setQuote] = useState('');

  // New HMW need state
  const [hmwText, setHmwText] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [frequency, setFrequency] = useState('');

  const filteredNotes = project.researchNotes.filter((note) => {
    const matchesCat = filterCat === 'all' || note.category === filterCat;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      note.observation.toLowerCase().includes(q) ||
      note.participant.toLowerCase().includes(q) ||
      note.quote.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!observation.trim()) return;
    const newNote: ResearchNote = {
      id: `rn-${Date.now()}`,
      participant: participant.trim() || `P0${project.researchNotes.length + 1} · Participant`,
      method,
      category,
      observation: observation.trim(),
      quote: quote.trim()
    };
    onUpdateProject({
      ...project,
      researchNotes: [newNote, ...project.researchNotes]
    });
    setParticipant('');
    setObservation('');
    setQuote('');
  };

  const handleDeleteNote = (id: string) => {
    onUpdateProject({
      ...project,
      researchNotes: project.researchNotes.filter((n) => n.id !== id)
    });
  };

  const handleAddNeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hmwText.trim()) return;
    const newNeed: UserNeed = {
      id: `un-${Date.now()}`,
      hmwStatement: hmwText.trim(),
      priority,
      frequency: frequency.trim() || 'Observed in interviews',
      linkedObservationIds: []
    };
    onUpdateProject({
      ...project,
      userNeeds: [...project.userNeeds, newNeed]
    });
    setHmwText('');
    setFrequency('');
  };

  const handleDeleteNeed = (id: string) => {
    onUpdateProject({
      ...project,
      userNeeds: project.userNeeds.filter((u) => u.id !== id)
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <div className="text-xs font-mono text-slate-500">01. User Research & Discovery</div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-1 text-balance">
            Conduct User Research & Define Core Needs
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Capture interview observations, filter recurring pain points, and synthesize "How Might We" user needs before sketching wireframes.
          </p>
        </div>
        <div className="text-xs text-slate-500 tabular-nums shrink-0">
          {project.researchNotes.length} observations · {project.userNeeds.length} defined needs
        </div>
      </div>

      {/* Research Brief */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="problem-statement" className="block text-xs font-semibold text-slate-700">
              Problem Statement
            </label>
            <textarea
              id="problem-statement"
              rows={2}
              value={project.problemStatement}
              onChange={(e) => onUpdateProject({ ...project, problemStatement: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
          <div className="space-y-3">
            <div>
              <label htmlFor="research-method" className="block text-xs font-semibold text-slate-700 mb-1">
                Primary Research Method
              </label>
              <input
                id="research-method"
                type="text"
                value={project.researchMethod}
                onChange={(e) => onUpdateProject({ ...project, researchMethod: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label htmlFor="target-platform" className="block text-xs font-semibold text-slate-700 mb-1">
                Target Mobile Form Factor
              </label>
              <input
                id="target-platform"
                type="text"
                value={project.targetPlatform}
                onChange={(e) => onUpdateProject({ ...project, targetPlatform: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interview Observations & Affinity Synthesis */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Field Observations & Quotes
            </h2>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter observations..."
                className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 w-full sm:w-52 focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit max-w-full overflow-x-auto">
            {(['all', 'pain-point', 'need', 'behavior', 'opportunity'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterCat === cat
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat === 'all' ? 'All Findings' : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Add Observation Form */}
          <form onSubmit={handleAddNote} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="text-xs font-semibold text-slate-900">Log New Research Observation</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={participant}
                onChange={(e) => setParticipant(e.target.value)}
                placeholder="Participant (e.g. P12 · Commuter)"
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              >
                <option>User Interview</option>
                <option>Contextual Inquiry</option>
                <option>Diary Study</option>
                <option>Survey Synthesis</option>
                <option>Competitor Audit</option>
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ResearchCategory)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              >
                <option value="pain-point">Pain Point</option>
                <option value="need">User Need</option>
                <option value="behavior">Behavior</option>
                <option value="opportunity">Opportunity</option>
              </select>
            </div>
            <input
              type="text"
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="Observed behavior or friction point..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Optional verbatim user quote..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Observation
              </button>
            </div>
          </form>

          {/* Observation List */}
          {filteredNotes.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm font-medium text-slate-900">No research observations match this filter</p>
              <p className="text-xs text-slate-500 mt-1">
                Log your first user interview finding above or switch category filters.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {filteredNotes.map((note) => (
                <article key={note.id} className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span
                        className={`font-semibold ${
                          note.category === 'pain-point'
                            ? 'text-red-700'
                            : note.category === 'need'
                              ? 'text-blue-700'
                              : note.category === 'opportunity'
                                ? 'text-emerald-700'
                                : 'text-slate-700'
                        }`}
                      >
                        {CATEGORY_LABELS[note.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.participant}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.method}</span>
                    </div>
                    <p className="text-sm text-slate-900 leading-relaxed">{note.observation}</p>
                    {note.quote && (
                      <blockquote className="text-xs italic text-slate-600 pt-0.5">
                        "{note.quote}"
                      </blockquote>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(note.id)}
                    aria-label="Delete observation"
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-slate-50 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Right: Synthesized "How Might We" User Needs */}
        <section className="lg:col-span-5 space-y-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Synthesized User Needs ("How Might We")
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Turn raw research patterns into actionable design prompts that directly drive wireframes.
            </p>
          </div>

          <form onSubmit={handleAddNeed} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <textarea
              rows={2}
              value={hmwText}
              onChange={(e) => setHmwText(e.target.value)}
              placeholder="How might we help users accomplish..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
            />
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
              <input
                type="text"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="Evidence (e.g. 8/10 users)"
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Define Need
              </button>
            </div>
          </form>

          {project.userNeeds.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm font-medium text-slate-900">No user needs defined yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Synthesize your research notes into "How Might We" design opportunities.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {project.userNeeds.map((need, idx) => (
                <div key={need.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-mono text-slate-700">Need 0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold ${
                          need.priority === 'High'
                            ? 'text-red-700'
                            : need.priority === 'Medium'
                              ? 'text-amber-700'
                              : 'text-slate-600'
                        }`}
                      >
                        {need.priority} Priority
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{need.frequency}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteNeed(need.id)}
                      aria-label="Delete need"
                      className="p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    {need.hmwStatement}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
