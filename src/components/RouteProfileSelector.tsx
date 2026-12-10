import React from 'react';
import { BatteryCharging, Crosshair, Scale, ShieldCheck } from 'lucide-react';
import type { RouteProfile, RouteResult } from '../services/routingApi';
import { getRouteProfileDefinition, ROUTE_PROFILES } from '../services/routeProfiles';

interface RouteProfileSelectorProps {
  value: RouteProfile;
  disabled?: boolean;
  comparisons?: Partial<Record<RouteProfile, RouteResult>>;
  isPickingTarget?: boolean;
  onChange: (profile: RouteProfile) => void;
  onToggleTargetPicker?: () => void;
}

const PROFILE_ICONS: Record<RouteProfile, React.ElementType> = {
  balanced: Scale,
  safest: ShieldCheck,
  energy_saver: BatteryCharging
};

export const RouteProfileSelector: React.FC<RouteProfileSelectorProps> = ({
  value,
  disabled = false,
  comparisons,
  isPickingTarget = false,
  onChange,
  onToggleTargetPicker
}) => (
  <section className="tactical-panel rounded-xl border border-slate-800 bg-slate-950/70 p-3" aria-label="Route strategy">
    <div className="mb-2 flex items-center justify-between gap-2">
      <div>
        <span className="mission-eyebrow">V2 mission strategy</span>
        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-100">Route objective</h3>
      </div>
      <span className="badge-system text-[9px]">Python A*</span>
    </div>
    <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Route objective">
      {ROUTE_PROFILES.map(({ id, label, description }) => {
        const Icon = PROFILE_ICONS[id];
        return <button
          key={id}
          type="button"
          role="radio"
          aria-checked={value === id}
          disabled={disabled}
          title={description}
          onClick={() => onChange(id)}
          className={`min-w-0 rounded-lg border px-2 py-2 text-left transition-colors disabled:cursor-wait disabled:opacity-60 ${
            value === id
              ? 'border-cyan-400/60 bg-cyan-500/10 text-cyan-100'
              : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
          }`}
        >
          <Icon className="mb-1 h-3.5 w-3.5" />
          <span className="block truncate text-[10px] font-bold uppercase tracking-wide">{label}</span>
          {comparisons?.[id]?.feasible && (
            <span className="mt-1 block text-[9px] font-mono text-slate-400">
              {comparisons[id]!.distance_m.toFixed(1)} m · {comparisons[id]!.energy_wh.toFixed(1)} Wh · {(comparisons[id]!.risk_score * 100).toFixed(0)}%
            </span>
          )}
        </button>;
      })}
    </div>
    <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
      {getRouteProfileDefinition(value).description}
    </p>
    {onToggleTargetPicker && (
      <button
        type="button"
        disabled={disabled}
        aria-pressed={isPickingTarget}
        onClick={onToggleTargetPicker}
        className={`mt-2 flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-wide transition-colors disabled:cursor-wait disabled:opacity-60 ${
          isPickingTarget
            ? 'border-orange-400 bg-orange-500/15 text-orange-200'
            : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200'
        }`}
      >
        <Crosshair className="h-3.5 w-3.5" />
        {isPickingTarget ? 'Click a target on the map' : 'Choose target on map'}
      </button>
    )}
  </section>
);
