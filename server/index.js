import express from 'express';
import cors from 'cors';
import { BUSINESS_UNITS, SKILLS_CATALOG, EMPLOYEES, PRESET_SCENARIOS } from './data/hpclData.js';
import { runStrategicPlanningSimulation } from './engine/workforceEngine.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory state for prototype interactivity
const scenarios = [...PRESET_SCENARIOS];
const shortlistedByScenario = {}; // { [scenarioId]: { [roleId]: string[] } }
const enrolledEmployeeIds = new Set();

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'HPCL Workforce Intelligence & Strategic Planning API' });
});

app.get('/api/metadata', (_req, res) => {
  res.json({
    businessUnits: BUSINESS_UNITS,
    skillsCatalog: Object.values(SKILLS_CATALOG),
    totalWorkforceSampled: EMPLOYEES.length,
    enterpriseScaleFactor: '8,500+ Officers & Technicians (Representative Intelligent Graph)'
  });
});

app.get('/api/employees', (req, res) => {
  const { bu, location, skillId, search } = req.query;
  let filtered = EMPLOYEES;

  if (bu && bu !== 'All') {
    filtered = filtered.filter(e => e.deployment.currentBU === bu);
  }
  if (location && location !== 'All') {
    filtered = filtered.filter(e => e.deployment.location === location);
  }
  if (skillId && skillId !== 'All') {
    filtered = filtered.filter(e => e.skills.some(s => s.skillId === skillId));
  }
  if (search) {
    const q = String(search).toLowerCase();
    filtered = filtered.filter(
      e =>
        e.name.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        e.deployment.role.toLowerCase().includes(q) ||
        e.skills.some(s => (SKILLS_CATALOG[s.skillId]?.name || '').toLowerCase().includes(q))
    );
  }

  const enriched = filtered.map(emp => ({
    ...emp,
    enrolledInUpskilling: enrolledEmployeeIds.has(emp.id),
    skills: emp.skills.map(s => ({
      ...s,
      skillName: SKILLS_CATALOG[s.skillId]?.name || s.skillId,
      category: SKILLS_CATALOG[s.skillId]?.category || 'General'
    }))
  }));

  res.json({ employees: enriched, total: enriched.length });
});

app.get('/api/scenarios', (_req, res) => {
  res.json({ scenarios });
});

app.post('/api/scenarios', (req, res) => {
  const { title, businessUnit, targetLocation, horizonMonths, strategicDriver, roles } = req.body;
  if (!title || !businessUnit || !targetLocation || !Array.isArray(roles) || roles.length === 0) {
    return res.status(400).json({ error: 'Missing required scenario fields or roles.' });
  }

  const newScenario = {
    id: `scen-custom-${Date.now()}`,
    title,
    businessUnit,
    targetLocation,
    horizonMonths: Number(horizonMonths) || 12,
    strategicDriver: strategicDriver || 'Business unit expansion workforce requirement',
    externalHireCostLakhsPerRole: 23,
    externalLeadTimeWeeks: 20,
    roles: roles.map((r, idx) => ({
      roleId: `role-custom-${Date.now()}-${idx}`,
      title: r.title,
      headcount: Math.max(1, Number(r.headcount) || 2),
      requiredSkills: r.requiredSkills
    }))
  };

  scenarios.unshift(newScenario);
  res.status(201).json({ scenario: newScenario });
});

app.post('/api/planning/simulate', (req, res) => {
  const { scenarioId, internalTransferRatio, maxReskillWeeks } = req.body;
  const scenario = scenarios.find(s => s.id === scenarioId) || scenarios[0];

  const result = runStrategicPlanningSimulation(scenario, {
    internalTransferRatio: typeof internalTransferRatio === 'number' ? internalTransferRatio : 0.85,
    maxReskillWeeks: typeof maxReskillWeeks === 'number' ? maxReskillWeeks : 14,
    shortlistedMap: shortlistedByScenario[scenario.id] || {},
    enrolledEmployeeIds: Array.from(enrolledEmployeeIds)
  });

  res.json(result);
});

app.post('/api/actions/shortlist', (req, res) => {
  const { scenarioId, roleId, employeeId, action } = req.body;
  if (!scenarioId || !roleId || !employeeId) {
    return res.status(400).json({ error: 'scenarioId, roleId, and employeeId are required.' });
  }

  if (!shortlistedByScenario[scenarioId]) shortlistedByScenario[scenarioId] = {};
  const list = shortlistedByScenario[scenarioId][roleId] || [];

  if (action === 'remove') {
    shortlistedByScenario[scenarioId][roleId] = list.filter(id => id !== employeeId);
  } else if (!list.includes(employeeId)) {
    shortlistedByScenario[scenarioId][roleId] = [...list, employeeId];
  }

  res.json({ shortlisted: shortlistedByScenario[scenarioId] });
});

app.post('/api/actions/enroll', (req, res) => {
  const { employeeIds } = req.body;
  if (!Array.isArray(employeeIds)) {
    return res.status(400).json({ error: 'employeeIds array is required.' });
  }
  for (const id of employeeIds) enrolledEmployeeIds.add(id);
  res.json({ enrolledEmployeeIds: Array.from(enrolledEmployeeIds) });
});

app.listen(PORT, () => {
  console.log(`HPCL Workforce Intelligence API running on http://localhost:${PORT}`);
});
