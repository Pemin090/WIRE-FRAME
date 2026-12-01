import { useEffect, useState } from 'react';
import { DesignThinkingView } from './components/DesignThinkingView';
import { PersonasView } from './components/PersonasView';
import { ProjectToolbar } from './components/ProjectToolbar';
import { ResearchView } from './components/ResearchView';
import { TopBar } from './components/TopBar';
import { TutorialModal } from './components/TutorialModal';
import { UserFlowView } from './components/UserFlowView';
import { WireframeStudio } from './components/WireframeStudio';
import { createBlankProject, STARTER_PROJECTS } from './data/starterProjects';
import { StudioStage, WireframeProject } from './types/studio';
import { generateProjectMarkdown } from './utils/svgExport';

const STORAGE_KEY = 'wireframelab_projects_v1';

export default function App() {
  const [projects, setProjects] = useState<WireframeProject[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to starter projects
    }
    return STARTER_PROJECTS;
  });

  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0].id);
  const [activeStage, setActiveStage] = useState<StudioStage>('wireframes');
  const [activeScreenId, setActiveScreenId] = useState<string>(
    projects[0].screens[0]?.id || ''
  );
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota issues
    }
  }, [projects]);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0];

  const notify = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleUpdateProject = (updated: WireframeProject) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    const next = projects.find((p) => p.id === id);
    if (next) {
      setActiveScreenId(next.screens[0]?.id || '');
    }
  };

  const handleCreateProject = (name: string) => {
    const fresh = createBlankProject(name);
    setProjects((prev) => [fresh, ...prev]);
    setActiveProjectId(fresh.id);
    setActiveScreenId(fresh.screens[0]?.id || '');
    setActiveStage('research');
    notify(`Created "${fresh.name}" — start with User Research or jump to Wireframes.`);
  };

  const handleResetWorkspace = () => {
    setProjects(STARTER_PROJECTS);
    setActiveProjectId(STARTER_PROJECTS[0].id);
    setActiveScreenId(STARTER_PROJECTS[0].screens[0].id);
    window.localStorage.removeItem(STORAGE_KEY);
    notify('Workspace reset to starter mobile UX case studies.');
  };

  const handleExportBrief = () => {
    const md = generateProjectMarkdown(activeProject);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeProject.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-ux-brief.md`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported complete Design Thinking & Wireframing brief (.md).');
  };

  const handleOpenScreenFromFlow = (screenId: string) => {
    setActiveScreenId(screenId);
    setActiveStage('wireframes');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeStage={activeStage}
        onSelectStage={setActiveStage}
        onOpenTutorial={() => setTutorialOpen(true)}
      />

      <ProjectToolbar
        projects={projects}
        activeProject={activeProject}
        onSelectProject={handleSelectProject}
        onCreateProject={handleCreateProject}
        onExportBrief={handleExportBrief}
        onResetWorkspace={handleResetWorkspace}
      />

      <main className="flex-1">
        {activeStage === 'research' && (
          <ResearchView
            project={activeProject}
            onUpdateProject={handleUpdateProject}
          />
        )}

        {activeStage === 'personas' && (
          <PersonasView
            project={activeProject}
            onUpdateProject={handleUpdateProject}
          />
        )}

        {activeStage === 'flows' && (
          <UserFlowView
            project={activeProject}
            onUpdateProject={handleUpdateProject}
            onOpenWireframeScreen={handleOpenScreenFromFlow}
          />
        )}

        {activeStage === 'wireframes' && (
          <WireframeStudio
            project={activeProject}
            activeScreenId={activeScreenId}
            onSelectScreen={setActiveScreenId}
            onUpdateProject={handleUpdateProject}
            onNotify={notify}
          />
        )}

        {activeStage === 'thinking' && (
          <DesignThinkingView
            project={activeProject}
            onUpdateProject={handleUpdateProject}
            onExportBrief={handleExportBrief}
          />
        )}
      </main>

      <TutorialModal
        isOpen={tutorialOpen}
        onClose={() => setTutorialOpen(false)}
        onJumpToStage={(stage) => setActiveStage(stage)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-lg shadow-lg border border-slate-700"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
