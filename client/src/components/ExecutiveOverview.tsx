import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  IndianRupee,
  Layers,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users
} from 'lucide-react';
import type { SimulationResult } from '../types';

interface ExecutiveOverviewProps {
  simulation: SimulationResult;
  internalTransferRatio: number;
  maxReskillWeeks: number;
  onChangeRatio: (val: number) => void;
  onChangeMaxWeeks: (val: number) => void;
  onNavigateTab: (tab: 'overview' | 'matcher' | 'workforce' | 'cohorts') => void;
}

export function ExecutiveOverview({
  simulation,
  internalTransferRatio,
  maxReskillWeeks,
  onChangeRatio,
  onChangeMaxWeeks,
  onNavigateTab
}: ExecutiveOverviewProps) {
  const { scenario, summary, quarterlyForecast, skillGapMatrix, buSourceDistribution } = simulation;
  const maxDemand = Math.max(...quarterlyForecast.map(q => q.demand), 1);
  const totalInternalSources = Math.max(
    1,
    buSourceDistribution.reduce((acc, item) => acc + item.count, 0)
  );

  return (
    <div className="space-y-6">
      {/* Scenario Context & Make-vs-Buy Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0B1F3A] text-white">
                {scenario.businessUnit}
              </span>
              <span className="text-xs font-medium text-slate-600">
                Target Location: <strong className="text-slate-900">{scenario.targetLocation}</strong>
              </span>
              <span className="text-xs font-medium text-slate-600">
                · Horizon: <strong className="text-slate-900">{scenario.horizonMonths} Months</strong>
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">{scenario.title}</h2>
            <p className="text-xs text-slate-600">{scenario.strategicDriver}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 bg-slate-50 border border-slate-200 rounded-xl p-3.5 shrink-0">
            <div className="min-w-[190px]">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Internal Mobility Cap</span>
                <span className="font-mono font-bold text-[#0B1F3A]">{Math.round(internalTransferRatio * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={1}
                step={0.05}
                value={internalTransferRatio}
                onChange={e => onChangeRatio(Number(e.target.value))}
                className="w-full accent-[#0B1F3A] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>30% Hire-Heavy</span>
                <span>100% Internal-First</span>
              </div>
            </div>

            <div className="min-w-[190px]">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Max Reskill Horizon</span>
                <span className="font-mono font-bold text-[#D71920]">{maxReskillWeeks} wks</span>
              </div>
              <input
                type="range"
                min={4}
                max={20}
                step={2}
                value={maxReskillWeeks}
                onChange={e => onChangeMaxWeeks(Number(e.target.value))}
                className="w-full accent-[#D71920] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>4 wks Fast</span>
                <span>20 wks Deep</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Forecast Demand</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1.5 font-mono">{summary.totalRequired}</div>
          <p className="text-[11px] text-slate-500 mt-1">Roles across {simulation.rolePlans.length} streams</p>
        </div>

        <div className="bg-white rounded-xl border border-emerald-200 bg-emerald-50/30 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-emerald-700">
            <span>Ready Now (Internal)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-800 mt-1.5 font-mono">{summary.readyNow}</div>
          <p className="text-[11px] text-emerald-700/80 mt-1">Match ≥ 78% · Deploy in 3–5 wks</p>
        </div>

        <div className="bg-white rounded-xl border border-amber-200 bg-amber-50/30 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-amber-800">
            <span>Reskillable Pipeline</span>
            <Sparkles className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-900 mt-1.5 font-mono">{summary.reskillable}</div>
          <p className="text-[11px] text-amber-800/80 mt-1">Adjacent skill match 48–77%</p>
        </div>

        <div className="bg-white rounded-xl border border-rose-200 bg-rose-50/30 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-rose-700">
            <span>External Hire Needed</span>
            <UserPlus className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-bold text-rose-800 mt-1.5 font-mono">{summary.externalHire}</div>
          <p className="text-[11px] text-rose-700/80 mt-1">Net gap after internal matching</p>
        </div>

        <div className="bg-[#0B1F3A] text-white rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-medium text-blue-200">
            <span>Make vs. Buy Savings</span>
            <IndianRupee className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-1.5 font-mono">
            ₹{summary.estimatedSavingsLakhs}L
          </div>
          <p className="text-[11px] text-blue-200 mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Saves ~{summary.avgLeadTimeSavedWeeks} wks ramp time
          </p>
        </div>
      </div>

      {/* Main Analytics Row: Quarterly Forecast + Make vs Buy & BU Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quarterly Early-Warning Demand vs Supply Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#D71920]" />
                Multi-Quarter Demand vs. Supply Early Warning
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Phased rollout readiness across {scenario.horizonMonths} months (prevents reactive last-minute hiring)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
              <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" /> Ready</span>
              <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-xs bg-amber-400 inline-block" /> Reskilled</span>
              <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-xs bg-blue-500 inline-block" /> External</span>
              <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-xs bg-rose-500 inline-block" /> Shortage Risk</span>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 items-end h-52 pt-4 pb-2 border-b border-slate-200">
            {quarterlyForecast.map(q => {
              const readyH = (q.readySupply / maxDemand) * 100;
              const reskillH = (q.reskilledSupply / maxDemand) * 100;
              const extH = (q.externalOnboarded / maxDemand) * 100;
              const gapH = (q.unfilledGap / maxDemand) * 100;

              return (
                <div key={q.quarter} className="flex flex-col items-center h-full justify-end group">
                  <div className="text-[10px] font-mono text-slate-500 mb-1">
                    {q.readySupply + q.reskilledSupply + q.externalOnboarded}/{q.demand}
                  </div>
                  <div className="w-full max-w-[44px] h-36 bg-slate-100 rounded-t-md flex flex-col-reverse overflow-hidden border border-slate-200/80">
                    {readyH > 0 && <div style={{ height: `${readyH}%` }} className="bg-emerald-500 transition-all" title={`Ready: ${q.readySupply}`} />}
                    {reskillH > 0 && <div style={{ height: `${reskillH}%` }} className="bg-amber-400 transition-all" title={`Reskilled: ${q.reskilledSupply}`} />}
                    {extH > 0 && <div style={{ height: `${extH}%` }} className="bg-blue-500 transition-all" title={`External: ${q.externalOnboarded}`} />}
                    {gapH > 0 && <div style={{ height: `${gapH}%` }} className="bg-rose-500/85 transition-all" title={`Shortage Risk: ${q.unfilledGap}`} />}
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mt-2">{q.quarter}</div>
                  {q.unfilledGap > 0 ? (
                    <span className="text-[10px] font-medium text-rose-600 flex items-center gap-0.5">
                      <AlertTriangle className="w-2.5 h-2.5" /> -{q.unfilledGap}
                    </span>
                  ) : (
                    <span className="text-[10px] text-emerald-600 font-medium">Covered</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-600">
              Internal coverage meets <strong className="text-slate-900">{summary.internalCoveragePct}%</strong> of total expansion headcount.
            </span>
            <button
              onClick={() => onNavigateTab('matcher')}
              className="inline-flex items-center gap-1.5 font-semibold text-[#D71920] hover:text-[#b8141a]"
            >
              Inspect Role-Level Talent Matches <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Make vs Buy Cost + Source BU Distribution */}
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Make vs. Buy Financial Impact</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600">100% External Hiring Baseline</span>
                  <span className="font-mono font-semibold text-slate-800">₹{summary.fullExternalCostLakhs} L</span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600">Hybrid (Redeploy + Reskill + Hire)</span>
                  <span className="font-mono font-semibold text-emerald-700">₹{summary.hybridTotalCostLakhs} L</span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, Math.round((summary.hybridTotalCostLakhs / Math.max(1, summary.fullExternalCostLakhs)) * 100))}%`
                    }}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Projected Cost Avoidance</span>
                <span className="font-mono font-bold text-emerald-700 text-sm">
                  ₹{summary.estimatedSavingsLakhs} Lakhs
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-[#0B1F3A]" />
              Internal Talent Supply by Source BU
            </h3>
            {buSourceDistribution.length === 0 ? (
              <p className="text-xs text-slate-500">Adjust internal mobility slider to inspect BU feeders.</p>
            ) : (
              <div className="space-y-2.5">
                {buSourceDistribution.map(item => (
                  <div key={item.bu}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700">{item.bu}</span>
                      <span className="font-mono text-slate-600">{item.count} officers</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0B1F3A] rounded-full"
                        style={{ width: `${Math.round((item.count / totalInternalSources) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Skill Gap Matrix */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Strategic Skill Gap Matrix (Current vs. Future Demand)</h3>
            <p className="text-xs text-slate-500">
              Combines Problem 1 skill inventory with Problem 4 business expansion demand
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('cohorts')}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 self-start"
          >
            View Recommended Training Cohorts →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <th className="py-3 px-5">Skill Capability</th>
                <th className="py-3 px-4">Domain</th>
                <th className="py-3 px-4 text-right">Demand</th>
                <th className="py-3 px-4 text-right">Ready</th>
                <th className="py-3 px-4 text-right">Reskillable</th>
                <th className="py-3 px-4 text-right">Net Gap</th>
                <th className="py-3 px-5 w-44">Readiness</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {skillGapMatrix.map(row => (
                <tr key={row.skillId} className="hover:bg-slate-50/70">
                  <td className="py-3 px-5 font-semibold text-slate-900">{row.skillName}</td>
                  <td className="py-3 px-4 text-slate-600">{row.category}</td>
                  <td className="py-3 px-4 text-right font-mono font-medium">{row.demandPositions}</td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-700 font-semibold">{row.readyPositions}</td>
                  <td className="py-3 px-4 text-right font-mono text-amber-700 font-semibold">{row.reskillablePositions}</td>
                  <td className="py-3 px-4 text-right font-mono">
                    {row.netShortage > 0 ? (
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-semibold">-{row.netShortage}</span>
                    ) : (
                      <span className="text-emerald-600 font-medium">0</span>
                    )}
                  </td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.readinessPct >= 75
                              ? 'bg-emerald-500'
                              : row.readinessPct >= 45
                              ? 'bg-amber-400'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${row.readinessPct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-semibold w-9 text-right">{row.readinessPct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
