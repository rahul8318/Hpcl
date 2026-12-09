import { useState } from 'react';
import { Search, MapPin, Award, BookOpen, Eye, Filter } from 'lucide-react';
import type { BusinessUnit, Employee, SkillCatalogItem } from '../types';

interface WorkforceIntelligenceViewProps {
  employees: Employee[];
  businessUnits: BusinessUnit[];
  skillsCatalog: SkillCatalogItem[];
  onSelectEmployee: (emp: Employee) => void;
}

export function WorkforceIntelligenceView({
  employees,
  businessUnits,
  skillsCatalog,
  onSelectEmployee
}: WorkforceIntelligenceViewProps) {
  const [search, setSearch] = useState('');
  const [buFilter, setBuFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');

  const filtered = employees.filter(emp => {
    if (buFilter !== 'All' && emp.deployment.currentBU !== buFilter) return false;
    if (skillFilter !== 'All' && !emp.skills.some(s => s.skillId === skillFilter)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const hit =
        emp.name.toLowerCase().includes(q) ||
        emp.id.toLowerCase().includes(q) ||
        emp.deployment.role.toLowerCase().includes(q) ||
        emp.deployment.location.toLowerCase().includes(q) ||
        emp.skills.some(s => (s.skillName || '').toLowerCase().includes(q));
      if (!hit) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Search & Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search officer by name, HPCL ID, role, plant location, or skill..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
            />
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Filter className="w-3.5 h-3.5" />
            </div>
            <select
              value={buFilter}
              onChange={e => setBuFilter(e.target.value)}
              className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option value="All">All Business Units</option>
              {businessUnits.map(bu => (
                <option key={bu.id} value={bu.id}>
                  {bu.name}
                </option>
              ))}
            </select>

            <select
              value={skillFilter}
              onChange={e => setSkillFilter(e.target.value)}
              className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white max-w-[230px]"
            >
              <option value="All">All Capabilities ({skillsCatalog.length})</option>
              {skillsCatalog.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-2.5 text-[11px] text-slate-500 flex items-center justify-between">
          <span>
            Showing <strong className="text-slate-800">{filtered.length}</strong> of {employees.length} fused workforce intelligence profiles
          </span>
          <span>Sources fused: Recruitment · Deployment · Learning · Performance · Career · Services</span>
        </div>
      </div>

      {/* Employee Intelligence Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(emp => (
          <div
            key={emp.id}
            onClick={() => onSelectEmployee(emp)}
            className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#0B1F3A] hover:shadow-md transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {emp.id}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{emp.name}</h4>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{emp.deployment.role}</p>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#0B1F3A] border border-blue-200 shrink-0">
                  {emp.deployment.currentBU}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {emp.deployment.location}
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-500" /> {emp.performance.rating} ({emp.performance.score})
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-emerald-600" /> {emp.learning.hoursLast12m}h learning
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {emp.skills.map(skill => (
                  <span
                    key={skill.skillId}
                    className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200"
                  >
                    <span>{skill.skillName || skill.skillId}</span>
                    <span className="font-mono font-bold text-[#0B1F3A]">L{skill.proficiency}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-500">Mobility: {emp.careerMovement.mobilityPreference}</span>
              <span className="font-semibold text-[#D71920] flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> Inspect 6-Source Graph
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
