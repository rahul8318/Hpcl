import { SKILLS_CATALOG, EMPLOYEES } from '../data/hpclData.js';

/**
 * Evaluates a single employee against a target role's weighted skill requirements.
 * Uses direct skill proficiencies + Skill Graph adjacency inference + mobility constraints.
 */
export function scoreEmployeeForRole(employee, role, targetLocation) {
  const empSkillMap = new Map(employee.skills.map(s => [s.skillId, s]));
  let weightedScore = 0;
  const skillBreakdown = [];
  const missingGaps = [];

  for (const req of role.requiredSkills) {
    const direct = empSkillMap.get(req.skillId);
    let effectiveLevel = direct ? direct.proficiency : 0;
    let matchSource = direct ? `Direct (${direct.source})` : 'None';

    // Infer transferable skill capability from adjacent skills in the HPCL Skill Graph
    if (effectiveLevel < req.minLevel) {
      for (const empSkill of employee.skills) {
        const catalogEntry = SKILLS_CATALOG[empSkill.skillId];
        const adjacencyWeight = catalogEntry?.adjacencies?.[req.skillId] || 0;
        if (adjacencyWeight > 0) {
          const inferred = Number((empSkill.proficiency * adjacencyWeight).toFixed(2));
          if (inferred > effectiveLevel) {
            effectiveLevel = inferred;
            matchSource = `Inferred from ${catalogEntry.name} (${Math.round(adjacencyWeight * 100)}% transfer)`;
          }
        }
      }
    }

    const ratio = Math.min(1, effectiveLevel / req.minLevel);
    weightedScore += ratio * req.weight * 100;

    const gap = Math.max(0, Number((req.minLevel - effectiveLevel).toFixed(2)));
    const catalogSkill = SKILLS_CATALOG[req.skillId];

    skillBreakdown.push({
      skillId: req.skillId,
      skillName: catalogSkill?.name || req.skillId,
      requiredLevel: req.minLevel,
      effectiveLevel,
      gap,
      matchSource
    });

    if (gap > 0.35 && catalogSkill) {
      missingGaps.push({
        skillId: req.skillId,
        skillName: catalogSkill.name,
        gap,
        training: catalogSkill.trainingModule
      });
    }
  }

  // Mobility & location friction check (respecting employee constraints)
  const sameLocation = employee.deployment.location === targetLocation;
  let mobilityPenalty = 0;
  let mobilityNote = sameLocation ? 'Already at target location' : `Relocation from ${employee.deployment.location}`;

  if (!sameLocation && employee.careerMovement.mobilityPreference === 'Location Constrained') {
    mobilityPenalty = 14;
    mobilityNote = `Location constrained (${employee.deployment.location})`;
  } else if (!sameLocation && employee.careerMovement.mobilityPreference === 'Regional') {
    mobilityPenalty = 4;
    mobilityNote = `Regional mobility preference`;
  }

  if (employee.deployment.criticalProject) {
    mobilityPenalty += 6;
    mobilityNote += ' · Active critical project';
  }

  const finalScore = Math.max(0, Math.round(weightedScore - mobilityPenalty));

  let readinessTier = 'Gap / Not Suitable';
  if (finalScore >= 78) readinessTier = 'Ready Now';
  else if (finalScore >= 48) readinessTier = 'Reskillable';

  const totalTrainingWeeks = missingGaps.reduce((acc, g) => acc + (g.training?.weeks || 0), 0);
  const totalTrainingCostLakhs = Number(
    missingGaps.reduce((acc, g) => acc + (g.training?.costLakhs || 0), 0).toFixed(2)
  );
  const weeksToDeploy =
    readinessTier === 'Ready Now'
      ? employee.careerMovement.noticeWeeks
      : employee.careerMovement.noticeWeeks + Math.ceil(totalTrainingWeeks * 0.8);

  return {
    employeeId: employee.id,
    name: employee.name,
    grade: employee.grade,
    currentBU: employee.deployment.currentBU,
    currentLocation: employee.deployment.location,
    currentRole: employee.deployment.role,
    performanceRating: employee.performance.rating,
    performanceScore: employee.performance.score,
    mobilityPreference: employee.careerMovement.mobilityPreference,
    mobilityNote,
    matchScore: finalScore,
    readinessTier,
    weeksToDeploy,
    trainingWeeks: totalTrainingWeeks,
    trainingCostLakhs: totalTrainingCostLakhs,
    skillBreakdown,
    missingGaps
  };
}

/**
 * Runs combined Workforce Skill Intelligence + Strategic Demand Planning simulation for a scenario.
 */
export function runStrategicPlanningSimulation(scenario, options = {}) {
  const {
    internalTransferRatio = 0.8,
    maxReskillWeeks = 14,
    shortlistedMap = {}, // { [roleId]: string[] employeeIds }
    enrolledEmployeeIds = []
  } = options;

  const enrolledSet = new Set(enrolledEmployeeIds);
  const allocatedEmployeeIds = new Set();

  // First reserve explicitly shortlisted employees so HR decisions take precedence
  for (const role of scenario.roles) {
    const manualIds = shortlistedMap[role.roleId] || [];
    for (const empId of manualIds) allocatedEmployeeIds.add(empId);
  }

  let totalRequired = 0;
  let totalReadyNow = 0;
  let totalReskillable = 0;
  let totalExternalHire = 0;
  let totalInternalReskillCostLakhs = 0;

  const rolePlans = [];
  const trainingCohortsMap = new Map();
  const buSourceCounts = {};
  const skillGapAggregation = new Map();

  for (const role of scenario.roles) {
    totalRequired += role.headcount;

    // Score all employees for this role
    const allEvaluations = EMPLOYEES.map(emp => scoreEmployeeForRole(emp, role, scenario.targetLocation))
      .sort((a, b) => b.matchScore - a.matchScore);

    const manualIds = new Set(shortlistedMap[role.roleId] || []);
    const assignedReady = [];
    const assignedReskill = [];

    // 1. Honor manual HR shortlists first
    for (const ev of allEvaluations) {
      if (manualIds.has(ev.employeeId)) {
        if (ev.readinessTier === 'Ready Now') assignedReady.push({ ...ev, isShortlisted: true });
        else assignedReskill.push({ ...ev, isShortlisted: true });
      }
    }

    // 2. Fill remaining headcount up to internalTransferRatio using available top candidates
    const maxInternalTarget = Math.min(
      role.headcount,
      Math.max(assignedReady.length + assignedReskill.length, Math.round(role.headcount * internalTransferRatio))
    );

    for (const ev of allEvaluations) {
      if (assignedReady.length + assignedReskill.length >= maxInternalTarget) break;
      if (allocatedEmployeeIds.has(ev.employeeId)) continue;

      if (ev.readinessTier === 'Ready Now') {
        assignedReady.push({ ...ev, isShortlisted: false });
        allocatedEmployeeIds.add(ev.employeeId);
      } else if (ev.readinessTier === 'Reskillable' && ev.trainingWeeks <= maxReskillWeeks) {
        assignedReskill.push({ ...ev, isShortlisted: false });
        allocatedEmployeeIds.add(ev.employeeId);
      }
    }

    const internalMatched = assignedReady.length + assignedReskill.length;
    const externalNeeded = Math.max(0, role.headcount - internalMatched);

    totalReadyNow += assignedReady.length;
    totalReskillable += assignedReskill.length;
    totalExternalHire += externalNeeded;

    for (const r of [...assignedReady, ...assignedReskill]) {
      buSourceCounts[r.currentBU] = (buSourceCounts[r.currentBU] || 0) + 1;
    }

    for (const r of assignedReskill) {
      totalInternalReskillCostLakhs += r.trainingCostLakhs + 1.5; // + ₹1.5L transfer/onboarding cost
      for (const gap of r.missingGaps) {
        const existing = trainingCohortsMap.get(gap.skillId) || {
          skillId: gap.skillId,
          skillName: gap.skillName,
          courseTitle: gap.training.title,
          durationWeeks: gap.training.weeks,
          costPerLearnerLakhs: gap.training.costLakhs,
          mode: gap.training.mode,
          candidates: []
        };
        existing.candidates.push({
          employeeId: r.employeeId,
          name: r.name,
          currentBU: r.currentBU,
          targetRole: role.title,
          enrolled: enrolledSet.has(r.employeeId)
        });
        trainingCohortsMap.set(gap.skillId, existing);
      }
    }

    // Aggregate skill gaps across all required skills for this role
    for (const req of role.requiredSkills) {
      const cat = SKILLS_CATALOG[req.skillId];
      const current = skillGapAggregation.get(req.skillId) || {
        skillId: req.skillId,
        skillName: cat?.name || req.skillId,
        category: cat?.category || 'General',
        demandPositions: 0,
        readyPositions: 0,
        reskillablePositions: 0
      };
      current.demandPositions += role.headcount;
      const readyWithSkill = assignedReady.filter(
        c => (c.skillBreakdown.find(s => s.skillId === req.skillId)?.gap || 0) <= 0.35
      ).length;
      const reskillForSkill = assignedReskill.length;
      current.readyPositions += readyWithSkill;
      current.reskillablePositions += reskillForSkill;
      skillGapAggregation.set(req.skillId, current);
    }

    rolePlans.push({
      roleId: role.roleId,
      title: role.title,
      headcount: role.headcount,
      requiredSkills: role.requiredSkills.map(s => ({
        ...s,
        skillName: SKILLS_CATALOG[s.skillId]?.name || s.skillId
      })),
      readyCount: assignedReady.length,
      reskillCount: assignedReskill.length,
      externalCount: externalNeeded,
      assignedCandidates: [...assignedReady, ...assignedReskill],
      topBenchCandidates: allEvaluations.slice(0, 8)
    });
  }

  // Cost & Lead-Time Comparison (Make vs. Buy)
  const internalRedeployed = totalReadyNow + totalReskillable;
  const fullExternalCostLakhs = Number((totalRequired * scenario.externalHireCostLakhsPerRole).toFixed(1));
  const hybridExternalCostLakhs = Number((totalExternalHire * scenario.externalHireCostLakhsPerRole).toFixed(1));
  const hybridTotalCostLakhs = Number((totalInternalReskillCostLakhs + hybridExternalCostLakhs + totalReadyNow * 1.2).toFixed(1));
  const estimatedSavingsLakhs = Number(Math.max(0, fullExternalCostLakhs - hybridTotalCostLakhs).toFixed(1));

  // Multi-quarter demand vs supply timeline
  const totalQuarters = Math.max(3, Math.ceil(scenario.horizonMonths / 3));
  const quarterlyForecast = [];
  for (let q = 1; q <= totalQuarters; q++) {
    const progress = q / totalQuarters;
    const demand = Math.round(totalRequired * Math.min(1, 0.25 + 0.75 * progress));
    const readySupply = Math.min(demand, totalReadyNow);
    const reskilledSupply = q >= 2 ? Math.min(demand - readySupply, Math.round(totalReskillable * Math.min(1, (q - 1) / Math.max(1, totalQuarters - 2)))) : 0;
    const externalOnboarded = q >= 2 ? Math.min(demand - readySupply - reskilledSupply, Math.round(totalExternalHire * Math.min(1, (q - 1) / Math.max(1, totalQuarters - 1)))) : 0;
    const gap = Math.max(0, demand - (readySupply + reskilledSupply + externalOnboarded));

    quarterlyForecast.push({
      quarter: `Q${q}`,
      demand,
      readySupply,
      reskilledSupply,
      externalOnboarded,
      unfilledGap: gap
    });
  }

  const skillGapMatrix = Array.from(skillGapAggregation.values()).map(item => {
    const netShortage = Math.max(0, item.demandPositions - item.readyPositions - item.reskillablePositions);
    const readinessPct = item.demandPositions > 0
      ? Math.round(((item.readyPositions + item.reskillablePositions * 0.7) / item.demandPositions) * 100)
      : 100;
    return { ...item, netShortage, readinessPct: Math.min(100, readinessPct) };
  });

  const trainingCohorts = Array.from(trainingCohortsMap.values()).map(c => ({
    ...c,
    totalCostLakhs: Number((c.costPerLearnerLakhs * c.candidates.length).toFixed(2)),
    roiSavingsLakhs: Number(((scenario.externalHireCostLakhsPerRole - c.costPerLearnerLakhs) * c.candidates.length).toFixed(1))
  }));

  return {
    scenario,
    summary: {
      totalRequired,
      readyNow: totalReadyNow,
      reskillable: totalReskillable,
      externalHire: totalExternalHire,
      internalCoveragePct: totalRequired > 0 ? Math.round((internalRedeployed / totalRequired) * 100) : 0,
      fullExternalCostLakhs,
      hybridTotalCostLakhs,
      estimatedSavingsLakhs,
      avgLeadTimeSavedWeeks: internalRedeployed > 0 ? Math.max(4, scenario.externalLeadTimeWeeks - 8) : 0
    },
    rolePlans,
    skillGapMatrix,
    trainingCohorts,
    quarterlyForecast,
    buSourceDistribution: Object.entries(buSourceCounts).map(([bu, count]) => ({ bu, count }))
  };
}
