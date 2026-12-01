import { useState } from 'react';
import { Download, Plus, RotateCcw } from 'lucide-react';
import { WireframeProject } from '../types/studio';

interface ProjectToolbarProps {
  projects: WireframeProject[];
  activeProject: WireframeProject;
  onSelectProject: (id: string) => void;
  onCreateProject: (name: string) => void;
  onExportBrief: () => void;
  onResetWorkspace: () => void;
}

export function ProjectToolbar({
  projects,
  activeProject,
  onSelectProject,
  onCreateProject,
  onExportBrief,
  onResetWorkspace
}: ProjectToolbarProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onCreateProject(newName);
    setNewName('');
    setIsCreating(false);
  };

  return (
    <div className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="project-select" className="text-xs font-medium text-slate-500 whitespace-nowrap">
              Active Concept
            </label>
            <select
              id="project-select"
              value={activeProject.id}
              onChange={(e) => onSelectProject(e.target.value)}
              className="bg-white border border-slate-300 rounded-md px-3 py-1.5 text-sm font-medium text-slate-900 focus:outline-none focus:border-blue-600"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {!isCreating ? (
            <button
              type="button"
              onClick={() => setIsCreating(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Concept
            </button>
          ) : (
            <form onSubmit={handleCreate} className="flex items-center gap-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="App concept name..."
                autoFocus
                className="bg-white border border-slate-300 rounded-md px-2.5 py-1 text-xs text-slate-900 w-44 focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="px-2.5 py-1 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setNewName('');
                }}
                className="px-2 py-1 text-xs text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Cancel
              </button>
            </form>
          )}

          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 tabular-nums pl-2 border-l border-slate-200">
            <span>{activeProject.researchNotes.length} insights</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.personas.length} personas</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.flowNodes.length} flow nodes</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.screens.length} wireframes</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExportBrief}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Brief (.md)
          </button>
          <button
            type="button"
            onClick={onResetWorkspace}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
        </div>
      </div>
    </div>
  );
}
