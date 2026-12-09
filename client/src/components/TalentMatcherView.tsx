import { useState } from 'react';
import { Check, MapPin, Plus, Sparkles, UserCheck, Eye, Clock } from 'lucide-react';
import type { CandidateEvaluation, SimulationResult } from '../types';

interface TalentMatcherViewProps {
  simulation: SimulationResult;
  onToggleShortlist: (roleId: string, employeeId: string, action: 'add' | 'remove') => Promise<void>;
  onInspectEmployee: (employeeId: string) => void;
}

export function TalentMatcherView({
  simulation,
  onToggleShortlist,
  onInspectEmployee
}: TalentMatcherViewProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(simulation.rolePlans[0]?.roleId || '');

  const activeRole =
    simulation.rolePlans.find(r => r.roleId === selectedRoleId) || simulation.rolePlans[0];

  if (!activeRole) return null;

  const assignedIds = new Set(activeRole.assignedCandidates.map(c => c.employeeId));

  const renderCandidateCard = (candidate: CandidateEvaluation, isAssigned: boolean) => {
    const tierStyles =
      candidate.readinessTier === 'Ready Now'
        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
        : candidate.readinessTier === 'Reskillable'
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : 'bg-slate-100 text-slate-600 border-slate-200';

    return (
      <div
        key={candidate.employeeId}
        className={`rounded-xl border p-4 transition ${
          isAssigned ? 'border-blue-300 bg-blue-50/30' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {candidate.employeeId}
              </span>
              <h4 className="text-sm font-bold text-slate-900">{candidate.name}</h4>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${tierStyles}`}>
                {candidate.readinessTier} · {candidate.matchScore}%
              </span>
              {candidate.isShortlisted && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#0B1F3A] text-white">
                  HR Shortlisted
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 mt-1">
              {candidate.currentRole} · <strong>{candidate.currentBU}</strong> ({candidate.grade})
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {candidate.mobilityNote}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> Deploy in {candidate.weeksToDeploy} wks
              </span>
              <span>Perf: {candidate.performanceScore}/100</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onInspectEmployee(candidate.employeeId)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              <Eye className="w-3.5 h-3.5" /> 360° Profile
            </button>

            <button
              onClick={() =>
                onToggleShortlist(
                  activeRole.roleId,
                  candidate.employeeId,
                  candidate.isShortlisted ? 'remove' : 'add'
                )
              }
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                candidate.isShortlisted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#0B1F3A] text-white hover:bg-[#15315B]'
              }`}
            >
              {candidate.isShortlisted ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Shortlisted
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" /> Shortlist
                </>
              )}
            </button>
          </div>
        </div>

        {/* Transparent Skill & Inference Breakdown */}
        <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-2">
          {candidate.skillBreakdown.map(sb => (
            <div key={sb.skillId} className="text-[11px] bg-white/90 border border-slate-200 rounded-lg p-2">
              <div className="flex justify-between font-medium text-slate-800">
                <span className="truncate pr-2">{sb.skillName}</span>
                <span className="font-mono shrink-0">
                  L{sb.effectiveLevel}/{sb.requiredLevel}
                </span>
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5 truncate" title={sb.matchSource}>
                {sb.matchSource}
              </div>
            </div>
          ))}
        </div>

        {candidate.missingGaps.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-3 py-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>
              <strong>Reskill Path ({candidate.trainingWeeks} wks · ₹{candidate.trainingCostLakhs}L):</strong>{' '}
              {candidate.missingGaps.map(g => g.training.title).join(' + ')}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Target Roles in Scenario */}
      <div className="lg:col-span-4 space-y-3">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Target Expansion Roles ({simulation.rolePlans.length})
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Select a role to inspect ranked internal matches, adjacent skill inferences & external gap.
          </p>
        </div>

        {simulation.rolePlans.map(role => {
          const isSelected = role.roleId === activeRole.roleId;
          return (
            <button
              key={role.roleId}
              onClick={() => setSelectedRoleId(role.roleId)}
              className={`w-full text-left rounded-xl border p-4 transition ${
                isSelected
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-md'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-bold">{role.title}</h4>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded font-semibold shrink-0 ${
                    isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  Need: {role.headcount}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                <span
                  className={`px-2 py-0.5 rounded-full font-medium ${
                    isSelected ? 'bg-emerald-500/25 text-emerald-100' : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {role.readyCount} Ready
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-medium ${
                    isSelected ? 'bg-amber-400/25 text-amber-100' : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {role.reskillCount} Reskill
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-medium ${
                    isSelected ? 'bg-rose-500/30 text-rose-100' : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {role.externalCount} Ext Hire
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Candidate Matches */}
      <div className="lg:col-span-8 space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#D71920]" />
                {activeRole.title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Required:{' '}
                {activeRole.requiredSkills
                  .map(s => `${s.skillName} (L${s.minLevel}, ${Math.round(s.weight * 100)}%)`)
                  .join(' · ')}
              </p>
            </div>
            <div className="text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg text-slate-700 self-start">
              Assigned {activeRole.assignedCandidates.length} / {activeRole.headcount} · Ext Gap: {activeRole.externalCount}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {activeRole.topBenchCandidates.map(c => renderCandidateCard(c, assignedIds.has(c.employeeId)))}
        </div>
      </div>
    </div>
  );
}
