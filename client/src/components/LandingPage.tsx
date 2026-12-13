import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Database,
  GitCommitHorizontal,
  GraduationCap,
  HeartHandshake,
  IndianRupee,
  MapPin,
  PlusCircle,
  Sparkles,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import type { BusinessUnit, Scenario, SimulationResult } from '../types';

interface LandingPageProps {
  scenarios: Scenario[];
  businessUnits: BusinessUnit[];
  employeesCount: number;
  skillsCount: number;
  simulation: SimulationResult | null;
  onSelectScenarioAndOpen: (scenarioId: string) => void;
  onNavigateTab: (tab: 'overview' | 'matcher' | 'workforce' | 'cohorts') => void;
  onOpenBuilder: () => void;
}

export function LandingPage({
  scenarios,
  businessUnits,
  employeesCount,
  skillsCount,
  simulation,
  onSelectScenarioAndOpen,
  onNavigateTab,
  onOpenBuilder
}: LandingPageProps) {
  const hrSources = [
    { title: 'Recruitment', desc: 'Qualifications & intake', icon: GraduationCap, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { title: 'Deployment', desc: 'BU, plant & role tenure', icon: Briefcase, badge: 'bg-stone-100 text-stone-700 border-stone-200' },
    { title: 'Learning', desc: 'Certifications & hours', icon: BookOpen, badge: 'bg-amber-50 text-amber-800 border-amber-200' },
    { title: 'Performance', desc: 'Ratings & impact', icon: Award, badge: 'bg-orange-50 text-orange-700 border-orange-200' },
    { title: 'Career', desc: 'Transfers & mobility', icon: GitCommitHorizontal, badge: 'bg-teal-50 text-teal-700 border-teal-200' },
    { title: 'Services', desc: 'Support & requests', icon: HeartHandshake, badge: 'bg-rose-50 text-rose-700 border-rose-200' }
  ];

  const modules = [
    {
      title: 'Demand Forecasting',
      desc: 'Quarterly headcount & Make-vs-Buy simulation.',
      icon: TrendingUp,
      action: () => onNavigateTab('overview')
    },
    {
      title: 'Talent Matching',
      desc: 'Rank internal officers via direct & adjacent skills.',
      icon: UserCheck,
      action: () => onNavigateTab('matcher')
    },
    {
      title: 'Workforce Graph',
      desc: 'Search 360° fused employee capability records.',
      icon: Database,
      action: () => onNavigateTab('workforce')
    },
    {
      title: 'Reskilling Cohorts',
      desc: 'ROI-tracked upskilling cohorts tied to skill gaps.',
      icon: Sparkles,
      action: () => onNavigateTab('cohorts')
    }
  ];

  return (
    <div className="space-y-8 pb-6">
      {/* Split Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-white via-[#F4F7F5] to-[#E6EFEA] border border-stone-200/90 p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-[40px] font-extrabold tracking-tight text-zinc-900 leading-[1.12]">
              Turn Workforce Data Into{' '}
              <span className="text-emerald-800 underline decoration-amber-500/70 decoration-4 underline-offset-4">
                Energy Readiness
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 max-w-xl leading-relaxed">
              Match internal skills, forecast future expansion demand, and optimize Make-vs-Buy decisions across HPCL business units.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigateTab('overview')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <BarChart3 className="w-4 h-4" />
                Open Planning Console
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigateTab('workforce')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-zinc-800 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <Database className="w-4 h-4 text-emerald-700" />
                Skill Graph
              </button>

              <button
                onClick={onOpenBuilder}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                New BU Plan
              </button>
            </div>
          </div>

          {/* Live Scenario Pulse */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#11231D] text-white p-6 shadow-md border border-emerald-900/50 space-y-4">
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="font-display text-sm font-bold text-white">
                  {simulation?.scenario.title || 'Visakh Green Hydrogen Hub'}
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 shrink-0">
                  {simulation?.summary.internalCoveragePct ?? 85}% Internal
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="text-[11px] text-stone-300">Officers</div>
                  <div className="text-2xl font-bold font-mono text-white mt-0.5">{employeesCount}</div>
                  <div className="text-[10px] text-emerald-300">{businessUnits.length} Business Units</div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="text-[11px] text-stone-300">Skills</div>
                  <div className="text-2xl font-bold font-mono text-white mt-0.5">{skillsCount}</div>
                  <div className="text-[10px] text-stone-300">Adjacency mapped</div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="text-[11px] text-stone-300">Internal Match</div>
                  <div className="text-2xl font-bold font-mono text-amber-300 mt-0.5">
                    {simulation ? `${simulation.summary.readyNow + simulation.summary.reskillable}/${simulation.summary.totalRequired}` : '11/13'}
                  </div>
                  <div className="text-[10px] text-stone-300">Ready + Reskillable</div>
                </div>
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/25 p-3">
                  <div className="text-[11px] text-emerald-200 flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" /> Savings
                  </div>
                  <div className="text-2xl font-bold font-mono text-emerald-300 mt-0.5">
                    ₹{simulation?.summary.estimatedSavingsLakhs ?? 270.7}L
                  </div>
                  <div className="text-[10px] text-emerald-200">Make vs. Buy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Connected HR Sources */}
      <section className="bg-white rounded-2xl border border-stone-200/90 p-5">
        <h3 className="font-display text-sm font-bold text-zinc-900 mb-3.5">
          6 Connected HR Data Sources
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {hrSources.map((src, idx) => {
            const Icon = src.icon;
            return (
              <div
                key={src.title}
                className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-3"
              >
                <div className={`w-7 h-7 rounded-lg border flex items-center justify-center mb-2 ${src.badge}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs font-bold text-zinc-900 font-display">
                  {idx + 1}. {src.title}
                </div>
                <p className="text-[11px] text-zinc-500 mt-0.5">{src.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modules */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {modules.map(mod => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.title}
              onClick={mod.action}
              className="text-left bg-white rounded-2xl border border-stone-200 p-5 hover:border-emerald-700/50 hover:shadow-sm transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 flex items-center justify-center mb-3">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-display text-sm font-bold text-zinc-900">{mod.title}</h4>
                <p className="text-xs text-zinc-600 mt-1">{mod.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                Open <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          );
        })}
      </section>

      {/* Strategic Scenarios */}
      <section className="bg-white rounded-2xl border border-stone-200/90 p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="font-display text-sm font-bold text-zinc-900">
            Active Expansion Scenarios
          </h3>
          <button
            onClick={onOpenBuilder}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" /> Add Plan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {scenarios.map(scen => {
            const totalHeadcount = scen.roles.reduce((acc, r) => acc + r.headcount, 0);
            return (
              <div
                key={scen.id}
                onClick={() => onSelectScenarioAndOpen(scen.id)}
                className="group rounded-xl border border-stone-200 hover:border-emerald-700 bg-[#FAF9F6] hover:bg-white p-4 transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-900 text-white">
                      {scen.businessUnit}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {scen.horizonMonths} mos &bull; {totalHeadcount} roles
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-zinc-900 mt-2 group-hover:text-emerald-800 transition">
                    {scen.title}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-stone-200/80 flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {scen.targetLocation}
                  </span>
                  <span className="font-semibold text-emerald-800 inline-flex items-center gap-1">
                    Simulate <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connected BUs */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {businessUnits.map(bu => (
          <div key={bu.id} className="bg-white rounded-xl border border-stone-200 p-3.5 flex items-center justify-between">
            <div>
              <div className="font-display text-xs font-bold text-zinc-900">{bu.name}</div>
              <div className="text-[10px] font-mono text-zinc-500 mt-0.5">{bu.locations.length} locations</div>
            </div>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          </div>
        ))}
      </section>
    </div>
  );
}
