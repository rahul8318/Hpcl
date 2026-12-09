import type { BusinessUnit, Employee, Scenario, SimulationResult, SkillCatalogItem } from './types';

const API_BASE = '/api';

export async function fetchMetadata(): Promise<{
  businessUnits: BusinessUnit[];
  skillsCatalog: SkillCatalogItem[];
  totalWorkforceSampled: number;
  enterpriseScaleFactor: string;
}> {
  const res = await fetch(`${API_BASE}/metadata`);
  if (!res.ok) throw new Error('Failed to load metadata');
  return res.json();
}

export async function fetchEmployees(params?: {
  bu?: string;
  location?: string;
  skillId?: string;
  search?: string;
}): Promise<{ employees: Employee[]; total: number }> {
  const sp = new URLSearchParams();
  if (params?.bu && params.bu !== 'All') sp.set('bu', params.bu);
  if (params?.location && params.location !== 'All') sp.set('location', params.location);
  if (params?.skillId && params.skillId !== 'All') sp.set('skillId', params.skillId);
  if (params?.search) sp.set('search', params.search);

  const res = await fetch(`${API_BASE}/employees?${sp.toString()}`);
  if (!res.ok) throw new Error('Failed to load employees');
  return res.json();
}

export async function fetchScenarios(): Promise<{ scenarios: Scenario[] }> {
  const res = await fetch(`${API_BASE}/scenarios`);
  if (!res.ok) throw new Error('Failed to load scenarios');
  return res.json();
}

export async function simulatePlanning(payload: {
  scenarioId: string;
  internalTransferRatio: number;
  maxReskillWeeks: number;
}): Promise<SimulationResult> {
  const res = await fetch(`${API_BASE}/planning/simulate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to simulate planning');
  return res.json();
}

export async function createScenario(payload: {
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
}): Promise<{ scenario: Scenario }> {
  const res = await fetch(`${API_BASE}/scenarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to create scenario');
  return res.json();
}

export async function toggleShortlist(payload: {
  scenarioId: string;
  roleId: string;
  employeeId: string;
  action: 'add' | 'remove';
}) {
  const res = await fetch(`${API_BASE}/actions/shortlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to update shortlist');
  return res.json();
}

export async function enrollCohort(employeeIds: string[]) {
  const res = await fetch(`${API_BASE}/actions/enroll`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ employeeIds })
  });
  if (!res.ok) throw new Error('Failed to enroll cohort');
  return res.json();
}
