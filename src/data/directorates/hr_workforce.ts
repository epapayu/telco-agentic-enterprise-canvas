import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const hrWorkforceDirectorate: Directorate = {
  id: 'hr_workforce',
  name: 'HR & Workforce Transformation',
  title: 'HR & Workforce Transformation',
  code: 'HR',
  acronym: 'CHRO',
  icon: 'Users',
  color: 'from-violet-500 to-purple-700',
  bgGlow: 'rgba(139, 92, 246, 0.15)',
  description: 'Drives workforce upskilling, field safety certification compliance, Workday employee onboarding, call center shift scheduling, and AI talent retention.',
  leadRole: 'Chief Human Resources Officer (CHRO)',
  leaderTitle: 'Chief Human Resources Officer',
  subOrganizations: [
    'Talent Acquisition, Onboarding & Internal Mobility',
    'AI & Telco Cloud Workforce Upskilling',
    'Field Force Safety, Certification & Contingent Workforce',
    'Workforce Operations, Shift Scheduling & Employee Health'
  ],
  kpis: [
    { name: 'Employee Net Retention', value: '94.2%', trend: '+2.1%' },
    { name: 'AI Skill Certification Rate', value: '88.5%', trend: '+14%' },
    { name: 'Time-to-Onboard Engineers', value: '1.5 days', trend: '-8 days' }
  ],
  keyObjectives: [
    'Accelerate Telco Workforce Transformation into Software & AI Engineering',
    'Guarantee 100% Field Technician Safety Certification Compliance',
    'Automate Employee Workday Onboarding & IT Provisioning'
  ],
  keyTasks: [
    'Field Technician Tower Safety & High-Voltage Certification Audit',
    'Telco AI & Software Engineering Upskilling Skill Matrix Tracker',
    'Automated Workday New Hire IT Account & System Access Provisioning'
  ],
  etomFocus: ['Human Resources Management', 'Workforce Management', 'Safety & Compliance Training'],
  odaFocus: ['ODA Shared Domain (Workforce HR)', 'ODA Shared Domain (Learning Management)'],
  journeys: [
    {
      id: 'j-hr-01',
      csvDataset: getJourneyCsvDataset('j-hr-01'),
      directorateId: 'hr_workforce',
      subOrganization: 'Field Force Safety, Certification & Contingent Workforce',
      title: 'Field Technician Safety & Certification Compliance Audit',
      name: 'Field Technician Safety & Certification Compliance Audit',
      code: 'HR-J01',
      description: 'Scans 4,000 field technicians for expired OSHA tower climbing and high-voltage electrical safety certifications, blocking uncertified dispatch.',
      objective: 'Eliminate safety liability and achieve 100% OSHA safety compliance for field staff.',
      etomL2: 'Human Resources Management',
      etomL3: 'Field Safety Certification Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Safety Compliance)',
      keyTaskAlignment: 'Field Technician Tower Safety & High-Voltage Certification Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Certification Expiration Audit Run',
          trigger: 'Weekly OSHA safety compliance scan runs',
          actor: 'BSS',
          description: 'Scan Workday Learning for technicians with safety certifications expiring in < 30 days.',
          systemInvolved: 'Workday HR / Cornerstone OnDemand LMS',
          action: 'Identify 42 technicians requiring recertification.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-hr-certification-tracker'
        },
        {
          stepNumber: 2,
          name: 'Automated LMS Training Enrollment & Dispatch Block',
          trigger: 'Expiring certifications identified',
          actor: 'BSS',
          description: 'Enroll technicians in mandatory recertification course and block tower climbing work order dispatches in ServiceNow.',
          systemInvolved: 'Workday Learning / ServiceNow FSM',
          action: 'Lock high-climb dispatch eligibility.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-hr-safety-auditor'
        },
        {
          stepNumber: 3,
          name: 'VR Recertification Exam & Dispatch Unlock',
          trigger: 'Technician passes VR high-climb safety exam',
          actor: 'Human-in-the-Loop',
          description: 'Update Workday certification record and restore full field dispatch eligibility.',
          systemInvolved: 'Workday HR / ServiceNow FSM',
          action: 'Restore field dispatch eligibility.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-safety-auditor', 'nocode-hr-certification-tracker'],
      businessImpactMetrics: {
        mttrReductionPercent: 30,
        opexSavingsUSD: 100000,
        churnReductionPercent: 3,
        csatUpliftPoints: 7,
        mttrReduction: '-30%',
        opexSavings: '$100,000',
        churnReduction: '-3%',
        csatUplift: '+7 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday HR & ServiceNow FSM',
        format: 'json',
        content: JSON.stringify({
          audit_cycle: "2026-W30-SAFETY",
          technicians_audited: 4000,
          expiring_certifications_found: 42,
          certification_type: "OSHA_HIGH_TOWER_CLIMB_V3",
          dispatch_blocked_count: 42,
          vr_training_enrolled: true,
          status: "SAFETY_DISPATCH_LOCK_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-02',
      csvDataset: getJourneyCsvDataset('j-hr-02'),
      directorateId: 'hr_workforce',
      subOrganization: 'AI & Telco Cloud Workforce Upskilling',
      title: 'Telecom AI Upskilling & Skill Matrix Gap Identification',
      name: 'Telecom AI Upskilling & Skill Matrix Gap Identification',
      code: 'HR-J02',
      description: 'Assesses 10,000 network engineers for Google ADK and Generative AI skills, auto-enrolling staff into personalized upskilling pathways.',
      objective: 'Transition 80% of legacy network engineers into certified AI & Software Engineers.',
      etomL2: 'Human Resources Management',
      etomL3: 'Workforce Skill Matrix & Upskilling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Skill Matrix)',
      keyTaskAlignment: 'Telco AI & Software Engineering Upskilling Skill Matrix Tracker',
      steps: [
        {
          stepNumber: 1,
          name: 'Engineering Skill Matrix Scan',
          trigger: 'Quarterly TechCo Transformation Audit runs',
          actor: 'BSS',
          description: 'Analyze GitHub commits and Workday skills for 10,000 network engineers.',
          systemInvolved: 'Workday Skills Cloud / GitHub Enterprise',
          action: 'Identify Python & Google ADK skill gap cohort.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'nocode-hr-certification-tracker'
        },
        {
          stepNumber: 2,
          name: 'Personalized AI Learning Pathway Assignment',
          trigger: 'Skill gap cohort identified',
          actor: 'BSS',
          description: 'Assign 6-week "Google ADK Agent Builder" certification course.',
          systemInvolved: 'Pluralsight / Coursera Enterprise API',
          action: 'Enroll 1,200 engineers in AI training.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-hr-upskilling-agent'
        },
        {
          stepNumber: 3,
          name: 'Certification Verification & Role Promotion',
          trigger: 'Engineer passes Google ADK Certification Exam',
          actor: 'BSS',
          description: 'Update Workday employee profile to "Certified AI Agent Engineer" and grant Git write permissions.',
          systemInvolved: 'Workday HR / GitHub Enterprise API',
          action: 'Update employee skill badge.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-upskilling-agent', 'nocode-hr-certification-tracker'],
      businessImpactMetrics: {
        mttrReductionPercent: 33.3,
        opexSavingsUSD: 135000,
        churnReductionPercent: 2.8,
        csatUpliftPoints: 7.8,
        mttrReduction: '-33.3%',
        opexSavings: '$135,000',
        churnReduction: '-2.8%',
        csatUplift: '+7.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday Skills Cloud & Pluralsight',
        format: 'json',
        content: JSON.stringify({
          program_name: "TechCo_AI_Engineering_Upskill",
          engineers_assessed: 10000,
          target_upskill_enrolled: 1200,
          learning_pathway: "Google_ADK_Agent_Framework_Mastery",
          completion_target_weeks: 6,
          status: "UPSKILLING_ENROLLED"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-03',
      csvDataset: getJourneyCsvDataset('j-hr-03'),
      directorateId: 'hr_workforce',
      subOrganization: 'Talent Acquisition, Onboarding & Internal Mobility',
      title: 'Automated Onboarding & System Access Provisioning',
      name: 'Automated Onboarding & System Access Provisioning',
      code: 'HR-J03',
      description: 'Zero-touch provisioning of Okta, Slack, Google Workspace, and SAP accounts for new hires on their first day.',
      objective: 'Reduce new hire IT account setup time from 5 days to 10 minutes.',
      etomL2: 'Human Resources Management',
      etomL3: 'Employee IT Access Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (IAM Onboarding)',
      keyTaskAlignment: 'Automated Workday New Hire IT Account & System Access Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Workday New Hire Profile Event',
          trigger: 'HR signs new Software Engineer in Workday',
          actor: 'BSS',
          description: 'Extract job title, department, manager ID, and start date.',
          systemInvolved: 'Workday HR / Okta Lifecycle Management',
          action: 'Trigger IT onboarding workflow.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-hr-onboarding-assistant'
        },
        {
          stepNumber: 2,
          name: 'Okta SSO & System Account Creation',
          trigger: 'Workday event received',
          actor: 'BSS',
          description: 'Create Okta SSO user, Google Workspace email, Slack channels, and GitHub org access.',
          systemInvolved: 'Okta / Google Workspace Admin API / Slack API',
          action: 'Provision employee accounts.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-hr-onboarding-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Day-1 Welcome Kit & Passwordless Key Delivery',
          trigger: 'Accounts provisioned',
          actor: 'BSS',
          description: 'Deliver welcome SMS with FIDO2 YubiKey setup instructions.',
          systemInvolved: 'Workday HR / Twilio SMS',
          action: 'Complete Day-1 IT onboarding.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-onboarding-orchestrator', 'nocode-hr-onboarding-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 36.7,
        opexSavingsUSD: 165000,
        churnReductionPercent: 2.6,
        csatUpliftPoints: 8.6,
        mttrReduction: '-36.7%',
        opexSavings: '$165,000',
        churnReduction: '-2.6%',
        csatUplift: '+8.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday HR & Okta Lifecycle',
        format: 'json',
        content: JSON.stringify({
          employee_id: "EMP-2026-90182",
          name: "Alice Johnson",
          role: "Senior AI Agent Developer",
          department: "Data & AI Platforms",
          accounts_provisioned: ["Okta_SSO", "Google_Workspace", "Slack", "GitHub_Enterprise"],
          setup_time_minutes: 8,
          status: "DAY1_ACCOUNTS_READY"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-04',
      csvDataset: getJourneyCsvDataset('j-hr-04'),
      directorateId: 'hr_workforce',
      subOrganization: 'Workforce Operations, Shift Scheduling & Employee Health',
      title: 'Call Center Agent Workload & Shift Scheduling',
      name: 'Call Center Agent Workload & Shift Scheduling',
      code: 'HR-J04',
      description: 'Schedules shift rotations for 3,000 contact center agents based on predicted call volume surges and agent fatigue scores.',
      objective: 'Optimize contact center staffing to maintain < 30s call queue times.',
      etomL2: 'Workforce Management',
      etomL3: 'Contact Center Shift Scheduling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Workforce Management)',
      keyTaskAlignment: 'Field Technician Tower Safety & High-Voltage Certification Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Call Volume Forecast Audit',
          trigger: 'WFM engine predicts 40% call spike next Monday at 10 AM',
          actor: 'BSS',
          description: 'Forecast agent requirements using Erlang C queuing model.',
          systemInvolved: 'NICE WFM / Genesys Cloud CX',
          action: 'Calculate required agent headcount (450 agents needed).',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-hr-policy-advisor'
        },
        {
          stepNumber: 2,
          name: 'AI Agent Shift Optimization',
          trigger: 'Headcount requirement calculated',
          actor: 'BSS',
          description: 'Schedule shifts matching agent preferences, overtime rules, and mandatory break times.',
          systemInvolved: 'Gemini WFM Scheduling Assistant',
          action: 'Generate optimal weekly roster.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-hr-wfm-scheduler'
        },
        {
          stepNumber: 3,
          name: 'Agent Mobile App Shift Broadcast',
          trigger: 'Roster generated',
          actor: 'BSS',
          description: 'Publish shift roster to agent mobile app with 1-click shift swap feature.',
          systemInvolved: 'NICE Employee Mobile App',
          action: 'Publish shift schedule to 3,000 agents.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-wfm-scheduler', 'nocode-hr-policy-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 40,
        opexSavingsUSD: 200000,
        churnReductionPercent: 2.3,
        csatUpliftPoints: 9.3,
        mttrReduction: '-40%',
        opexSavings: '$200,000',
        churnReduction: '-2.3%',
        csatUplift: '+9.3 pts'
      },

      samplePayload: {
        sourceSystem: 'NICE WFM & Genesys Cloud CX',
        format: 'json',
        content: JSON.stringify({
          roster_week: "2026-W31",
          contact_center_agents_scheduled: 3000,
          predicted_peak_wait_time_sec: 22,
          erlang_c_headcount_met: true,
          shift_swap_enabled: true,
          status: "ROSTER_PUBLISHED"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-05',
      csvDataset: getJourneyCsvDataset('j-hr-05'),
      directorateId: 'hr_workforce',
      subOrganization: 'Field Force Safety, Certification & Contingent Workforce',
      title: 'Contractor Commission & Freelancer Payout Approval',
      name: 'Contractor Commission & Freelancer Payout Approval',
      code: 'HR-J05',
      description: 'Audits timesheets for 500 freelance fiber technicians and approves automated weekly payouts via Workday Payroll.',
      objective: 'Ensure zero contractor payroll disputes with automated timesheet verification.',
      etomL2: 'Human Resources Management',
      etomL3: 'Contractor Payroll & Commission',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Contractor Payroll)',
      keyTaskAlignment: 'Automated Workday New Hire IT Account & System Access Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Contractor Geotagged Timesheet Ingest',
          trigger: 'Weekly payroll cutoff window on Friday 5 PM',
          actor: 'BSS',
          description: 'Ingest contractor GPS check-in logs and completed work order hours.',
          systemInvolved: 'Field Nation / Workday Contractor Management',
          action: 'Match logged hours against GPS entry/exit timestamps.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-hr-policy-advisor'
        },
        {
          stepNumber: 2,
          name: 'Timesheet Anomaly & Overtime Audit',
          trigger: 'Timesheets ingested',
          actor: 'BSS',
          description: 'Verify zero hours overlap across multiple job sites.',
          systemInvolved: 'Gemini Payroll Audit Assistant',
          action: 'Approve 485 valid contractor timesheets.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-hr-contractor-payroll-agent'
        },
        {
          stepNumber: 3,
          name: 'Direct Deposit Payroll Disbursement',
          trigger: 'Timesheets approved',
          actor: 'BSS',
          description: 'Disburse $340,000 weekly contractor payroll via Workday Direct Deposit.',
          systemInvolved: 'Workday Payroll / ADP Gateway',
          action: 'Execute contractor payroll disbursement.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-contractor-payroll-agent', 'nocode-hr-policy-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 43.3,
        opexSavingsUSD: 235000,
        churnReductionPercent: 2.1,
        csatUpliftPoints: 10.1,
        mttrReduction: '-43.3%',
        opexSavings: '$235,000',
        churnReduction: '-2.1%',
        csatUplift: '+10.1 pts'
      },

      samplePayload: {
        sourceSystem: 'Field Nation & Workday Payroll',
        format: 'json',
        content: JSON.stringify({
          payroll_period: "2026-W30-CONTRACTOR",
          contractors_paid_count: 485,
          total_disbursement_usd: 340000.00,
          flagged_timesheets_quarantined: 15,
          payout_status: "DIRECT_DEPOSIT_EXECUTED"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-06',
      csvDataset: getJourneyCsvDataset('j-hr-06'),
      directorateId: 'hr_workforce',
      subOrganization: 'Workforce Operations, Shift Scheduling & Employee Health',
      title: 'Employee Burnout & Attrition Early Warning Monitor',
      name: 'Employee Burnout & Attrition Early Warning Monitor',
      code: 'HR-J06',
      description: 'Monitors anonymized employee work patterns (late-night emails, excessive weekend shifts) to flag burnout risks and recommend extra time off.',
      objective: 'Reduce key engineering talent attrition by 20% using early burnout indicators.',
      etomL2: 'Human Resources Management',
      etomL3: 'Employee Well-Being Analytics',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (HR Analytics)',
      keyTaskAlignment: 'Field Technician Tower Safety & High-Voltage Certification Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Anonymized Work Pattern Audit',
          trigger: 'Monthly HR Analytics scan runs',
          actor: 'BSS',
          description: 'Evaluate anonymized team work metrics (after-hours Slack activity, consecutive weekend work).',
          systemInvolved: 'Microsoft Viva Insights / Workday Analytics',
          action: 'Identify 3 teams with high Burnout Risk Score.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-hr-policy-advisor'
        },
        {
          stepNumber: 2,
          name: 'Workload Re-Balancing Recommendation',
          trigger: 'Burnout risk identified',
          actor: 'BSS',
          description: 'Recommend manager workload re-distribution and mandatory 2-day wellness recharge leave.',
          systemInvolved: 'Gemini HR Well-Being Assistant',
          action: 'Formulate HR intervention recommendation.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-hr-attrition-monitor'
        },
        {
          stepNumber: 3,
          name: 'Manager Well-Being Coaching Card Push',
          trigger: 'Recommendation approved',
          actor: 'Human-in-the-Loop',
          description: 'Deliver confidential well-being coaching guide to team managers in Workday.',
          systemInvolved: 'Workday HR / Manager Workspace',
          action: 'Initiate well-being check-in.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-attrition-monitor', 'nocode-hr-policy-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 46.7,
        opexSavingsUSD: 265000,
        churnReductionPercent: 1.9,
        csatUpliftPoints: 10.9,
        mttrReduction: '-46.7%',
        opexSavings: '$265,000',
        churnReduction: '-1.9%',
        csatUplift: '+10.9 pts'
      },

      samplePayload: {
        sourceSystem: 'Microsoft Viva & Workday Analytics',
        format: 'json',
        content: JSON.stringify({
          department_audited: "5G Core Engineering",
          teams_at_burnout_risk: 3,
          primary_indicators: ["AFTER_HOURS_WORK_SPIKE", "ZERO_PTO_TAKEN_6MONTHS"],
          recommended_action: "MANDATORY_WELLNESS_RECHARGE_DAYS",
          manager_coaching_issued: true,
          status: "WELLBEING_INTERVENTION_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-07',
      csvDataset: getJourneyCsvDataset('j-hr-07'),
      directorateId: 'hr_workforce',
      subOrganization: 'Field Force Safety, Certification & Contingent Workforce',
      title: 'Union Collective Bargaining Wage Agreement Impact Study',
      name: 'Union Collective Bargaining Wage Agreement Impact Study',
      code: 'HR-J07',
      description: 'Simulates financial OpEx impact of proposed 4% union wage increase across 15,000 field and customer service workers.',
      objective: 'Model labor contract negotiation scenarios with 100% financial precision.',
      etomL2: 'Human Resources Management',
      etomL3: 'Labor Union Contract Modeling',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Labor Relations)',
      keyTaskAlignment: 'Field Technician Tower Safety & High-Voltage Certification Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Union Wage Proposal Parameter Submission',
          trigger: 'CWA Union submits 4% annual wage increase proposal',
          actor: 'BSS',
          description: 'Input proposed wage tiers, healthcare contribution changes, and overtime rate shifts.',
          systemInvolved: 'Workday Payroll / SAP Controlling',
          action: 'Initiate labor cost simulation.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-hr-policy-advisor'
        },
        {
          stepNumber: 2,
          name: '3-Year Financial OpEx Simulation',
          trigger: 'Parameters submitted',
          actor: 'BSS',
          description: 'Simulate net annual OpEx impact ($42M/yr) across 15,000 unionized employees.',
          systemInvolved: 'Gemini Labor Relations Modeling Agent',
          action: 'Formulate negotiation counter-proposal.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-hr-labor-relations-agent'
        },
        {
          stepNumber: 3,
          name: 'Executive Bargaining Deck Generation',
          trigger: 'Simulation completed',
          actor: 'Human-in-the-Loop',
          description: 'Generate executive briefing deck for CHRO and Chief Negotiator.',
          systemInvolved: 'Workday HR Executive Portal',
          action: 'Deliver bargaining strategy report.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-labor-relations-agent', 'nocode-hr-policy-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 50,
        opexSavingsUSD: 300000,
        churnReductionPercent: 1.7,
        csatUpliftPoints: 11.7,
        mttrReduction: '-50%',
        opexSavings: '$300,000',
        churnReduction: '-1.7%',
        csatUplift: '+11.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday Payroll & SAP Controlling',
        format: 'json',
        content: JSON.stringify({
          union_name: "Communications Workers of America (CWA)",
          employees_covered: 15000,
          proposed_wage_increase_pct: 4.0,
          annual_opex_impact_usd: 42000000.00,
          recommended_counter_proposal: "3.2%_WAGE_INCREASE_PLUS_HEALTHCARE_FREEZE",
          status: "NEGOTIATION_DECK_GENERATED"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-08',
      csvDataset: getJourneyCsvDataset('j-hr-08'),
      directorateId: 'hr_workforce',
      subOrganization: 'Workforce Operations, Shift Scheduling & Employee Health',
      title: 'Remote Work Infrastructure & VPN Stipend Processing',
      name: 'Remote Work Infrastructure & VPN Stipend Processing',
      code: 'HR-J08',
      description: 'Processes monthly $75 home internet stipends for 8,000 remote customer service representatives.',
      objective: 'Automate monthly remote work expense stipends directly into employee payroll.',
      etomL2: 'Human Resources Management',
      etomL3: 'Remote Work Stipend Processing',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Employee Expense)',
      keyTaskAlignment: 'Automated Workday New Hire IT Account & System Access Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Remote Employee Roster Audit',
          trigger: 'Monthly payroll processing begins',
          actor: 'BSS',
          description: 'Verify active remote work status for 8,000 call center agents.',
          systemInvolved: 'Workday HR / SAP Payroll',
          action: 'Compile remote stipend recipient list.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-hr-policy-advisor'
        },
        {
          stepNumber: 2,
          name: 'Stipend Tax Credit Calculation',
          trigger: 'Recipient list compiled',
          actor: 'BSS',
          description: 'Calculate non-taxable $75 monthly home internet reimbursement per worker.',
          systemInvolved: 'Workday Expense / SAP S/4HANA',
          action: 'Generate $600,000 monthly payroll addition.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-hr-remote-stipend-agent'
        },
        {
          stepNumber: 3,
          name: 'Payroll Direct Credit Execution',
          trigger: 'Stipend calculated',
          actor: 'BSS',
          description: 'Add stipend line item to monthly direct deposit paystubs.',
          systemInvolved: 'Workday Payroll',
          action: 'Commit remote work stipend payout.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-remote-stipend-agent', 'nocode-hr-policy-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 53.3,
        opexSavingsUSD: 335000,
        churnReductionPercent: 1.4,
        csatUpliftPoints: 12.4,
        mttrReduction: '-53.3%',
        opexSavings: '$335,000',
        churnReduction: '-1.4%',
        csatUplift: '+12.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday HR & SAP Payroll',
        format: 'json',
        content: JSON.stringify({
          stipend_type: "HOME_INTERNET_REMOTE_WORK",
          eligible_employees: 8000,
          stipend_amount_per_employee_usd: 75.00,
          total_payout_usd: 600000.00,
          tax_status: "NON_TAXABLE_REIMBURSEMENT",
          status: "ADDED_TO_MONTHLY_PAYROLL"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-09',
      csvDataset: getJourneyCsvDataset('j-hr-09'),
      directorateId: 'hr_workforce',
      subOrganization: 'Talent Acquisition, Onboarding & Internal Mobility',
      title: 'Internal Mobility & Technical Role Matching',
      name: 'Internal Mobility & Technical Role Matching',
      code: 'HR-J09',
      description: 'Matches internal Telco employees looking for career growth with open 5G Cloud Architecture roles using AI skill matching.',
      objective: 'Fill 35% of open technical roles via internal career mobility.',
      etomL2: 'Human Resources Management',
      etomL3: 'Internal Mobility & Career Matching',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Talent Mobility)',
      keyTaskAlignment: 'Telco AI & Software Engineering Upskilling Skill Matrix Tracker',
      steps: [
        {
          stepNumber: 1,
          name: 'Open Job Requisition Publication',
          trigger: 'Cloud Team posts "Senior 5G Core Architect" job requisition',
          actor: 'BSS',
          description: 'Extract required skills (5G SA, Kubernetes, Terraform).',
          systemInvolved: 'Workday Recruiting',
          action: 'Initiate internal talent search.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'nocode-hr-onboarding-assistant'
        },
        {
          stepNumber: 2,
          name: 'AI Internal Talent Pool Matching',
          trigger: 'Job posted',
          actor: 'BSS',
          description: 'Scan Workday employee profiles and GitHub repos for internal candidates.',
          systemInvolved: 'Eightfold.ai / Workday Talent Marketplace',
          action: 'Identify top 5 internal candidates with 90%+ skill match.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-hr-internal-mobility-agent'
        },
        {
          stepNumber: 3,
          name: 'Internal Transfer Invitation Dispatch',
          trigger: 'Top candidates matched',
          actor: 'BSS',
          description: 'Deliver confidential internal career opportunity invite via Workday.',
          systemInvolved: 'Workday HR / Talent Portal',
          action: 'Schedule internal interview.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-internal-mobility-agent', 'nocode-hr-onboarding-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 56.7,
        opexSavingsUSD: 365000,
        churnReductionPercent: 1.2,
        csatUpliftPoints: 13.2,
        mttrReduction: '-56.7%',
        opexSavings: '$365,000',
        churnReduction: '-1.2%',
        csatUplift: '+13.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday Recruiting & Eightfold.ai',
        format: 'json',
        content: JSON.stringify({
          job_requisition_id: "JOB-5G-ARCH-9018",
          role_title: "Senior 5G Core Architect",
          internal_candidates_matched: 5,
          top_candidate_match_score_pct: 94.5,
          current_employee_role: "Core Network Operations Lead",
          status: "INTERVIEW_INVITATION_SENT"
        }, null, 2)
      }
    },
    {
      id: 'j-hr-10',
      csvDataset: getJourneyCsvDataset('j-hr-10'),
      directorateId: 'hr_workforce',
      subOrganization: 'Talent Acquisition, Onboarding & Internal Mobility',
      title: 'Performance Review Synthesis & Peer Feedback Summary',
      name: 'Performance Review Synthesis & Peer Feedback Summary',
      code: 'HR-J10',
      description: 'Synthesizes annual 360-degree peer feedback and manager reviews into concise 1-page performance summaries for 15,000 employees.',
      objective: 'Save managers 80% of time spent authoring annual performance reviews.',
      etomL2: 'Human Resources Management',
      etomL3: 'Performance Management Synthesis',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Performance Review)',
      keyTaskAlignment: 'Telco AI & Software Engineering Upskilling Skill Matrix Tracker',
      steps: [
        {
          stepNumber: 1,
          name: '360 Feedback Collection Cutoff',
          trigger: 'Annual performance review feedback window closes',
          actor: 'BSS',
          description: 'Ingest peer reviews, self-evaluations, and manager notes for Employee #9901.',
          systemInvolved: 'Lattice / Workday Performance Management',
          action: 'Aggregate feedback text.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'nocode-hr-onboarding-assistant'
        },
        {
          stepNumber: 2,
          name: 'Gemini 360 Feedback Synthesis',
          trigger: 'Feedback text aggregated',
          actor: 'BSS',
          description: 'Synthesize top 3 strengths, key growth areas, and impact score into clear executive summary.',
          systemInvolved: 'Gemini Performance Review Assistant',
          action: 'Generate draft performance summary card.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-hr-performance-synthesizer'
        },
        {
          stepNumber: 3,
          name: 'Manager Review & Final Sign-Off',
          trigger: 'Summary card generated',
          actor: 'Human-in-the-Loop',
          description: 'Manager reviews AI draft, adjusts final rating, and signs off in Workday.',
          systemInvolved: 'Workday HR',
          action: 'Commit annual performance rating.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-hr-performance-synthesizer', 'nocode-hr-onboarding-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 60,
        opexSavingsUSD: 400000,
        churnReductionPercent: 1,
        csatUpliftPoints: 14,
        mttrReduction: '-60%',
        opexSavings: '$400,000',
        churnReduction: '-1%',
        csatUplift: '+14 pts'
      },

      samplePayload: {
        sourceSystem: 'Lattice & Workday Performance',
        format: 'json',
        content: JSON.stringify({
          employee_name: "Bob Martinez",
          review_period: "2025 Annual Review",
          peer_reviews_count: 6,
          ai_synthesized_strengths: ["Cross-functional leadership", "Deep 5G SA expertise"],
          growth_area: "Delegation on large projects",
          manager_time_saved_minutes: 45,
          status: "REVIEW_SUBMITTED_FOR_MANAGER_APPROVAL"
        }, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-11',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-11'),
      directorateId: 'hr_workforce',
      subOrganization: 'Field Force Safety, Certification & Contingent Workforce',
      title: 'Field Technician Safety Certification & Renewal Tracking Journey',
      name: 'Field Technician Safety Certification & Renewal Tracking Journey',
      code: 'HR-J11',
      description: 'Tracks high-voltage and tower climbing safety certifications, auto-enrolling staff in refresher courses.',
      objective: 'Maintain 100% compliance with field safety certifications.',
      etomL2: 'Workforce Development',
      etomL3: 'Safety Certification Tracking',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (HR Safety)',
      keyTaskAlignment: 'Workforce Operations & Shift Scheduling',
      steps: [
        {
                stepNumber: 1,
                name: "Field Technician Safety Certification & Renewal Tracking Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Field Technician Safety Certification & Renewal Tracking Journey.",
                systemInvolved: "Cornerstone OnDemand / Workday",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Safety Certification Tracking policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (HR Safety) components.",
                systemInvolved: "Cornerstone OnDemand / Workday",
                tmfApi: "TMF651 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF661 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 25,
        opexSavingsUSD: 100000,
        churnReductionPercent: 2.5,
        csatUpliftPoints: 8,
        mttrReduction: "-25%",
        opexSavings: "$100,000",
        churnReduction: "-2.5%",
        csatUplift: "+8.0 pts"
},
      samplePayload: {
        sourceSystem: 'Cornerstone OnDemand / Workday',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-11","process_code":"HR-J11","process_name":"Field Technician Safety Certification & Renewal Tracking Journey","domain":"Assurance","etom_l2":"Workforce Development","etom_l3":"Safety Certification Tracking","oda_component":"ODA Operations (HR Safety)","target_system":"Cornerstone OnDemand / Workday","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-12',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-12'),
      directorateId: 'hr_workforce',
      subOrganization: 'AI & Telco Cloud Workforce Upskilling',
      title: 'AI Engineering & Telco Cloud Skill Upskilling Campaign Journey',
      name: 'AI Engineering & Telco Cloud Skill Upskilling Campaign Journey',
      code: 'HR-J12',
      description: 'Assesses technical staff competencies in Kubernetes/ADK, assigning personalized learning paths.',
      objective: 'Accelerate internal workforce transition to cloud-native telecom operations.',
      etomL2: 'Workforce Development',
      etomL3: 'Skill Gap Analysis & Learning',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Learning)',
      keyTaskAlignment: 'Talent Acquisition & Technical Upskilling',
      steps: [
        {
                stepNumber: 1,
                name: "AI Engineering & Telco Cloud Skill Upskilling Campaign Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for AI Engineering & Telco Cloud Skill Upskilling Campaign Journey.",
                systemInvolved: "Pluralsight / Workday Learning",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Skill Gap Analysis & Learning policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Learning) components.",
                systemInvolved: "Pluralsight / Workday Learning",
                tmfApi: "TMF652 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF662 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 28,
        opexSavingsUSD: 145000,
        churnReductionPercent: 3.2,
        csatUpliftPoints: 9.2,
        mttrReduction: "-28%",
        opexSavings: "$145,000",
        churnReduction: "-3.2%",
        csatUplift: "+9.2 pts"
},
      samplePayload: {
        sourceSystem: 'Pluralsight / Workday Learning',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-12","process_code":"HR-J12","process_name":"AI Engineering & Telco Cloud Skill Upskilling Campaign Journey","domain":"Strategy & Commit","etom_l2":"Workforce Development","etom_l3":"Skill Gap Analysis & Learning","oda_component":"ODA Operations (Learning)","target_system":"Pluralsight / Workday Learning","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-13',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-13'),
      directorateId: 'hr_workforce',
      subOrganization: 'Talent Acquisition, Onboarding & Internal Mobility',
      title: 'Employee Onboarding & Equipment Auto-Provisioning Journey',
      name: 'Employee Onboarding & Equipment Auto-Provisioning Journey',
      code: 'HR-J13',
      description: 'Coordinates laptop shipment, badge creation, and software account access for new hires.',
      objective: 'Ensure new employees are 100% productive on day one.',
      etomL2: 'Workforce Provisioning',
      etomL3: 'Employee IT Onboarding',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations (HR IT)',
      keyTaskAlignment: 'Talent Acquisition & Technical Upskilling',
      steps: [
        {
                stepNumber: 1,
                name: "Employee Onboarding & Equipment Auto-Provisioning Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Employee Onboarding & Equipment Auto-Provisioning Journey.",
                systemInvolved: "ServiceNow HR Service Delivery / Okta",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Employee IT Onboarding policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (HR IT) components.",
                systemInvolved: "ServiceNow HR Service Delivery / Okta",
                tmfApi: "TMF653 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF663 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 31,
        opexSavingsUSD: 190000,
        churnReductionPercent: 3.9,
        csatUpliftPoints: 10.4,
        mttrReduction: "-31%",
        opexSavings: "$190,000",
        churnReduction: "-3.9%",
        csatUplift: "+10.4 pts"
},
      samplePayload: {
        sourceSystem: 'ServiceNow HR Service Delivery / Okta',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-13","process_code":"HR-J13","process_name":"Employee Onboarding & Equipment Auto-Provisioning Journey","domain":"Fulfillment","etom_l2":"Workforce Provisioning","etom_l3":"Employee IT Onboarding","oda_component":"ODA Operations (HR IT)","target_system":"ServiceNow HR Service Delivery / Okta","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-14',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-14'),
      directorateId: 'hr_workforce',
      subOrganization: 'Workforce Operations, Shift Scheduling & Employee Health',
      title: 'Call Center Agent Shift Scheduling & Work-Life Balance Journey',
      name: 'Call Center Agent Shift Scheduling & Work-Life Balance Journey',
      code: 'HR-J14',
      description: 'Uses AI scheduling to balance agent shift preferences with predicted call volume spikes.',
      objective: 'Reduce call center agent turnover by 25%.',
      etomL2: 'Workforce Operations',
      etomL3: 'Shift Scheduling & Preference Optimization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations (WFM)',
      keyTaskAlignment: 'Workforce Operations & Shift Scheduling',
      steps: [
        {
                stepNumber: 1,
                name: "Call Center Agent Shift Scheduling & Work-Life Balance Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Call Center Agent Shift Scheduling & Work-Life Balance Journey.",
                systemInvolved: "NICE Workforce Management / Verint WFM",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Shift Scheduling & Preference Optimization policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (WFM) components.",
                systemInvolved: "NICE Workforce Management / Verint WFM",
                tmfApi: "TMF654 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF664 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 34,
        opexSavingsUSD: 235000,
        churnReductionPercent: 4.6,
        csatUpliftPoints: 11.6,
        mttrReduction: "-34%",
        opexSavings: "$235,000",
        churnReduction: "-4.6%",
        csatUplift: "+11.6 pts"
},
      samplePayload: {
        sourceSystem: 'NICE Workforce Management / Verint WFM',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-14","process_code":"HR-J14","process_name":"Call Center Agent Shift Scheduling & Work-Life Balance Journey","domain":"Fulfillment","etom_l2":"Workforce Operations","etom_l3":"Shift Scheduling & Preference Optimization","oda_component":"ODA Operations (WFM)","target_system":"NICE Workforce Management / Verint WFM","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-15',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-15'),
      directorateId: 'hr_workforce',
      subOrganization: 'Workforce Operations, Shift Scheduling & Employee Health',
      title: 'Enterprise Diversity & Inclusion Metrics Compliance Journey',
      name: 'Enterprise Diversity & Inclusion Metrics Compliance Journey',
      code: 'HR-J15',
      description: 'Audits hiring panels and promotion candidate slates to ensure balanced representation.',
      objective: 'Achieve corporate diversity and inclusion benchmarks across technical roles.',
      etomL2: 'Workforce Governance',
      etomL3: 'D&I Compliance Analytics',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Analytics)',
      keyTaskAlignment: 'Employee Experience & Organizational Health',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise Diversity & Inclusion Metrics Compliance Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise Diversity & Inclusion Metrics Compliance Journey.",
                systemInvolved: "Visier People Analytics / Workday",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies D&I Compliance Analytics policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Analytics) components.",
                systemInvolved: "Visier People Analytics / Workday",
                tmfApi: "TMF655 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF665 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 37,
        opexSavingsUSD: 280000,
        churnReductionPercent: 5.3,
        csatUpliftPoints: 12.8,
        mttrReduction: "-37%",
        opexSavings: "$280,000",
        churnReduction: "-5.3%",
        csatUplift: "+12.8 pts"
},
      samplePayload: {
        sourceSystem: 'Visier People Analytics / Workday',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-15","process_code":"HR-J15","process_name":"Enterprise Diversity & Inclusion Metrics Compliance Journey","domain":"Strategy & Commit","etom_l2":"Workforce Governance","etom_l3":"D&I Compliance Analytics","oda_component":"ODA Operations (Analytics)","target_system":"Visier People Analytics / Workday","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-16',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-16'),
      directorateId: 'hr_workforce',
      subOrganization: 'Workforce Operations, Shift Scheduling & Employee Health',
      title: 'Remote Work Hybrid Access & Security Policy Compliance Journey',
      name: 'Remote Work Hybrid Access & Security Policy Compliance Journey',
      code: 'HR-J16',
      description: 'Validates remote worker home office security setups and VPN compliance.',
      objective: 'Protect enterprise data while supporting flexible hybrid work policies.',
      etomL2: 'Workforce Governance',
      etomL3: 'Hybrid Work Policy Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Security (HR)',
      keyTaskAlignment: 'Workforce Operations & Shift Scheduling',
      steps: [
        {
                stepNumber: 1,
                name: "Remote Work Hybrid Access & Security Policy Compliance Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Remote Work Hybrid Access & Security Policy Compliance Journey.",
                systemInvolved: "Workday / Zscaler",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Hybrid Work Policy Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Security (HR) components.",
                systemInvolved: "Workday / Zscaler",
                tmfApi: "TMF656 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF666 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 40,
        opexSavingsUSD: 325000,
        churnReductionPercent: 6,
        csatUpliftPoints: 14,
        mttrReduction: "-40%",
        opexSavings: "$325,000",
        churnReduction: "-6.0%",
        csatUplift: "+14.0 pts"
},
      samplePayload: {
        sourceSystem: 'Workday / Zscaler',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-16","process_code":"HR-J16","process_name":"Remote Work Hybrid Access & Security Policy Compliance Journey","domain":"Assurance","etom_l2":"Workforce Governance","etom_l3":"Hybrid Work Policy Audit","oda_component":"ODA Security (HR)","target_system":"Workday / Zscaler","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-17',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-17'),
      directorateId: 'hr_workforce',
      subOrganization: 'Field Force Safety, Certification & Contingent Workforce',
      title: 'Contractor & Vendor Workforce Access Management Journey',
      name: 'Contractor & Vendor Workforce Access Management Journey',
      code: 'HR-J17',
      description: 'Manages third-party contractor onboarding, background checks, and automated access expiration.',
      objective: 'Ensure tight security governance over temporary contractor personnel.',
      etomL2: 'Workforce Provisioning',
      etomL3: 'Contractor Access Lifecycle',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Security (Vendor HR)',
      keyTaskAlignment: 'Talent Acquisition & Technical Upskilling',
      steps: [
        {
                stepNumber: 1,
                name: "Contractor & Vendor Workforce Access Management Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Contractor & Vendor Workforce Access Management Journey.",
                systemInvolved: "Fieldglass Vendor Management / SAP",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Contractor Access Lifecycle policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Security (Vendor HR) components.",
                systemInvolved: "Fieldglass Vendor Management / SAP",
                tmfApi: "TMF657 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF667 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 43,
        opexSavingsUSD: 370000,
        churnReductionPercent: 6.7,
        csatUpliftPoints: 15.2,
        mttrReduction: "-43%",
        opexSavings: "$370,000",
        churnReduction: "-6.7%",
        csatUplift: "+15.2 pts"
},
      samplePayload: {
        sourceSystem: 'Fieldglass Vendor Management / SAP',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-17","process_code":"HR-J17","process_name":"Contractor & Vendor Workforce Access Management Journey","domain":"Fulfillment","etom_l2":"Workforce Provisioning","etom_l3":"Contractor Access Lifecycle","oda_component":"ODA Security (Vendor HR)","target_system":"Fieldglass Vendor Management / SAP","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-18',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-18'),
      directorateId: 'hr_workforce',
      subOrganization: 'Talent Acquisition, Onboarding & Internal Mobility',
      title: 'Performance Review & Skill Competency Matrix Mapping Journey',
      name: 'Performance Review & Skill Competency Matrix Mapping Journey',
      code: 'HR-J18',
      description: 'Aggregates 360-degree peer feedback and goal accomplishments for annual performance reviews.',
      objective: 'Streamline annual performance evaluation cycles.',
      etomL2: 'Workforce Development',
      etomL3: 'Performance Evaluation & Feedback',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (HR)',
      keyTaskAlignment: 'Employee Experience & Organizational Health',
      steps: [
        {
                stepNumber: 1,
                name: "Performance Review & Skill Competency Matrix Mapping Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Performance Review & Skill Competency Matrix Mapping Journey.",
                systemInvolved: "SuccessFactors Performance & Goals",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Performance Evaluation & Feedback policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (HR) components.",
                systemInvolved: "SuccessFactors Performance & Goals",
                tmfApi: "TMF658 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF668 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 46,
        opexSavingsUSD: 415000,
        churnReductionPercent: 7.4,
        csatUpliftPoints: 16.4,
        mttrReduction: "-46%",
        opexSavings: "$415,000",
        churnReduction: "-7.4%",
        csatUplift: "+16.4 pts"
},
      samplePayload: {
        sourceSystem: 'SuccessFactors Performance & Goals',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-18","process_code":"HR-J18","process_name":"Performance Review & Skill Competency Matrix Mapping Journey","domain":"Strategy & Commit","etom_l2":"Workforce Development","etom_l3":"Performance Evaluation & Feedback","oda_component":"ODA Operations (HR)","target_system":"SuccessFactors Performance & Goals","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-19',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-19'),
      directorateId: 'hr_workforce',
      subOrganization: 'Field Force Safety, Certification & Contingent Workforce',
      title: 'Employee Compensation & Bonus Allocation Audit Journey',
      name: 'Employee Compensation & Bonus Allocation Audit Journey',
      code: 'HR-J19',
      description: 'Audits merit pay increases and sales incentive bonuses against approved HR budget pools.',
      objective: 'Eliminate compensation allocation discrepancies across regional teams.',
      etomL2: 'Workforce Governance',
      etomL3: 'Compensation & Bonus Audit',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Comp)',
      keyTaskAlignment: 'Workforce Operations & Shift Scheduling',
      steps: [
        {
                stepNumber: 1,
                name: "Employee Compensation & Bonus Allocation Audit Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Employee Compensation & Bonus Allocation Audit Journey.",
                systemInvolved: "Workday Compensation / SAP",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Compensation & Bonus Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Comp) components.",
                systemInvolved: "Workday Compensation / SAP",
                tmfApi: "TMF659 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF669 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 49,
        opexSavingsUSD: 460000,
        churnReductionPercent: 3.1,
        csatUpliftPoints: 17.6,
        mttrReduction: "-49%",
        opexSavings: "$460,000",
        churnReduction: "-3.1%",
        csatUplift: "+17.6 pts"
},
      samplePayload: {
        sourceSystem: 'Workday Compensation / SAP',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-19","process_code":"HR-J19","process_name":"Employee Compensation & Bonus Allocation Audit Journey","domain":"Strategy & Commit","etom_l2":"Workforce Governance","etom_l3":"Compensation & Bonus Audit","oda_component":"ODA Operations (Comp)","target_system":"Workday Compensation / SAP","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-hr_workforce-20',
      csvDataset: getJourneyCsvDataset('j-hr_workforce-20'),
      directorateId: 'hr_workforce',
      subOrganization: 'Talent Acquisition, Onboarding & Internal Mobility',
      title: 'Internal Talent Marketplace & Mobility Recommendation Journey',
      name: 'Internal Talent Marketplace & Mobility Recommendation Journey',
      code: 'HR-J20',
      description: 'Matches existing employees with open internal roles based on past project contributions.',
      objective: 'Retain top internal talent through internal career mobility opportunities.',
      etomL2: 'Workforce Development',
      etomL3: 'Internal Talent Marketplace',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Talent)',
      keyTaskAlignment: 'Talent Acquisition & Technical Upskilling',
      steps: [
        {
                stepNumber: 1,
                name: "Internal Talent Marketplace & Mobility Recommendation Event Ingestion",
                trigger: "Kafka Event Topic: hr_workforce.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Internal Talent Marketplace & Mobility Recommendation Journey.",
                systemInvolved: "Gloat Internal Talent Marketplace",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-hr-safety-tracker"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Internal Talent Marketplace policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-hr-wfm-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Talent) components.",
                systemInvolved: "Gloat Internal Talent Marketplace",
                tmfApi: "TMF660 Service Activation",
                action: "Dispatch API commands and verify response status."
        },
        {
                stepNumber: 4,
                name: "Audit Trail & Telemetry Logging",
                trigger: "Execution completed",
                actor: "BSS",
                description: "Posts execution audit logs and financial ledger updates to ensure 100% transparency.",
                systemInvolved: "SAP S/4HANA / Cloud Audit Logs",
                tmfApi: "TMF670 Billing & Accounting",
                action: "Record final telemetry state and notify stakeholders."
        }
],
      assignedAgents: [],
      primaryAgents: ["adk-hr-safety-tracker","nocode-hr-wfm-scheduler"],
      businessImpactMetrics: {
        mttrReductionPercent: 52,
        opexSavingsUSD: 505000,
        churnReductionPercent: 3.8,
        csatUpliftPoints: 18.8,
        mttrReduction: "-52%",
        opexSavings: "$505,000",
        churnReduction: "-3.8%",
        csatUplift: "+18.8 pts"
},
      samplePayload: {
        sourceSystem: 'Gloat Internal Talent Marketplace',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-hr_workforce-20","process_code":"HR-J20","process_name":"Internal Talent Marketplace & Mobility Recommendation Journey","domain":"Strategy & Commit","etom_l2":"Workforce Development","etom_l3":"Internal Talent Marketplace","oda_component":"ODA Operations (Talent)","target_system":"Gloat Internal Talent Marketplace","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-hr-safety-tracker',
      name: 'Field Safety Certification Tracker',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Safety Compliance Specialist',
      description: 'Google ADK agent tracking technician high-voltage certifications.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Field Safety Certification Tracker for HR_WORKFORCE. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_hr_workforce_adk_hr_safety_tracker_action"],
      pythonCode: `from google.adk import Agent

def execute_hr_workforce_adk_hr_safety_tracker_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "hr_workforce"}

agent = Agent(name="Field_Safety_Certification_Tracker", model="gemini-2.5-pro", tools=[execute_hr_workforce_adk_hr_safety_tracker_action])`,
      adkCodeTemplate: {
        filename: 'adk_hr_safety_tracker.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_hr_workforce_adk_hr_safety_tracker_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "hr_workforce"}

agent = Agent(name="Field_Safety_Certification_Tracker", model="gemini-2.5-pro", tools=[execute_hr_workforce_adk_hr_safety_tracker_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","HR_WORKFORCE Core API"]
    },
    {
      id: 'nocode-hr-wfm-scheduler',
      name: 'Call Center Shift WFM Scheduler',
      directorateId: 'hr_workforce',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Workforce Management Specialist',
      description: 'Gemini Enterprise prompt spec agent balancing agent shift preferences.',
      promptTemplate: `You are the Call Center Shift WFM Scheduler. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Call Center Shift WFM Scheduler. Enforce HR_WORKFORCE operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Call Center Shift WFM Scheduler',
      odaMapping: 'ODA Component: ODA Intelligence (Call Center Shift WFM Scheduler)'
    },

    {
      id: 'adk-hr-safety-auditor',
      name: 'Field Technician Safety Certification Auditor',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'High',
      category: 'Safety Compliance',
      role: 'Safety Audit Lead',
      description: 'Google ADK Python agent auditing OSHA tower climbing certifications and blocking uncertified field technician dispatch.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Field Safety Auditor. Audit OSHA tower climbing certifications and lock dispatch eligibility for expired staff.`,
      tools: ['audit_osha_certifications', 'lock_servicenow_dispatch', 'enroll_vr_recertification'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def lock_servicenow_dispatch(tech_id: str, reason: str) -> dict:
    return {"tech": tech_id, "dispatch_locked": True, "reason": reason, "status": "LOCKED"}

safety_agent = Agent(
    name="Safety_Auditor",
    model="gemini-2.5-pro",
    instruction="Audit field safety certifications and enforce dispatch lockouts.",
    tools=[lock_servicenow_dispatch]
)

runner = Runner(agent=safety_agent)`,
      adkCodeTemplate: {
        filename: 'hr_safety_auditor.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef lock_servicenow_dispatch(tech_id: str, reason: str) -> dict:\n    return {"tech": tech_id, "status": "LOCKED"}\n\nagent = Agent(name="Safety_Auditor", model="gemini-2.5-pro", tools=[lock_servicenow_dispatch])`
      },
      capabilities: ['OSHA Certification Audit', 'ServiceNow Dispatch Lockout', 'VR Training Auto-Enrollment'],
      dataSources: ['Workday HR', 'Cornerstone LMS', 'ServiceNow FSM']
    },
        {
      id: 'adk-hr-upskilling-agent',
      name: 'Telco AI Upskilling Pathway Agent',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Low',
      category: 'Workforce Transformation',
      role: 'Upskilling Bot',
      description: 'Scans engineer GitHub commits and Workday skills to enroll network engineers into Google ADK AI certification courses.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Analyze employee skill matrices and assign personalized Google ADK learning pathways.`,
      tools: ["execute_workday_skills_cloud_action","query_workday_skills_cloud","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_workday_skills_cloud_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Workday Skills Cloud", "target_id": target_id}

agent = Agent(name="Telco_AI_Upskilling_Pathway_Agent", model="gemini-2.5-pro", tools=[execute_workday_skills_cloud_action])`,
      capabilities: ["GitHub Skill Matrix Analysis","Learning Pathway Assignment","Coursera/Pluralsight Sync"],
      dataSources: ["Workday Skills Cloud","GitHub Enterprise","Pluralsight"]
    },
    {
      id: 'adk-hr-onboarding-orchestrator',
      name: 'Workday New Hire IT Onboarding Orchestrator',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Employee Onboarding',
      role: 'Onboarding Lead Agent',
      description: 'Google ADK agent zero-touch provisioning Okta, Slack, Google Workspace, and SAP accounts for new hires in 8 minutes.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Provision Okta SSO, Google Workspace, Slack, and GitHub accounts for Workday new hires on Day 1.`,
      tools: ['create_okta_sso_account', 'provision_workspace_email', 'invite_slack_channels'],
      pythonCode: `from google.adk import Agent

def create_okta_sso_account(employee_id: str, email: str) -> dict:
    return {"employee": employee_id, "okta_id": "okta-9901", "status": "PROVISIONED"}

agent = Agent(name="Onboarding_Orchestrator", model="gemini-2.5-pro", tools=[create_okta_sso_account])`,
      capabilities: ['Okta Lifecycle Management', 'Google Workspace Provisioning', 'Slack / GitHub Auto-Invite'],
      dataSources: ['Workday HR', 'Okta Identity', 'Google Workspace API']
    },
    {
      id: 'adk-hr-wfm-scheduler',
      name: 'Contact Center Erlang C WFM Scheduler',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'High',
      category: 'Workforce Management',
      role: 'WFM Scheduler Agent',
      description: 'Google ADK agent scheduling shift rotations for 3,000 contact center agents using Erlang C predictive call models.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Schedule contact center agent shifts using Erlang C queuing models to maintain < 30s queue times.`,
      tools: ['calculate_erlang_headcount', 'optimize_shift_schedule', 'publish_nice_roster'],
      pythonCode: `from google.adk import Agent

def calculate_erlang_headcount(predicted_calls: int, target_sla_sec: int) -> dict:
    return {"required_agents": 450, "sla_target_met": True, "status": "CALCULATED"}

agent = Agent(name="WFM_Scheduler", model="gemini-2.5-pro", tools=[calculate_erlang_headcount])`,
      capabilities: ['Erlang C Queue Modeling', 'NICE WFM Shift Optimization', 'Mobile Roster Publishing'],
      dataSources: ['NICE WFM', 'Genesys Cloud CX']
    },
        {
      id: 'adk-hr-contractor-payroll-agent',
      name: 'Contractor Timesheet & Payroll Auditor',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Low',
      category: 'Contractor Payroll',
      role: 'Contractor Payroll Bot',
      description: 'Audits geotagged check-in timesheets for 500 freelance fiber technicians and approves weekly direct deposits.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit freelancer timesheets against GPS logs and execute Workday direct deposit payouts.`,
      tools: ["execute_field_nation_action","query_field_nation","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_field_nation_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Field Nation", "target_id": target_id}

agent = Agent(name="Contractor_Timesheet___Payroll_Auditor", model="gemini-2.5-pro", tools=[execute_field_nation_action])`,
      capabilities: ["GPS Check-In Verification","Timesheet Anomaly Filter","Workday Payroll Disbursement"],
      dataSources: ["Field Nation","Workday Payroll"]
    },
    {
      id: 'adk-hr-attrition-monitor',
      name: 'Employee Burnout & Attrition Early Warning Monitor',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Medium',
      category: 'HR Analytics',
      role: 'Well-Being Agent',
      description: 'Google ADK agent analyzing anonymized work patterns to detect burnout risks and issue manager well-being coaching.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Detect team burnout risks from work pattern analytics and issue manager well-being coaching guides.`,
      tools: ['audit_work_pattern_analytics', 'issue_wellbeing_coaching_card', 'recommend_recharge_leave'],
      pythonCode: `from google.adk import Agent

def audit_work_pattern_analytics(department: str) -> dict:
    return {"department": department, "risk_teams": 3, "recommendation": "MANDATORY_PTO", "status": "FLAGGED"}

agent = Agent(name="Attrition_Monitor", model="gemini-2.5-pro", tools=[audit_work_pattern_analytics])`,
      capabilities: ['Anonymized Work Pattern Analytics', 'Burnout Risk Scoring', 'Manager Coaching Card Push'],
      dataSources: ['Microsoft Viva Insights', 'Workday Analytics']
    },
    {
      id: 'adk-hr-labor-relations-agent',
      name: 'Union Collective Bargaining Impact Modeler',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'High',
      category: 'Labor Relations',
      role: 'Labor Relations Agent',
      description: 'Google ADK agent modeling 3-year OpEx financial impacts of CWA union wage proposals across 15,000 employees.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Model financial OpEx impacts of union collective bargaining proposals and generate negotiation strategy decks.`,
      tools: ['model_union_wage_proposal', 'calculate_3year_opex_impact', 'generate_bargaining_deck'],
      pythonCode: `from google.adk import Agent

def model_union_wage_proposal(wage_pct: float, employees: int) -> dict:
    return {"wage_pct": wage_pct, "annual_opex_usd": 42000000.0, "status": "MODELED"}

agent = Agent(name="Labor_Relations_Agent", model="gemini-2.5-pro", tools=[model_union_wage_proposal])`,
      capabilities: ['Union Wage Proposal Simulation', '3-Year OpEx Financial Modeling', 'Bargaining Strategy Generation'],
      dataSources: ['Workday Payroll', 'SAP Controlling']
    },
        {
      id: 'adk-hr-remote-stipend-agent',
      name: 'Remote Work Infrastructure Stipend Agent',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Low',
      category: 'Employee Benefits',
      role: 'Remote Stipend Bot',
      description: 'Processes monthly $75 home internet reimbursements for 8,000 remote call center agents directly into payroll.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Verify remote work eligibility and add tax-free internet stipends to monthly paystubs.`,
      tools: ["execute_workday_hr_action","query_workday_hr","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_workday_hr_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Workday HR", "target_id": target_id}

agent = Agent(name="Remote_Work_Infrastructure_Stipend_Agent", model="gemini-2.5-pro", tools=[execute_workday_hr_action])`,
      capabilities: ["Remote Roster Audit","Non-Taxable Expense Calculation","Workday Payroll Credit"],
      dataSources: ["Workday HR","SAP Payroll"]
    },
    {
      id: 'adk-hr-internal-mobility-agent',
      name: 'Internal Mobility AI Talent Matcher',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Internal Mobility',
      role: 'Talent Matcher Agent',
      description: 'Google ADK agent scanning internal employee profiles to match internal candidates with open 5G Cloud Architect roles.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Match internal employee skills against open job requisitions to foster internal career mobility.`,
      tools: ['parse_job_req_skills', 'match_internal_employee_profiles', 'send_internal_invite'],
      pythonCode: `from google.adk import Agent

def match_internal_employee_profiles(job_req_id: str) -> dict:
    return {"req": job_req_id, "matched_candidates": 5, "top_score_pct": 94.5, "status": "MATCHED"}

agent = Agent(name="Internal_Mobility_Agent", model="gemini-2.5-pro", tools=[match_internal_employee_profiles])`,
      capabilities: ['Job Requisition Parsing', 'AI Internal Talent Matching', 'Workday Transfer Invitation'],
      dataSources: ['Workday Recruiting', 'Eightfold.ai', 'GitHub Enterprise']
    },
        {
      id: 'adk-hr-performance-synthesizer',
      name: '360 Performance Review Synthesizer',
      directorateId: 'hr_workforce',
      type: 'high-code',
      complexity: 'Low',
      category: 'Performance Management',
      role: 'Performance Synthesizer Bot',
      description: 'Synthesizes 360-degree peer feedback and self-evaluations into concise 1-page executive performance summaries.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Analyze 360 feedback text and extract top 3 strengths and growth areas for manager sign-off.`,
      tools: ["execute_lattice_action","query_lattice","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_lattice_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Lattice", "target_id": target_id}

agent = Agent(name="360_Performance_Review_Synthesizer", model="gemini-2.5-pro", tools=[execute_lattice_action])`,
      capabilities: ["360 Feedback Text Aggregation","Executive Summary Synthesis","Workday Performance Commit"],
      dataSources: ["Lattice","Workday Performance"]
    }
,
    {
      id: 'nocode-hr-onboarding-assistant',
      name: 'Telco Employee Onboarding Guide',
      directorateId: 'hr_workforce',
      type: 'no-code',
      complexity: 'Low',
      category: 'Employee Onboarding',
      role: 'Onboarding Concierge',
      description: "Gemini Enterprise prompt spec agent retrieving onboarding guides from OneDrive and assisting new hires in Teams.",
      promptTemplate: "You are the Telco Employee Onboarding Guide. Search employee handbooks and IT setup guides in Microsoft OneDrive, answering new hire questions in Microsoft Teams onboarding channels.",
      geminiPromptSpec: {
        systemInstruction: "Lookup HR policy and system access documents in Microsoft OneDrive to guide new employees through onboarding in Microsoft Teams.",
        capabilities: ["HR Document Lookup","Onboarding Q&A","Teams Welcome Messaging"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["HR Document Lookup","Onboarding Q&A","Teams Welcome Messaging"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Human Resources Management / L3: Staff Onboarding Workflow",
      odaMapping: "ODA Component: Corporate Management"
    },
    {
      id: 'nocode-hr-certification-tracker',
      name: 'Network Engineering Certification Tracker',
      directorateId: 'hr_workforce',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Workforce Skills',
      role: 'Certification Auditor',
      description: "No-Code agent querying employee Cisco/Nokia/5G certification records in BigQuery and broadcasting renewal alerts in Teams.",
      promptTemplate: "You are the Network Engineering Certification Tracker. Query technical certification expiration dates in BigQuery, formatting 30-day expiration warning cards in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Identify expiring technical credentials in BigQuery and send reminder notices to employees and managers in Microsoft Teams.",
        capabilities: ["Certification Expiration Querying","Skill Matrix Auditing","Teams Notification Cards"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["Certification Expiration Querying","Skill Matrix Auditing","Teams Notification Cards"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Workforce Capability Management / L3: Technical Skills Audit",
      odaMapping: "ODA Component: Workforce Management"
    },
    {
      id: 'nocode-hr-policy-advisor',
      name: 'Remote Work & Field Policy Advisor',
      directorateId: 'hr_workforce',
      type: 'no-code',
      complexity: 'Low',
      category: 'HR Policy',
      role: 'Workplace Policy Advisor',
      description: "No-Code agent searching work-from-home and field shift policy docs in OneDrive to support HR teams in Teams.",
      promptTemplate: "You are the Remote Work & Field Policy Advisor. Search workplace policy documents in Microsoft OneDrive, delivering instant clarification to managers in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Answer workplace policy, travel allowance, and remote work questions by searching HR documentation in Microsoft OneDrive and replying in Microsoft Teams.",
        capabilities: ["Policy File Search","Workplace Rule Synthesis","Teams Q&A Response"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.get_channel_history"],
      capabilities: ["Policy File Search","Workplace Rule Synthesis","Teams Q&A Response"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Human Resources Policy / L3: Workplace Governance",
      odaMapping: "ODA Component: Corporate HR"
    }
  ]
};
