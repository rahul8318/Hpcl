export const BUSINESS_UNITS = [
  {
    id: 'Refinery',
    name: 'Refinery Operations',
    locations: ['Mumbai Refinery', 'Visakh Refinery'],
    coreFocus: 'Crude processing, hydrocracking, petchem integration, process safety & reliability'
  },
  {
    id: 'LPG',
    name: 'LPG & Bottling',
    locations: ['Pune Bottling Plant', 'Jamnagar LPG Terminal', 'Nashik LPG Plant'],
    coreFocus: 'High-pressure gas storage, bottling automation, cylinder logistics & PESO safety'
  },
  {
    id: 'Retail',
    name: 'Retail & Marketing',
    locations: ['Delhi NCR Retail Zone', 'Mumbai West Retail', 'Bengaluru Retail Hub', 'Lucknow Retail Zone'],
    coreFocus: 'Fuel stations, EV charging forecourts, dealer management & digital customer experience'
  },
  {
    id: 'SOD',
    name: 'SOD & Pipelines',
    locations: ['Mundra-Delhi Pipeline', 'Visakh-Vijayawada Pipeline', 'Bathinda Terminal'],
    coreFocus: 'Cross-country product pipelines, SCADA telemetry, leak detection & terminal dispatch'
  },
  {
    id: 'Emerging Energy',
    name: 'Emerging Energy & Digital',
    locations: ['Visakh Green H2 Hub', 'Budaun Biofuels Plant', 'Bengaluru EV & Digital Hub', 'Mumbai Corporate HQ'],
    coreFocus: 'Green hydrogen, compressed biogas, EV grid integration, AI & industrial automation'
  }
];

export const SKILLS_CATALOG = {
  process_eng: {
    id: 'process_eng',
    name: 'Process Engineering & Simulation',
    category: 'Core Engineering',
    trainingModule: { title: 'Aspen HYSYS & Modern Process Intensification', weeks: 5, costLakhs: 0.85, mode: 'Blended + Plant Lab' },
    adjacencies: { green_h2: 0.74, biofuels_cbg: 0.72, safety_hazop: 0.55 }
  },
  safety_hazop: {
    id: 'safety_hazop',
    name: 'Process Safety, HAZOP & PESO',
    category: 'Safety & Compliance',
    trainingModule: { title: 'Advanced HAZOP, QRA & High-Pressure PESO Norms', weeks: 4, costLakhs: 0.65, mode: 'Certification Workshop' },
    adjacencies: { h2_compression: 0.62, pipeline_scada: 0.45 }
  },
  rotating_equip: {
    id: 'rotating_equip',
    name: 'Rotating Equipment & Reliability',
    category: 'Core Engineering',
    trainingModule: { title: 'Turbomachinery & Compressor Reliability Engineering', weeks: 5, costLakhs: 0.8, mode: 'Refinery Field Lab' },
    adjacencies: { h2_compression: 0.78, iiot_pred_maint: 0.64 }
  },
  plc_scada: {
    id: 'plc_scada',
    name: 'Instrumentation, PLC & DCS/SCADA',
    category: 'Automation',
    trainingModule: { title: 'Next-Gen DCS, PLC & Edge Telemetry Architecture', weeks: 5, costLakhs: 0.9, mode: 'Virtual + Simulator' },
    adjacencies: { iiot_pred_maint: 0.82, pipeline_scada: 0.84, ot_cyber: 0.65 }
  },
  corrosion_met: {
    id: 'corrosion_met',
    name: 'Corrosion, Metallurgy & Integrity',
    category: 'Core Engineering',
    trainingModule: { title: 'Hydrogen Embrittlement & Pipeline Integrity NDT', weeks: 4, costLakhs: 0.75, mode: 'Technical Certification' },
    adjacencies: { green_h2: 0.58, pipeline_scada: 0.52 }
  },
  green_h2: {
    id: 'green_h2',
    name: 'Green Hydrogen & Electrolysis',
    category: 'Emerging Energy',
    trainingModule: { title: 'PEM/Alkaline Electrolyzer Ops & Green H2 Integration', weeks: 8, costLakhs: 1.45, mode: 'IIT / Partner Bootcamp' },
    adjacencies: { process_eng: 0.65, h2_compression: 0.72 }
  },
  h2_compression: {
    id: 'h2_compression',
    name: 'High-Pressure Gas Compression & Storage',
    category: 'Emerging Energy',
    trainingModule: { title: 'High-Pressure Hydrogen & CNG Compression Safety', weeks: 6, costLakhs: 1.1, mode: 'LPG-to-H2 Transition Lab' },
    adjacencies: { rotating_equip: 0.7, safety_hazop: 0.65 }
  },
  biofuels_cbg: {
    id: 'biofuels_cbg',
    name: 'Biofuels & CBG Fermentation Ops',
    category: 'Emerging Energy',
    trainingModule: { title: 'Compressed Biogas Upgrading & Feedstock Supply Ops', weeks: 6, costLakhs: 0.95, mode: 'Field Immersion' },
    adjacencies: { process_eng: 0.65 }
  },
  ev_grid: {
    id: 'ev_grid',
    name: 'EV Charging & Microgrid Integration',
    category: 'Emerging Energy',
    trainingModule: { title: 'DC Fast Charging, BESS & Solar Forecourt Engineering', weeks: 6, costLakhs: 1.05, mode: 'OEM Partner Academy' },
    adjacencies: { retail_expansion: 0.55, plc_scada: 0.52 }
  },
  iiot_pred_maint: {
    id: 'iiot_pred_maint',
    name: 'Industrial IoT & Predictive Maintenance',
    category: 'Digital & AI',
    trainingModule: { title: 'Asset Health Analytics, Vibration ML & IIoT Sensors', weeks: 6, costLakhs: 1.15, mode: 'Hands-on Capstone' },
    adjacencies: { ai_forecasting: 0.68, plc_scada: 0.72 }
  },
  ai_forecasting: {
    id: 'ai_forecasting',
    name: 'Python, ML & AI Demand Forecasting',
    category: 'Digital & AI',
    trainingModule: { title: 'Applied Time-Series ML & Supply Chain Optimization', weeks: 7, costLakhs: 1.2, mode: 'Data Science Cohort' },
    adjacencies: { iiot_pred_maint: 0.65, sap_erp: 0.45 }
  },
  ot_cyber: {
    id: 'ot_cyber',
    name: 'OT/ICS & SCADA Cybersecurity',
    category: 'Digital & AI',
    trainingModule: { title: 'IEC 62443 Industrial Control Security Certification', weeks: 5, costLakhs: 1.0, mode: 'Cyber Range Lab' },
    adjacencies: { plc_scada: 0.6, pipeline_scada: 0.58 }
  },
  sap_erp: {
    id: 'sap_erp',
    name: 'SAP S/4HANA & Digital Supply Chain',
    category: 'Digital & AI',
    trainingModule: { title: 'SAP Oil & Gas / Hydrocarbon Supply Chain Analytics', weeks: 4, costLakhs: 0.7, mode: 'Enterprise Academy' },
    adjacencies: { tanker_logistics: 0.6, ai_forecasting: 0.48 }
  },
  pipeline_scada: {
    id: 'pipeline_scada',
    name: 'Pipeline SCADA & Leak Detection',
    category: 'Operations & Logistics',
    trainingModule: { title: 'Cross-Country Pipeline Hydraulic Modeling & LDS', weeks: 5, costLakhs: 0.85, mode: 'SOD Simulator' },
    adjacencies: { plc_scada: 0.75, ot_cyber: 0.55 }
  },
  tanker_logistics: {
    id: 'tanker_logistics',
    name: 'Fleet, Terminal & Tanker Logistics',
    category: 'Operations & Logistics',
    trainingModule: { title: 'Smart Terminal Automation & VTS Fleet Routing', weeks: 4, costLakhs: 0.6, mode: 'Operations Workshop' },
    adjacencies: { retail_expansion: 0.58, sap_erp: 0.55 }
  },
  retail_expansion: {
    id: 'retail_expansion',
    name: 'Retail Network Expansion & Dealer Ops',
    category: 'Commercial & Retail',
    trainingModule: { title: 'Modern Mobility Forecourt Planning & Dealer Enablement', weeks: 4, costLakhs: 0.55, mode: 'Commercial Bootcamp' },
    adjacencies: { ev_grid: 0.62, customer_exp: 0.68 }
  },
  customer_exp: {
    id: 'customer_exp',
    name: 'Digital Customer Experience & Loyalty',
    category: 'Commercial & Retail',
    trainingModule: { title: 'HP Pay Omnichannel CX & Fleet Card Analytics', weeks: 3, costLakhs: 0.5, mode: 'Digital Studio' },
    adjacencies: { retail_expansion: 0.6 }
  },
  epc_pm: {
    id: 'epc_pm',
    name: 'Capital EPC Project Management',
    category: 'Project Leadership',
    trainingModule: { title: 'Mega-Project Stage-Gate Execution & Vendor Risk', weeks: 4, costLakhs: 0.75, mode: 'Executive Cohort' },
    adjacencies: { process_eng: 0.45, retail_expansion: 0.45 }
  }
};

export const EMPLOYEES = [
  {
    id: 'HPCL-1042',
    name: 'Aarav Kulkarni',
    grade: 'E5 - Chief Manager',
    age: 39,
    recruitment: { qualification: 'B.Tech Chemical Engineering (ICT Mumbai)', entryChannel: 'GATE 2011', priorExperienceYears: 2, hireYear: 2013 },
    deployment: { currentBU: 'Refinery', location: 'Mumbai Refinery', role: 'Senior Hydrocracker Process Engineer', tenureMonths: 42, criticalProject: false },
    learning: { completedCourses: ['Aspen Plus Dynamic Modeling', 'Refinery Energy Optimization', 'Intro to Hydrogen Economy'], certifications: ['Certified Energy Auditor', 'HAZOP Leader'], hoursLast12m: 68 },
    performance: { rating: 'Exceeds Expectations', score: 92, achievements: 'Reduced FCCU steam consumption by 6.4% saving ₹11.2 Cr annually' },
    careerMovement: { promotions: 3, transfers: 2, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Completed annual leadership medical', 'Requested Green Energy taskforce nomination'] },
    skills: [
      { skillId: 'process_eng', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 4, source: 'Certification' },
      { skillId: 'green_h2', proficiency: 3, source: 'Certification' },
      { skillId: 'epc_pm', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1089',
    name: 'Priya Nair',
    grade: 'E4 - Senior Manager',
    age: 35,
    recruitment: { qualification: 'B.E. Instrumentation & Control (COEP Pune)', entryChannel: 'Campus Recruitment', priorExperienceYears: 1, hireYear: 2015 },
    deployment: { currentBU: 'Refinery', location: 'Visakh Refinery', role: 'DCS & Plant Automation Lead', tenureMonths: 36, criticalProject: false },
    learning: { completedCourses: ['Edge Analytics for Refining', 'Industrial Python Foundations', 'IEC 62443 Fundamentals'], certifications: ['Honeywell Experion DCS', 'IIoT Practitioner'], hoursLast12m: 84 },
    performance: { rating: 'Exceeds Expectations', score: 94, achievements: 'Built real-time compressor vibration alert rules cutting unplanned downtime 19%' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Regional', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Enrolled in Visakh Digital Guild'] },
    skills: [
      { skillId: 'plc_scada', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'iiot_pred_maint', proficiency: 4, source: 'Certification' },
      { skillId: 'ot_cyber', proficiency: 3, source: 'Certification' },
      { skillId: 'ai_forecasting', proficiency: 2, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1124',
    name: 'Rohan Deshmukh',
    grade: 'E3 - Manager',
    age: 31,
    recruitment: { qualification: 'B.Tech Mechanical Engineering (VNIT Nagpur)', entryChannel: 'GATE 2017', priorExperienceYears: 0, hireYear: 2017 },
    deployment: { currentBU: 'LPG', location: 'Pune Bottling Plant', role: 'LPG Compressor & Mound Storage Engineer', tenureMonths: 30, criticalProject: false },
    learning: { completedCourses: ['High-Pressure Gas Handling', 'PESO Static & Mobile Pressure Vessels'], certifications: ['PESO Safety Officer'], hoursLast12m: 52 },
    performance: { rating: 'Strong', score: 86, achievements: 'Zero-incident overhaul of 4 LPG Horton spheres ahead of schedule' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: true, recentRequests: ['Inquired about Emerging Energy cross-posting'] },
    skills: [
      { skillId: 'rotating_equip', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 4, source: 'Certification' },
      { skillId: 'h2_compression', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1156',
    name: 'Sneha Chatterjee',
    grade: 'E4 - Senior Manager',
    age: 34,
    recruitment: { qualification: 'M.Tech Data Science & Operations (IIT Kharagpur)', entryChannel: 'Lateral Hire', priorExperienceYears: 4, hireYear: 2019 },
    deployment: { currentBU: 'Emerging Energy', location: 'Mumbai Corporate HQ', role: 'Lead Analytics Architect - Supply Chain', tenureMonths: 28, criticalProject: true },
    learning: { completedCourses: ['Deep Learning for Time Series', 'SAP IBP Integration', 'MLOps on Cloud'], certifications: ['AWS ML Specialty', 'SAP Analytics Cloud'], hoursLast12m: 92 },
    performance: { rating: 'Exceeds Expectations', score: 95, achievements: 'Deployed depot demand forecasting model across 180 retail depots (+4.2% accuracy)' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Location Constrained', noticeWeeks: 6 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Remote hybrid approval for Bengaluru sprints'] },
    skills: [
      { skillId: 'ai_forecasting', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'iiot_pred_maint', proficiency: 4, source: 'Inferred from Deployment' },
      { skillId: 'sap_erp', proficiency: 4, source: 'Certification' }
    ]
  },
  {
    id: 'HPCL-1198',
    name: 'Vikramaditya Singh',
    grade: 'E5 - Chief Manager',
    age: 41,
    recruitment: { qualification: 'B.E. Mechanical + MBA Operations (NITIE Mumbai)', entryChannel: 'Campus Recruitment', priorExperienceYears: 2, hireYear: 2011 },
    deployment: { currentBU: 'SOD', location: 'Mundra-Delhi Pipeline', role: 'Pipeline Operations & SCADA Manager', tenureMonths: 48, criticalProject: false },
    learning: { completedCourses: ['Pipeline Hydraulic Simulation', 'OT Network Segmentation'], certifications: ['ASME B31.4 Pipeline Integrity', 'PMP'], hoursLast12m: 58 },
    performance: { rating: 'Strong', score: 88, achievements: 'Commissioned multi-product batch interface tracking across 1,050 km stretch' },
    careerMovement: { promotions: 3, transfers: 3, mobilityPreference: 'Open to Relocate', noticeWeeks: 5 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: true, recentRequests: ['Eligible for DGM fast-track panel'] },
    skills: [
      { skillId: 'pipeline_scada', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'plc_scada', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'epc_pm', proficiency: 4, source: 'Certification' },
      { skillId: 'ot_cyber', proficiency: 3, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1205',
    name: 'Meera Krishnan',
    grade: 'E3 - Manager',
    age: 30,
    recruitment: { qualification: 'B.Tech Electrical & Electronics (NIT Trichy)', entryChannel: 'GATE 2018', priorExperienceYears: 0, hireYear: 2018 },
    deployment: { currentBU: 'Retail', location: 'Bengaluru Retail Hub', role: 'Forecourt Infrastructure & Solar Officer', tenureMonths: 26, criticalProject: false },
    learning: { completedCourses: ['DC Fast Charger Grid Standards', 'Battery Storage Sizing', 'Retail Automation'], certifications: ['EVSE Commissioning Specialist'], hoursLast12m: 76 },
    performance: { rating: 'Exceeds Expectations', score: 91, achievements: 'Rolled out 42 solarized retail outlets with 60kW DC fast chargers in Karnataka' },
    careerMovement: { promotions: 1, transfers: 1, mobilityPreference: 'Regional', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Submitted EV tariff telemetry whitepaper'] },
    skills: [
      { skillId: 'ev_grid', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'retail_expansion', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'plc_scada', proficiency: 3, source: 'Recruitment' }
    ]
  },
  {
    id: 'HPCL-1231',
    name: 'Arjun Verma',
    grade: 'E4 - Senior Manager',
    age: 36,
    recruitment: { qualification: 'B.Tech Chemical Engineering (IIT Roorkee)', entryChannel: 'GATE 2013', priorExperienceYears: 1, hireYear: 2014 },
    deployment: { currentBU: 'Emerging Energy', location: 'Visakh Green H2 Hub', role: 'Electrolyzer Pilot Project Lead', tenureMonths: 18, criticalProject: true },
    learning: { completedCourses: ['PEM Electrolysis Kinetics', 'Hydrogen Safety Codes NFPA 2'], certifications: ['Green H2 Plant Operations'], hoursLast12m: 96 },
    performance: { rating: 'Exceeds Expectations', score: 93, achievements: 'Delivered FEED validation for 5 MW green hydrogen pilot integration' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Requested 2 reliability engineers for pilot'] },
    skills: [
      { skillId: 'green_h2', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'process_eng', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 4, source: 'Certification' },
      { skillId: 'h2_compression', proficiency: 4, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1244',
    name: 'Kavita Joshi',
    grade: 'E3 - Manager',
    age: 32,
    recruitment: { qualification: 'B.Tech Metallurgy & Materials (NIT Rourkela)', entryChannel: 'GATE 2016', priorExperienceYears: 0, hireYear: 2016 },
    deployment: { currentBU: 'Refinery', location: 'Visakh Refinery', role: 'Static Equipment & Inspection Engineer', tenureMonths: 40, criticalProject: false },
    learning: { completedCourses: ['Hydrogen Induced Cracking (HIC)', 'API 571 Damage Mechanisms'], certifications: ['API 510 Pressure Vessel Inspector', 'API 570'], hoursLast12m: 64 },
    performance: { rating: 'Strong', score: 87, achievements: 'Identified sour-water corrosion loop early during turnaround saving 9 days' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Interested in Green H2 metallurgy role'] },
    skills: [
      { skillId: 'corrosion_met', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 4, source: 'Certification' },
      { skillId: 'green_h2', proficiency: 2, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1267',
    name: 'Siddharth Rao',
    grade: 'E2 - Officer',
    age: 27,
    recruitment: { qualification: 'B.Tech Computer Science (IIIT Hyderabad)', entryChannel: 'Campus Recruitment', priorExperienceYears: 1, hireYear: 2022 },
    deployment: { currentBU: 'Retail', location: 'Delhi NCR Retail Zone', role: 'HP Pay & Digital Retail Systems Officer', tenureMonths: 22, criticalProject: false },
    learning: { completedCourses: ['Time-Series Forecasting in Python', 'Customer Churn Modeling', 'Cloud Native Microservices'], certifications: ['Azure Data Scientist Associate'], hoursLast12m: 88 },
    performance: { rating: 'Exceeds Expectations', score: 90, achievements: 'Automated dealer settlement reconciliation and fleet loyalty triggers' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Open to Relocate', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Applied for internal AI Guild rotation'] },
    skills: [
      { skillId: 'ai_forecasting', proficiency: 4, source: 'Certification' },
      { skillId: 'customer_exp', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'sap_erp', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1290',
    name: 'Deepak Sharma',
    grade: 'E5 - Chief Manager',
    age: 43,
    recruitment: { qualification: 'B.E. Civil + PGDPM (NICMAR)', entryChannel: 'Lateral Hire', priorExperienceYears: 5, hireYear: 2012 },
    deployment: { currentBU: 'Refinery', location: 'Mumbai Refinery', role: 'Capital Projects & EPC Execution Lead', tenureMonths: 34, criticalProject: false },
    learning: { completedCourses: ['EPC Contract Risk Management', 'Greenfield Utility Offsites'], certifications: ['PMP', 'PRINCE2 Practitioner'], hoursLast12m: 44 },
    performance: { rating: 'Strong', score: 85, achievements: 'Completed ₹480 Cr tankage & offsite expansion with <2% schedule variance' },
    careerMovement: { promotions: 3, transfers: 3, mobilityPreference: 'Open to Relocate', noticeWeeks: 5 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: true, recentRequests: ['Available after Q1 tankage handover'] },
    skills: [
      { skillId: 'epc_pm', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 3, source: 'Inferred from Deployment' },
      { skillId: 'retail_expansion', proficiency: 3, source: 'Career History' }
    ]
  },
  {
    id: 'HPCL-1312',
    name: 'Ananya Sen',
    grade: 'E3 - Manager',
    age: 31,
    recruitment: { qualification: 'B.Tech Chemical Engineering (Jadavpur University)', entryChannel: 'GATE 2017', priorExperienceYears: 0, hireYear: 2017 },
    deployment: { currentBU: 'Emerging Energy', location: 'Budaun Biofuels Plant', role: 'CBG Process & Biogas Upgrading Engineer', tenureMonths: 20, criticalProject: false },
    learning: { completedCourses: ['Anaerobic Digestion Optimization', 'PSA Gas Purification'], certifications: ['Bioenergy Process Specialist'], hoursLast12m: 62 },
    performance: { rating: 'Strong', score: 88, achievements: 'Improved CBG methane purity to 96.8% while reducing feedstock moisture losses' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Nominated for Clean Fuels Mentorship'] },
    skills: [
      { skillId: 'biofuels_cbg', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'process_eng', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'h2_compression', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1335',
    name: 'Manish Tiwari',
    grade: 'E4 - Senior Manager',
    age: 37,
    recruitment: { qualification: 'B.Tech Electronics & Comm (MNNIT Allahabad)', entryChannel: 'GATE 2012', priorExperienceYears: 1, hireYear: 2013 },
    deployment: { currentBU: 'SOD', location: 'Visakh-Vijayawada Pipeline', role: 'OT Security & Telecom Automation Lead', tenureMonths: 32, criticalProject: false },
    learning: { completedCourses: ['SCADA Firewall Hardening', 'OT Zero Trust Architecture'], certifications: ['GIAC GICSP', 'CISSP'], hoursLast12m: 78 },
    performance: { rating: 'Exceeds Expectations', score: 91, achievements: 'Hardened 14 pumping station RTUs against lateral OT intrusion paths' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Completed Visakh OT audit'] },
    skills: [
      { skillId: 'ot_cyber', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'pipeline_scada', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'plc_scada', proficiency: 4, source: 'Certification' }
    ]
  },
  {
    id: 'HPCL-1360',
    name: 'Neha Kulkarni',
    grade: 'E3 - Manager',
    age: 33,
    recruitment: { qualification: 'MBA Marketing & Operations (SIBM Pune)', entryChannel: 'Campus Recruitment', priorExperienceYears: 2, hireYear: 2016 },
    deployment: { currentBU: 'Retail', location: 'Mumbai West Retail', role: 'Territory Sales & Dealer Network Manager', tenureMonths: 38, criticalProject: false },
    learning: { completedCourses: ['EV Fleet Partnerships', 'Retail Geospatial Site Selection'], certifications: ['Retail Network Strategist'], hoursLast12m: 54 },
    performance: { rating: 'Exceeds Expectations', score: 90, achievements: 'Onboarded 19 highway mega-outlets with 24% higher non-fuel revenue' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['None'] },
    skills: [
      { skillId: 'retail_expansion', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'customer_exp', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'ev_grid', proficiency: 2, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1384',
    name: 'Karthik Subramanian',
    grade: 'E4 - Senior Manager',
    age: 36,
    recruitment: { qualification: 'B.E. Mechanical Engineering (Anna University)', entryChannel: 'GATE 2013', priorExperienceYears: 1, hireYear: 2014 },
    deployment: { currentBU: 'Refinery', location: 'Visakh Refinery', role: 'Rotating Equipment & Reliability Lead', tenureMonths: 44, criticalProject: false },
    learning: { completedCourses: ['Vibration Diagnostics Level II', 'Condition Monitoring IIoT'], certifications: ['ISO 18436 Cat II Vibration Analyst', 'CMRP'], hoursLast12m: 70 },
    performance: { rating: 'Exceeds Expectations', score: 92, achievements: 'Extended centrifugal compressor MTBF from 18 months to 31 months' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Mentoring 4 graduate engineer trainees'] },
    skills: [
      { skillId: 'rotating_equip', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'iiot_pred_maint', proficiency: 4, source: 'Certification' },
      { skillId: 'h2_compression', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1402',
    name: 'Farhan Siddiqui',
    grade: 'E3 - Manager',
    age: 32,
    recruitment: { qualification: 'B.Tech Mechanical Engineering (AMU)', entryChannel: 'GATE 2016', priorExperienceYears: 0, hireYear: 2016 },
    deployment: { currentBU: 'LPG', location: 'Jamnagar LPG Terminal', role: 'Bulk LPG Terminal & Tanker Operations', tenureMonths: 36, criticalProject: false },
    learning: { completedCourses: ['Terminal Automation System (TAS)', 'Cryogenic & Pressurized Gas Safety'], certifications: ['PESO Hazardous Area Ops'], hoursLast12m: 48 },
    performance: { rating: 'Strong', score: 85, achievements: 'Cut tanker turnaround time at Jamnagar gantry by 28 minutes per bay' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Open to Relocate', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Requested transfer to western/southern hub'] },
    skills: [
      { skillId: 'tanker_logistics', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'h2_compression', proficiency: 4, source: 'Inferred from Deployment' },
      { skillId: 'safety_hazop', proficiency: 4, source: 'Certification' }
    ]
  },
  {
    id: 'HPCL-1429',
    name: 'Divya Menon',
    grade: 'E2 - Officer',
    age: 28,
    recruitment: { qualification: 'B.Tech Electrical Engineering (NIT Calicut)', entryChannel: 'GATE 2020', priorExperienceYears: 0, hireYear: 2020 },
    deployment: { currentBU: 'Refinery', location: 'Mumbai Refinery', role: 'Substation & Power Distribution Officer', tenureMonths: 29, criticalProject: false },
    learning: { completedCourses: ['High-Power Rectifiers for Electrolyzers', 'BESS & Microgrid Protection'], certifications: ['Power Systems Protection'], hoursLast12m: 72 },
    performance: { rating: 'Exceeds Expectations', score: 89, achievements: 'Commissioned 33kV captive solar tie-in with zero grid trip events' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Open to Relocate', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Interested in EV or Green H2 electrical systems'] },
    skills: [
      { skillId: 'ev_grid', proficiency: 4, source: 'Certification' },
      { skillId: 'plc_scada', proficiency: 3, source: 'Verified Performance' },
      { skillId: 'green_h2', proficiency: 3, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1451',
    name: 'Suresh Babu',
    grade: 'E4 - Senior Manager',
    age: 38,
    recruitment: { qualification: 'B.E. Chemical Engineering (Andhra University)', entryChannel: 'Campus Recruitment', priorExperienceYears: 2, hireYear: 2013 },
    deployment: { currentBU: 'Refinery', location: 'Visakh Refinery', role: 'Safety, Fire & HAZOP Coordinator', tenureMonths: 50, criticalProject: false },
    learning: { completedCourses: ['QRA & Consequence Modeling (PHAST)', 'Hydrogen Jet Fire Mitigation'], certifications: ['NEBOSH Diploma', 'Lead HAZOP Facilitator'], hoursLast12m: 60 },
    performance: { rating: 'Strong', score: 87, achievements: 'Led 18 unit-level HAZOP revalidations with 100% OISD audit compliance' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['None'] },
    skills: [
      { skillId: 'safety_hazop', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'process_eng', proficiency: 3, source: 'Recruitment' },
      { skillId: 'h2_compression', proficiency: 3, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1478',
    name: 'Pooja Malhotra',
    grade: 'E3 - Manager',
    age: 31,
    recruitment: { qualification: 'B.Tech IT + MBA Analytics (MDI Gurgaon)', entryChannel: 'Lateral Hire', priorExperienceYears: 3, hireYear: 2020 },
    deployment: { currentBU: 'Retail', location: 'Delhi NCR Retail Zone', role: 'Retail Pricing & Loyalty Analytics Manager', tenureMonths: 24, criticalProject: false },
    learning: { completedCourses: ['Dynamic Fuel & EV Pricing', 'Customer Segmentation ML'], certifications: ['Google Cloud Data Engineer'], hoursLast12m: 82 },
    performance: { rating: 'Exceeds Expectations', score: 91, achievements: 'Increased HP Pay active fleet retention by 16% across North Zone' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Requested cross-BU EV analytics project'] },
    skills: [
      { skillId: 'ai_forecasting', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'customer_exp', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'retail_expansion', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1503',
    name: 'Rajeshwari Patel',
    grade: 'E4 - Senior Manager',
    age: 35,
    recruitment: { qualification: 'B.E. Mechanical Engineering (LDCE Ahmedabad)', entryChannel: 'GATE 2014', priorExperienceYears: 1, hireYear: 2015 },
    deployment: { currentBU: 'SOD', location: 'Bathinda Terminal', role: 'Terminal Automation & Dispatch Manager', tenureMonths: 33, criticalProject: false },
    learning: { completedCourses: ['SAP S/4HANA IS-Oil TSW', 'Automated Gantry Telemetry'], certifications: ['SAP IS-Oil Certified'], hoursLast12m: 56 },
    performance: { rating: 'Strong', score: 86, achievements: 'Digitized rail-wagon and road tanker dispatch eliminating manual weighbridge lags' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: true, recentRequests: ['Open to Western/Southern terminal postings'] },
    skills: [
      { skillId: 'tanker_logistics', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'sap_erp', proficiency: 4, source: 'Certification' },
      { skillId: 'pipeline_scada', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1522',
    name: 'Nikhil Bansal',
    grade: 'E2 - Officer',
    age: 27,
    recruitment: { qualification: 'B.Tech Chemical Engineering (IIT BHU)', entryChannel: 'GATE 2021', priorExperienceYears: 0, hireYear: 2021 },
    deployment: { currentBU: 'Refinery', location: 'Mumbai Refinery', role: 'Hydrogen & Amine Unit Shift Engineer', tenureMonths: 25, criticalProject: false },
    learning: { completedCourses: ['SMR vs Green Electrolysis Economics', 'Process Simulation Python'], certifications: ['Process Safety Fundamentals'], hoursLast12m: 74 },
    performance: { rating: 'Exceeds Expectations', score: 89, achievements: 'Optimized PSA hydrogen recovery +1.8% in existing SMR unit' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Open to Relocate', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Applied for Visakh Green H2 fellowship'] },
    skills: [
      { skillId: 'process_eng', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'green_h2', proficiency: 4, source: 'Certification' },
      { skillId: 'h2_compression', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1549',
    name: 'Gaurav Saxena',
    grade: 'E4 - Senior Manager',
    age: 37,
    recruitment: { qualification: 'B.Tech Civil Engineering (NIT Bhopal)', entryChannel: 'GATE 2012', priorExperienceYears: 1, hireYear: 2013 },
    deployment: { currentBU: 'Retail', location: 'Lucknow Retail Zone', role: 'Regional Engineering & Retail Construction Lead', tenureMonths: 46, criticalProject: false },
    learning: { completedCourses: ['Modular Forecourt Construction', 'EV Canopy & Charger Civil Specs'], certifications: ['PMP', 'PESO Retail Licensing'], hoursLast12m: 50 },
    performance: { rating: 'Strong', score: 84, achievements: 'Delivered 34 new-build retail outlets across UP East within budget' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 1, familyRelocationSupport: true, recentRequests: ['Requested clarity on interstate transfer allowance'] },
    skills: [
      { skillId: 'retail_expansion', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'epc_pm', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'ev_grid', proficiency: 3, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1577',
    name: 'Ishita Bose',
    grade: 'E3 - Manager',
    age: 30,
    recruitment: { qualification: 'M.Tech AI & Robotics (IIIT Bangalore)', entryChannel: 'Lateral Hire', priorExperienceYears: 2, hireYear: 2021 },
    deployment: { currentBU: 'Emerging Energy', location: 'Bengaluru EV & Digital Hub', role: 'Industrial AI & Computer Vision Engineer', tenureMonths: 21, criticalProject: false },
    learning: { completedCourses: ['Edge Inference on Industrial Gateways', 'Time-Series Anomaly Detection'], certifications: ['TensorFlow Industrial AI', 'Azure IoT Architect'], hoursLast12m: 94 },
    performance: { rating: 'Exceeds Expectations', score: 93, achievements: 'Built Edge AI model predicting pump seal wear 14 days before failure' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Collaborating with Visakh Refinery maintenance team'] },
    skills: [
      { skillId: 'iiot_pred_maint', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'ai_forecasting', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'ot_cyber', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1601',
    name: 'Prashant Kulkarni',
    grade: 'E3 - Manager',
    age: 33,
    recruitment: { qualification: 'B.E. Instrumentation (VJTI Mumbai)', entryChannel: 'GATE 2016', priorExperienceYears: 0, hireYear: 2016 },
    deployment: { currentBU: 'LPG', location: 'Nashik LPG Plant', role: 'Bottling Carousel & Safety Instrumentation Lead', tenureMonths: 39, criticalProject: false },
    learning: { completedCourses: ['SIL Verification & SIS Engineering', 'IIoT Smart Valve Diagnostics'], certifications: ['TUV Functional Safety Engineer'], hoursLast12m: 66 },
    performance: { rating: 'Strong', score: 88, achievements: 'Automated carousel leak-check rejection reducing LPG loss by 0.4%' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Open to Relocate', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Interested in Visakh digital twin or pipeline SCADA'] },
    skills: [
      { skillId: 'plc_scada', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 4, source: 'Certification' },
      { skillId: 'iiot_pred_maint', proficiency: 3, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1628',
    name: 'Tanvi Agarwal',
    grade: 'E2 - Officer',
    age: 26,
    recruitment: { qualification: 'B.Tech Chemical & Energy Engg (IIT Delhi)', entryChannel: 'Campus Recruitment', priorExperienceYears: 0, hireYear: 2023 },
    deployment: { currentBU: 'Emerging Energy', location: 'Mumbai Corporate HQ', role: 'New Energy Techno-Commercial Analyst', tenureMonths: 14, criticalProject: false },
    learning: { completedCourses: ['Green Hydrogen LCOH Modeling', 'CBG & Ethanol Blending Policy'], certifications: ['Clean Energy Finance & Tech'], hoursLast12m: 86 },
    performance: { rating: 'Exceeds Expectations', score: 89, achievements: 'Built techno-economic model for 3 CBG & green H2 co-located clusters' },
    careerMovement: { promotions: 0, transfers: 0, mobilityPreference: 'Open to Relocate', noticeWeeks: 2 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Requested plant rotation at Visakh or Budaun'] },
    skills: [
      { skillId: 'green_h2', proficiency: 4, source: 'Certification' },
      { skillId: 'biofuels_cbg', proficiency: 3, source: 'Inferred from Deployment' },
      { skillId: 'ai_forecasting', proficiency: 3, source: 'Recruitment' }
    ]
  },
  {
    id: 'HPCL-1654',
    name: 'Rameshwar Yadav',
    grade: 'E4 - Senior Manager',
    age: 39,
    recruitment: { qualification: 'B.Tech Mechanical Engineering (NIT Kurukshetra)', entryChannel: 'GATE 2011', priorExperienceYears: 1, hireYear: 2012 },
    deployment: { currentBU: 'SOD', location: 'Mundra-Delhi Pipeline', role: 'Pipeline Integrity & Cathodic Protection Lead', tenureMonths: 45, criticalProject: false },
    learning: { completedCourses: ['Inline Inspection (ILI) Pigging Analytics', 'Soil Corrosion & CP'], certifications: ['NACE CP Specialist Level 3'], hoursLast12m: 52 },
    performance: { rating: 'Strong', score: 86, achievements: 'Executed MFL intelligent pigging across 620 km without supply interruption' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['None'] },
    skills: [
      { skillId: 'corrosion_met', proficiency: 5, source: 'Certification' },
      { skillId: 'pipeline_scada', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'safety_hazop', proficiency: 3, source: 'Inferred from Deployment' }
    ]
  },
  {
    id: 'HPCL-1680',
    name: 'Shruti Deshpande',
    grade: 'E3 - Manager',
    age: 32,
    recruitment: { qualification: 'B.E. Computer Engineering (PICT Pune)', entryChannel: 'Lateral Hire', priorExperienceYears: 3, hireYear: 2019 },
    deployment: { currentBU: 'Emerging Energy', location: 'Mumbai Corporate HQ', role: 'SAP S/4HANA & Integration Lead', tenureMonths: 31, criticalProject: false },
    learning: { completedCourses: ['SAP BTP & Event Mesh', 'OT-to-ERP Telemetry Integration'], certifications: ['SAP S/4HANA Solution Architect'], hoursLast12m: 70 },
    performance: { rating: 'Strong', score: 88, achievements: 'Integrated 42 automated terminals with live SAP inventory reconciliation' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Regional', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Available for cross-BU ERP/AI rollout'] },
    skills: [
      { skillId: 'sap_erp', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'ai_forecasting', proficiency: 3, source: 'Inferred from Learning' },
      { skillId: 'ot_cyber', proficiency: 3, source: 'Certification' }
    ]
  },
  {
    id: 'HPCL-1709',
    name: 'Aditya Narayan',
    grade: 'E3 - Manager',
    age: 31,
    recruitment: { qualification: 'B.Tech Electrical Engineering (IIT Madras)', entryChannel: 'GATE 2017', priorExperienceYears: 0, hireYear: 2017 },
    deployment: { currentBU: 'Refinery', location: 'Visakh Refinery', role: 'Captive Power & Switchgear Reliability Lead', tenureMonths: 34, criticalProject: false },
    learning: { completedCourses: ['High-Current DC Rectifiers', 'Microgrid Protection & Grid Tie'], certifications: ['Certified Energy Manager BEE'], hoursLast12m: 68 },
    performance: { rating: 'Exceeds Expectations', score: 90, achievements: 'Improved refinery co-gen electrical efficiency by 2.3% across peak loads' },
    careerMovement: { promotions: 2, transfers: 1, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Expressed interest in Electrolyzer Power & EV Grid'] },
    skills: [
      { skillId: 'ev_grid', proficiency: 4, source: 'Certification' },
      { skillId: 'rotating_equip', proficiency: 3, source: 'Inferred from Deployment' },
      { skillId: 'plc_scada', proficiency: 4, source: 'Verified Performance' }
    ]
  },
  {
    id: 'HPCL-1734',
    name: 'Bhavna Chauhan',
    grade: 'E2 - Officer',
    age: 28,
    recruitment: { qualification: 'B.Tech Chemical Engineering (MNIT Jaipur)', entryChannel: 'GATE 2020', priorExperienceYears: 0, hireYear: 2020 },
    deployment: { currentBU: 'LPG', location: 'Pune Bottling Plant', role: 'LPG Safety & Filling Operations Officer', tenureMonths: 27, criticalProject: false },
    learning: { completedCourses: ['Hydrogen & LPG Blending Compatibility', 'OISD-144 Bottling Safety'], certifications: ['OISD Internal Auditor'], hoursLast12m: 60 },
    performance: { rating: 'Strong', score: 85, achievements: 'Zero-defect safety audit score across 3 consecutive quarterly inspections' },
    careerMovement: { promotions: 1, transfers: 0, mobilityPreference: 'Open to Relocate', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Completed Emerging Energy aptitude track'] },
    skills: [
      { skillId: 'safety_hazop', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'h2_compression', proficiency: 3, source: 'Inferred from Deployment' },
      { skillId: 'process_eng', proficiency: 3, source: 'Recruitment' }
    ]
  },
  {
    id: 'HPCL-1760',
    name: 'Vivek Malhotra',
    grade: 'E4 - Senior Manager',
    age: 38,
    recruitment: { qualification: 'B.E. Mechanical + MBA Supply Chain (IIM Mumbai)', entryChannel: 'Campus Recruitment', priorExperienceYears: 2, hireYear: 2013 },
    deployment: { currentBU: 'Retail', location: 'Bengaluru Retail Hub', role: 'Regional Supply & Tanker Scheduling Lead', tenureMonths: 40, criticalProject: false },
    learning: { completedCourses: ['Dynamic Vehicle Routing Optimization', 'Retail Wetstock Reconciliation'], certifications: ['CSCP Supply Chain'], hoursLast12m: 58 },
    performance: { rating: 'Exceeds Expectations', score: 90, achievements: 'Reduced dry-out stockouts across 410 outlets by 62% using GPS ETA alerts' },
    careerMovement: { promotions: 2, transfers: 2, mobilityPreference: 'Open to Relocate', noticeWeeks: 4 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['None'] },
    skills: [
      { skillId: 'tanker_logistics', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'retail_expansion', proficiency: 4, source: 'Verified Performance' },
      { skillId: 'ai_forecasting', proficiency: 3, source: 'Inferred from Learning' }
    ]
  },
  {
    id: 'HPCL-1788',
    name: 'Nandini Reddy',
    grade: 'E3 - Manager',
    age: 31,
    recruitment: { qualification: 'B.Tech Chemical Engineering (OU Hyderabad)', entryChannel: 'GATE 2017', priorExperienceYears: 0, hireYear: 2017 },
    deployment: { currentBU: 'Refinery', location: 'Visakh Refinery', role: 'VRMP Desulfurization Process Engineer', tenureMonths: 35, criticalProject: false },
    learning: { completedCourses: ['Hydrogen Network Pinch Analysis', 'Catalyst Deactivation Modeling'], certifications: ['Process Simulation Specialist'], hoursLast12m: 64 },
    performance: { rating: 'Exceeds Expectations', score: 91, achievements: 'Balanced refinery H2 header saving ₹7.5 Cr in natural gas reformer feed' },
    careerMovement: { promotions: 2, transfers: 0, mobilityPreference: 'Regional', noticeWeeks: 3 },
    employeeServices: { activeGrievances: 0, familyRelocationSupport: false, recentRequests: ['Nominated for Visakh Green H2 integration'] },
    skills: [
      { skillId: 'process_eng', proficiency: 5, source: 'Verified Performance' },
      { skillId: 'green_h2', proficiency: 3, source: 'Inferred from Deployment' },
      { skillId: 'safety_hazop', proficiency: 3, source: 'Certification' }
    ]
  }
];

export const PRESET_SCENARIOS = [
  {
    id: 'scen-green-h2',
    title: 'Visakh Green Hydrogen & Electrolyzer Hub',
    businessUnit: 'Emerging Energy',
    targetLocation: 'Visakh Green H2 Hub',
    horizonMonths: 18,
    strategicDriver: '20 MW PEM/Alkaline Electrolyzer plant + refinery H2 header blending & high-pressure dispensing',
    externalHireCostLakhsPerRole: 26,
    externalLeadTimeWeeks: 22,
    roles: [
      {
        roleId: 'role-h2-process',
        title: 'Electrolysis Process Engineer',
        headcount: 4,
        requiredSkills: [
          { skillId: 'green_h2', minLevel: 4, weight: 0.45 },
          { skillId: 'process_eng', minLevel: 4, weight: 0.35 },
          { skillId: 'safety_hazop', minLevel: 3, weight: 0.20 }
        ]
      },
      {
        roleId: 'role-h2-comp',
        title: 'High-Pressure H2 Compression & Safety Lead',
        headcount: 4,
        requiredSkills: [
          { skillId: 'h2_compression', minLevel: 4, weight: 0.40 },
          { skillId: 'rotating_equip', minLevel: 3, weight: 0.30 },
          { skillId: 'safety_hazop', minLevel: 4, weight: 0.30 }
        ]
      },
      {
        roleId: 'role-h2-iiot',
        title: 'Electrolyzer DCS & Predictive Maintenance Lead',
        headcount: 3,
        requiredSkills: [
          { skillId: 'plc_scada', minLevel: 4, weight: 0.40 },
          { skillId: 'iiot_pred_maint', minLevel: 4, weight: 0.35 },
          { skillId: 'ot_cyber', minLevel: 3, weight: 0.25 }
        ]
      },
      {
        roleId: 'role-h2-epc',
        title: 'Green Energy EPC Project Manager',
        headcount: 2,
        requiredSkills: [
          { skillId: 'epc_pm', minLevel: 4, weight: 0.50 },
          { skillId: 'corrosion_met', minLevel: 3, weight: 0.25 },
          { skillId: 'safety_hazop', minLevel: 3, weight: 0.25 }
        ]
      }
    ]
  },
  {
    id: 'scen-retail-ev',
    title: 'Retail Forecourt EV & Biofuel Network Expansion',
    businessUnit: 'Retail',
    targetLocation: 'Bengaluru Retail Hub',
    horizonMonths: 12,
    strategicDriver: 'Add 250 high-throughput EV fast-charging & CBG forecourts across Southern & Western highway corridors',
    externalHireCostLakhsPerRole: 21,
    externalLeadTimeWeeks: 18,
    roles: [
      {
        roleId: 'role-ev-infra',
        title: 'EV Charging & Microgrid Infrastructure Lead',
        headcount: 5,
        requiredSkills: [
          { skillId: 'ev_grid', minLevel: 4, weight: 0.55 },
          { skillId: 'retail_expansion', minLevel: 3, weight: 0.25 },
          { skillId: 'plc_scada', minLevel: 3, weight: 0.20 }
        ]
      },
      {
        roleId: 'role-retail-net',
        title: 'Retail Network Expansion & Dealer Officer',
        headcount: 5,
        requiredSkills: [
          { skillId: 'retail_expansion', minLevel: 4, weight: 0.50 },
          { skillId: 'epc_pm', minLevel: 3, weight: 0.25 },
          { skillId: 'customer_exp', minLevel: 3, weight: 0.25 }
        ]
      },
      {
        roleId: 'role-retail-ai',
        title: 'AI Demand, Pricing & Fleet CX Specialist',
        headcount: 4,
        requiredSkills: [
          { skillId: 'ai_forecasting', minLevel: 4, weight: 0.45 },
          { skillId: 'customer_exp', minLevel: 4, weight: 0.35 },
          { skillId: 'sap_erp', minLevel: 3, weight: 0.20 }
        ]
      }
    ]
  },
  {
    id: 'scen-refinery-digital',
    title: 'Visakh Refinery Digital Twin & Predictive Maintenance',
    businessUnit: 'Refinery',
    targetLocation: 'Visakh Refinery',
    horizonMonths: 9,
    strategicDriver: 'Deploy AI-driven asset health monitoring across 1,400 rotating assets and secure OT/DCS telemetry',
    externalHireCostLakhsPerRole: 24,
    externalLeadTimeWeeks: 20,
    roles: [
      {
        roleId: 'role-ref-iiot',
        title: 'Industrial IoT & Reliability Specialist',
        headcount: 4,
        requiredSkills: [
          { skillId: 'iiot_pred_maint', minLevel: 4, weight: 0.45 },
          { skillId: 'rotating_equip', minLevel: 4, weight: 0.35 },
          { skillId: 'plc_scada', minLevel: 3, weight: 0.20 }
        ]
      },
      {
        roleId: 'role-ref-ml',
        title: 'Refinery ML & Forecasting Engineer',
        headcount: 3,
        requiredSkills: [
          { skillId: 'ai_forecasting', minLevel: 4, weight: 0.55 },
          { skillId: 'iiot_pred_maint', minLevel: 4, weight: 0.30 },
          { skillId: 'process_eng', minLevel: 3, weight: 0.15 }
        ]
      },
      {
        roleId: 'role-ref-ot',
        title: 'OT/ICS & DCS Cybersecurity Lead',
        headcount: 3,
        requiredSkills: [
          { skillId: 'ot_cyber', minLevel: 4, weight: 0.55 },
          { skillId: 'plc_scada', minLevel: 4, weight: 0.45 }
        ]
      }
    ]
  },
  {
    id: 'scen-sod-scada',
    title: 'Mundra–Delhi Pipeline SCADA & Logistics Modernization',
    businessUnit: 'SOD',
    targetLocation: 'Mundra-Delhi Pipeline',
    horizonMonths: 24,
    strategicDriver: 'Upgrade leak detection telemetry, automated terminal dispatch, and corrosion integrity analytics',
    externalHireCostLakhsPerRole: 22,
    externalLeadTimeWeeks: 19,
    roles: [
      {
        roleId: 'role-sod-scada',
        title: 'Pipeline SCADA & Leak Detection Engineer',
        headcount: 4,
        requiredSkills: [
          { skillId: 'pipeline_scada', minLevel: 4, weight: 0.50 },
          { skillId: 'plc_scada', minLevel: 4, weight: 0.30 },
          { skillId: 'ot_cyber', minLevel: 3, weight: 0.20 }
        ]
      },
      {
        roleId: 'role-sod-integ',
        title: 'Pipeline Integrity & Corrosion Specialist',
        headcount: 3,
        requiredSkills: [
          { skillId: 'corrosion_met', minLevel: 4, weight: 0.55 },
          { skillId: 'safety_hazop', minLevel: 4, weight: 0.25 },
          { skillId: 'pipeline_scada', minLevel: 3, weight: 0.20 }
        ]
      },
      {
        roleId: 'role-sod-disp',
        title: 'Smart Terminal & Tanker Logistics Officer',
        headcount: 4,
        requiredSkills: [
          { skillId: 'tanker_logistics', minLevel: 4, weight: 0.50 },
          { skillId: 'sap_erp', minLevel: 4, weight: 0.30 },
          { skillId: 'ai_forecasting', minLevel: 3, weight: 0.20 }
        ]
      }
    ]
  }
];
