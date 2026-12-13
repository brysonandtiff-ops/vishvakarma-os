import type { ReactNode } from 'react';
import { Eye, EyeOff, Magnet, Minus, Plus } from 'lucide-react';
import { STATUS_TOOL_HINTS, TOUCH_POINTER_MODALITY_HINT, TOUCH_STATUS_HINTS, TOOL_META } from '@/editor/toolMeta';
import { useCoarsePointer } from '@/hooks/useCoarsePointer';
import { useReliablePress } from '@/hooks/useReliablePress';
import type { ToolType, WorkspaceMode } from '@/types';
import { planTierLabel, type PlanTier } from '@/config/billingPlans';
import EditorMantraToggle from '@/components/editor/EditorMantraToggle';

function StatusActionButton({
  label,
  title,
  active,
  onPress,
  children,
}: {
  label: string;
  title?: string;
  active?: boolean;
  onPress?: () => void;
  children: ReactNode;
}) {
  const pressHandlers = useReliablePress(onPress);

  return (
    <button
      type="button"
      className={`ws-status-item touch-target touch-manipulation shrink-0 hover:text-ws-text ${active ? 'active' : ''}`}
      aria-label={label}
      aria-pressed={active}
      title={title ?? label}
      {...pressHandlers}
    >
      {children}
    </button>
  );
}

export default function StatusBar({
  currentTool,
  wallCount,
  openingCount,
  mousePos,
  snapEnabled,
  dimensionVisibility,
  canvasZoom,
  planTier,
  onToggleDimensions,
  onResetViewport,
  onZoomIn,
  onZoomOut,
}: {
  currentTool: ToolType;
  workspaceMode?: WorkspaceMode;
  wallCount: number;
  openingCount: number;
  mousePos: { x: number; y: number };
  snapEnabled: boolean;
  dimensionVisibility: boolean;
  canvasZoom?: number;
  planTier?: PlanTier;
  onToggleDimensions: () => void;
  onResetViewport?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
}) {
  const isCoarsePointer = useCoarsePointer();
  const meta = TOOL_META[currentTool];
  const ToolIcon = meta?.icon;
  const hint = isCoarsePointer ? TOUCH_STATUS_HINTS[currentTool] : STATUS_TOOL_HINTS[currentTool];
  const coarseHintTitle = isCoarsePointer ? `${hint} — ${TOUCH_POINTER_MODALITY_HINT}` : hint;
  return (
    <div className="ws-status-bar" role="group" aria-label="Drawing controls and measurements">
      <div className="flex shrink-0 items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-primary" title={coarseHintTitle}>
        {ToolIcon && <ToolIcon className="h-4 w-4" aria-hidden />}
        <strong>{meta.label}</strong>
      </div>
      <span className="hidden min-w-0 truncate lg:block" title={coarseHintTitle}>{hint}</span>
      {planTier && (
        <span
          data-testid="editor-plan-tier"
          aria-label={`Current plan: ${planTierLabel(planTier)}`}
          className="shrink-0 rounded-md border border-ws-border px-2 py-1 text-xs font-medium text-ws-text"
        >
          {planTierLabel(planTier)}
        </span>
      )}
      <div className="ws-status-divider" />
      {canvasZoom !== undefined && (
        <>
          <div role="group" aria-label="Canvas zoom" className="flex shrink-0 items-center rounded-md border border-ws-border bg-ws-toolbar px-1">
            <span className="px-1 text-xs font-medium text-ws-text" aria-hidden="true">Zoom</span>
            {onZoomOut && <StatusActionButton label="Zoom out" onPress={onZoomOut}><Minus className="h-4 w-4" aria-hidden /></StatusActionButton>}
            <span className="min-w-[5ch] text-center font-mono tabular-nums text-ws-text">{Math.round(canvasZoom * 100)}%</span>
            {onZoomIn && <StatusActionButton label="Zoom in" onPress={onZoomIn}><Plus className="h-4 w-4" aria-hidden /></StatusActionButton>}
            {onResetViewport && (
              <StatusActionButton label="Reset canvas view" onPress={onResetViewport}>
                Reset view
              </StatusActionButton>
            )}
          </div>
          <div className="ws-status-divider" />
        </>
      )}
      <div className={`ws-status-item shrink-0 ${snapEnabled ? 'active' : ''}`} title="Hold Shift while drawing to force orthogonal walls; ⇧S toggles snap from keyboard.">
        <Magnet className="h-3 w-3" aria-hidden />
        <span>{snapEnabled ? 'Snap ON' : 'Snap OFF'}</span>
      </div>
      <div className="ws-status-divider" />
      <StatusActionButton
        label="Toggle dimension lines"
        title="Toggle dimension lines (⇧D)"
        active={dimensionVisibility}
        onPress={onToggleDimensions}
      >
        {dimensionVisibility ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
        <span>{dimensionVisibility ? 'Dims ON' : 'Dims OFF'}</span>
      </StatusActionButton>
      <div className="ws-status-item shrink-0">
        <span>X</span><span className="text-ws-text">{mousePos.x.toFixed(0)}</span>
        <span className="mx-0.5">·</span>
        <span>Y</span><span className="text-ws-text">{mousePos.y.toFixed(0)}</span>
      </div>
      <div className="ws-status-divider" />
      <div className="ws-status-item shrink-0">
        <span>Walls:</span><span className="text-ws-text">{wallCount}</span>
        <span className="mx-0.5">·</span>
        <span>Openings:</span><span className="text-ws-text">{openingCount}</span>
      </div>
      <div className="ws-status-divider" />
      <div className="ml-auto flex items-center gap-2">
        {isCoarsePointer && <EditorMantraToggle />}
      </div>
    </div>
  );
}
