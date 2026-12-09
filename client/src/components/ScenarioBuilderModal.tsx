import { useState } from 'react';
import { X, Plus, Trash2, Building2 } from 'lucide-react';
import type { BusinessUnit, SkillCatalogItem } from '../types';

interface ScenarioBuilderModalProps {
  isOpen: boolean;
  businessUnits: BusinessUnit[];
  skillsCatalog: SkillCatalogItem[];
  onClose: () => void;
  onSubmit: (payload: {
    title: string;
    businessUnit: string;
    targetLocation: string;
    horizonMonths: number;
    strategicDriver: string;
    roles: {
      title: string;
      headcount: number;
      requiredSkills: { skillId: string; minLevel: number; weight: number }[];
    }[];
  }) => Promise<void>;
}

export function ScenarioBuilderModal({
  isOpen,
  businessUnits,
  skillsCatalog,
  onClose,
  onSubmit
}: ScenarioBuilderModalProps) {
  const [title, setTitle] = useState('CBG & Bio-Refinery Scale-Up (North Cluster)');
  const [businessUnit, setBusinessUnit] = useState(businessUnits[4]?.id || 'Emerging Energy');
  const [targetLocation, setTargetLocation] = useState('Budaun Biofuels Plant');
  const [horizonMonths, setHorizonMonths] = useState(15);
  const [strategicDriver, setStrategicDriver] = useState(
    'Commission 3 compressed biogas units with automated SCADA and fleet tanker dispatch'
  );
  const [roles, setRoles] = useState([
    {
      title: 'CBG Process & Upgrading Specialist',
      headcount: 4,
      primarySkill: 'biofuels_cbg',
      secondarySkill: 'process_eng'
    },
    {
      title: 'Plant Automation & Tanker Logistics Lead',
      headcount: 3,
      primarySkill: 'plc_scada',
      secondarySkill: 'tanker_logistics'
    }
  ]);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const selectedBU = businessUnits.find(b => b.id === businessUnit);

  const handleBUChange = (buId: string) => {
    setBusinessUnit(buId);
    const buObj = businessUnits.find(b => b.id === buId);
    if (buObj && buObj.locations.length > 0) {
      setTargetLocation(buObj.locations[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({
        title,
        businessUnit,
        targetLocation,
        horizonMonths,
        strategicDriver,
        roles: roles.map(r => ({
          title: r.title,
          headcount: r.headcount,
          requiredSkills: [
            { skillId: r.primarySkill, minLevel: 4, weight: 0.6 },
            { skillId: r.secondarySkill, minLevel: 3, weight: 0.4 }
          ]
        }))
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-red-400" />
            <div>
              <h2 className="text-base font-bold">Submit Business Unit Expansion Plan</h2>
              <p className="text-xs text-slate-300">Connect business strategy directly to HR workforce forecasting</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Initiative / Expansion Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Business Unit</label>
              <select
                value={businessUnit}
                onChange={e => handleBUChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                {businessUnits.map(bu => (
                  <option key={bu.id} value={bu.id}>
                    {bu.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Location</label>
              <select
                value={targetLocation}
                onChange={e => setTargetLocation(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                {(selectedBU?.locations || [targetLocation]).map(loc => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Horizon (Months)</label>
              <input
                type="number"
                min={6}
                max={36}
                value={horizonMonths}
                onChange={e => setHorizonMonths(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Business Driver & Scope</label>
            <textarea
              rows={2}
              value={strategicDriver}
              onChange={e => setStrategicDriver(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-700">Future Role & Skill Requirements</label>
              <button
                type="button"
                onClick={() =>
                  setRoles([
                    ...roles,
                    {
                      title: 'Safety & Compliance Specialist',
                      headcount: 2,
                      primarySkill: 'safety_hazop',
                      secondarySkill: 'epc_pm'
                    }
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
              >
                <Plus className="w-3.5 h-3.5" /> Add Role
              </button>
            </div>

            <div className="space-y-2.5">
              {roles.map((r, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50 grid grid-cols-12 gap-2 items-end">
                  <div className="col-span-5">
                    <span className="block text-[11px] text-slate-500 mb-1">Role Title</span>
                    <input
                      type="text"
                      required
                      value={r.title}
                      onChange={e => {
                        const copy = [...roles];
                        copy[idx].title = e.target.value;
                        setRoles(copy);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[11px] text-slate-500 mb-1">Headcount</span>
                    <input
                      type="number"
                      min={1}
                      max={15}
                      value={r.headcount}
                      onChange={e => {
                        const copy = [...roles];
                        copy[idx].headcount = Number(e.target.value);
                        setRoles(copy);
                      }}
                      className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-4">
                    <span className="block text-[11px] text-slate-500 mb-1">Primary + Secondary Skill</span>
                    <div className="flex gap-1">
                      <select
                        value={r.primarySkill}
                        onChange={e => {
                          const copy = [...roles];
                          copy[idx].primarySkill = e.target.value;
                          setRoles(copy);
                        }}
                        className="w-1/2 px-1.5 py-1.5 text-[11px] border border-slate-300 rounded bg-white"
                      >
                        {skillsCatalog.map(s => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      <select
                        value={r.secondarySkill}
                        onChange={e => {
                          const copy = [...roles];
                          copy[idx].secondarySkill = e.target.value;
                          setRoles(copy);
                        }}
                        className="w-1/2 px-1.5 py-1.5 text-[11px] border border-slate-300 rounded bg-white"
                      >
                        {skillsCatalog.map(s => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    {roles.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setRoles(roles.filter((_, i) => i !== idx))}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#D71920] hover:bg-[#b8141a] rounded-lg disabled:opacity-60"
            >
              {submitting ? 'Simulating...' : 'Run Workforce Forecast'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
