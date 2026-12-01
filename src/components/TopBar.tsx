import { StudioStage } from '../types/studio';

interface TopBarProps {
  activeStage: StudioStage;
  onSelectStage: (stage: StudioStage) => void;
  onOpenTutorial: () => void;
}

const NAV_ITEMS: { id: StudioStage; label: string }[] = [
  { id: 'research', label: 'Research' },
  { id: 'personas', label: 'Personas' },
  { id: 'flows', label: 'User Flows' },
  { id: 'wireframes', label: 'Wireframes' },
  { id: 'thinking', label: 'Design Thinking' }
];

export function TopBar({ activeStage, onSelectStage, onOpenTutorial }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectStage('wireframes')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 cursor-pointer"
        >
          WireframeLab
        </button>

        <nav
          aria-label="Design planning stages"
          className="flex items-center gap-6 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeStage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStage(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenTutorial}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Task Tutorial
          </button>
        </div>
      </div>
    </header>
  );
}
