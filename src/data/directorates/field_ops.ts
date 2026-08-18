import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const fieldOpsDirectorate: Directorate = {
  id: 'field_ops',
  name: 'Field Operations & Dispatch Management',
  title: 'Field Operations & Dispatch Management',
  code: 'FIELD',
  acronym: 'COO',
  icon: 'Wrench',
  color: 'from-amber-600 to-orange-700',
  bgGlow: 'rgba(217, 119, 6, 0.15)',
  description: 'Manages 4,000 field service technicians, intelligent route optimization, tower generator repairs, AR-assisted equipment swaps, and drone site surveys.',
  leadRole: 'Chief Operating Officer (COO)',
  leaderTitle: 'Chief Operating Officer',
  subOrganizations: [
    'Workforce Management & Dispatch Optimization',
    'Cell Tower & Physical Infrastructure Engineering',
    'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
    'Spare Parts Logistics & Contractor Quality Governance'
  ],
  kpis: [
    { name: 'First-Time Fix Rate', value: '92.4%', trend: '+4.1%' },
    { name: 'Field Dispatch Travel Time', value: '28 min', trend: '-12 min' },
    { name: 'SLA Repair Compliance', value: '99.1%', trend: 'Met Target' }
  ],
  keyObjectives: [
    'Maximize Field Technician First-Time Fix Rate & Safety Standards',
    'Automate AI Route Optimization & Dynamic Work Order Dispatch',
    'Deploy AR Visual Guidance & Drone Surveys for Tower Repair'
  ],
  keyTasks: [
    'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
    'Emergency Cell Tower Fiber Cut Work Order Dispatch & Spares Track',
    'Augmented Reality (AR) Assisted Equipment Replacement Guidance'
  ],
  etomFocus: ['Resource Troubleshooting', 'Work Order Management', 'Field Workforce Operations'],
  odaFocus: ['ODA Service Management (Field Ops)', 'ODA Shared Domain (Workforce Logistics)'],
  journeys: [
    {
      id: 'j-field-01',
      csvDataset: getJourneyCsvDataset('j-field-01'),
      directorateId: 'field_ops',
      subOrganization: 'Workforce Management & Dispatch Optimization',
      title: 'Intelligent Field Technician Dispatch & Route Optimization',
      name: 'Intelligent Field Technician Dispatch & Route Optimization',
      code: 'FIELD-J01',
      description: 'Schedules 4,000 field service engineers using AI route optimization based on skills, van spare parts inventory, and live traffic.',
      objective: 'Reduce field travel time by 30% while maximizing same-day ticket resolution.',
      etomL2: 'Work Order Management',
      etomL3: 'Field Technician Dispatch Optimization',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Service Management (Dispatch Engine)',
      keyTaskAlignment: 'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Trouble Ticket Ingestion',
          trigger: 'NOC creates High-Priority Fiber Outage ticket #TICK-99018',
          actor: 'BSS',
          description: 'Extract ticket location (Dallas North tower) and required skills (Optical Splice Certified).',
          systemInvolved: 'ServiceNow Field Service Management / Amdocs CRM',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Match technician skill matrix against ticket.',
          agentInvolved: 'nocode-fieldops-dispatch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'AI Van Inventory & Route Match',
          trigger: 'Skills matched',
          actor: 'BSS',
          description: 'Locate nearest technician (Tech #402) who has 100m optical fiber spool in van inventory.',
          systemInvolved: 'Google Maps Route Optimization API / Salesforce Field Service',
          action: 'Compute optimal drive route avoiding traffic accidents.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-field-dispatch-optimizer'
        },
        {
          stepNumber: 3,
          name: 'Mobile App Work Order Dispatch',
          trigger: 'Route optimized',
          actor: 'Human-in-the-Loop',
          description: 'Push turn-by-turn navigation and digital work order to technician mobile app.',
          systemInvolved: 'Salesforce Field Service Mobile App',
          action: 'Technician accepts dispatch assignment.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-dispatch-optimizer', 'nocode-fieldops-dispatch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 40,
        opexSavingsUSD: 350000,
        churnReductionPercent: 5.5,
        csatUpliftPoints: 8,
        mttrReduction: '-40%',
        opexSavings: '$350,000',
        churnReduction: '-5.5%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'ServiceNow FSM & Google Maps API',
        format: 'json',
        content: JSON.stringify({
          ticket_id: "TICK-FIBER-99018",
          assigned_technician_id: "TECH-402-DALLAS",
          technician_skills: ["OPTICAL_SPLICE_CERTIFIED", "HEIGHTS_TOWER_SAFE"],
          van_inventory_verified: true,
          estimated_travel_time_min: 18,
          optimized_route_distance_km: 12.4,
          status: "DISPATCHED_TO_TECHNICIAN_APP"
        }, null, 2)
      }
    },
    {
      id: 'j-field-02',
      csvDataset: getJourneyCsvDataset('j-field-02'),
      directorateId: 'field_ops',
      subOrganization: 'Cell Tower & Physical Infrastructure Engineering',
      title: 'Cell Tower Fiber Cut Urgent Repair Ticket Dispatch',
      name: 'Cell Tower Fiber Cut Urgent Repair Ticket Dispatch',
      code: 'FIELD-J02',
      description: 'Orchestrates emergency fiber splicing crew dispatch for physical backhaul cut caused by highway construction excavation.',
      objective: 'Restore physical optical backhaul link in under 2 hours.',
      etomL2: 'Resource Troubleshooting',
      etomL3: 'Emergency Fiber Splicing Dispatch',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Service Management (Emergency Dispatch)',
      keyTaskAlignment: 'Emergency Cell Tower Fiber Cut Work Order Dispatch & Spares Track',
      steps: [
        {
          stepNumber: 1,
          name: 'Optical OTDR Distance Localization',
          trigger: 'OTDR trace locates fiber break at 4.2 km from CO-EAST',
          actor: 'Network',
          description: 'Calculate precise GPS coordinates of physical fiber cut on Highway 101.',
          systemInvolved: 'EXFO OTDR Test System / SpatialNet GIS',
          action: 'Pinpoint cut location on GIS map.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-fieldops-dispatch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Emergency Splicing Van Dispatch',
          trigger: 'GPS coordinates pinpointed',
          actor: 'Human-in-the-Loop',
          description: 'Dispatch emergency fiber fusion splicing van with OTDR test rig.',
          systemInvolved: 'ServiceNow Field Service Management',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Issue high-priority emergency dispatch.',
          agentInvolved: 'adk-field-emergency-splicer'
        },
        {
          stepNumber: 3,
          name: 'Fusion Splice Verification & Closure',
          trigger: 'Technician completes 144-strand fusion splice',
          actor: 'Network',
          description: 'Run OTDR verification test confirming < 0.02 dB loss per splice.',
          systemInvolved: 'EXFO OTDR Test System',
          action: 'Close trouble ticket and restore traffic.',
          tmfApi: 'TMF621 Trouble Ticket'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-emergency-splicer', 'nocode-fieldops-dispatch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 43.9,
        opexSavingsUSD: 410000,
        churnReductionPercent: 5.1,
        csatUpliftPoints: 8.8,
        mttrReduction: '-43.9%',
        opexSavings: '$410,000',
        churnReduction: '-5.1%',
        csatUplift: '+8.8 pts'
      },

      samplePayload: {
        sourceSystem: 'EXFO OTDR & SpatialNet GIS',
        format: 'json',
        content: JSON.stringify({
          fault_type: "PHYSICAL_FIBER_CUT_EXCAVATION",
          otdr_distance_km: 4.2,
          gps_coordinates: "32.7767,-96.7970",
          strands_to_splice: 144,
          splice_loss_measured_db: 0.018,
          total_repair_time_min: 104,
          status: "FIBER_RESTORED_TICKET_CLOSED"
        }, null, 2)
      }
    },
    {
      id: 'j-field-03',
      csvDataset: getJourneyCsvDataset('j-field-03'),
      directorateId: 'field_ops',
      subOrganization: 'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
      title: 'Preventive Maintenance Work Order Scheduling for Generators',
      name: 'Preventive Maintenance Work Order Scheduling for Generators',
      code: 'FIELD-J03',
      description: 'Schedules preventive maintenance for diesel backup generators at cell sites before hurricane season begins.',
      objective: 'Ensure 100% cell site backup generator reliability during grid power outages.',
      etomL2: 'Resource Troubleshooting',
      etomL3: 'Preventive Facility Maintenance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Facility Management)',
      keyTaskAlignment: 'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Generator Fuel & Battery Telemetry Audit',
          trigger: 'Annual pre-hurricane season maintenance job runs',
          actor: 'BSS',
          description: 'Query IoT telemetry on 2,500 diesel backup generators across Gulf Coast sites.',
          systemInvolved: 'Generac Mobile Link / ServiceNow FSM',
          action: 'Identify 180 generators requiring oil change & battery swap.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-fieldops-inventory-auditor'
        },
        {
          stepNumber: 2,
          name: 'Bulk Preventive Work Order Generation',
          trigger: 'Low health generators identified',
          actor: 'BSS',
          description: 'Generate maintenance work orders grouped by geographic clusters.',
          systemInvolved: 'ServiceNow Field Service Management',
          action: 'Formulate regional maintenance schedules.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-field-maintenance-planner'
        },
        {
          stepNumber: 3,
          name: 'Maintenance Completion Verification',
          trigger: 'Technician replaces oil, filter, and starter battery',
          actor: 'Human-in-the-Loop',
          description: 'Technician uploads photos of clean dipstick and new battery barcode in mobile app.',
          systemInvolved: 'ServiceNow FSM Mobile',
          action: 'Mark generator site as Hurricane Ready.',
          tmfApi: 'TMF621 Trouble Ticket'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-maintenance-planner', 'nocode-fieldops-inventory-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 47.8,
        opexSavingsUSD: 470000,
        churnReductionPercent: 4.7,
        csatUpliftPoints: 9.6,
        mttrReduction: '-47.8%',
        opexSavings: '$470,000',
        churnReduction: '-4.7%',
        csatUplift: '+9.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Generac Mobile Link & ServiceNow FSM',
        format: 'json',
        content: JSON.stringify({
          campaign_name: "GULF_COAST_HURRICANE_PREP_2026",
          generators_audited: 2500,
          work_orders_created: 180,
          services_performed: ["OIL_CHANGE", "STARTER_BATTERY_SWAP", "LOAD_BANK_TEST"],
          readiness_score_pct: 100.0,
          status: "SITES_HURRICANE_READY"
        }, null, 2)
      }
    },
    {
      id: 'j-field-04',
      csvDataset: getJourneyCsvDataset('j-field-04'),
      directorateId: 'field_ops',
      subOrganization: 'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
      title: 'AR-Assisted Equipment Replacement Guidance Journey',
      name: 'AR-Assisted Equipment Replacement Guidance Journey',
      code: 'FIELD-J04',
      description: 'Provides field technician with Augmented Reality (AR) smart glasses step-by-step visual overlays for replacing complex 5G RAN cards.',
      objective: 'Reduce junior technician error rate on complex hardware replacements to zero.',
      etomL2: 'Work Order Management',
      etomL3: 'AR Remote Expert Assistance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (AR Field Assistance)',
      keyTaskAlignment: 'Augmented Reality (AR) Assisted Equipment Replacement Guidance',
      steps: [
        {
          stepNumber: 1,
          name: 'AR Smart Glasses Session Launch',
          trigger: 'Junior Tech arrives at tower site for Nokia AirScale card replacement',
          actor: 'Human-in-the-Loop',
          description: 'Connect RealWear HMT-1 AR headset to remote expert assistance server.',
          systemInvolved: 'PTC Vuforia Chalk / TeamViewer Frontline',
          action: 'Stream live video feed from technician headset.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'nocode-fieldops-safety-reviewer'
        },
        {
          stepNumber: 2,
          name: 'CAD Overlay & Cable Pinout Guidance',
          trigger: 'Headset camera scans Nokia AirScale cabinet',
          actor: 'BSS',
          description: 'Project 3D CAD visual arrows showing exact fiber patch cables to unplug.',
          systemInvolved: 'Gemini AR Vision Agent / PTC Vuforia',
          action: 'Highlight target card slot and cable connections.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-field-ar-guidance-agent'
        },
        {
          stepNumber: 3,
          name: 'AI Cable Connection Scan & Sign-Off',
          trigger: 'Technician plugs fiber cables into new card',
          actor: 'BSS',
          description: 'Scan optical cable seatings via computer vision to verify correct port insertion.',
          systemInvolved: 'Gemini Vision AI / ServiceNow FSM',
          action: 'Verify correct cable insertion and approve power-up.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-ar-guidance-agent', 'nocode-fieldops-safety-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 535000,
        churnReductionPercent: 4.3,
        csatUpliftPoints: 10.3,
        mttrReduction: '-51.7%',
        opexSavings: '$535,000',
        churnReduction: '-4.3%',
        csatUplift: '+10.3 pts'
      },

      samplePayload: {
        sourceSystem: 'PTC Vuforia & Gemini Vision AI',
        format: 'json',
        content: JSON.stringify({
          session_id: "AR-SESS-90182",
          hardware_model: "Nokia AirScale Baseband ABIA",
          ar_guidance_type: "3D_CAD_CABLE_OVERLAY",
          cables_verified_correct: 8,
          installation_errors_prevented: 1,
          time_saved_minutes: 35,
          status: "AR_INSTALLATION_VERIFIED"
        }, null, 2)
      }
    },
    {
      id: 'j-field-05',
      csvDataset: getJourneyCsvDataset('j-field-05'),
      directorateId: 'field_ops',
      subOrganization: 'Spare Parts Logistics & Contractor Quality Governance',
      title: 'Spare Parts Inventory Check & Drone Delivery Request',
      name: 'Spare Parts Inventory Check & Drone Delivery Request',
      code: 'FIELD-J05',
      description: 'Dispatches autonomous drone to deliver urgent replacement SFP+ optical transceiver to field tech working on remote mountain tower.',
      objective: 'Deliver emergency spare parts to inaccessible mountain sites in 20 minutes instead of 4 hours.',
      etomL2: 'Work Order Management',
      etomL3: 'Drone Logistics & Spare Parts',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Drone Logistics)',
      keyTaskAlignment: 'Emergency Cell Tower Fiber Cut Work Order Dispatch & Spares Track',
      steps: [
        {
          stepNumber: 1,
          name: 'Missing Spare Part Emergency Request',
          trigger: 'Technician on mountain site discovers faulty 100G SFP+ module',
          actor: 'Human-in-the-Loop',
          description: 'Request urgent SFP+ module delivery via mobile app.',
          systemInvolved: 'ServiceNow FSM / Zipline Drone Logistics',
          action: 'Check nearest regional warehouse inventory.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-fieldops-inventory-auditor'
        },
        {
          stepNumber: 2,
          name: 'Autonomous Drone Flight Authorization',
          trigger: 'Warehouse confirms SFP+ in stock',
          actor: 'Network',
          description: 'Package SFP+ module into autonomous drone payload bay and calculate GPS flight plan.',
          systemInvolved: 'Zipline Drone Delivery API / FAA UTM System',
          action: 'Clear flight path approval with FAA.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-field-drone-logistics-agent'
        },
        {
          stepNumber: 3,
          name: 'Precision Parachute Drop Delivery',
          trigger: 'Drone arrives above mountain site',
          actor: 'Human-in-the-Loop',
          description: 'Release payload via parachute drop at designated technician landing zone.',
          systemInvolved: 'Zipline Drone Flight Control',
          action: 'Confirm spare part delivery in 18 minutes.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-drone-logistics-agent', 'nocode-fieldops-inventory-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 55.6,
        opexSavingsUSD: 595000,
        churnReductionPercent: 3.9,
        csatUpliftPoints: 11.1,
        mttrReduction: '-55.6%',
        opexSavings: '$595,000',
        churnReduction: '-3.9%',
        csatUplift: '+11.1 pts'
      },

      samplePayload: {
        sourceSystem: 'Zipline Drone API & ServiceNow FSM',
        format: 'json',
        content: JSON.stringify({
          drone_mission_id: "ZIP-90182",
          requested_part: "100G_LR4_SFP_TRANSCEIVER",
          destination_tower: "TOWER-MT-ROCKY-08",
          flight_distance_km: 24.5,
          flight_time_minutes: 18,
          faa_utm_clearance: "APPROVED",
          status: "PARACHUTE_DROP_DELIVERED"
        }, null, 2)
      }
    },
    {
      id: 'j-field-06',
      csvDataset: getJourneyCsvDataset('j-field-06'),
      directorateId: 'field_ops',
      subOrganization: 'Workforce Management & Dispatch Optimization',
      title: 'Customer Premise Equipment (CPE) FTTH Install Validation',
      name: 'Customer Premise Equipment (CPE) FTTH Install Validation',
      code: 'FIELD-J06',
      description: 'Validates fiber optical power levels (dBm) and runs automated speed test before technician leaves customer home.',
      objective: 'Ensure 100% install quality and zero repeat technician visits within 30 days.',
      etomL2: 'Service Configuration & Activation',
      etomL3: 'Customer Premise Install Validation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Service Management (Install Quality)',
      keyTaskAlignment: 'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Optical Power Level Test',
          trigger: 'Field Tech completes fiber ONT installation in residential home',
          actor: 'Human-in-the-Loop',
          description: 'Connect optical power meter to fiber wall jack.',
          systemInvolved: 'EXFO FiberBasix Power Meter / Incognito ACS',
          action: 'Measure optical attenuation (-18.2 dBm).',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-fieldops-safety-reviewer'
        },
        {
          stepNumber: 2,
          name: 'TR-069 Service Activation Probe',
          trigger: 'Optical power passed (-18.2 dBm is within -12 to -25 range)',
          actor: 'Network',
          description: 'Issue TR-069 auto-configuration payload to activate Wi-Fi 7 gateway.',
          systemInvolved: 'Incognito ACS / Nokia OLT',
          action: 'Provision 1Gbps internet service.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-field-install-validator'
        },
        {
          stepNumber: 3,
          name: 'Automated Speed Test & Sign-Off',
          trigger: 'Gateway online',
          actor: 'BSS',
          description: 'Run automated Ookla speed test (940 Mbps Down / 940 Mbps Up) and capture customer digital signature.',
          systemInvolved: 'ServiceNow FSM Mobile App',
          action: 'Complete home installation order.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-install-validator', 'nocode-fieldops-safety-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 59.4,
        opexSavingsUSD: 655000,
        churnReductionPercent: 3.6,
        csatUpliftPoints: 11.9,
        mttrReduction: '-59.4%',
        opexSavings: '$655,000',
        churnReduction: '-3.6%',
        csatUplift: '+11.9 pts'
      },

      samplePayload: {
        sourceSystem: 'EXFO Power Meter & Incognito ACS',
        format: 'json',
        content: JSON.stringify({
          work_order_id: "WO-FTTH-990182",
          optical_power_dbm: -18.2,
          speedtest_down_mbps: 942.5,
          speedtest_up_mbps: 938.0,
          wifi_ssid: "Telco-Fiber-9018",
          customer_signature_captured: true,
          status: "INSTALLATION_VERIFIED_COMPLETE"
        }, null, 2)
      }
    },
    {
      id: 'j-field-07',
      csvDataset: getJourneyCsvDataset('j-field-07'),
      directorateId: 'field_ops',
      subOrganization: 'Cell Tower & Physical Infrastructure Engineering',
      title: 'Hazardous Weather Emergency Site Hardening Dispatch',
      name: 'Hazardous Weather Emergency Site Hardening Dispatch',
      code: 'FIELD-J07',
      description: 'Dispatches emergency crews to top-tier coastal cell sites to tie down microwave antennas and top off fuel tanks ahead of Category 4 hurricane.',
      objective: 'Minimize physical tower structural damage during severe hurricane landfalls.',
      etomL2: 'Work Order Management',
      etomL3: 'Disaster Site Hardening',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Service Management (Emergency Hardening)',
      keyTaskAlignment: 'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'National Weather Service Hurricane Path Alert',
          trigger: 'NWS issues Hurricane Warning for Florida Coast',
          actor: 'BSS',
          description: 'Overlay hurricane track against 400 coastal cell tower locations.',
          systemInvolved: 'NWS Weather API / SpatialNet GIS',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Identify high-risk coastal towers in direct path.',
          agentInvolved: 'nocode-fieldops-safety-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Site Hardening Work Order Clustering',
          trigger: 'High-risk sites identified',
          actor: 'BSS',
          description: 'Generate emergency work orders (guy wire tensioning, microwave dish tie-downs, generator fueling).',
          systemInvolved: 'ServiceNow Field Service Management',
          tmfApi: 'TMF688 Event Management',
          action: 'Dispatch 50 emergency response crews.',
          agentInvolved: 'adk-field-disaster-hardener'
        },
        {
          stepNumber: 3,
          name: 'Hardening Proof Photo Upload & Lockout',
          trigger: 'Crews complete site tie-downs',
          actor: 'Human-in-the-Loop',
          description: 'Upload geotagged photos of guy wires and secure site shelter doors.',
          systemInvolved: 'ServiceNow FSM Mobile App',
          action: 'Mark tower sites as Hardened & Secured.',
          tmfApi: 'TMF621 Trouble Ticket'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-disaster-hardener', 'nocode-fieldops-safety-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 63.3,
        opexSavingsUSD: 715000,
        churnReductionPercent: 3.2,
        csatUpliftPoints: 12.7,
        mttrReduction: '-63.3%',
        opexSavings: '$715,000',
        churnReduction: '-3.2%',
        csatUplift: '+12.7 pts'
      },

      samplePayload: {
        sourceSystem: 'NWS Weather API & ServiceNow FSM',
        format: 'json',
        content: JSON.stringify({
          hurricane_name: "HURRICANE_MAJOR_2026",
          sites_hardened_count: 400,
          fuel_tanks_topped_off_gallons: 28000,
          guy_wire_tensions_checked: true,
          crews_dispatched_count: 50,
          status: "HARDENING_COMPLETE_SHELTERED"
        }, null, 2)
      }
    },
    {
      id: 'j-field-08',
      csvDataset: getJourneyCsvDataset('j-field-08'),
      directorateId: 'field_ops',
      subOrganization: 'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
      title: 'Contractor SLA Performance & Proof-of-Work Review',
      name: 'Contractor SLA Performance & Proof-of-Work Review',
      code: 'FIELD-J08',
      description: 'Audits third-party tower maintenance contractor photo submissions using AI vision to confirm proper grounding cable installation before approving payment.',
      objective: 'Prevent fraudulent contractor billing and ensure 100% quality proof-of-work.',
      etomL2: 'Work Order Management',
      etomL3: 'Contractor Quality & Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Contractor Audit)',
      keyTaskAlignment: 'Augmented Reality (AR) Assisted Equipment Replacement Guidance',
      steps: [
        {
          stepNumber: 1,
          name: 'Contractor Work Completion Submission',
          trigger: 'Contractor submits invoice & photos for "Grounding Wire Installation"',
          actor: 'BSS',
          description: 'Ingest 12 geotagged high-resolution photos of tower base grounding busbar.',
          systemInvolved: 'ServiceNow Vendor Management / Amdocs BSS',
          action: 'Initiate AI proof-of-work inspection.',
          tmfApi: 'TMF621 Trouble Ticket',
          agentInvolved: 'nocode-fieldops-safety-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Gemini Computer Vision Installation Audit',
          trigger: 'Photos ingested',
          actor: 'BSS',
          description: 'Analyze photos to verify ground clamp crimp quality and copper wire gauge.',
          systemInvolved: 'Gemini Vision AI / Tenable Audit Engine',
          action: 'Pass computer vision quality inspection (Result: 98% Compliance).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-field-contractor-auditor'
        },
        {
          stepNumber: 3,
          name: 'Contractor Payment Voucher Release',
          trigger: 'AI inspection passed',
          actor: 'BSS',
          description: 'Approve contractor invoice #INV-CONT-9018 and release $4,500 payment in SAP S/4HANA.',
          systemInvolved: 'SAP S/4HANA Finance',
          action: 'Commit contractor invoice payment.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-contractor-auditor', 'nocode-fieldops-safety-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 67.2,
        opexSavingsUSD: 780000,
        churnReductionPercent: 2.8,
        csatUpliftPoints: 13.4,
        mttrReduction: '-67.2%',
        opexSavings: '$780,000',
        churnReduction: '-2.8%',
        csatUplift: '+13.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Gemini Vision AI & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          contractor_name: "Apex Tower Services LLC",
          work_order_id: "WO-GROUND-990182",
          photos_analyzed_count: 12,
          grounding_clamp_crimp_quality: "PASS_EXCELLENT",
          wire_gauge_verified: "2/0_AWG_COPPER",
          ai_confidence_score: 0.98,
          payment_approved_usd: 4500.00,
          status: "PAYMENT_APPROVED"
        }, null, 2)
      }
    },
    {
      id: 'j-field-09',
      csvDataset: getJourneyCsvDataset('j-field-09'),
      directorateId: 'field_ops',
      subOrganization: 'Spare Parts Logistics & Contractor Quality Governance',
      title: 'Radio Frequency (RF) Field Survey Data Ingestion',
      name: 'Radio Frequency (RF) Field Survey Data Ingestion',
      code: 'FIELD-J09',
      description: 'Ingests drive-test RSRP/RSRQ coverage logs from field survey vehicles and updates 5G coverage heatmaps on customer website.',
      objective: 'Maintain highly accurate 5G coverage maps based on real-world RF drive testing.',
      etomL2: 'Resource Troubleshooting',
      etomL3: 'RF Drive Test Data Analytics',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (RF Analytics)',
      keyTaskAlignment: 'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Drive Test Log File Upload',
          trigger: 'Survey vehicle finishes 200 km drive test in Seattle metro',
          actor: 'BSS',
          description: 'Upload 5 GB RF measurement log file (RSRP, SINR, throughput).',
          systemInvolved: 'Rohde & Schwarz ROMES / Google Cloud Storage',
          action: 'Parse drive test measurement data.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-fieldops-dispatch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Spatial Interpolation & Coverage Heatmap Build',
          trigger: 'Log file parsed',
          actor: 'BSS',
          description: 'Run Kriging spatial interpolation algorithm in BigQuery GIS to map 5G signal strength.',
          systemInvolved: 'BigQuery GIS / SpatialNet',
          action: 'Generate updated 5G coverage tiles.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-field-rf-survey-analyst'
        },
        {
          stepNumber: 3,
          name: 'Public Coverage Map Vector Layer Refresh',
          trigger: 'Coverage tiles generated',
          actor: 'BSS',
          description: 'Deploy new vector tiles to public website coverage map.',
          systemInvolved: 'Mapbox GL / Telco Web Portal',
          action: 'Publish updated 5G coverage map.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-rf-survey-analyst', 'nocode-fieldops-dispatch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 71.1,
        opexSavingsUSD: 840000,
        churnReductionPercent: 2.4,
        csatUpliftPoints: 14.2,
        mttrReduction: '-71.1%',
        opexSavings: '$840,000',
        churnReduction: '-2.4%',
        csatUplift: '+14.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Rohde & Schwarz ROMES & BigQuery GIS',
        format: 'json',
        content: JSON.stringify({
          survey_region: "Seattle_Metro_Area",
          drive_distance_km: 200,
          rsrp_samples_collected: 850000,
          avg_rsrp_dbm: -88.4,
          avg_5g_speed_mbps: 640.2,
          coverage_map_tiles_updated: 140,
          status: "PUBLIC_MAP_UPDATED"
        }, null, 2)
      }
    },
    {
      id: 'j-field-10',
      csvDataset: getJourneyCsvDataset('j-field-10'),
      directorateId: 'field_ops',
      subOrganization: 'Cell Tower & Physical Infrastructure Engineering',
      title: 'Site Access Approval & Biometric Security Pass Release',
      name: 'Site Access Approval & Biometric Security Pass Release',
      code: 'FIELD-J10',
      description: 'Grants temporary Bluetooth/NFC electronic lock access to field technician entering high-security central office facility.',
      objective: 'Eliminate physical keys and ensure 100% audit logging of physical facility entries.',
      etomL2: 'Work Order Management',
      etomL3: 'Facility Access Control',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Facility Security)',
      keyTaskAlignment: 'Intelligent Field Technician Dispatch & Real-Time Route Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Technician Site Arrival Request',
          trigger: 'Technician arrives at Central Office CO-CHICAGO-01 door',
          actor: 'Human-in-the-Loop',
          description: 'Request door unlock via mobile app with geotagged GPS verification.',
          systemInvolved: 'SALTO KS Access Control / ServiceNow FSM',
          action: 'Verify technician work order assignment.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-fieldops-safety-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Mobile NFC Pass Generation',
          trigger: 'Work order verified',
          actor: 'BSS',
          description: 'Generate 2-hour temporary Bluetooth Low Energy (BLE) unlock credential.',
          systemInvolved: 'SALTO KS Cloud Gateway / Mobile App',
          action: 'Deliver BLE key token to technician smartphone.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-field-site-access-agent'
        },
        {
          stepNumber: 3,
          name: 'Door Unlock & Security Log Entry',
          trigger: 'Technician taps smartphone against electronic lock',
          actor: 'Network',
          description: 'Unlock door, log entry timestamp, and arm 2-hour departure timer.',
          systemInvolved: 'SALTO Smart Lock / Physical Security SIEM',
          action: 'Record physical facility entry event.',
          tmfApi: 'TMF642 Alarm Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-field-site-access-agent', 'nocode-fieldops-safety-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 75,
        opexSavingsUSD: 900000,
        churnReductionPercent: 2,
        csatUpliftPoints: 15,
        mttrReduction: '-75%',
        opexSavings: '$900,000',
        churnReduction: '-2%',
        csatUplift: '+15 pts'
      },

      samplePayload: {
        sourceSystem: 'SALTO KS Cloud & ServiceNow FSM',
        format: 'json',
        content: JSON.stringify({
          facility_id: "CO-CHICAGO-01",
          technician_id: "TECH-9901",
          work_order_verified: "WO-MAINT-88102",
          access_type: "BLE_BLUETOOTH_SMART_PASS",
          pass_validity_hours: 2,
          door_unlocked: true,
          status: "ENTRY_LOGGED_AND_MONITORED"
        }, null, 2)
      }
    },
    {
      id: 'j-field_ops-11',
      csvDataset: getJourneyCsvDataset('j-field_ops-11'),
      directorateId: 'field_ops',
      subOrganization: 'Workforce Management & Dispatch Optimization',
      title: 'Autonomous Drone Inspection of Remote Cell Towers Journey',
      name: 'Autonomous Drone Inspection of Remote Cell Towers Journey',
      code: 'FIELD-J11',
      description: 'Dispatches autonomous drones to capture high-res thermal imaging of tower antennas and cabling.',
      objective: 'Conduct cell site structural inspections safely without manual tower climbing.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Drone Site Inspection',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (Field Drones)',
      keyTaskAlignment: 'Cell Site Infrastructure & Power Maintenance',
      steps: [
        {
                stepNumber: 1,
                name: "Autonomous Drone Inspection of Remote Cell Towers Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Autonomous Drone Inspection of Remote Cell Towers Journey.",
                systemInvolved: "Skydio Autonomy Platform / DroneDeploy",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Drone Site Inspection policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Field Drones) components.",
                systemInvolved: "Skydio Autonomy Platform / DroneDeploy",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'Skydio Autonomy Platform / DroneDeploy',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-11","process_code":"FIELD-J11","process_name":"Autonomous Drone Inspection of Remote Cell Towers Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Drone Site Inspection","oda_component":"ODA Operations (Field Drones)","target_system":"Skydio Autonomy Platform / DroneDeploy","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-12',
      csvDataset: getJourneyCsvDataset('j-field_ops-12'),
      directorateId: 'field_ops',
      subOrganization: 'Cell Tower & Physical Infrastructure Engineering',
      title: 'Urgent Fiber Outage Field Technician Route Optimization Journey',
      name: 'Urgent Fiber Outage Field Technician Route Optimization Journey',
      code: 'FIELD-J12',
      description: 'Uses AI traffic routing to dispatch the nearest certified fiber splicer to physical cable cuts.',
      objective: 'Reduce field technician travel time by 35% during emergency outages.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Field Route Optimization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations (Dispatch)',
      keyTaskAlignment: 'Workforce Management & Dispatch Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Urgent Fiber Outage Field Technician Route Optimization Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Urgent Fiber Outage Field Technician Route Optimization Journey.",
                systemInvolved: "Salesforce Field Service / TOA Technologies",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Field Route Optimization policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Dispatch) components.",
                systemInvolved: "Salesforce Field Service / TOA Technologies",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'Salesforce Field Service / TOA Technologies',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-12","process_code":"FIELD-J12","process_name":"Urgent Fiber Outage Field Technician Route Optimization Journey","domain":"Fulfillment","etom_l2":"Resource Trouble Management","etom_l3":"Field Route Optimization","oda_component":"ODA Operations (Dispatch)","target_system":"Salesforce Field Service / TOA Technologies","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-13',
      csvDataset: getJourneyCsvDataset('j-field_ops-13'),
      directorateId: 'field_ops',
      subOrganization: 'Workforce Management & Dispatch Optimization',
      title: 'Field Spare Parts Inventory & Mobile Van Stock Tracking Journey',
      name: 'Field Spare Parts Inventory & Mobile Van Stock Tracking Journey',
      code: 'FIELD-J13',
      description: 'Tracks replacement SFP modules and routers inside technician vans with RFID scanners.',
      objective: 'Ensure zero first-time-fix failures due to missing spare parts.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Mobile Van Inventory Tracking',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations (Inventory)',
      keyTaskAlignment: 'Workforce Management & Dispatch Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Field Spare Parts Inventory & Mobile Van Stock Tracking Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Field Spare Parts Inventory & Mobile Van Stock Tracking Journey.",
                systemInvolved: "SAP Inventory Management / Zebra RFID",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Mobile Van Inventory Tracking policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Inventory) components.",
                systemInvolved: "SAP Inventory Management / Zebra RFID",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'SAP Inventory Management / Zebra RFID',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-13","process_code":"FIELD-J13","process_name":"Field Spare Parts Inventory & Mobile Van Stock Tracking Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Mobile Van Inventory Tracking","oda_component":"ODA Operations (Inventory)","target_system":"SAP Inventory Management / Zebra RFID","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-14',
      csvDataset: getJourneyCsvDataset('j-field_ops-14'),
      directorateId: 'field_ops',
      subOrganization: 'Spare Parts Logistics & Contractor Quality Governance',
      title: 'Cell Site Generator Refueling & Routine Maintenance Journey',
      name: 'Cell Site Generator Refueling & Routine Maintenance Journey',
      code: 'FIELD-J14',
      description: 'Schedules fuel delivery trucks to remote diesel generators before fuel levels drop below 20%.',
      objective: 'Guarantee continuous power backup readiness for off-grid towers.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Generator Fuel Logistics',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (Facilities)',
      keyTaskAlignment: 'Cell Site Infrastructure & Power Maintenance',
      steps: [
        {
                stepNumber: 1,
                name: "Cell Site Generator Refueling & Routine Maintenance Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Cell Site Generator Refueling & Routine Maintenance Journey.",
                systemInvolved: "Cummins PowerCommand / Oracle ERP",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Generator Fuel Logistics policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Facilities) components.",
                systemInvolved: "Cummins PowerCommand / Oracle ERP",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'Cummins PowerCommand / Oracle ERP',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-14","process_code":"FIELD-J14","process_name":"Cell Site Generator Refueling & Routine Maintenance Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Generator Fuel Logistics","oda_component":"ODA Operations (Facilities)","target_system":"Cummins PowerCommand / Oracle ERP","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-15',
      csvDataset: getJourneyCsvDataset('j-field_ops-15'),
      directorateId: 'field_ops',
      subOrganization: 'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
      title: 'Enterprise Fiber Customer Premise Equipment (CPE) Install Journey',
      name: 'Enterprise Fiber Customer Premise Equipment (CPE) Install Journey',
      code: 'FIELD-J15',
      description: 'Guides field engineers through installing rack-mounted optical CPE routers at enterprise customer sites.',
      objective: 'Achieve 100% right-first-time turn-up for B2B dedicated fiber links.',
      etomL2: 'Service Fulfilling',
      etomL3: 'Enterprise CPE Installation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations (Field Service)',
      keyTaskAlignment: 'Outside Plant (OSP) Fiber Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise Fiber Customer Premise Equipment (CPE) Install Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise Fiber Customer Premise Equipment (CPE) Install Journey.",
                systemInvolved: "Cisco Field Provisioner / ServiceNow",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Enterprise CPE Installation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Field Service) components.",
                systemInvolved: "Cisco Field Provisioner / ServiceNow",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'Cisco Field Provisioner / ServiceNow',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-15","process_code":"FIELD-J15","process_name":"Enterprise Fiber Customer Premise Equipment (CPE) Install Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"Enterprise CPE Installation","oda_component":"ODA Operations (Field Service)","target_system":"Cisco Field Provisioner / ServiceNow","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-16',
      csvDataset: getJourneyCsvDataset('j-field_ops-16'),
      directorateId: 'field_ops',
      subOrganization: 'Cell Tower & Physical Infrastructure Engineering',
      title: 'Technician Hazard Safety Inspection & Checklist Journey',
      name: 'Technician Hazard Safety Inspection & Checklist Journey',
      code: 'FIELD-J16',
      description: 'Enforces mandatory AI camera checks for hard hats, harnesses, and voltage testers via mobile app.',
      objective: 'Ensure zero workplace safety incidents during field tower maintenance.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Field Safety Compliance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (Safety)',
      keyTaskAlignment: 'Workforce Management & Dispatch Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Technician Hazard Safety Inspection & Checklist Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Technician Hazard Safety Inspection & Checklist Journey.",
                systemInvolved: "SafetyCulture iAuditor / Vision AI",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Field Safety Compliance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Safety) components.",
                systemInvolved: "SafetyCulture iAuditor / Vision AI",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'SafetyCulture iAuditor / Vision AI',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-16","process_code":"FIELD-J16","process_name":"Technician Hazard Safety Inspection & Checklist Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Field Safety Compliance","oda_component":"ODA Operations (Safety)","target_system":"SafetyCulture iAuditor / Vision AI","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-17',
      csvDataset: getJourneyCsvDataset('j-field_ops-17'),
      directorateId: 'field_ops',
      subOrganization: 'Spare Parts Logistics & Contractor Quality Governance',
      title: 'Remote HVAC Cooling Unit Repair at Edge Data Centers Journey',
      name: 'Remote HVAC Cooling Unit Repair at Edge Data Centers Journey',
      code: 'FIELD-J17',
      description: 'Alerts HVAC technicians to temperature spikes at edge MEC locations, preventing thermal shutdown.',
      objective: 'Protect sensitive edge cloud servers from overheating.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Edge Data Center HVAC Maintenance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (Facilities)',
      keyTaskAlignment: 'Cell Site Infrastructure & Power Maintenance',
      steps: [
        {
                stepNumber: 1,
                name: "Remote HVAC Cooling Unit Repair at Edge Data Centers Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Remote HVAC Cooling Unit Repair at Edge Data Centers Journey.",
                systemInvolved: "Stulz HVAC Controller / Schneider Electric",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Edge Data Center HVAC Maintenance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Facilities) components.",
                systemInvolved: "Stulz HVAC Controller / Schneider Electric",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'Stulz HVAC Controller / Schneider Electric',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-17","process_code":"FIELD-J17","process_name":"Remote HVAC Cooling Unit Repair at Edge Data Centers Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Edge Data Center HVAC Maintenance","oda_component":"ODA Operations (Facilities)","target_system":"Stulz HVAC Controller / Schneider Electric","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-18',
      csvDataset: getJourneyCsvDataset('j-field_ops-18'),
      directorateId: 'field_ops',
      subOrganization: 'Cell Tower & Physical Infrastructure Engineering',
      title: 'Small Cell Pole Attachment Permit & Install Audit Journey',
      name: 'Small Cell Pole Attachment Permit & Install Audit Journey',
      code: 'FIELD-J18',
      description: 'Coordinates city utility pole attachment approvals and verifies physical mounting clearances.',
      objective: 'Accelerate municipal small cell deployment timelines.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Utility Pole Attachment Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations (OSP)',
      keyTaskAlignment: 'Outside Plant (OSP) Fiber Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "Small Cell Pole Attachment Permit & Install Audit Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Small Cell Pole Attachment Permit & Install Audit Journey.",
                systemInvolved: "Bentley Fiber / Esri ArcGIS",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Utility Pole Attachment Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (OSP) components.",
                systemInvolved: "Bentley Fiber / Esri ArcGIS",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'Bentley Fiber / Esri ArcGIS',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-18","process_code":"FIELD-J18","process_name":"Small Cell Pole Attachment Permit & Install Audit Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Utility Pole Attachment Management","oda_component":"ODA Operations (OSP)","target_system":"Bentley Fiber / Esri ArcGIS","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-19',
      csvDataset: getJourneyCsvDataset('j-field_ops-19'),
      directorateId: 'field_ops',
      subOrganization: 'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
      title: 'Fiber Optic Splice Testing & OTDR Reflectometer Validation Journey',
      name: 'Fiber Optic Splice Testing & OTDR Reflectometer Validation Journey',
      code: 'FIELD-J19',
      description: 'Captures OTDR light loss graphs from optical splicers, auto-validating dB loss against standards.',
      objective: 'Guarantee flawless optical signal quality before certifying new fiber runs.',
      etomL2: 'Resource Provisioning',
      etomL3: 'OTDR Fiber Testing Validation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (OSP)',
      keyTaskAlignment: 'Outside Plant (OSP) Fiber Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "Fiber Optic Splice Testing & OTDR Reflectometer Validation Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Fiber Optic Splice Testing & OTDR Reflectometer Validation Journey.",
                systemInvolved: "EXFO FastReporter / Viavi Solutions",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies OTDR Fiber Testing Validation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (OSP) components.",
                systemInvolved: "EXFO FastReporter / Viavi Solutions",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'EXFO FastReporter / Viavi Solutions',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-19","process_code":"FIELD-J19","process_name":"Fiber Optic Splice Testing & OTDR Reflectometer Validation Journey","domain":"Assurance","etom_l2":"Resource Provisioning","etom_l3":"OTDR Fiber Testing Validation","oda_component":"ODA Operations (OSP)","target_system":"EXFO FastReporter / Viavi Solutions","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-field_ops-20',
      csvDataset: getJourneyCsvDataset('j-field_ops-20'),
      directorateId: 'field_ops',
      subOrganization: 'Outside Plant (OSP) Fiber Splicing & AR Diagnostics',
      title: 'Disaster Recovery COOW (Cell on Wheels) Deployment Journey',
      name: 'Disaster Recovery COOW (Cell on Wheels) Deployment Journey',
      code: 'FIELD-J20',
      description: 'Deploys mobile cell towers to hurricane or wildfire disaster zones with satellite backhaul link.',
      objective: 'Restore emergency mobile coverage within 12 hours of natural disasters.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Disaster Recovery COW Deployment',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (Emergency Response)',
      keyTaskAlignment: 'Cell Site Infrastructure & Power Maintenance',
      steps: [
        {
                stepNumber: 1,
                name: "Disaster Recovery COOW (Cell on Wheels) Deployment Event Ingestion",
                trigger: "Kafka Event Topic: field_ops.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Disaster Recovery COOW (Cell on Wheels) Deployment Journey.",
                systemInvolved: "FirstNet Emergency Portal / Ericsson",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-field-drone-inspector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Disaster Recovery COW Deployment policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-field-dispatch-router"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Emergency Response) components.",
                systemInvolved: "FirstNet Emergency Portal / Ericsson",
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
      primaryAgents: ["adk-field-drone-inspector","nocode-field-dispatch-router"],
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
        sourceSystem: 'FirstNet Emergency Portal / Ericsson',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-field_ops-20","process_code":"FIELD-J20","process_name":"Disaster Recovery COOW (Cell on Wheels) Deployment Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Disaster Recovery COW Deployment","oda_component":"ODA Operations (Emergency Response)","target_system":"FirstNet Emergency Portal / Ericsson","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-field-drone-inspector',
      name: 'Autonomous Tower Drone Inspector',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Drone Inspection Specialist',
      description: 'Google ADK agent analyzing tower thermal imaging.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Autonomous Tower Drone Inspector for FIELD_OPS. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_field_ops_adk_field_drone_inspector_action"],
      pythonCode: `from google.adk import Agent

def execute_field_ops_adk_field_drone_inspector_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "field_ops"}

agent = Agent(name="Autonomous_Tower_Drone_Inspector", model="gemini-2.5-pro", tools=[execute_field_ops_adk_field_drone_inspector_action])`,
      adkCodeTemplate: {
        filename: 'adk_field_drone_inspector.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_field_ops_adk_field_drone_inspector_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "field_ops"}

agent = Agent(name="Autonomous_Tower_Drone_Inspector", model="gemini-2.5-pro", tools=[execute_field_ops_adk_field_drone_inspector_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","FIELD_OPS Core API"]
    },
    {
      id: 'nocode-field-dispatch-router',
      name: 'Emergency Field Route Optimizer',
      directorateId: 'field_ops',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Field Dispatch Specialist',
      description: 'Gemini Enterprise prompt spec agent optimizing field technician travel routes.',
      promptTemplate: `You are the Emergency Field Route Optimizer. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Emergency Field Route Optimizer. Enforce FIELD_OPS operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Emergency Field Route Optimizer',
      odaMapping: 'ODA Component: ODA Intelligence (Emergency Field Route Optimizer)'
    },

    {
      id: 'adk-field-dispatch-optimizer',
      name: 'Intelligent Field Route & Dispatch Optimizer',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'High',
      category: 'Dispatch Optimization',
      role: 'Dispatch Lead Agent',
      description: 'Google ADK Python agent matching technician skills and van spare parts inventory against Google Maps route optimization.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Field Dispatch Optimizer. Match technician skills and van inventories to calculate optimal drive routes.`,
      tools: ['match_technician_skills', 'verify_van_inventory', 'compute_google_maps_route'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def compute_google_maps_route(tech_location: str, site_location: str) -> dict:
    return {"travel_time_min": 18, "distance_km": 12.4, "status": "ROUTE_OPTIMIZED"}

dispatch_agent = Agent(
    name="Field_Dispatch_Optimizer",
    model="gemini-2.5-pro",
    instruction="Optimize field technician dispatch and drive routes.",
    tools=[compute_google_maps_route]
)

runner = Runner(agent=dispatch_agent)`,
      adkCodeTemplate: {
        filename: 'field_dispatch_optimizer.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef compute_google_maps_route(tech_location: str, site_location: str) -> dict:\n    return {"travel_time_min": 18, "status": "OPTIMIZED"}\n\nagent = Agent(name="Field_Dispatch_Optimizer", model="gemini-2.5-pro", tools=[compute_google_maps_route])`
      },
      capabilities: ['Skill Matrix Matching', 'Van Inventory Verification', 'Google Maps Route Optimization'],
      dataSources: ['ServiceNow FSM', 'Google Maps API', 'Salesforce Field Service']
    },
    {
      id: 'adk-field-emergency-splicer',
      name: 'Emergency Fiber Cut Splicing Dispatcher',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'High',
      category: 'Fiber Operations',
      role: 'Fiber Splicing Specialist',
      description: 'Google ADK agent localizing physical fiber cuts from OTDR traces and dispatching emergency fusion splicing crews.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Pinpoint physical fiber cuts from OTDR distance traces and dispatch emergency fusion splicing vans.`,
      tools: ['parse_otdr_distance_trace', 'query_gis_fiber_map', 'dispatch_splicing_crew'],
      pythonCode: `from google.adk import Agent

def parse_otdr_distance_trace(otdr_file_id: str) -> dict:
    return {"cut_distance_km": 4.2, "gps": "32.7767,-96.7970", "status": "CUT_PINPOINTED"}

agent = Agent(name="Emergency_Splicer", model="gemini-2.5-pro", tools=[parse_otdr_distance_trace])`,
      capabilities: ['OTDR Distance Parsing', 'GIS GPS Pinpointing', 'Emergency Splicing Van Dispatch'],
      dataSources: ['EXFO OTDR Test System', 'SpatialNet GIS', 'ServiceNow FSM']
    },
        {
      id: 'adk-field-maintenance-planner',
      name: 'Generator & Facility Maintenance Planner',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Low',
      category: 'Facility Maintenance',
      role: 'Maintenance Planner Bot',
      description: 'Audits cell tower backup generator telemetry and generates bulk preventive work orders prior to hurricane season.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit generator telemetry and schedule pre-hurricane preventive maintenance work orders.`,
      tools: ["execute_generac_mobile_link_action","query_generac_mobile_link","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_generac_mobile_link_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Generac Mobile Link", "target_id": target_id}

agent = Agent(name="Generator___Facility_Maintenance_Planner", model="gemini-2.5-pro", tools=[execute_generac_mobile_link_action])`,
      capabilities: ["IoT Telemetry Audit","Geographic Clustering","Work Order Generation"],
      dataSources: ["Generac Mobile Link","ServiceNow FSM"]
    },
    {
      id: 'adk-field-ar-guidance-agent',
      name: 'Augmented Reality (AR) Field Guidance Agent',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Medium',
      category: 'AR Field Support',
      role: 'AR Specialist Agent',
      description: 'Google ADK agent projecting 3D CAD visual overlays onto technician AR smart glasses to guide complex RAN card swaps.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Project 3D CAD visual overlays onto technician AR headsets for complex equipment replacements.`,
      tools: ['load_cad_model_overlay', 'verify_cable_insertion_cv', 'approve_hardware_powerup'],
      pythonCode: `from google.adk import Agent

def verify_cable_insertion_cv(image_stream_id: str) -> dict:
    return {"cables_correct": 8, "errors": 0, "status": "VERIFIED_SAFE_TO_POWERUP"}

agent = Agent(name="AR_Guidance_Agent", model="gemini-2.5-pro", tools=[verify_cable_insertion_cv])`,
      capabilities: ['AR Smart Glasses Integration', '3D CAD Model Projection', 'Computer Vision Cable Verification'],
      dataSources: ['PTC Vuforia', 'TeamViewer Frontline', 'Gemini Vision AI']
    },
    {
      id: 'adk-field-drone-logistics-agent',
      name: 'Autonomous Drone Spare Parts Logistics Agent',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Drone Logistics',
      role: 'Drone Logistics Agent',
      description: 'Google ADK agent orchestrating autonomous drone delivery of urgent replacement SFP+ optical transceivers to mountain towers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Orchestrate autonomous drone flight paths and clearance to deliver emergency spare parts to remote towers.`,
      tools: ['calculate_drone_flight_path', 'request_faa_utm_clearance', 'release_parachute_payload'],
      pythonCode: `from google.adk import Agent

def request_faa_utm_clearance(flight_path: str) -> dict:
    return {"flight_path": flight_path, "clearance_code": "FAA-UTM-99018", "status": "CLEARED"}

agent = Agent(name="Drone_Logistics_Agent", model="gemini-2.5-pro", tools=[request_faa_utm_clearance])`,
      capabilities: ['Drone Flight Path Calculation', 'FAA UTM Airspace Clearance', 'Parachute Payload Drop Control'],
      dataSources: ['Zipline Drone API', 'FAA UTM System', 'ServiceNow FSM']
    },
        {
      id: 'adk-field-install-validator',
      name: 'FTTH Home Install Quality Validator',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Low',
      category: 'Install Validation',
      role: 'Install Validator Bot',
      description: 'Validates fiber optical power levels (dBm) and executes automated Speedtest probes before technician leaves customer home.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit optical power readings and verify Speedtest throughput before closing install work order.`,
      tools: ["execute_exfo_power_meter_action","query_exfo_power_meter","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_exfo_power_meter_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "EXFO Power Meter", "target_id": target_id}

agent = Agent(name="FTTH_Home_Install_Quality_Validator", model="gemini-2.5-pro", tools=[execute_exfo_power_meter_action])`,
      capabilities: ["Optical Power Validation","TR-069 Speedtest Probe","Digital Customer Sign-off"],
      dataSources: ["EXFO Power Meter","Incognito ACS","ServiceNow FSM"]
    },
    {
      id: 'adk-field-disaster-hardener',
      name: 'Hazardous Weather Tower Site Hardener',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Disaster Preparation',
      role: 'Disaster Hardening Agent',
      description: 'Google ADK agent dispatching emergency crews to coastal towers to tie down antennas and top off fuel before hurricanes.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Dispatch emergency hardening crews to coastal tower sites in the path of severe hurricanes.`,
      tools: ['overlay_hurricane_path_gis', 'create_hardening_work_orders', 'verify_site_shelter_photos'],
      pythonCode: `from google.adk import Agent

def overlay_hurricane_path_gis(storm_id: str) -> dict:
    return {"storm": storm_id, "sites_at_risk": 400, "status": "WORK_ORDERS_CREATED"}

agent = Agent(name="Disaster_Hardener", model="gemini-2.5-pro", tools=[overlay_hurricane_path_gis])`,
      capabilities: ['NWS Weather GIS Overlay', 'Emergency Work Order Dispatch', 'Geotagged Photo Verification'],
      dataSources: ['NWS Weather API', 'SpatialNet GIS', 'ServiceNow FSM']
    },
    {
      id: 'adk-field-contractor-auditor',
      name: 'Contractor Proof-of-Work Vision Auditor',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Contractor Quality',
      role: 'Contractor Auditor Agent',
      description: 'Google ADK agent auditing contractor tower grounding wire photos using Gemini Computer Vision before approving SAP payments.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit contractor proof-of-work photo submissions using Gemini Computer Vision before payment release.`,
      tools: ['analyze_grounding_photo_cv', 'verify_wire_gauge', 'approve_sap_invoice_payment'],
      pythonCode: `from google.adk import Agent

def analyze_grounding_photo_cv(photo_url: str) -> dict:
    return {"photo": photo_url, "crimp_quality": "PASS", "compliance_score": 0.98, "status": "APPROVED"}

agent = Agent(name="Contractor_Auditor", model="gemini-2.5-pro", tools=[analyze_grounding_photo_cv])`,
      capabilities: ['Gemini Computer Vision Audit', 'Wire Gauge & Crimp Quality Verification', 'SAP Payment Approval'],
      dataSources: ['Gemini Vision AI', 'ServiceNow Vendor Portal', 'SAP S/4HANA']
    },
        {
      id: 'adk-field-rf-survey-analyst',
      name: 'RF Drive Test & Coverage Map Analyst',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Low',
      category: 'RF Analytics',
      role: 'RF Survey Bot',
      description: 'Ingests drive-test RSRP measurement logs and builds updated 5G coverage heatmaps for public website.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Process drive-test logs, calculate spatial signal interpolation, and update public map tiles.`,
      tools: ["execute_rohde___schwarz_romes_action","query_rohde___schwarz_romes","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_rohde___schwarz_romes_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Rohde & Schwarz ROMES", "target_id": target_id}

agent = Agent(name="RF_Drive_Test___Coverage_Map_Analyst", model="gemini-2.5-pro", tools=[execute_rohde___schwarz_romes_action])`,
      capabilities: ["Drive-Test Log Ingestion","BigQuery GIS Interpolation","Vector Map Tile Refresh"],
      dataSources: ["Rohde & Schwarz ROMES","BigQuery GIS","Mapbox"]
    },
    {
      id: 'adk-field-site-access-agent',
      name: 'Facility Physical Access & BLE Key Agent',
      directorateId: 'field_ops',
      type: 'high-code',
      complexity: 'Low',
      category: 'Facility Security',
      role: 'Site Access Agent',
      description: 'Google ADK agent issuing temporary Bluetooth Low Energy (BLE) door unlock passes to field techs arriving at central offices.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Issue temporary Bluetooth Low Energy door unlock tokens for geotagged field technician arrivals.`,
      tools: ['verify_gps_proximity', 'issue_ble_smart_pass', 'log_facility_entry_siem'],
      pythonCode: `from google.adk import Agent

def issue_ble_smart_pass(tech_id: str, facility_id: str) -> dict:
    return {"tech": tech_id, "facility": facility_id, "pass_valid_hrs": 2, "status": "BLE_KEY_ISSUED"}

agent = Agent(name="Site_Access_Agent", model="gemini-2.5-pro", tools=[issue_ble_smart_pass])`,
      capabilities: ['GPS Geofence Proximity Check', 'BLE Smart Pass Generation', 'Facility Entry SIEM Logging'],
      dataSources: ['SALTO KS Access Control', 'ServiceNow FSM']
    }
,
    {
      id: 'nocode-fieldops-dispatch-coordinator',
      name: 'Fiber Field Dispatch Incident Coordinator',
      directorateId: 'field_ops',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Workforce Operations',
      role: 'Field Dispatch Coordinator',
      description: "Gemini Enterprise prompt spec agent tracking fiber cut incidents in BigQuery and notifying regional technician leads in Teams.",
      promptTemplate: "You are the Fiber Field Dispatch Incident Coordinator. Query high-priority fiber outage tickets in BigQuery, format emergency dispatch summaries, and alert field crew leads in Microsoft Teams channels.",
      geminiPromptSpec: {
        systemInstruction: "Identify critical cable cut tickets in BigQuery and dispatch emergency notification cards to field supervisor teams in Microsoft Teams.",
        capabilities: ["Outage Ticket Querying","Field Crew Alerting","Teams Dispatch Formatting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.send_channel_message","teams.mcp.post_adaptive_card"],
      capabilities: ["Outage Ticket Querying","Field Crew Alerting","Teams Dispatch Formatting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Workforce Management / L3: Field Service Dispatch",
      odaMapping: "ODA Component: Field Force Management"
    },
    {
      id: 'nocode-fieldops-inventory-auditor',
      name: 'Spares & Equipment Inventory Auditor',
      directorateId: 'field_ops',
      type: 'no-code',
      complexity: 'Low',
      category: 'Logistics & Inventory',
      role: 'Field Spares Auditor',
      description: "No-Code agent cross-referencing depot stock levels in BigQuery against field consumption guidelines in OneDrive.",
      promptTemplate: "You are the Spares & Equipment Inventory Auditor. Query spare fiber transceiver stock in BigQuery warehouse tables, compare against minimum stock policies in OneDrive, and flag reorder thresholds.",
      geminiPromptSpec: {
        systemInstruction: "Audit warehouse spare inventory levels in BigQuery against replenishment thresholds stored in Microsoft OneDrive.",
        capabilities: ["Stock Level Querying","Replenishment Policy Audit","Reorder Alert Generation"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.search_files","drive.mcp.read_document"],
      capabilities: ["Stock Level Querying","Replenishment Policy Audit","Reorder Alert Generation"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Resource Logistics Management / L3: Spare Parts Reconciliation",
      odaMapping: "ODA Component: Resource Inventory"
    },
    {
      id: 'nocode-fieldops-safety-reviewer',
      name: 'Field Crew Safety Incident Reporter',
      directorateId: 'field_ops',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Field Safety',
      role: 'EHS Incident Auditor',
      description: "No-Code agent parsing field safety reports in OneDrive and publishing safety advisories to Teams.",
      promptTemplate: "You are the Field Crew Safety Incident Reporter. Read incident summaries and high-voltage hazard reports in Microsoft OneDrive, publishing immediate safety warnings to technician teams in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Review safety incident documentation in Microsoft OneDrive and broadcast safety alerts across Microsoft Teams field crew channels.",
        capabilities: ["Safety Document Analysis","Hazard Risk Assessment","Teams Safety Advisory"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["Safety Document Analysis","Hazard Risk Assessment","Teams Safety Advisory"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Safety Management / L3: Field Safety & Hazard Reporting",
      odaMapping: "ODA Component: Operations Support"
    }
  ]
};
