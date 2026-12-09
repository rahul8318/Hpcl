import { X, Award, BookOpen, Briefcase, GitCommitHorizontal, HeartHandshake, MapPin, GraduationCap, ShieldCheck } from 'lucide-react';
import type { Employee, SkillCatalogItem } from '../types';

interface EmployeeDrawerProps {
  employee: Employee | null;
  skillsCatalog: SkillCatalogItem[];
  onClose: () => void;
}

export function EmployeeDrawer({ employee, skillsCatalog, onClose }: EmployeeDrawerProps) {
  if (!employee) return null;

  const catalogMap = new Map(skillsCatalog.map(s => [s.id, s]));

  // Compute adjacent transferable skills based on Skill Graph
  const directIds = new Set(employee.skills.map(s => s.skillId));
  const adjacentInferences: { targetName: string; fromName: string; transferPct: number; estimatedLevel: number }[] = [];

  for (const empSkill of employee.skills) {
    const cat = catalogMap.get(empSkill.skillId);
    if (!cat?.adjacencies) continue;
    for (const [targetId, weight] of Object.entries(cat.adjacencies)) {
      if (!directIds.has(targetId)) {
        const targetCat = catalogMap.get(targetId);
        if (targetCat) {
          adjacentInferences.push({
            targetName: targetCat.name,
            fromName: cat.name,
            transferPct: Math.round(weight * 100),
            estimatedLevel: Number((empSkill.proficiency * weight).toFixed(1))
          });
        }
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/15 text-blue-100">{employee.id}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-[#D71920] font-medium">{employee.grade}</span>
              {employee.enrolledInUpskilling && (
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  Enrolled in Reskilling
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold mt-2">{employee.name}</h2>
            <p className="text-sm text-slate-300 mt-0.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              {employee.deployment.role} · {employee.deployment.currentBU}
            </p>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {employee.deployment.location} ({employee.deployment.tenureMonths} months in role)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Unified Skill Intelligence */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Fused Skill Intelligence Profile
            </h3>
            <div className="space-y-2.5">
              {employee.skills.map(skill => (
                <div key={skill.skillId} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      {skill.skillName || catalogMap.get(skill.skillId)?.name || skill.skillId}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        {skill.source}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-700">
                        L{skill.proficiency}/5
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0B1F3A] rounded-full"
                      style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skill Graph Adjacency Inferences */}
          {adjacentInferences.length > 0 && (
            <section className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-800 mb-2">
                Inferred Transferable Capabilities (Skill Adjacency Graph)
              </h3>
              <p className="text-xs text-amber-900/80 mb-3">
                Even without direct job titles, HPCL&apos;s skill graph predicts rapid reskilling readiness for:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {adjacentInferences.slice(0, 4).map((adj, idx) => (
                  <div key={idx} className="bg-white p-2.5 rounded-lg border border-amber-200/80">
                    <div className="text-xs font-semibold text-slate-900">{adj.targetName}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      {adj.transferPct}% transfer from {adj.fromName}
                    </div>
                    <div className="text-[11px] font-mono font-semibold text-amber-700 mt-1">
                      Baseline L{adj.estimatedLevel}/5
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 6 HR Data Silos */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              6 Connected HR Data Sources
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-600" /> 1. Recruitment
                </div>
                <p className="text-xs text-slate-800 font-medium">{employee.recruitment.qualification}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Channel: {employee.recruitment.entryChannel} · Joined {employee.recruitment.hireYear}
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1.5">
                  <Briefcase className="w-4 h-4 text-indigo-600" /> 2. Deployment
                </div>
                <p className="text-xs text-slate-800 font-medium">{employee.deployment.currentBU} · {employee.deployment.location}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Tenure: {employee.deployment.tenureMonths} mos · Critical Project: {employee.deployment.criticalProject ? 'Yes' : 'No'}
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-600" /> 3. Learning & Certifications
                </div>
                <p className="text-xs text-slate-800 font-medium">
                  {employee.learning.hoursLast12m} hrs completed (12m)
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Certs: {employee.learning.certifications.join(', ')}
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1.5">
                  <Award className="w-4 h-4 text-amber-600" /> 4. Performance
                </div>
                <p className="text-xs text-slate-800 font-medium">
                  {employee.performance.rating} ({employee.performance.score}/100)
                </p>
                <p className="text-xs text-slate-500 mt-1">{employee.performance.achievements}</p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1.5">
                  <GitCommitHorizontal className="w-4 h-4 text-purple-600" /> 5. Career Movement
                </div>
                <p className="text-xs text-slate-800 font-medium">
                  Mobility: {employee.careerMovement.mobilityPreference}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {employee.careerMovement.promotions} promotions · {employee.careerMovement.transfers} transfers · Notice: {employee.careerMovement.noticeWeeks} wks
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1.5">
                  <HeartHandshake className="w-4 h-4 text-rose-600" /> 6. Employee Services
                </div>
                <p className="text-xs text-slate-800 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Active Grievances: {employee.employeeServices.activeGrievances}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {employee.employeeServices.recentRequests.join(' · ')}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
