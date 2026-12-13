import { useEffect, useState, useCallback } from 'react';
import {
  BarChart3,
  BookOpenCheck,
  Database,
  Flame,
  Home,
  PlusCircle,
  UserCheck,
  Users
} from 'lucide-react';
import {
  createScenario,
  enrollCohort,
  fetchEmployees,
  fetchMetadata,
  fetchScenarios,
  simulatePlanning,
  toggleShortlist
} from './api';
import type { BusinessUnit, Employee, Scenario, SimulationResult, SkillCatalogItem } from './types';
import { LandingPage } from './components/LandingPage';
import { ExecutiveOverview } from './components/ExecutiveOverview';
import { TalentMatcherView } from './components/TalentMatcherView';
import { WorkforceIntelligenceView } from './components/WorkforceIntelligenceView';
import { ReskillingCohortsView } from './components/ReskillingCohortsView';
import { EmployeeDrawer } from './components/EmployeeDrawer';
import { ScenarioBuilderModal } from './components/ScenarioBuilderModal';

type TabKey = 'landing' | 'overview' | 'matcher' | 'workforce' | 'cohorts';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('landing');
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>([]);
  const [skillsCatalog, setSkillsCatalog] = useState<SkillCatalogItem[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('');
  const [internalTransferRatio, setInternalTransferRatio] = useState<number>(0.85);
  const [maxReskillWeeks, setMaxReskillWeeks] = useState<number>(14);
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [inspectedEmployee, setInspectedEmployee] = useState<Employee | null>(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadInitialData = useCallback(async () => {
    try {
      setLoading(true);
      const [meta, empRes, scenRes] = await Promise.all([
        fetchMetadata(),
        fetchEmployees(),
        fetchScenarios()
      ]);
      setBusinessUnits(meta.businessUnits);
      setSkillsCatalog(meta.skillsCatalog);
      setEmployees(empRes.employees);
      setScenarios(scenRes.scenarios);
      if (scenRes.scenarios.length > 0) {
        setSelectedScenarioId(scenRes.scenarios[0].id);
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to HPCL API');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const runSimulation = useCallback(async () => {
    if (!selectedScenarioId) return;
    try {
      const res = await simulatePlanning({
        scenarioId: selectedScenarioId,
        internalTransferRatio,
        maxReskillWeeks
      });
      setSimulation(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Simulation failed');
    }
  }, [selectedScenarioId, internalTransferRatio, maxReskillWeeks]);

  useEffect(() => {
    runSimulation();
  }, [runSimulation]);

  const handleToggleShortlist = async (roleId: string, employeeId: string, action: 'add' | 'remove') => {
    if (!selectedScenarioId) return;
    await toggleShortlist({ scenarioId: selectedScenarioId, roleId, employeeId, action });
    await runSimulation();
  };

  const handleEnrollCohort = async (employeeIds: string[]) => {
    await enrollCohort(employeeIds);
    const empRes = await fetchEmployees();
    setEmployees(empRes.employees);
    await runSimulation();
  };

  const handleCreateScenario = async (payload: Parameters<typeof createScenario>[0]) => {
    const res = await createScenario(payload);
    setScenarios(prev => [res.scenario, ...prev]);
    setSelectedScenarioId(res.scenario.id);
    setActiveTab('overview');
  };

  const handleInspectEmployeeById = (empId: string) => {
    const found = employees.find(e => e.id === empId);
    if (found) setInspectedEmployee(found);
  };

  const handleSelectScenarioFromLanding = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    setActiveTab('overview');
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] flex flex-col">
      {/* Crisp Frosted Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-900 flex items-center justify-center shadow-xs shrink-0 group-hover:bg-emerald-800 transition">
              <Flame className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-base font-extrabold tracking-tight text-zinc-900 group-hover:text-emerald-800 transition">
                  HPCL TalentGrid
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Workforce Intelligence
                </span>
              </div>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedScenarioId}
              onChange={e => {
                setSelectedScenarioId(e.target.value);
                if (activeTab === 'landing') setActiveTab('overview');
              }}
              className="px-3 py-1.5 text-xs font-medium bg-[#FAF9F6] text-zinc-800 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700/30 max-w-[300px]"
              aria-label="Select Strategic Scenario"
            >
              {scenarios.map(s => (
                <option key={s.id} value={s.id}>
                  [{s.businessUnit}] {s.title}
                </option>
              ))}
            </select>

            <button
              onClick={() => setIsBuilderOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-lg transition shrink-0 cursor-pointer shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" /> New BU Requirement
            </button>
          </div>
        </div>

        {/* Pill Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex overflow-x-auto gap-1.5 border-t border-stone-100">
          {[
            { id: 'landing', label: 'Home', icon: Home },
            { id: 'overview', label: 'Strategic Planning Overview', icon: BarChart3 },
            { id: 'matcher', label: 'Internal Talent Matcher', icon: UserCheck },
            { id: 'workforce', label: 'Workforce Skill Graph (6 Sources)', icon: Database },
            { id: 'cohorts', label: 'Reskilling & L&D Cohorts', icon: BookOpenCheck }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabKey)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-stone-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        {error && (
          <div className="mb-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
            <strong>Connection issue:</strong> {error}. Make sure the backend API is running on port 4000.
          </div>
        )}

        {loading && !simulation ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-sm text-zinc-500">
            Initializing HPCL Workforce Skill Graph &amp; Strategic Demand Engine...
          </div>
        ) : (
          <>
            {activeTab === 'landing' && (
              <LandingPage
                scenarios={scenarios}
                businessUnits={businessUnits}
                employeesCount={employees.length}
                skillsCount={skillsCatalog.length}
                simulation={simulation}
                onSelectScenarioAndOpen={handleSelectScenarioFromLanding}
                onNavigateTab={tab => setActiveTab(tab)}
                onOpenBuilder={() => setIsBuilderOpen(true)}
              />
            )}

            {activeTab === 'overview' && simulation && (
              <ExecutiveOverview
                simulation={simulation}
                internalTransferRatio={internalTransferRatio}
                maxReskillWeeks={maxReskillWeeks}
                onChangeRatio={setInternalTransferRatio}
                onChangeMaxWeeks={setMaxReskillWeeks}
                onNavigateTab={tab => setActiveTab(tab)}
              />
            )}

            {activeTab === 'matcher' && simulation && (
              <TalentMatcherView
                simulation={simulation}
                onToggleShortlist={handleToggleShortlist}
                onInspectEmployee={handleInspectEmployeeById}
              />
            )}

            {activeTab === 'workforce' && (
              <WorkforceIntelligenceView
                employees={employees}
                businessUnits={businessUnits}
                skillsCatalog={skillsCatalog}
                onSelectEmployee={setInspectedEmployee}
              />
            )}

            {activeTab === 'cohorts' && simulation && (
              <ReskillingCohortsView
                simulation={simulation}
                onEnrollCohort={handleEnrollCohort}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-3 px-4 sm:px-6 text-[11px] text-zinc-500">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-medium text-zinc-700">
            <Users className="w-3.5 h-3.5 text-emerald-800" />
            HPCL TalentGrid
          </span>
          <span className="font-mono">
            {employees.length} officers &bull; {businessUnits.length} BUs &bull; {skillsCatalog.length} skills
          </span>
        </div>
      </footer>

      {/* Drawers & Modals */}
      <EmployeeDrawer
        employee={inspectedEmployee}
        skillsCatalog={skillsCatalog}
        onClose={() => setInspectedEmployee(null)}
      />

      <ScenarioBuilderModal
        isOpen={isBuilderOpen}
        businessUnits={businessUnits}
        skillsCatalog={skillsCatalog}
        onClose={() => setIsBuilderOpen(false)}
        onSubmit={handleCreateScenario}
      />
    </div>
  );
}
