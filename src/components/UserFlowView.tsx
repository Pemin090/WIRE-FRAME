import { useRef, useState } from 'react';
import { ArrowRight, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { FlowEdge, FlowNode, FlowNodeKind, WireframeProject } from '../types/studio';

interface UserFlowViewProps {
  project: WireframeProject;
  onUpdateProject: (updated: WireframeProject) => void;
  onOpenWireframeScreen: (screenId: string) => void;
}

const NODE_KIND_LABELS: Record<FlowNodeKind, string> = {
  entry: 'Entry Trigger',
  screen: 'Mobile Screen',
  decision: 'Decision Branch',
  action: 'User Action',
  outcome: 'Outcome State'
};

export function UserFlowView({
  project,
  onUpdateProject,
  onOpenWireframeScreen
}: UserFlowViewProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(project.flowNodes[0]?.id || '');
  const [simStepIndex, setSimStepIndex] = useState<number | null>(null);
  const [connectTargetId, setConnectTargetId] = useState<string>('');
  const [connectLabel, setConnectLabel] = useState<string>('Tap');

  const draggingRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const selectedNode = project.flowNodes.find((n) => n.id === selectedNodeId) || null;
  const simActiveNodeId =
    simStepIndex !== null && project.flowNodes[simStepIndex]
      ? project.flowNodes[simStepIndex].id
      : null;

  const handlePointerDown = (e: React.PointerEvent, node: FlowNode) => {
    e.stopPropagation();
    setSelectedNodeId(node.id);
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    draggingRef.current = {
      id: node.id,
      offsetX: e.clientX - rect.left - node.x,
      offsetY: e.clientY - rect.top - node.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const nextX = Math.max(16, Math.min(rect.width - 190, e.clientX - rect.left - draggingRef.current.offsetX));
    const nextY = Math.max(16, Math.min(rect.height - 96, e.clientY - rect.top - draggingRef.current.offsetY));
    const draggedId = draggingRef.current.id;
    onUpdateProject({
      ...project,
      flowNodes: project.flowNodes.map((n) =>
        n.id === draggedId ? { ...n, x: Math.round(nextX / 8) * 8, y: Math.round(nextY / 8) * 8 } : n
      )
    });
  };

  const handlePointerUp = () => {
    draggingRef.current = null;
  };

  const handleAddNode = (kind: FlowNodeKind) => {
    const count = project.flowNodes.length;
    const newNode: FlowNode = {
      id: `fn-${Date.now()}`,
      kind,
      title: kind === 'decision' ? 'Condition?' : `${NODE_KIND_LABELS[kind]} ${count + 1}`,
      subtitle: 'Describe step or screen state',
      x: 100 + (count % 4) * 210,
      y: 90 + Math.floor(count / 4) * 140
    };
    onUpdateProject({
      ...project,
      flowNodes: [...project.flowNodes, newNode]
    });
    setSelectedNodeId(newNode.id);
  };

  const updateSelectedNode = (patch: Partial<FlowNode>) => {
    if (!selectedNode) return;
    onUpdateProject({
      ...project,
      flowNodes: project.flowNodes.map((n) => (n.id === selectedNode.id ? { ...n, ...patch } : n))
    });
  };

  const handleDeleteNode = (id: string) => {
    const nextNodes = project.flowNodes.filter((n) => n.id !== id);
    const nextEdges = project.flowEdges.filter((e) => e.from !== id && e.to !== id);
    onUpdateProject({
      ...project,
      flowNodes: nextNodes,
      flowEdges: nextEdges
    });
    setSelectedNodeId(nextNodes[0]?.id || '');
  };

  const handleAddEdge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedNode || !connectTargetId || connectTargetId === selectedNode.id) return;
    const exists = project.flowEdges.some(
      (edge) => edge.from === selectedNode.id && edge.to === connectTargetId
    );
    if (exists) return;
    const newEdge: FlowEdge = {
      id: `fe-${Date.now()}`,
      from: selectedNode.id,
      to: connectTargetId,
      label: connectLabel.trim() || undefined
    };
    onUpdateProject({
      ...project,
      flowEdges: [...project.flowEdges, newEdge]
    });
    setConnectTargetId('');
  };

  const handleRemoveEdge = (edgeId: string) => {
    onUpdateProject({
      ...project,
      flowEdges: project.flowEdges.filter((e) => e.id !== edgeId)
    });
  };

  const handleAutoArrange = () => {
    const arranged = project.flowNodes.map((n, idx) => ({
      ...n,
      x: 56 + (idx % 4) * 240,
      y: 64 + Math.floor(idx / 4) * 150
    }));
    onUpdateProject({ ...project, flowNodes: arranged });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <div className="text-xs font-mono text-slate-500">03. User Flows & Task Architecture</div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-1 text-balance">
            Map Mobile User Flows Before Drawing Screens
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Drag nodes on the drafting canvas, define decision branches, and link flow screens directly to your low-fidelity wireframes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleAddNode('screen')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Screen Node
          </button>
          <button
            type="button"
            onClick={() => handleAddNode('decision')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Decision Node
          </button>
          <button
            type="button"
            onClick={handleAutoArrange}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Tidy Grid
          </button>
          <button
            type="button"
            onClick={() => {
              if (project.flowNodes.length === 0) return;
              if (simStepIndex === null) {
                setSimStepIndex(0);
              } else if (simStepIndex < project.flowNodes.length - 1) {
                setSimStepIndex(simStepIndex + 1);
              } else {
                setSimStepIndex(null);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            {simStepIndex === null
              ? 'Step-Through Flow'
              : simStepIndex < project.flowNodes.length - 1
                ? `Next Step (${simStepIndex + 1}/${project.flowNodes.length})`
                : 'Finish Walkthrough'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Canvas */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Drag nodes to arrange sequence · Click any node to edit or wire branches</span>
            <span className="font-mono tabular-nums">
              {project.flowNodes.length} nodes · {project.flowEdges.length} connections
            </span>
          </div>

          <div
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative w-full h-[460px] drafting-grid overflow-auto select-none"
          >
            <svg className="absolute inset-0 w-[1200px] h-[460px] pointer-events-none">
              <defs>
                <marker
                  id="flow-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
              </defs>

              {project.flowEdges.map((edge) => {
                const fromNode = project.flowNodes.find((n) => n.id === edge.from);
                const toNode = project.flowNodes.find((n) => n.id === edge.to);
                if (!fromNode || !toNode) return null;

                const startX = fromNode.x + 176;
                const startY = fromNode.y + 38;
                const endX = toNode.x;
                const endY = toNode.y + 38;
                const midX = (startX + endX) / 2;
                const pathD = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

                return (
                  <g key={edge.id}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#64748B"
                      strokeWidth="1.75"
                      markerEnd="url(#flow-arrow)"
                    />
                    {edge.label && (
                      <g>
                        <rect
                          x={midX - 42}
                          y={(startY + endY) / 2 - 11}
                          width="84"
                          height="20"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#CBD5E1"
                          strokeWidth="1"
                        />
                        <text
                          x={midX}
                          y={(startY + endY) / 2 + 3}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="DM Sans, sans-serif"
                          fill="#334155"
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {project.flowNodes.map((node) => {
              const isSelected = node.id === selectedNodeId;
              const isSimActive = node.id === simActiveNodeId;
              const linkedScreen = project.screens.find((s) => s.id === node.linkedScreenId);

              return (
                <div
                  key={node.id}
                  onPointerDown={(e) => handlePointerDown(e, node)}
                  style={{ left: node.x, top: node.y }}
                  className={`absolute w-44 rounded-lg border p-3 cursor-grab active:cursor-grabbing transition-shadow ${
                    isSimActive
                      ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-600/30'
                      : isSelected
                        ? 'bg-white border-blue-600 shadow-md'
                        : 'bg-white border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-slate-500">
                    <span>{NODE_KIND_LABELS[node.kind]}</span>
                    {linkedScreen && <span className="text-blue-600 font-semibold">{linkedScreen.code}</span>}
                  </div>
                  <div className="text-xs font-bold text-slate-900 mt-1 truncate">{node.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">{node.subtitle}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Inspector */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          {!selectedNode ? (
            <div className="text-sm text-slate-500 py-8 text-center">
              Select a node on the flow canvas to inspect properties and connections.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <div className="text-xs font-mono text-slate-500">Flow Node Inspector</div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {selectedNode.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteNode(selectedNode.id)}
                  aria-label="Delete flow node"
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Node Type</label>
                  <select
                    value={selectedNode.kind}
                    onChange={(e) => updateSelectedNode({ kind: e.target.value as FlowNodeKind })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                  >
                    {Object.entries(NODE_KIND_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={selectedNode.title}
                    onChange={(e) => updateSelectedNode({ title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Step Description</label>
                  <input
                    type="text"
                    value={selectedNode.subtitle}
                    onChange={(e) => updateSelectedNode({ subtitle: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Linked Wireframe Screen
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={selectedNode.linkedScreenId || ''}
                      onChange={(e) =>
                        updateSelectedNode({ linkedScreenId: e.target.value || undefined })
                      }
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                    >
                      <option value="">None linked</option>
                      {project.screens.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.code}: {s.name}
                        </option>
                      ))}
                    </select>
                    {selectedNode.linkedScreenId && (
                      <button
                        type="button"
                        onClick={() => onOpenWireframeScreen(selectedNode.linkedScreenId!)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Open
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Outgoing Connections */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="text-xs font-semibold text-slate-900">Outgoing Branches</div>
                <div className="space-y-1.5">
                  {project.flowEdges
                    .filter((e) => e.from === selectedNode.id)
                    .map((edge) => {
                      const target = project.flowNodes.find((n) => n.id === edge.to);
                      return (
                        <div
                          key={edge.id}
                          className="flex items-center justify-between gap-2 text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                        >
                          <span className="truncate text-slate-700">
                            {edge.label ? `${edge.label} → ` : '→ '}
                            <strong className="text-slate-900">{target?.title || 'Unknown'}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveEdge(edge.id)}
                            className="text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                </div>

                <form onSubmit={handleAddEdge} className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={connectTargetId}
                      onChange={(e) => setConnectTargetId(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    >
                      <option value="">Connect to...</option>
                      {project.flowNodes
                        .filter((n) => n.id !== selectedNode.id)
                        .map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.title}
                          </option>
                        ))}
                    </select>
                    <input
                      type="text"
                      value={connectLabel}
                      onChange={(e) => setConnectLabel(e.target.value)}
                      placeholder="Trigger label"
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!connectTargetId}
                    className="w-full py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Add Flow Connection
                  </button>
                </form>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
