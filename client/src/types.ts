export interface BusinessUnit {
  id: string;
  name: string;
  locations: string[];
  coreFocus: string;
}

export interface SkillCatalogItem {
  id: string;
  name: string;
  category: string;
  trainingModule: {
    title: string;
    weeks: number;
    costLakhs: number;
    mode: string;
  };
  adjacencies: Record<string, number>;
}

export interface EmployeeSkill {
  skillId: string;
  skillName?: string;
  category?: string;
  proficiency: number;
  source: string;
}

export interface Employee {
  id: string;
  name: string;
  grade: string;
  age: number;
  enrolledInUpskilling?: boolean;
  recruitment: {
    qualification: string;
    entryChannel: string;
    priorExperienceYears: number;
    hireYear: number;
  };
  deployment: {
    currentBU: string;
    location: string;
    role: string;
    tenureMonths: number;
    criticalProject: boolean;
  };
  learning: {
    completedCourses: string[];
    certifications: string[];
    hoursLast12m: number;
  };
  performance: {
    rating: string;
    score: number;
    achievements: string;
  };
  careerMovement: {
    promotions: number;
    transfers: number;
    mobilityPreference: string;
    noticeWeeks: number;
  };
  employeeServices: {
    activeGrievances: number;
    familyRelocationSupport: boolean;
    recentRequests: string[];
  };
  skills: EmployeeSkill[];
}

export interface RoleRequirement {
  roleId: string;
  title: string;
  headcount: number;
  requiredSkills: {
    skillId: string;
    skillName?: string;
    minLevel: number;
    weight: number;
  }[];
}

export interface Scenario {
  id: string;
  title: string;
  businessUnit: string;
  targetLocation: string;
  horizonMonths: number;
  strategicDriver: string;
  externalHireCostLakhsPerRole: number;
  externalLeadTimeWeeks: number;
  roles: RoleRequirement[];
}

export interface CandidateEvaluation {
  employeeId: string;
  name: string;
  grade: string;
  currentBU: string;
  currentLocation: string;
  currentRole: string;
  performanceRating: string;
  performanceScore: number;
  mobilityPreference: string;
  mobilityNote: string;
  matchScore: number;
  readinessTier: 'Ready Now' | 'Reskillable' | 'Gap / Not Suitable';
  weeksToDeploy: number;
  trainingWeeks: number;
  trainingCostLakhs: number;
  isShortlisted?: boolean;
  skillBreakdown: {
    skillId: string;
    skillName: string;
    requiredLevel: number;
    effectiveLevel: number;
    gap: number;
    matchSource: string;
  }[];
  missingGaps: {
    skillId: string;
    skillName: string;
    gap: number;
    training: {
      title: string;
      weeks: number;
      costLakhs: number;
      mode: string;
    };
  }[];
}

export interface RolePlan {
  roleId: string;
  title: string;
  headcount: number;
  requiredSkills: {
    skillId: string;
    skillName: string;
    minLevel: number;
    weight: number;
  }[];
  readyCount: number;
  reskillCount: number;
  externalCount: number;
  assignedCandidates: CandidateEvaluation[];
  topBenchCandidates: CandidateEvaluation[];
}

export interface SimulationResult {
  scenario: Scenario;
  summary: {
    totalRequired: number;
    readyNow: number;
    reskillable: number;
    externalHire: number;
    internalCoveragePct: number;
    fullExternalCostLakhs: number;
    hybridTotalCostLakhs: number;
    estimatedSavingsLakhs: number;
    avgLeadTimeSavedWeeks: number;
  };
  rolePlans: RolePlan[];
  skillGapMatrix: {
    skillId: string;
    skillName: string;
    category: string;
    demandPositions: number;
    readyPositions: number;
    reskillablePositions: number;
    netShortage: number;
    readinessPct: number;
  }[];
  trainingCohorts: {
    skillId: string;
    skillName: string;
    courseTitle: string;
    durationWeeks: number;
    costPerLearnerLakhs: number;
    mode: string;
    totalCostLakhs: number;
    roiSavingsLakhs: number;
    candidates: {
      employeeId: string;
      name: string;
      currentBU: string;
      targetRole: string;
      enrolled: boolean;
    }[];
  }[];
  quarterlyForecast: {
    quarter: string;
    demand: number;
    readySupply: number;
    reskilledSupply: number;
    externalOnboarded: number;
    unfilledGap: number;
  }[];
  buSourceDistribution: {
    bu: string;
    count: number;
  }[];
}
