import { BookOpenCheck, CheckCircle2, Clock, IndianRupee, Sparkles } from 'lucide-react';
import type { SimulationResult } from '../types';

interface ReskillingCohortsViewProps {
  simulation: SimulationResult;
  onEnrollCohort: (employeeIds: string[]) => Promise<void>;
}

export function ReskillingCohortsView({ simulation, onEnrollCohort }: ReskillingCohortsViewProps) {
  const { trainingCohorts, scenario } = simulation;

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600" />
          Targeted Reskilling & Learning Cohorts for {scenario.title}
        </h3>
        <p className="text-xs text-slate-600 mt-1">
          Instead of generic training catalogs, HPCL L&amp;D launches cohorts tied directly to verified business-unit skill gaps.
        </p>
      </div>

      {trainingCohorts.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          No reskilling cohorts needed under current settings — increase the Reskill Horizon or Internal Mobility Cap to identify adjacent-skill candidates.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {trainingCohorts.map(cohort => {
            const allEnrolled = cohort.candidates.every(c => c.enrolled);
            return (
              <div key={cohort.skillId} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        Closes Gap: {cohort.skillName}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 mt-2">{cohort.courseTitle}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Delivery: {cohort.mode}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono font-bold text-emerald-700">
                        ROI: ₹{cohort.roiSavingsLakhs}L saved
                      </div>
                      <div className="text-[11px] text-slate-500">vs. external hiring</div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-200/80">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-500" /> {cohort.durationWeeks} Weeks
                    </span>
                    <span className="flex items-center gap-1.5">
                      <IndianRupee className="w-3.5 h-3.5 text-slate-500" /> ₹{cohort.costPerLearnerLakhs}L / officer (Total ₹{cohort.totalCostLakhs}L)
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="text-xs font-semibold text-slate-700">
                      Recommended Candidates ({cohort.candidates.length})
                    </div>
                    {cohort.candidates.map((cand, idx) => (
                      <div
                        key={`${cand.employeeId}-${idx}`}
                        className="flex items-center justify-between text-xs p-2 rounded-lg border border-slate-200 bg-slate-50/50"
                      >
                        <div>
                          <span className="font-semibold text-slate-900">{cand.name}</span>
                          <span className="text-slate-500 ml-1.5">({cand.currentBU}) → {cand.targetRole}</span>
                        </div>
                        {cand.enrolled ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled
                          </span>
                        ) : (
                          <span className="text-[11px] text-amber-700 font-medium">Nominated</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    disabled={allEnrolled}
                    onClick={() => onEnrollCohort(cohort.candidates.map(c => c.employeeId))}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition ${
                      allEnrolled
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                        : 'bg-[#0B1F3A] text-white hover:bg-[#15315B]'
                    }`}
                  >
                    <BookOpenCheck className="w-3.5 h-3.5" />
                    {allEnrolled ? 'Cohort Active & Enrolled' : 'Approve & Enroll Cohort'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
