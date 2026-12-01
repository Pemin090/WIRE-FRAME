import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Copy,
  Download,
  Grid,
  MousePointer,
  Play,
  Plus,
  Smartphone,
  Trash2
} from 'lucide-react';
import {
  WireframeBlock,
  WireframeBlockType,
  WireframeProject,
  WireframeScreen
} from '../types/studio';
import { generateScreenSvg } from '../utils/svgExport';

interface WireframeStudioProps {
  project: WireframeProject;
  activeScreenId: string;
  onSelectScreen: (screenId: string) => void;
  onUpdateProject: (updated: WireframeProject) => void;
  onNotify: (msg: string) => void;
}

const COMPONENT_PALETTE: {
  type: WireframeBlockType;
  label: string;
  defaultLabel: string;
  defaultSublabel?: string;
  defaultHeight: number;
}[] = [
  { type: 'top-bar', label: 'Top App Bar', defaultLabel: 'Screen Title', defaultSublabel: 'Action', defaultHeight: 48 },
  { type: 'search-bar', label: 'Search Input', defaultLabel: 'Search...', defaultHeight: 44 },
  { type: 'heading-text', label: 'Heading & Copy', defaultLabel: 'Section Headline', defaultSublabel: 'Supporting wireframe copy line', defaultHeight: 54 },
  { type: 'image-box', label: 'Image Box (X)', defaultLabel: 'Image Placeholder', defaultHeight: 140 },
  { type: 'map-canvas', label: 'Map / Media Frame', defaultLabel: 'Map / Interactive View', defaultSublabel: 'Pan & zoom region', defaultHeight: 150 },
  { type: 'list-card', label: 'List Row Card', defaultLabel: 'List Item Title', defaultSublabel: 'Secondary metadata line', defaultHeight: 74 },
  { type: 'grid-cards', label: '2-Column Cards', defaultLabel: 'Metric A | Metric B', defaultHeight: 84 },
  { type: 'input-field', label: 'Form Input Field', defaultLabel: 'Field Label', defaultSublabel: 'Placeholder value...', defaultHeight: 62 },
  { type: 'toggle-row', label: 'Toggle Switch Row', defaultLabel: 'Enable notification alert', defaultHeight: 46 },
  { type: 'primary-button', label: 'Primary CTA Button', defaultLabel: 'Continue', defaultHeight: 48 },
  { type: 'secondary-button', label: 'Secondary Button', defaultLabel: 'Cancel', defaultHeight: 44 },
  { type: 'tab-bar', label: 'Bottom Tab Bar', defaultLabel: 'Home | Explore | Saved | Profile', defaultHeight: 56 },
  { type: 'annotation-note', label: 'UX Sticky Note', defaultLabel: 'UX Note: Explain thumb-zone or hierarchy rationale here.', defaultHeight: 54 }
];

export function WireframeStudio({
  project,
  activeScreenId,
  onSelectScreen,
  onUpdateProject,
  onNotify
}: WireframeStudioProps) {
  const [selectedBlockId, setSelectedBlockId] = useState<string>('');
  const [showGrid, setShowGrid] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [prototypeMode, setPrototypeMode] = useState(false);
  const [navHistory, setNavHistory] = useState<string[]>([]);
  const [copiedSvg, setCopiedSvg] = useState(false);

  const activeScreen =
    project.screens.find((s) => s.id === activeScreenId) || project.screens[0] || null;

  const selectedBlock =
    activeScreen?.blocks.find((b) => b.id === selectedBlockId) || null;

  const updateActiveScreen = (patch: Partial<WireframeScreen>) => {
    if (!activeScreen) return;
    onUpdateProject({
      ...project,
      screens: project.screens.map((s) => (s.id === activeScreen.id ? { ...s, ...patch } : s))
    });
  };

  const handleAddScreen = () => {
    const num = project.screens.length + 1;
    const newScreen: WireframeScreen = {
      id: `scr-${Date.now()}`,
      code: `S${num}`,
      name: `Screen ${num}`,
      device: activeScreen?.device || 'ios',
      goal: 'Define primary screen objective',
      blocks: [
        { id: `b-${Date.now()}-1`, type: 'top-bar', label: `Screen ${num}`, sublabel: 'Back', height: 48, skeletonMode: false },
        { id: `b-${Date.now()}-2`, type: 'heading-text', label: 'Screen Heading', sublabel: 'Brief layout context', height: 54, skeletonMode: false },
        { id: `b-${Date.now()}-3`, type: 'image-box', label: 'Hero Placeholder', height: 140, skeletonMode: false },
        { id: `b-${Date.now()}-4`, type: 'primary-button', label: 'Primary Action', height: 48, skeletonMode: false }
      ]
    };
    onUpdateProject({
      ...project,
      screens: [...project.screens, newScreen]
    });
    onSelectScreen(newScreen.id);
    setSelectedBlockId('');
  };

  const handleDeleteScreen = (screenId: string) => {
    if (project.screens.length <= 1) {
      onNotify('Keep at least one wireframe screen in the project.');
      return;
    }
    const remaining = project.screens.filter((s) => s.id !== screenId);
    onUpdateProject({ ...project, screens: remaining });
    if (activeScreen?.id === screenId) {
      onSelectScreen(remaining[0].id);
      setSelectedBlockId('');
    }
  };

  const handleAddBlock = (preset: (typeof COMPONENT_PALETTE)[number]) => {
    if (!activeScreen) return;
    const newBlock: WireframeBlock = {
      id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: preset.type,
      label: preset.defaultLabel,
      sublabel: preset.defaultSublabel,
      height: preset.defaultHeight,
      skeletonMode: false
    };
    updateActiveScreen({
      blocks: [...activeScreen.blocks, newBlock]
    });
    setSelectedBlockId(newBlock.id);
  };

  const updateSelectedBlock = (patch: Partial<WireframeBlock>) => {
    if (!activeScreen || !selectedBlock) return;
    updateActiveScreen({
      blocks: activeScreen.blocks.map((b) => (b.id === selectedBlock.id ? { ...b, ...patch } : b))
    });
  };

  const moveBlock = (blockId: string, dir: -1 | 1) => {
    if (!activeScreen) return;
    const idx = activeScreen.blocks.findIndex((b) => b.id === blockId);
    const nextIdx = idx + dir;
    if (idx < 0 || nextIdx < 0 || nextIdx >= activeScreen.blocks.length) return;
    const copy = [...activeScreen.blocks];
    const [removed] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, removed);
    updateActiveScreen({ blocks: copy });
  };

  const deleteBlock = (blockId: string) => {
    if (!activeScreen) return;
    updateActiveScreen({
      blocks: activeScreen.blocks.filter((b) => b.id !== blockId)
    });
    if (selectedBlockId === blockId) {
      setSelectedBlockId('');
    }
  };

  const handlePrototypeTap = (block: WireframeBlock) => {
    if (!prototypeMode || !block.targetScreenId || !activeScreen) return;
    const exists = project.screens.some((s) => s.id === block.targetScreenId);
    if (!exists) return;
    setNavHistory((prev) => [...prev, activeScreen.id]);
    onSelectScreen(block.targetScreenId);
  };

  const handlePrototypeBack = () => {
    if (navHistory.length === 0) return;
    const prevId = navHistory[navHistory.length - 1];
    setNavHistory((prev) => prev.slice(0, -1));
    onSelectScreen(prevId);
  };

  const handleCopySvg = async () => {
    if (!activeScreen) return;
    const svg = generateScreenSvg(activeScreen);
    try {
      await navigator.clipboard.writeText(svg);
      setCopiedSvg(true);
      onNotify(`Copied ${activeScreen.code} SVG layers — paste directly into Figma or Adobe XD.`);
      window.setTimeout(() => setCopiedSvg(false), 2000);
    } catch {
      onNotify('Clipboard access blocked. Use Download .svg instead.');
    }
  };

  const handleDownloadSvg = () => {
    if (!activeScreen) return;
    const svg = generateScreenSvg(activeScreen);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeScreen.code}-${activeScreen.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded ${activeScreen.code} SVG vector artboard.`);
  };

  if (!activeScreen) return null;

  const frameWidth = activeScreen.device === 'ios' ? 360 : 340;

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-5">
      {/* Studio Sub-Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="text-xs font-mono text-slate-500">
            04. Low-Fidelity Wireframe Studio · {activeScreen.device === 'ios' ? '390×844 iOS' : '360×800 Android'}
          </div>
          <h1 className="font-display text-xl font-bold text-slate-900 mt-0.5">
            {activeScreen.code}: {activeScreen.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setPrototypeMode(false);
                setNavHistory([]);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                !prototypeMode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MousePointer className="w-3.5 h-3.5" />
              Design Canvas
            </button>
            <button
              type="button"
              onClick={() => {
                setPrototypeMode(true);
                setSelectedBlockId('');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                prototypeMode ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              Prototype Play
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border rounded-lg cursor-pointer ${
              showGrid
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            8pt Grid
          </button>

          <button
            type="button"
            onClick={() => setShowNotes((n) => !n)}
            className={`px-3 py-1.5 text-xs font-medium border rounded-lg cursor-pointer ${
              showNotes
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            UX Notes
          </button>

          <button
            type="button"
            onClick={handleCopySvg}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            {copiedSvg ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            Copy SVG for Figma
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export .svg
          </button>
        </div>
      </div>

      {/* 3-Pane Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Pane: Screens & Lo-Fi Component Palette */}
        <aside className="lg:col-span-3 space-y-5">
          {/* Screens Switcher */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-slate-900">Mobile Screens ({project.screens.length})</h2>
              <button
                type="button"
                onClick={handleAddScreen}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Screen
              </button>
            </div>
            <div className="space-y-1.5">
              {project.screens.map((scr) => {
                const isActive = scr.id === activeScreen.id;
                return (
                  <div
                    key={scr.id}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs transition-colors ${
                      isActive
                        ? 'bg-blue-50 border-blue-600 text-slate-900 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectScreen(scr.id);
                        setSelectedBlockId('');
                      }}
                      className="flex-1 text-left truncate cursor-pointer"
                    >
                      <span className="font-mono text-slate-500 mr-1.5">{scr.code}</span>
                      {scr.name}
                    </button>
                    {project.screens.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteScreen(scr.id)}
                        aria-label={`Delete ${scr.name}`}
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Low-Fidelity Wireframe Blocks */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div>
              <h2 className="text-xs font-semibold text-slate-900">Lo-Fi Component Blocks</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Click any grayscale block to append to {activeScreen.code}
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
              {COMPONENT_PALETTE.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  disabled={prototypeMode}
                  onClick={() => handleAddBlock(item)}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-white hover:border-blue-600 hover:text-slate-900 disabled:opacity-40 transition-colors flex items-center justify-between cursor-pointer disabled:cursor-not-allowed"
                >
                  <span className="truncate">{item.label}</span>
                  <Plus className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Stage: Mobile Artboard */}
        <section className="lg:col-span-6 drafting-grid border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-start min-h-[760px]">
          <div className="w-full flex items-center justify-between gap-2 mb-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Smartphone className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={activeScreen.device}
                onChange={(e) =>
                  updateActiveScreen({ device: e.target.value as 'ios' | 'android' })
                }
                className="bg-white border border-slate-300 rounded px-2 py-1 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
              >
                <option value="ios">iOS Artboard (390×844)</option>
                <option value="android">Android Artboard (360×800)</option>
              </select>
            </div>

            {prototypeMode && (
              <div className="flex items-center gap-2">
                {navHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={handlePrototypeBack}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-300 rounded text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    Back
                  </button>
                )}
                <span className="text-blue-700 font-medium">
                  Tap highlighted blue-outline links to test flow
                </span>
              </div>
            )}
          </div>

          {/* Mobile Phone Wireframe Shell */}
          <div
            style={{ width: frameWidth }}
            className={`bg-white border-2 border-slate-800 rounded-[32px] shadow-md overflow-hidden flex flex-col ${
              showGrid && !prototypeMode ? 'wireframe-8pt-grid' : ''
            }`}
          >
            {/* Status Bar */}
            <div className="h-9 px-5 flex items-center justify-between border-b border-slate-200 bg-slate-50/90 text-[11px] font-mono font-semibold text-slate-700 shrink-0">
              <span>9:41</span>
              <div className="w-16 h-3 rounded-full bg-slate-200 border border-slate-300" />
              <span>100%</span>
            </div>

            {/* Wireframe Blocks Stack */}
            <div className="p-3.5 space-y-2.5 flex-1 min-h-[600px]">
              {activeScreen.blocks.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center border border-dashed border-slate-300 rounded-lg p-4">
                  <p className="text-xs font-medium text-slate-700">Empty Wireframe Artboard</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Click any Lo-Fi Component Block on the left to start structuring this screen.
                  </p>
                </div>
              ) : (
                activeScreen.blocks.map((block) => {
                  if (block.type === 'annotation-note' && !showNotes) return null;
                  const isSelected = !prototypeMode && selectedBlockId === block.id;
                  const isLinkActive = prototypeMode && Boolean(block.targetScreenId);

                  return (
                    <div
                      key={block.id}
                      onClick={() => {
                        if (prototypeMode) {
                          handlePrototypeTap(block);
                        } else {
                          setSelectedBlockId(block.id);
                        }
                      }}
                      className={`relative transition-all ${
                        prototypeMode
                          ? isLinkActive
                            ? 'cursor-pointer ring-2 ring-blue-500/70 hover:ring-blue-600 rounded-md'
                            : 'cursor-default'
                          : isSelected
                            ? 'cursor-pointer ring-2 ring-blue-600 rounded-md'
                            : 'cursor-pointer hover:ring-1 hover:ring-slate-400 rounded-md'
                      }`}
                    >
                      <WireframeBlockRenderer block={block} />

                      {!prototypeMode && block.targetScreenId && (
                        <span className="absolute top-1 right-1.5 text-[9px] font-mono font-semibold text-blue-700 bg-blue-50 px-1 rounded">
                          → {project.screens.find((s) => s.id === block.targetScreenId)?.code || 'Link'}
                        </span>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Home Indicator */}
            <div className="h-5 flex items-center justify-center shrink-0">
              <div className="w-28 h-1 rounded-full bg-slate-300" />
            </div>
          </div>
        </section>

        {/* Right Pane: Screen Metadata & Block Inspector */}
        <aside className="lg:col-span-3 space-y-5">
          {/* Active Screen Properties */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-900">Screen Details</div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Screen Name</label>
              <input
                type="text"
                value={activeScreen.name}
                onChange={(e) => updateActiveScreen({ name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Screen UX Goal</label>
              <textarea
                rows={2}
                value={activeScreen.goal}
                onChange={(e) => updateActiveScreen({ goal: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          {/* Selected Component Inspector */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
            {!selectedBlock ? (
              <div className="text-center py-6 space-y-1">
                <p className="text-xs font-semibold text-slate-800">No Component Selected</p>
                <p className="text-[11px] text-slate-500">
                  Click any element inside the mobile wireframe to edit copy, height, skeleton lines, or screen tap links.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div className="text-xs font-semibold text-slate-900">
                    Block Inspector
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveBlock(selectedBlock.id, -1)}
                      aria-label="Move component up"
                      className="p-1 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-100 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(selectedBlock.id, 1)}
                      aria-label="Move component down"
                      className="p-1 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-100 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBlock(selectedBlock.id)}
                      aria-label="Delete component"
                      className="p-1 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Primary Label / Copy
                    </label>
                    <input
                      type="text"
                      value={selectedBlock.label}
                      onChange={(e) => updateSelectedBlock({ label: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Secondary Sublabel
                    </label>
                    <input
                      type="text"
                      value={selectedBlock.sublabel || ''}
                      onChange={(e) => updateSelectedBlock({ sublabel: e.target.value })}
                      placeholder="Optional subtitle or action..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-1">
                      <span>Block Height</span>
                      <span className="font-mono tabular-nums text-slate-800">{selectedBlock.height}px</span>
                    </div>
                    <input
                      type="range"
                      min={36}
                      max={220}
                      step={4}
                      value={selectedBlock.height}
                      onChange={(e) => updateSelectedBlock({ height: Number(e.target.value) })}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <label className="flex items-center justify-between gap-2 text-xs text-slate-700 pt-1 cursor-pointer">
                    <span>Render as Skeleton Bars</span>
                    <input
                      type="checkbox"
                      checked={selectedBlock.skeletonMode}
                      onChange={(e) => updateSelectedBlock({ skeletonMode: e.target.checked })}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                    />
                  </label>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Prototype Tap Destination
                    </label>
                    <select
                      value={selectedBlock.targetScreenId || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ targetScreenId: e.target.value || undefined })
                      }
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                    >
                      <option value="">No navigation link</option>
                      {project.screens
                        .filter((s) => s.id !== activeScreen.id)
                        .map((s) => (
                          <option key={s.id} value={s.id}>
                            Navigate to {s.code}: {s.name}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      UX Rationale Note
                    </label>
                    <textarea
                      rows={2}
                      value={selectedBlock.uxNote || ''}
                      onChange={(e) => updateSelectedBlock({ uxNote: e.target.value })}
                      placeholder="Document why this block is placed here..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function WireframeBlockRenderer({ block }: { block: WireframeBlock }) {
  const style = { minHeight: `${block.height}px` };

  if (block.type === 'top-bar') {
    return (
      <div
        style={style}
        className="px-3 flex items-center justify-between border-b-2 border-slate-700 bg-white"
      >
        <span className="text-xs font-bold text-slate-900 truncate">{block.label}</span>
        {block.sublabel && (
          <span className="text-[11px] font-medium text-slate-600 border border-slate-400 rounded px-2 py-0.5 shrink-0">
            {block.sublabel}
          </span>
        )}
      </div>
    );
  }

  if (block.type === 'search-bar') {
    return (
      <div
        style={style}
        className="px-3 flex items-center gap-2 border-2 border-slate-500 rounded-lg bg-slate-100"
      >
        <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-600 shrink-0" />
        {block.skeletonMode ? (
          <div className="h-2.5 w-36 bg-slate-300 rounded" />
        ) : (
          <span className="text-xs text-slate-600 truncate">{block.label}</span>
        )}
      </div>
    );
  }

  if (block.type === 'image-box' || block.type === 'map-canvas') {
    return (
      <div
        style={style}
        className="relative border-2 border-slate-600 rounded-md bg-slate-100 flex items-center justify-center overflow-hidden"
      >
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="#CBD5E1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="#CBD5E1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative z-10 bg-white/95 border border-slate-400 rounded px-2.5 py-1 text-center max-w-[85%]">
          <div className="text-[11px] font-semibold text-slate-800 truncate">{block.label}</div>
          {block.sublabel && (
            <div className="text-[10px] text-slate-500 truncate">{block.sublabel}</div>
          )}
        </div>
      </div>
    );
  }

  if (block.type === 'heading-text') {
    return (
      <div style={style} className="px-1 py-1.5 flex flex-col justify-center">
        {block.skeletonMode ? (
          <div className="space-y-2">
            <div className="h-3.5 w-44 bg-slate-400 rounded" />
            <div className="h-2.5 w-60 bg-slate-200 rounded" />
          </div>
        ) : (
          <>
            <div className="text-sm font-bold text-slate-900 leading-snug">{block.label}</div>
            {block.sublabel && (
              <div className="text-[11px] text-slate-600 mt-0.5">{block.sublabel}</div>
            )}
          </>
        )}
      </div>
    );
  }

  if (block.type === 'list-card') {
    return (
      <div
        style={style}
        className="p-2.5 border-2 border-slate-500 rounded-lg bg-white flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded border border-slate-400 bg-slate-100 shrink-0 flex items-center justify-center text-[10px] font-mono text-slate-500">
          IMG
        </div>
        <div className="flex-1 min-w-0">
          {block.skeletonMode ? (
            <div className="space-y-1.5">
              <div className="h-2.5 w-32 bg-slate-400 rounded" />
              <div className="h-2 w-24 bg-slate-200 rounded" />
            </div>
          ) : (
            <>
              <div className="text-xs font-bold text-slate-900 truncate">{block.label}</div>
              {block.sublabel && (
                <div className="text-[11px] text-slate-600 truncate">{block.sublabel}</div>
              )}
            </>
          )}
        </div>
        <span className="text-slate-400 text-xs font-mono shrink-0">&gt;</span>
      </div>
    );
  }

  if (block.type === 'grid-cards') {
    const parts = block.label.split('|').map((s) => s.trim());
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {[0, 1].map((col) => (
          <div
            key={col}
            style={style}
            className="p-2.5 border-2 border-slate-500 rounded-lg bg-slate-50 flex flex-col justify-center"
          >
            {block.skeletonMode ? (
              <div className="space-y-1.5">
                <div className="h-2.5 w-16 bg-slate-400 rounded" />
                <div className="h-2 w-12 bg-slate-200 rounded" />
              </div>
            ) : (
              <div className="text-[11px] font-semibold text-slate-800 leading-snug">
                {parts[col] || `Card ${col + 1}`}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (block.type === 'input-field') {
    return (
      <div style={style} className="space-y-1 flex flex-col justify-center">
        <div className="text-[11px] font-semibold text-slate-800">{block.label}</div>
        <div className="h-9 px-2.5 border-2 border-slate-500 rounded-md bg-white flex items-center text-xs text-slate-500">
          {block.skeletonMode ? (
            <div className="h-2 w-28 bg-slate-200 rounded" />
          ) : (
            block.sublabel || 'Enter text...'
          )}
        </div>
      </div>
    );
  }

  if (block.type === 'toggle-row') {
    return (
      <div
        style={style}
        className="px-3 border border-slate-400 rounded-lg bg-white flex items-center justify-between gap-2"
      >
        <span className="text-xs font-medium text-slate-800 truncate">{block.label}</span>
        <div className="w-9 h-5 rounded-full border-2 border-slate-700 bg-slate-200 p-0.5 flex items-center justify-end shrink-0">
          <div className="w-3 h-3 rounded-full bg-slate-800" />
        </div>
      </div>
    );
  }

  if (block.type === 'primary-button') {
    return (
      <div
        style={style}
        className="px-4 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-semibold"
      >
        {block.label}
      </div>
    );
  }

  if (block.type === 'secondary-button') {
    return (
      <div
        style={style}
        className="px-4 rounded-lg border-2 border-slate-700 bg-white text-slate-900 flex items-center justify-center text-xs font-semibold"
      >
        {block.label}
      </div>
    );
  }

  if (block.type === 'tab-bar') {
    const tabs = block.label.split('|').map((s) => s.trim());
    return (
      <div
        style={style}
        className="border-t-2 border-slate-700 bg-slate-50 grid grid-cols-4 items-center px-1 pt-1"
      >
        {tabs.slice(0, 4).map((t, i) => (
          <div key={i} className="flex flex-col items-center justify-center gap-1">
            <div
              className={`w-4 h-4 rounded-sm border border-slate-700 ${
                i === 0 ? 'bg-slate-800' : 'bg-white'
              }`}
            />
            <span className="text-[10px] font-medium text-slate-700 truncate max-w-full">
              {t}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // annotation-note
  return (
    <div
      style={style}
      className="px-3 py-2 border border-dashed border-blue-500 bg-blue-50/70 rounded-md flex items-center text-[11px] text-blue-900 leading-snug"
    >
      {block.label}
    </div>
  );
}
