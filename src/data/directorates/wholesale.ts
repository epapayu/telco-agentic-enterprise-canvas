import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const wholesaleDirectorate: Directorate = {
  id: 'wholesale',
  name: 'Wholesale, Roaming & Interconnect',
  title: 'Wholesale, Roaming & Interconnect',
  code: 'WS',
  acronym: 'WHOLESALE',
  icon: 'Radio',
  color: 'from-blue-600 to-cyan-700',
  bgGlow: 'rgba(37, 99, 235, 0.15)',
  description: 'Manages international roaming agreements, TAP/NRTRDE clearing, MVNO capacity leasing, subsea dark fiber contracts, and GSMA CAMARA APIs.',
  leadRole: 'VP Wholesale & Roaming',
  leaderTitle: 'VP Wholesale & Roaming',
  subOrganizations: [
    'International Roaming Settlement & Steering (SoR)',
    'Carrier Voice, A2P SMS Trading & Interconnect Routing',
    'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
    'MVNO Hosting, CAMARA API & Wholesale Partner Delivery'
  ],
  kpis: [
    { name: 'Wholesale Revenue', value: '$380M/yr', trend: '+8.4%' },
    { name: 'NRTRDE Fraud Detection', value: '< 2 min', trend: 'Sub-Minute' },
    { name: 'CAMARA QoD API Traffic', value: '4.2M/day', trend: '+45%' }
  ],
  keyObjectives: [
    'Maximize International Inbound/Outbound Roaming Margins',
    'Enable Instant MVNO Capacity Leasing & Billing Isolation',
    'Monetize Network APIs via GSMA CAMARA Quality-on-Demand (QoD)'
  ],
  keyTasks: [
    'International Roaming TAP3 / NRTRDE Fraud & Clearing Audit',
    'GSMA CAMARA Wholesale Quality-on-Demand (QoD) Slicing API',
    'Subsea Dark Fiber Capacity Lease Contract Provisioning'
  ],
  etomFocus: ['Intercarrier Management', 'Wholesale Order Management', 'Billing & Revenue Management'],
  odaFocus: ['ODA Core Commerce (Wholesale)', 'ODA Production (Subsea & Interconnect)'],
  journeys: [
    {
      id: 'j-ws-01',
      csvDataset: getJourneyCsvDataset('j-ws-01'),
      directorateId: 'wholesale',
      subOrganization: 'International Roaming Settlement & Steering (SoR)',
      title: 'International Data Roaming Settlement & TAP/NRTRDE Audit',
      name: 'International Data Roaming Settlement & TAP/NRTRDE Audit',
      code: 'WS-J01',
      description: 'Ingests near-real-time roaming records (NRTRDE) from foreign partner networks within 4 minutes of call/data start to stop roaming fraud.',
      objective: 'Eliminate high-cost international roaming fraud through sub-4-minute NRTRDE ingestion.',
      etomL2: 'Intercarrier Management',
      etomL3: 'NRTRDE Roaming Fraud Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Core Commerce (Roaming Clearing)',
      keyTaskAlignment: 'International Roaming TAP3 / NRTRDE Fraud & Clearing Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'NRTRDE Record File Receipt',
          trigger: 'Vodafone UK transmits NRTRDE file via secure FTP',
          actor: 'BSS',
          description: 'Ingest Near-Real-Time Roaming Data Exchange file within 4 minutes of event.',
          systemInvolved: 'MACH Clearinghouse / Syniverse NRTRDE Gateway',
          action: 'Decode roaming usage records.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-wholesale-interconnect-auditor'
        },
        {
          stepNumber: 2,
          name: 'High-Velocity Roaming Usage Audit',
          trigger: 'NRTRDE decoded',
          actor: 'BSS',
          description: 'Detect subscriber consuming > 5GB roaming data in 10 minutes in high-risk destination.',
          systemInvolved: 'Subex Roaming Fraud / Syniverse',
          action: 'Raise high-velocity roaming fraud alert.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'adk-ws-nrtrde-auditor'
        },
        {
          stepNumber: 3,
          name: 'Outbound Data Block Signal to Foreign HSS',
          trigger: 'Fraud alert raised',
          actor: 'Network',
          description: 'Send MAP Cancel Location command to foreign HSS to block further roaming access.',
          systemInvolved: 'Ericsson HSS / Syniverse Gateway',
          action: 'Block fraudulent roaming session.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-nrtrde-auditor', 'nocode-wholesale-interconnect-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 35,
        opexSavingsUSD: 400000,
        churnReductionPercent: 4,
        csatUpliftPoints: 6,
        mttrReduction: '-35%',
        opexSavings: '$400,000',
        churnReduction: '-4%',
        csatUplift: '+6 pts'
      },

      samplePayload: {
        sourceSystem: 'Syniverse NRTRDE & Ericsson HSS',
        format: 'json',
        content: JSON.stringify({
          nrtrde_file_id: "NRTRDE-VODAUK-9018",
          subscriber_imsi: "310410990182345",
          visited_network: "Vodafone UK (234-15)",
          data_volume_mb_10min: 5120,
          ingestion_delay_minutes: 3.2,
          fraud_verdict: "HIGH_VELOCITY_ROAMING_FRAUD",
          status: "ROAMING_SESSION_TERMINATED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-02',
      csvDataset: getJourneyCsvDataset('j-ws-02'),
      directorateId: 'wholesale',
      subOrganization: 'MVNO Hosting, CAMARA API & Wholesale Partner Delivery',
      title: 'MVNO Wholesale Network Capacity Allocation',
      name: 'MVNO Wholesale Network Capacity Allocation',
      code: 'WS-J02',
      description: 'Allocates virtual MVNO core network slice (20Gbps bandwidth) with multi-tenant billing isolation for mobile virtual network operator client.',
      objective: 'Provision new MVNO partner on core network in under 4 hours.',
      etomL2: 'Wholesale Order Management',
      etomL3: 'MVNO Core Network Slicing',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (MVNO Slicing Engine)',
      keyTaskAlignment: 'Subsea Dark Fiber Capacity Lease Contract Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'MVNO Wholesale Order Ingest',
          trigger: 'MVNO client "Mint Mobile" orders 20Gbps Core Capacity Expansion',
          actor: 'BSS',
          description: 'Receive wholesale capacity order payload.',
          systemInvolved: 'Amdocs Wholesale BSS / Salesforce CPQ',
          action: 'Validate MVNO credit line and SLA contract.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-wholesale-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Dedicated UPF & PGW Multi-Tenant Slice Provisioning',
          trigger: 'Order validated',
          actor: 'Network',
          description: 'Spin up dedicated containerized UPF instance for MVNO APN traffic isolation.',
          systemInvolved: 'Ericsson 5G Core / Nokia MVNO Gateway',
          action: 'Provision dedicated MVNO core UPF.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-ws-mvno-provisioner'
        },
        {
          stepNumber: 3,
          name: 'Wholesale CDR Mediation Metering Activation',
          trigger: 'UPF live',
          actor: 'BSS',
          description: 'Configure real-time wholesale CDR rating stream at $0.002 per MB for MVNO billing account.',
          systemInvolved: 'DigitalRoute MediationZone / Amdocs Billing',
          action: 'Initiate wholesale rating stream.',
          tmfApi: 'TMF635 Usage Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-mvno-provisioner', 'nocode-wholesale-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 38.3,
        opexSavingsUSD: 490000,
        churnReductionPercent: 3.7,
        csatUpliftPoints: 6.7,
        mttrReduction: '-38.3%',
        opexSavings: '$490,000',
        churnReduction: '-3.7%',
        csatUplift: '+6.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Wholesale BSS & Ericsson UPF',
        format: 'json',
        content: JSON.stringify({
          mvno_partner: "Mint Mobile",
          allocated_capacity_gbps: 20,
          dedicated_upf_instance: "UPF-MVNO-MINT-01",
          apn: "internet.mintmobile.com",
          wholesale_rate_per_mb_usd: 0.002,
          status: "MVNO_CORE_SLICED_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-03',
      csvDataset: getJourneyCsvDataset('j-ws-03'),
      directorateId: 'wholesale',
      subOrganization: 'Carrier Voice, A2P SMS Trading & Interconnect Routing',
      title: 'Interconnect Voice Trunk Routing & Least Cost Routing (LCR)',
      name: 'Interconnect Voice Trunk Routing & Least Cost Routing (LCR)',
      code: 'WS-J03',
      description: 'Dynamically routes international voice calls across 40 carrier interconnect partners using AI Least Cost Routing (LCR) algorithms.',
      objective: 'Maximize wholesale voice termination margins while guaranteeing QCI 1 voice quality.',
      etomL2: 'Intercarrier Management',
      etomL3: 'Least Cost Routing (LCR) Optimization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Voice Softswitch LCR)',
      keyTaskAlignment: 'International Roaming TAP3 / NRTRDE Fraud & Clearing Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Outbound International Voice Call Setup',
          trigger: 'Call initiated to Brazil (+55 11 9901-8234)',
          actor: 'Network',
          description: 'Intercept SIP INVITE at Wholesale Softswitch.',
          systemInvolved: 'Ribbon SBC 7000 / Oracle Communications LCR',
          tmfApi: 'TMF638 Service Inventory',
          action: 'Query LCR tariff matrix for destination +55.',
          agentInvolved: 'nocode-wholesale-interconnect-auditor'
        },
        {
          stepNumber: 2,
          name: 'Dynamic LCR Matrix Computation',
          trigger: 'Tariff matrix queried',
          actor: 'BSS',
          description: 'Compare rates ($0.012/min vs $0.018/min) and SLA ASR (Answer Seizure Ratio) across Telefonica, BSO, and Tata.',
          systemInvolved: 'Gemini Voice LCR Optimization Agent',
          action: 'Select optimal primary carrier route (Telefonica Brazil).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-ws-lcr-optimizer'
        },
        {
          stepNumber: 3,
          name: 'SIP Trunk Routing Execution',
          trigger: 'Primary route selected',
          actor: 'Network',
          description: 'Route SIP INVITE via Telefonica Brazil wholesale trunk.',
          systemInvolved: 'Ribbon SBC',
          action: 'Establish voice connection in 180ms.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-lcr-optimizer', 'nocode-wholesale-interconnect-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 41.7,
        opexSavingsUSD: 580000,
        churnReductionPercent: 3.4,
        csatUpliftPoints: 7.3,
        mttrReduction: '-41.7%',
        opexSavings: '$580,000',
        churnReduction: '-3.4%',
        csatUplift: '+7.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Oracle LCR & Ribbon SBC',
        format: 'json',
        content: JSON.stringify({
          destination_country: "Brazil (+55)",
          selected_carrier: "Telefonica Brazil Wholesale",
          rate_per_min_usd: 0.012,
          carrier_asr_pct: 94.5,
          margin_pct: 35.0,
          status: "SIP_TRUNK_ROUTED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-04',
      csvDataset: getJourneyCsvDataset('j-ws-04'),
      directorateId: 'wholesale',
      subOrganization: 'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
      title: 'Subsea Cable Bandwidth Leasing Contract Provisioning',
      name: 'Subsea Cable Bandwidth Leasing Contract Provisioning',
      code: 'WS-J04',
      description: 'Provisions 100G optical wave lease contract on TAT-14 transatlantic subsea cable for global financial exchange client.',
      objective: 'Provision subsea optical wavelength contracts in under 24 hours.',
      etomL2: 'Wholesale Order Management',
      etomL3: 'Subsea Optical Wavelength Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Subsea Transport)',
      keyTaskAlignment: 'Subsea Dark Fiber Capacity Lease Contract Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Subsea Lease Contract Signature',
          trigger: 'London Stock Exchange signs 100G Transatlantic Subsea lease',
          actor: 'BSS',
          description: 'Receive contract parameters ($45,000/mo MRC, London-to-New York route).',
          systemInvolved: 'Salesforce B2B / Amdocs Wholesale Catalog',
          action: 'Trigger subsea provisioning order.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-wholesale-capacity-notifier'
        },
        {
          stepNumber: 2,
          name: 'SLTE Transponder Optical Wave Channel Activation',
          trigger: 'Order triggered',
          actor: 'Network',
          description: 'Reconfigure Submarine Line Terminal Equipment (SLTE) in Bude (UK) and Halifax (Canada) landing stations.',
          systemInvolved: 'SubCom SLTE / Ciena Waveserver 5',
          action: 'Activate 100G optical wavelength.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-ws-subsea-lease-agent'
        },
        {
          stepNumber: 3,
          name: 'Latency Verification & Financial Billing Start',
          trigger: 'Wave activated',
          actor: 'BSS',
          description: 'Measure 64.2ms round-trip latency and start monthly billing recurring charge.',
          systemInvolved: 'Ciena MCP / SAP S/4HANA Finance',
          action: 'Commit subsea lease billing activation.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-subsea-lease-agent', 'nocode-wholesale-capacity-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 45,
        opexSavingsUSD: 665000,
        churnReductionPercent: 3.2,
        csatUpliftPoints: 8,
        mttrReduction: '-45%',
        opexSavings: '$665,000',
        churnReduction: '-3.2%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'Ciena Waveserver 5 & SubCom SLTE',
        format: 'json',
        content: JSON.stringify({
          contract_id: "SUBSEA-TAT14-100G-01",
          client_name: "London Stock Exchange Group",
          route: "Bude UK -> Halifax NS -> NYC",
          capacity: "100G Optical Wave",
          measured_rt_latency_ms: 64.2,
          mrc_usd: 45000.00,
          status: "WAVELENGTH_ACTIVE_BILLED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-05',
      csvDataset: getJourneyCsvDataset('j-ws-05'),
      directorateId: 'wholesale',
      subOrganization: 'Carrier Voice, A2P SMS Trading & Interconnect Routing',
      title: 'Wholesale SMS Application-to-Person (A2P) Gate Rating',
      name: 'Wholesale SMS Application-to-Person (A2P) Gate Rating',
      code: 'WS-J05',
      description: 'Rates and screens 50 million daily A2P SMS banking OTP notifications for enterprise clients like Uber and Chase Bank.',
      objective: 'Process wholesale A2P SMS traffic with sub-10ms rating latency.',
      etomL2: 'Wholesale Order Management',
      etomL3: 'A2P SMS Wholesale Rating',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Wholesale Messaging)',
      keyTaskAlignment: 'International Roaming TAP3 / NRTRDE Fraud & Clearing Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'A2P SMS Bulk Batch Receipt',
          trigger: 'Sinch SMS Aggregator submits 1,000,000 banking OTP SMS messages',
          actor: 'BSS',
          description: 'Ingest SMPP protocol message stream at Wholesale SMS Gateway.',
          systemInvolved: 'Sinch SMPP Gateway / Amdocs Wholesale Rating',
          action: 'Parse destination mobile networks.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-wholesale-interconnect-auditor'
        },
        {
          stepNumber: 2,
          name: 'Spam Filter & Sender ID Attestation Audit',
          trigger: 'SMPP messages parsed',
          actor: 'BSS',
          description: 'Verify Sender ID ("CHASE-BANK") against registered financial brand registry to block spam impersonation.',
          systemInvolved: 'MEF Mobile Ecosystem Forum Registry / Gemini SMS Guard',
          action: 'Approve legitimate A2P messages.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-ws-a2p-rating-agent'
        },
        {
          stepNumber: 3,
          name: 'Wholesale Rating & SMSC Delivery Dispatch',
          trigger: 'Sender ID approved',
          actor: 'Network',
          description: 'Apply $0.008 wholesale rate per SMS and forward messages to Short Message Service Center (SMSC).',
          systemInvolved: 'Nokia SMSC / Amdocs Billing',
          action: 'Deliver 1,000,000 OTP messages.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-a2p-rating-agent', 'nocode-wholesale-interconnect-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.3,
        opexSavingsUSD: 755000,
        churnReductionPercent: 2.9,
        csatUpliftPoints: 8.7,
        mttrReduction: '-48.3%',
        opexSavings: '$755,000',
        churnReduction: '-2.9%',
        csatUplift: '+8.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Sinch SMPP & Nokia SMSC',
        format: 'json',
        content: JSON.stringify({
          aggregator_name: "Sinch Global Messaging",
          messages_processed_batch: 1000000,
          sender_id_verified: "CHASE-BANK",
          spam_dropped_count: 142,
          wholesale_rate_per_sms_usd: 0.008,
          total_batch_revenue_usd: 8000.00,
          status: "DELIVERED_AND_BILLED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-06',
      csvDataset: getJourneyCsvDataset('j-ws-06'),
      directorateId: 'wholesale',
      subOrganization: 'Carrier Voice, A2P SMS Trading & Interconnect Routing',
      title: 'Carrier Dispute Reconciliation for Fraudulent Voice Traffic',
      name: 'Carrier Dispute Reconciliation for Fraudulent Voice Traffic',
      code: 'WS-J06',
      description: 'Reconciles $120,000 voice interconnect dispute claim with Orange France for artificial inflation of traffic (IAT) to premium rate numbers.',
      objective: 'Settle carrier interconnect fraud disputes fairly with 100% CDR audit evidence.',
      etomL2: 'Financial Management',
      etomL3: 'Intercarrier Dispute Resolution',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Carrier Dispute)',
      keyTaskAlignment: 'International Roaming TAP3 / NRTRDE Fraud & Clearing Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Dispute Claim Receipt',
          trigger: 'Orange France files $120,000 dispute for suspected IAT traffic to Latvia',
          actor: 'BSS',
          description: 'Receive dispute claim detailing 8,000 suspect call records.',
          systemInvolved: 'Wholesale Dispute Portal / Amdocs Wholesale Billing',
          action: 'Retrieve call trace logs.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-wholesale-interconnect-auditor'
        },
        {
          stepNumber: 2,
          name: 'CDR Call Trace Forensic Audit',
          trigger: 'Logs retrieved',
          actor: 'BSS',
          description: 'Analyze call duration histograms and B-number destination patterns.',
          systemInvolved: 'Gemini Interconnect Audit Agent',
          action: 'Confirm 6,200 calls were illegal Wangiri / IAT robocalls.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-ws-dispute-auditor'
        },
        {
          stepNumber: 3,
          name: 'Revised Wholesale Credit Settlement',
          trigger: 'Audit confirmed',
          actor: 'BSS',
          description: 'Issue $92,000 net credit adjustment to Orange France settlement ledger.',
          systemInvolved: 'SAP S/4HANA Finance / Amdocs Billing',
          action: 'Close carrier dispute ticket.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-dispute-auditor', 'nocode-wholesale-interconnect-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 845000,
        churnReductionPercent: 2.6,
        csatUpliftPoints: 9.3,
        mttrReduction: '-51.7%',
        opexSavings: '$845,000',
        churnReduction: '-2.6%',
        csatUplift: '+9.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Wholesale Dispute Portal & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          dispute_id: "DSP-CARRIER-ORANGE-99",
          disputing_carrier: "Orange France",
          suspect_destination: "Latvia Premium (+371)",
          disputed_amount_usd: 120000.00,
          confirmed_iat_fraud_amount_usd: 92000.00,
          revised_settlement_usd: 28000.00,
          status: "DISPUTE_RECONCILED_CREDIT_ISSUED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-07',
      csvDataset: getJourneyCsvDataset('j-ws-07'),
      directorateId: 'wholesale',
      subOrganization: 'MVNO Hosting, CAMARA API & Wholesale Partner Delivery',
      title: 'GSMA CAMARA API Wholesale Quality-on-Demand (QoD) Slicing',
      name: 'GSMA CAMARA API Wholesale Quality-on-Demand (QoD) Slicing',
      code: 'WS-J07',
      description: 'Exposes GSMA CAMARA QoD OpenAPI to third-party developers, allowing mobile gaming app to request 1-hour low-latency network slice on-demand.',
      objective: 'Monetize 5G network slicing via standardized GSMA CAMARA developer APIs.',
      etomL2: 'Wholesale Order Management',
      etomL3: 'GSMA CAMARA QoD API Monetization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (CAMARA OpenAPIs)',
      keyTaskAlignment: 'GSMA CAMARA Wholesale Quality-on-Demand (QoD) Slicing API',
      steps: [
        {
          stepNumber: 1,
          name: 'CAMARA QoD API Session Creation',
          trigger: 'Mobile Gaming App issues POST to `/camara/qod/v0/sessions`',
          actor: 'BSS',
          description: 'Receive API request for 1-hour low-latency session (QoS: E2E_LOW_LATENCY).',
          systemInvolved: 'Google Cloud Apigee / Telco CAMARA Gateway',
          action: 'Authenticate OAuth client developer token.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-wholesale-capacity-notifier'
        },
        {
          stepNumber: 2,
          name: '5G Core PCF Dynamic Policy Push',
          trigger: 'API call authenticated',
          actor: 'Network',
          description: 'Instruct Policy Control Function (PCF) to boost subscriber bearer QCI level to 3.',
          systemInvolved: 'Nokia PCF / Ericsson 5G Core',
          action: 'Enforce low-latency network slice.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-ws-camara-qod-agent'
        },
        {
          stepNumber: 3,
          name: 'Developer API Session Monetization Billing',
          trigger: 'QoD session established',
          actor: 'BSS',
          description: 'Charge $0.15 per session to gaming developer BSS account balance.',
          systemInvolved: 'Google Cloud Apigee Monetization / Amdocs Billing',
          action: 'Commit CAMARA API revenue event.',
          tmfApi: 'TMF635 Usage Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-camara-qod-agent', 'nocode-wholesale-capacity-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 55,
        opexSavingsUSD: 935000,
        churnReductionPercent: 2.3,
        csatUpliftPoints: 10,
        mttrReduction: '-55%',
        opexSavings: '$935,000',
        churnReduction: '-2.3%',
        csatUplift: '+10 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Apigee & Nokia PCF',
        format: 'json',
        content: JSON.stringify({
          developer_app: "EA_SPORTS_MOBILE_GAMING",
          camara_api: "Quality-on-Demand (QoD) v0.9",
          qos_profile: "E2E_LOW_LATENCY_QCI_3",
          session_duration_sec: 3600,
          api_call_charge_usd: 0.15,
          status: "QOD_SESSION_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-08',
      csvDataset: getJourneyCsvDataset('j-ws-08'),
      directorateId: 'wholesale',
      subOrganization: 'International Roaming Settlement & Steering (SoR)',
      title: 'National Roaming Partner Coverage Failover',
      name: 'National Roaming Partner Coverage Failover',
      code: 'WS-J08',
      description: 'Activates national roaming agreement with T-Mobile in rural Alaska regions where Telco lacks owned cell tower coverage.',
      objective: 'Provide 100% nationwide coverage footprint via national roaming partnerships.',
      etomL2: 'Intercarrier Management',
      etomL3: 'National Roaming Execution',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (National Roaming)',
      keyTaskAlignment: 'International Roaming TAP3 / NRTRDE Fraud & Clearing Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Out-of-Footprint Location Update',
          trigger: 'Subscriber enters rural Alaska dead-zone',
          actor: 'Network',
          description: 'Detect loss of home network signal and receive attach request from T-Mobile Alaska switch.',
          systemInvolved: 'Ericsson HSS / T-Mobile Core',
          action: 'Check National Roaming Agreement rules.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-wholesale-capacity-notifier'
        },
        {
          stepNumber: 2,
          name: 'National Roaming HSS Authorization',
          trigger: 'Attach request received',
          actor: 'Network',
          description: 'Authorize national roaming session and set data throttle limit at 5GB/month.',
          systemInvolved: 'Ericsson HSS / Nokia PCF',
          action: 'Approve attach request.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-ws-national-roam-agent'
        },
        {
          stepNumber: 3,
          name: 'Inter-Carrier Interconnect Usage Metering',
          trigger: 'Data consumed on partner network',
          actor: 'BSS',
          description: 'Meter usage at $0.005 per MB for month-end T-Mobile settlement ledger.',
          systemInvolved: 'Amdocs Wholesale Billing',
          action: 'Record national roaming usage.',
          tmfApi: 'TMF635 Usage Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-national-roam-agent', 'nocode-wholesale-capacity-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 58.3,
        opexSavingsUSD: 1020000,
        churnReductionPercent: 2.1,
        csatUpliftPoints: 10.7,
        mttrReduction: '-58.3%',
        opexSavings: '$1,020,000',
        churnReduction: '-2.1%',
        csatUplift: '+10.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Ericsson HSS & T-Mobile Core',
        format: 'json',
        content: JSON.stringify({
          subscriber_msisdn: "+19075551212",
          partner_network: "T-Mobile USA (310-260)",
          location: "Rural_Alaska_Zone_4",
          national_roaming_rate_per_mb_usd: 0.005,
          session_status: "ROAMING_AUTHORIZED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-09',
      csvDataset: getJourneyCsvDataset('j-ws-09'),
      directorateId: 'wholesale',
      subOrganization: 'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
      title: 'Co-Location Rack Space Lease & Power Billing',
      name: 'Co-Location Rack Space Lease & Power Billing',
      code: 'WS-J09',
      description: 'Meters electricity power consumption (kWh) for 50 tenant server racks leased to enterprise clients inside Telco Central Offices.',
      objective: 'Automate co-location facility lease billing with accurate power usage metering.',
      etomL2: 'Financial Management',
      etomL3: 'Co-Location Power & Space Billing',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Co-Location Facility)',
      keyTaskAlignment: 'Subsea Dark Fiber Capacity Lease Contract Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Smart PDU Meter Telemetry Ingest',
          trigger: 'Monthly co-location billing cycle executes',
          actor: 'BSS',
          description: 'Read smart PDU (Power Distribution Unit) kWh counters for Rack #402 leased to Financial Client.',
          systemInvolved: 'Raritan Smart PDU / Schneider EcoStruxure',
          action: 'Parse monthly power consumption (4,200 kWh).',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-wholesale-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Space Lease & Power Tariff Calculation',
          trigger: 'Power metric parsed',
          actor: 'BSS',
          description: 'Combine base rack space lease ($1,500/rack) + metered electricity ($0.15/kWh).',
          systemInvolved: 'Amdocs Wholesale Billing / SAP S/4HANA',
          action: 'Calculate total monthly invoice ($2,130.00).',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-ws-colocation-accountant'
        },
        {
          stepNumber: 3,
          name: 'Co-Location Invoice Render & SAP Post',
          trigger: 'Invoice calculated',
          actor: 'BSS',
          description: 'Deliver invoice PDF to tenant portal and post receivable balance to SAP.',
          systemInvolved: 'SAP S/4HANA Finance / Customer Portal',
          action: 'Post co-location billing invoice.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-colocation-accountant', 'nocode-wholesale-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 61.7,
        opexSavingsUSD: 1110000,
        churnReductionPercent: 1.8,
        csatUpliftPoints: 11.3,
        mttrReduction: '-61.7%',
        opexSavings: '$1,110,000',
        churnReduction: '-1.8%',
        csatUplift: '+11.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Raritan Smart PDU & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          tenant_name: "Chicago Trading Firm LLC",
          rack_id: "RACK-CHI-CO01-402",
          base_space_lease_usd: 1500.00,
          metered_power_kwh: 4200,
          power_rate_per_kwh_usd: 0.15,
          total_invoice_usd: 2130.00,
          status: "INVOICE_GENERATED_POSTED"
        }, null, 2)
      }
    },
    {
      id: 'j-ws-10',
      csvDataset: getJourneyCsvDataset('j-ws-10'),
      directorateId: 'wholesale',
      subOrganization: 'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
      title: 'Cross-Carrier Fiber Dark Fiber Lease SLA Audit',
      name: 'Cross-Carrier Fiber Dark Fiber Lease SLA Audit',
      code: 'WS-J10',
      description: 'Audits physical dark fiber lease availability across 5,000 km of leased metro fiber rings to claim SLA outage credits from Zayo.',
      objective: 'Recover 100% of vendor SLA penalty credits on leased dark fiber circuits.',
      etomL2: 'Service Level Agreement Management',
      etomL3: 'Leased Dark Fiber SLA Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Wholesale SLA)',
      keyTaskAlignment: 'Subsea Dark Fiber Capacity Lease Contract Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Leased Dark Fiber Loss-of-Signal Ingest',
          trigger: 'Optical probe detects 45-minute outage on Zayo leased fiber link',
          actor: 'Network',
          description: 'Capture fiber outage timestamp and circuit ID #ZAYO-DARK-9901.',
          systemInvolved: 'Ciena MCP / ServiceNow Telecom',
          action: 'Raise SLA breach claim event.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-wholesale-capacity-notifier'
        },
        {
          stepNumber: 2,
          name: 'SLA Contract Penalty Calculation',
          trigger: 'Claim event raised',
          actor: 'BSS',
          description: 'Verify 45-minute outage breaches 99.99% SLA uptime contract.',
          systemInvolved: 'Gemini Wholesale SLA Audit Agent',
          action: 'Calculate 10% monthly lease credit penalty ($3,800 value).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-ws-darkfiber-sla-agent'
        },
        {
          stepNumber: 3,
          name: 'Vendor Dispute Ticket & Credit Submission',
          trigger: 'Penalty calculated',
          actor: 'BSS',
          description: 'Submit formal SLA credit claim ticket to Zayo Wholesale Portal.',
          systemInvolved: 'Zayo Carrier Portal / SAP S/4HANA',
          action: 'Post pending AP credit voucher.',
          tmfApi: 'TMF621 Trouble Ticket'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-ws-darkfiber-sla-agent', 'nocode-wholesale-capacity-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 65,
        opexSavingsUSD: 1200000,
        churnReductionPercent: 1.5,
        csatUpliftPoints: 12,
        mttrReduction: '-65%',
        opexSavings: '$1,200,000',
        churnReduction: '-1.5%',
        csatUplift: '+12 pts'
      },

      samplePayload: {
        sourceSystem: 'Ciena MCP & Zayo Carrier Portal',
        format: 'json',
        content: JSON.stringify({
          vendor_name: "Zayo Group LLC",
          circuit_id: "ZAYO-DARK-FIBER-9901",
          outage_duration_minutes: 45,
          contracted_uptime_pct: 99.99,
          penalty_credit_requested_usd: 3800.00,
          status: "SLA_CREDIT_CLAIM_SUBMITTED"
        }, null, 2)
      }
    },
    {
      id: 'j-wholesale-11',
      csvDataset: getJourneyCsvDataset('j-wholesale-11'),
      directorateId: 'wholesale',
      subOrganization: 'Carrier Voice, A2P SMS Trading & Interconnect Routing',
      title: 'International Voice Carrier Route Least-Cost Routing (LCR) Journey',
      name: 'International Voice Carrier Route Least-Cost Routing (LCR) Journey',
      code: 'WS-J11',
      description: 'Updates session border controller (SBC) routing tables in real time based on carrier voice rates.',
      objective: 'Maximize profit margins on international wholesale voice traffic.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Voice Least-Cost Routing',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Wholesale Voice)',
      keyTaskAlignment: 'International Voice & Messaging Trading',
      steps: [
        {
                stepNumber: 1,
                name: "International Voice Carrier Route Least-Cost Routing (LCR) Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for International Voice Carrier Route Least-Cost Routing (LCR) Journey.",
                systemInvolved: "Digitalk Carrier Cloud / Cataleya SBC",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Voice Least-Cost Routing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Wholesale Voice) components.",
                systemInvolved: "Digitalk Carrier Cloud / Cataleya SBC",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Digitalk Carrier Cloud / Cataleya SBC',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-11","process_code":"WS-J11","process_name":"International Voice Carrier Route Least-Cost Routing (LCR) Journey","domain":"Fulfillment","etom_l2":"Resource Performance Management","etom_l3":"Voice Least-Cost Routing","oda_component":"ODA Production (Wholesale Voice)","target_system":"Digitalk Carrier Cloud / Cataleya SBC","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-12',
      csvDataset: getJourneyCsvDataset('j-wholesale-12'),
      directorateId: 'wholesale',
      subOrganization: 'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
      title: 'Subsea Cable Capacity Lease & Bandwidth Allocation Journey',
      name: 'Subsea Cable Capacity Lease & Bandwidth Allocation Journey',
      code: 'WS-J12',
      description: 'Allocates 400Gbps optical spectrum blocks across transatlantic subsea cable systems.',
      objective: 'Monetize subsea fiber assets through flexible bandwidth leases.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Subsea Optical Spectrum Lease',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Subsea Core)',
      keyTaskAlignment: 'Subsea Cable & Cross-Border Bandwidth',
      steps: [
        {
                stepNumber: 1,
                name: "Subsea Cable Capacity Lease & Bandwidth Allocation Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Subsea Cable Capacity Lease & Bandwidth Allocation Journey.",
                systemInvolved: "Ciena Subsea Assistant / SubCom",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Subsea Optical Spectrum Lease policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Subsea Core) components.",
                systemInvolved: "Ciena Subsea Assistant / SubCom",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Ciena Subsea Assistant / SubCom',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-12","process_code":"WS-J12","process_name":"Subsea Cable Capacity Lease & Bandwidth Allocation Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Subsea Optical Spectrum Lease","oda_component":"ODA Production (Subsea Core)","target_system":"Ciena Subsea Assistant / SubCom","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-13',
      csvDataset: getJourneyCsvDataset('j-wholesale-13'),
      directorateId: 'wholesale',
      subOrganization: 'International Roaming Settlement & Steering (SoR)',
      title: 'Roaming Data TAP/NRTRDE File Exchange & Settlement Journey',
      name: 'Roaming Data TAP/NRTRDE File Exchange & Settlement Journey',
      code: 'WS-J13',
      description: 'Processes near-real-time roaming data exchange (NRTRDE) files with partner carriers.',
      objective: 'Detect high-volume roaming fraud within 4 hours.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'NRTRDE Roaming Settlement',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Roaming)',
      keyTaskAlignment: 'MVNO Hosting & National Roaming',
      steps: [
        {
                stepNumber: 1,
                name: "Roaming Data TAP/NRTRDE File Exchange & Settlement Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Roaming Data TAP/NRTRDE File Exchange & Settlement Journey.",
                systemInvolved: "Tomia Clearinghouse / Syniverse",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies NRTRDE Roaming Settlement policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Roaming) components.",
                systemInvolved: "Tomia Clearinghouse / Syniverse",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Tomia Clearinghouse / Syniverse',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-13","process_code":"WS-J13","process_name":"Roaming Data TAP/NRTRDE File Exchange & Settlement Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"NRTRDE Roaming Settlement","oda_component":"ODA Core Commerce (Roaming)","target_system":"Tomia Clearinghouse / Syniverse","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-14',
      csvDataset: getJourneyCsvDataset('j-wholesale-14'),
      directorateId: 'wholesale',
      subOrganization: 'MVNO Hosting, CAMARA API & Wholesale Partner Delivery',
      title: 'MVNO Wholesale Network Slicing & Usage Monitoring Journey',
      name: 'MVNO Wholesale Network Slicing & Usage Monitoring Journey',
      code: 'WS-J14',
      description: 'Monitors MVNO partner bandwidth consumption against agreed megabyte caps and throttles excess.',
      objective: 'Guarantee fair network usage for hosted MVNO brands.',
      etomL2: 'Resource Performance Management',
      etomL3: 'MVNO Slice Monitoring',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Core Commerce (MVNO Portal)',
      keyTaskAlignment: 'MVNO Hosting & National Roaming',
      steps: [
        {
                stepNumber: 1,
                name: "MVNO Wholesale Network Slicing & Usage Monitoring Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for MVNO Wholesale Network Slicing & Usage Monitoring Journey.",
                systemInvolved: "Amdocs MVNO Enablement / Cisco HSS",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies MVNO Slice Monitoring policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (MVNO Portal) components.",
                systemInvolved: "Amdocs MVNO Enablement / Cisco HSS",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Amdocs MVNO Enablement / Cisco HSS',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-14","process_code":"WS-J14","process_name":"MVNO Wholesale Network Slicing & Usage Monitoring Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"MVNO Slice Monitoring","oda_component":"ODA Core Commerce (MVNO Portal)","target_system":"Amdocs MVNO Enablement / Cisco HSS","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-15',
      csvDataset: getJourneyCsvDataset('j-wholesale-15'),
      directorateId: 'wholesale',
      subOrganization: 'Carrier Voice, A2P SMS Trading & Interconnect Routing',
      title: 'Carrier Interconnect Trunk Capacity Expansion Journey',
      name: 'Carrier Interconnect Trunk Capacity Expansion Journey',
      code: 'WS-J15',
      description: 'Adds 100G Ethernet interconnect interfaces between tier-1 carrier networks during traffic surges.',
      objective: 'Prevent cross-network packet drops during peak global internet events.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Interconnect Trunk Expansion',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (IPX)',
      keyTaskAlignment: 'Subsea Cable & Cross-Border Bandwidth',
      steps: [
        {
                stepNumber: 1,
                name: "Carrier Interconnect Trunk Capacity Expansion Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Carrier Interconnect Trunk Capacity Expansion Journey.",
                systemInvolved: "Juniper PTX / Telstra Wholesale Portal",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Interconnect Trunk Expansion policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (IPX) components.",
                systemInvolved: "Juniper PTX / Telstra Wholesale Portal",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Juniper PTX / Telstra Wholesale Portal',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-15","process_code":"WS-J15","process_name":"Carrier Interconnect Trunk Capacity Expansion Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Interconnect Trunk Expansion","oda_component":"ODA Production (IPX)","target_system":"Juniper PTX / Telstra Wholesale Portal","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-16',
      csvDataset: getJourneyCsvDataset('j-wholesale-16'),
      directorateId: 'wholesale',
      subOrganization: 'Carrier Voice, A2P SMS Trading & Interconnect Routing',
      title: 'Wholesale Fraudulent Traffic (IRSF) Blocking & SLA Protection Journey',
      name: 'Wholesale Fraudulent Traffic (IRSF) Blocking & SLA Protection Journey',
      code: 'WS-J16',
      description: 'Detects International Revenue Share Fraud (IRSF) patterns and auto-blocks compromised destination ranges.',
      objective: 'Shield wholesale carrier partners from unrecoverable fraud bills.',
      etomL2: 'Security Management',
      etomL3: 'IRSF Wholesale Fraud Blocking',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Security (IRSF)',
      keyTaskAlignment: 'International Voice & Messaging Trading',
      steps: [
        {
                stepNumber: 1,
                name: "Wholesale Fraudulent Traffic (IRSF) Blocking & SLA Protection Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Wholesale Fraudulent Traffic (IRSF) Blocking & SLA Protection Journey.",
                systemInvolved: "Araxxe International Fraud Shield",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies IRSF Wholesale Fraud Blocking policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Security (IRSF) components.",
                systemInvolved: "Araxxe International Fraud Shield",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Araxxe International Fraud Shield',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-16","process_code":"WS-J16","process_name":"Wholesale Fraudulent Traffic (IRSF) Blocking & SLA Protection Journey","domain":"Assurance","etom_l2":"Security Management","etom_l3":"IRSF Wholesale Fraud Blocking","oda_component":"ODA Security (IRSF)","target_system":"Araxxe International Fraud Shield","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-17',
      csvDataset: getJourneyCsvDataset('j-wholesale-17'),
      directorateId: 'wholesale',
      subOrganization: 'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
      title: 'Cross-Border IPX Peering Session Provisioning Journey',
      name: 'Cross-Border IPX Peering Session Provisioning Journey',
      code: 'WS-J17',
      description: 'Configures BGP peering sessions over IP Exchange (IPX) networks for LTE/5G roaming data.',
      objective: 'Ensure secure, low-latency roaming interconnectivity globally.',
      etomL2: 'Resource Provisioning',
      etomL3: 'IPX BGP Peering Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (IPX Core)',
      keyTaskAlignment: 'Subsea Cable & Cross-Border Bandwidth',
      steps: [
        {
                stepNumber: 1,
                name: "Cross-Border IPX Peering Session Provisioning Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Cross-Border IPX Peering Session Provisioning Journey.",
                systemInvolved: "BICS IPX Platform / iBasis",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies IPX BGP Peering Provisioning policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (IPX Core) components.",
                systemInvolved: "BICS IPX Platform / iBasis",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'BICS IPX Platform / iBasis',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-17","process_code":"WS-J17","process_name":"Cross-Border IPX Peering Session Provisioning Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"IPX BGP Peering Provisioning","oda_component":"ODA Production (IPX Core)","target_system":"BICS IPX Platform / iBasis","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-18',
      csvDataset: getJourneyCsvDataset('j-wholesale-18'),
      directorateId: 'wholesale',
      subOrganization: 'Subsea Cable, Dark Fiber & IPX Peering Infrastructure',
      title: 'Dark Fiber Indefeasible Right of Use (IRU) Contract Audit Journey',
      name: 'Dark Fiber Indefeasible Right of Use (IRU) Contract Audit Journey',
      code: 'WS-J18',
      description: 'Tracks 20-year dark fiber IRU lease agreements, maintenance fees, and expiration dates.',
      objective: 'Maintain strict compliance with long-term infrastructure lease contracts.',
      etomL2: 'Contract Management',
      etomL3: 'IRU Contract Audit',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Contracts)',
      keyTaskAlignment: 'Subsea Cable & Cross-Border Bandwidth',
      steps: [
        {
                stepNumber: 1,
                name: "Dark Fiber Indefeasible Right of Use (IRU) Contract Audit Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dark Fiber Indefeasible Right of Use (IRU) Contract Audit Journey.",
                systemInvolved: "Oracle Contract Lifecycle / SAP",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies IRU Contract Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Contracts) components.",
                systemInvolved: "Oracle Contract Lifecycle / SAP",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Oracle Contract Lifecycle / SAP',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-18","process_code":"WS-J18","process_name":"Dark Fiber Indefeasible Right of Use (IRU) Contract Audit Journey","domain":"Strategy & Commit","etom_l2":"Contract Management","etom_l3":"IRU Contract Audit","oda_component":"ODA Operations (Contracts)","target_system":"Oracle Contract Lifecycle / SAP","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-19',
      csvDataset: getJourneyCsvDataset('j-wholesale-19'),
      directorateId: 'wholesale',
      subOrganization: 'MVNO Hosting, CAMARA API & Wholesale Partner Delivery',
      title: 'Wholesale Customer Portal Billing & Invoice Reconciliation Journey',
      name: 'Wholesale Customer Portal Billing & Invoice Reconciliation Journey',
      code: 'WS-J19',
      description: 'Generates detailed monthly invoices for wholesale carrier clients with itemized usage breakdowns.',
      objective: 'Deliver transparent, zero-dispute wholesale billing statements.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Wholesale Customer Invoicing',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'MVNO Hosting & National Roaming',
      steps: [
        {
                stepNumber: 1,
                name: "Wholesale Customer Portal Billing & Invoice Reconciliation Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Wholesale Customer Portal Billing & Invoice Reconciliation Journey.",
                systemInvolved: "CSG Ascendon Wholesale Billing",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Wholesale Customer Invoicing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "CSG Ascendon Wholesale Billing",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'CSG Ascendon Wholesale Billing',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-19","process_code":"WS-J19","process_name":"Wholesale Customer Portal Billing & Invoice Reconciliation Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Wholesale Customer Invoicing","oda_component":"ODA Core Commerce","target_system":"CSG Ascendon Wholesale Billing","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-wholesale-20',
      csvDataset: getJourneyCsvDataset('j-wholesale-20'),
      directorateId: 'wholesale',
      subOrganization: 'International Roaming Settlement & Steering (SoR)',
      title: 'Emergency Roaming Steering of Roaming (SoR) Policy Update Journey',
      name: 'Emergency Roaming Steering of Roaming (SoR) Policy Update Journey',
      code: 'WS-J20',
      description: 'Updates OTAR (Over-the-Air Roaming) preferred network lists on SIM cards for traveling users.',
      objective: 'Steer roaming subscribers to lowest-cost partner networks dynamically.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Steering of Roaming Policy',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (SoR Gateway)',
      keyTaskAlignment: 'MVNO Hosting & National Roaming',
      steps: [
        {
                stepNumber: 1,
                name: "Emergency Roaming Steering of Roaming (SoR) Policy Update Event Ingestion",
                trigger: "Kafka Event Topic: wholesale.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Emergency Roaming Steering of Roaming (SoR) Policy Update Journey.",
                systemInvolved: "Mobileum Steering of Roaming",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-ws-lcr-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Steering of Roaming Policy policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-ws-nrtrde-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (SoR Gateway) components.",
                systemInvolved: "Mobileum Steering of Roaming",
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
      primaryAgents: ["adk-ws-lcr-optimizer","nocode-ws-nrtrde-auditor"],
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
        sourceSystem: 'Mobileum Steering of Roaming',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-wholesale-20","process_code":"WS-J20","process_name":"Emergency Roaming Steering of Roaming (SoR) Policy Update Journey","domain":"Fulfillment","etom_l2":"Resource Performance Management","etom_l3":"Steering of Roaming Policy","oda_component":"ODA Production (SoR Gateway)","target_system":"Mobileum Steering of Roaming","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-ws-lcr-optimizer',
      name: 'Voice Carrier LCR Optimizer',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Wholesale Voice Specialist',
      description: 'Google ADK agent updating SBC routing tables based on carrier rates.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Voice Carrier LCR Optimizer for WHOLESALE. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_wholesale_adk_ws_lcr_optimizer_action"],
      pythonCode: `from google.adk import Agent

def execute_wholesale_adk_ws_lcr_optimizer_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "wholesale"}

agent = Agent(name="Voice_Carrier_LCR_Optimizer", model="gemini-2.5-pro", tools=[execute_wholesale_adk_ws_lcr_optimizer_action])`,
      adkCodeTemplate: {
        filename: 'adk_ws_lcr_optimizer.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_wholesale_adk_ws_lcr_optimizer_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "wholesale"}

agent = Agent(name="Voice_Carrier_LCR_Optimizer", model="gemini-2.5-pro", tools=[execute_wholesale_adk_ws_lcr_optimizer_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","WHOLESALE Core API"]
    },
    {
      id: 'nocode-ws-nrtrde-auditor',
      name: 'NRTRDE Roaming Fraud Auditor',
      directorateId: 'wholesale',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Roaming Fraud Specialist',
      description: 'Gemini Enterprise prompt spec agent processing NRTRDE roaming exchange files.',
      promptTemplate: `You are the NRTRDE Roaming Fraud Auditor. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the NRTRDE Roaming Fraud Auditor. Enforce WHOLESALE operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: NRTRDE Roaming Fraud Auditor',
      odaMapping: 'ODA Component: ODA Intelligence (NRTRDE Roaming Fraud Auditor)'
    },

    {
      id: 'adk-ws-nrtrde-auditor',
      name: 'International Roaming NRTRDE Fraud Auditor',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Roaming Fraud',
      role: 'NRTRDE Lead Agent',
      description: 'Google ADK Python agent decoding near-real-time NRTRDE roaming files within 4 minutes to detect high-velocity roaming fraud.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead NRTRDE Roaming Fraud Auditor. Decode roaming files and issue sub-4-minute session block commands.`,
      tools: ['decode_nrtrde_file', 'detect_roaming_velocity_fraud', 'send_map_cancel_location'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def send_map_cancel_location(imsi: str, visited_mcc_mnc: str) -> dict:
    return {"imsi": imsi, "visited_network": visited_mcc_mnc, "status": "ROAMING_BLOCKED"}

nrtrde_agent = Agent(
    name="NRTRDE_Auditor",
    model="gemini-2.5-pro",
    instruction="Audit NRTRDE roaming streams and block high-velocity fraud.",
    tools=[send_map_cancel_location]
)

runner = Runner(agent=nrtrde_agent)`,
      adkCodeTemplate: {
        filename: 'ws_nrtrde_auditor.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef send_map_cancel_location(imsi: str, visited_mcc_mnc: str) -> dict:\n    return {"imsi": imsi, "status": "BLOCKED"}\n\nagent = Agent(name="NRTRDE_Auditor", model="gemini-2.5-pro", tools=[send_map_cancel_location])`
      },
      capabilities: ['NRTRDE File Decoding', 'High-Velocity Fraud Analytics', 'MAP Cancel Location Trigger'],
      dataSources: ['MACH Clearinghouse', 'Syniverse Gateway', 'Ericsson HSS']
    },
    {
      id: 'adk-ws-mvno-provisioner',
      name: 'MVNO Wholesale Core Slice Provisioner',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'High',
      category: 'MVNO Operations',
      role: 'MVNO Provisioner Agent',
      description: 'Google ADK agent spinning up containerized UPFs and configuring multi-tenant billing isolation for MVNO clients.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Spin up containerized UPF instances and configure multi-tenant wholesale mediation streams for MVNO clients.`,
      tools: ['deploy_mvno_upf_container', 'configure_mvno_apn', 'initiate_wholesale_rating_stream'],
      pythonCode: `from google.adk import Agent

def deploy_mvno_upf_container(mvno_name: str, capacity_gbps: int) -> dict:
    return {"mvno": mvno_name, "allocated_gbps": capacity_gbps, "status": "UPF_DEPLOYED"}

agent = Agent(name="MVNO_Provisioner", model="gemini-2.5-pro", tools=[deploy_mvno_upf_container])`,
      capabilities: ['Containerized UPF Deployment', 'MVNO APN Binding', 'Wholesale Rating Synchronization'],
      dataSources: ['Amdocs Wholesale BSS', 'Ericsson 5G Core', 'DigitalRoute']
    },
    {
      id: 'adk-ws-voice-interconnect-lcr',
      name: 'Voice Interconnect Least Cost Routing (LCR) Agent',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'High',
      category: 'Voice Interconnect',
      role: 'LCR Optimizer Agent',
      description: 'Google ADK agent dynamically routing international SIP calls across 40 wholesale carrier partners using AI LCR algorithms.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Optimize international voice interconnect routing based on real-time rate tables and ASR quality scores.`,
      tools: ['query_lcr_rate_matrix', 'evaluate_carrier_asr_score', 'select_optimal_sip_trunk'],
      pythonCode: `from google.adk import Agent

def select_optimal_sip_trunk(destination_prefix: str) -> dict:
    return {"prefix": destination_prefix, "selected_carrier": "Telefonica Brazil", "rate_usd": 0.012, "status": "TRUNK_SELECTED"}

agent = Agent(name="LCR_Optimizer", model="gemini-2.5-pro", tools=[select_optimal_sip_trunk])`,
      capabilities: ['LCR Rate Matrix Query', 'Carrier ASR Quality Evaluation', 'SIP Trunk Selection'],
      dataSources: ['Oracle LCR Engine', 'Ribbon SBC']
    },
    {
      id: 'adk-ws-subsea-lease-agent',
      name: 'Subsea Cable Optical Wave Lease Agent',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'High',
      category: 'Subsea Transport',
      role: 'Subsea Lease Specialist',
      description: 'Google ADK agent reconfiguring Submarine Line Terminal Equipment to provision 100G transatlantic optical wave leases.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Reconfigure SLTE transponders to activate 100G subsea optical wave leases.`,
      tools: ['activate_slte_optical_wave', 'measure_subsea_latency', 'start_lease_recurring_billing'],
      pythonCode: `from google.adk import Agent

def activate_slte_optical_wave(circuit_id: str) -> dict:
    return {"circuit": circuit_id, "capacity": "100G", "status": "WAVELENGTH_ACTIVE"}

agent = Agent(name="Subsea_Lease_Agent", model="gemini-2.5-pro", tools=[activate_slte_optical_wave])`,
      capabilities: ['SLTE Transponder Configuration', 'Subsea Latency Measurement', 'SAP Lease Billing Trigger'],
      dataSources: ['Ciena Waveserver 5', 'SubCom SLTE', 'SAP S/4HANA']
    },
        {
      id: 'adk-ws-a2p-rating-agent',
      name: 'Wholesale A2P SMS Rating & Anti-Spam Agent',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Low',
      category: 'A2P Messaging',
      role: 'A2P Rating Bot',
      description: 'Screens 50M daily wholesale A2P SMS messages for brand impersonation spam and applies bulk rating fees.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Verify A2P Sender ID authenticity and apply wholesale messaging tariffs.`,
      tools: ["execute_sinch_smpp_gateway_action","query_sinch_smpp_gateway","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_sinch_smpp_gateway_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Sinch SMPP Gateway", "target_id": target_id}

agent = Agent(name="Wholesale_A2P_SMS_Rating___Anti_Spam_Agent", model="gemini-2.5-pro", tools=[execute_sinch_smpp_gateway_action])`,
      capabilities: ["MEF Brand Registry Verification","Anti-Spam Filtering","Wholesale SMPP Rating"],
      dataSources: ["Sinch SMPP Gateway","MEF Registry","Amdocs Billing"]
    },
    {
      id: 'adk-ws-dispute-auditor',
      name: 'Interconnect Carrier Dispute Auditor',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Carrier Dispute',
      role: 'Dispute Auditor Agent',
      description: 'Google ADK agent analyzing call trace logs to settle artificial inflation of traffic (IAT) disputes with international carrier partners.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit call trace histograms to identify illegal IAT robocalls and calculate revised settlement credits.`,
      tools: ['audit_call_trace_histograms', 'identify_iat_robocalls', 'issue_carrier_credit_adjustment'],
      pythonCode: `from google.adk import Agent

def issue_carrier_credit_adjustment(dispute_id: str, credit_usd: float) -> dict:
    return {"dispute": dispute_id, "credit_usd": credit_usd, "status": "CREDIT_APPROVED"}

agent = Agent(name="Dispute_Auditor", model="gemini-2.5-pro", tools=[issue_carrier_credit_adjustment])`,
      capabilities: ['Call Trace Histogram Analysis', 'IAT Robocall Isolation', 'SAP Settlement Credit Post'],
      dataSources: ['Wholesale Dispute Portal', 'SAP S/4HANA', 'Amdocs Billing']
    },
    {
      id: 'adk-ws-camara-qod-agent',
      name: 'GSMA CAMARA QoD OpenAPI Agent',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'High',
      category: 'OpenAPI Monetization',
      role: 'CAMARA QoD Agent',
      description: 'Google ADK agent exposing GSMA CAMARA Quality-on-Demand APIs to dynamic 5G gaming apps and billing $0.15 per session.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Expose GSMA CAMARA QoD OpenAPIs, instruct PCF to boost QoS, and record API monetization events.`,
      tools: ['authenticate_camara_oauth', 'instruct_pcf_qos_boost', 'charge_developer_api_account'],
      pythonCode: `from google.adk import Agent

def instruct_pcf_qos_boost(session_id: str, qci_level: int) -> dict:
    return {"session": session_id, "applied_qci": qci_level, "status": "QOS_BOOST_ACTIVE"}

agent = Agent(name="CAMARA_QoD_Agent", model="gemini-2.5-pro", tools=[instruct_pcf_qos_boost])`,
      capabilities: ['GSMA CAMARA OAuth Auth', '5G Core PCF QoS Boost', 'Apigee API Monetization'],
      dataSources: ['Google Cloud Apigee', 'Nokia PCF', 'Amdocs Billing']
    },
    {
      id: 'adk-ws-national-roam-agent',
      name: 'National Roaming Partner Execution Agent',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Medium',
      category: 'National Roaming',
      role: 'National Roam Agent',
      description: 'Google ADK agent authorizing national roaming attachments on T-Mobile in rural areas and metering inter-carrier rates.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Authorize national roaming attachments on partner networks and enforce data throttling caps.`,
      tools: ['authorize_national_roaming_hss', 'set_roaming_throttle_cap', 'meter_intercarrier_usage'],
      pythonCode: `from google.adk import Agent

def authorize_national_roaming_hss(msisdn: str, partner: str) -> dict:
    return {"msisdn": msisdn, "partner": partner, "status": "ROAMING_AUTHORIZED"}

agent = Agent(name="National_Roam_Agent", model="gemini-2.5-pro", tools=[authorize_national_roaming_hss])`,
      capabilities: ['HSS National Attach Authorization', 'Data Throttle Enforcement', 'Inter-Carrier Metering'],
      dataSources: ['Ericsson HSS', 'T-Mobile Core', 'Amdocs Wholesale']
    },
        {
      id: 'adk-ws-colocation-accountant',
      name: 'Co-Location Rack & Power Billing Accountant',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Low',
      category: 'Co-Location Billing',
      role: 'Co-Location Accountant Bot',
      description: 'Meters smart PDU electricity kWh counters for tenant racks and generates itemized SAP monthly invoices.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit co-location smart PDU power metrics and post monthly tenant invoices to SAP.`,
      tools: ["execute_raritan_smart_pdu_action","query_raritan_smart_pdu","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_raritan_smart_pdu_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Raritan Smart PDU", "target_id": target_id}

agent = Agent(name="Co_Location_Rack___Power_Billing_Accountant", model="gemini-2.5-pro", tools=[execute_raritan_smart_pdu_action])`,
      capabilities: ["Smart PDU Telemetry Audit","Power Tariff Calculation","SAP Invoice Post"],
      dataSources: ["Raritan Smart PDU","SAP S/4HANA"]
    },
    {
      id: 'adk-ws-darkfiber-sla-agent',
      name: 'Leased Dark Fiber SLA Audit Agent',
      directorateId: 'wholesale',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Fiber SLA',
      role: 'Dark Fiber SLA Agent',
      description: 'Google ADK agent auditing dark fiber optical loss-of-signal events to claim contractual SLA penalty credits from vendors.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit dark fiber outage events against vendor SLAs and file credit penalty claims.`,
      tools: ['audit_optical_outage_duration', 'calculate_darkfiber_sla_penalty', 'submit_vendor_credit_claim'],
      pythonCode: `from google.adk import Agent

def calculate_darkfiber_sla_penalty(circuit_id: str, outage_min: int) -> dict:
    return {"circuit": circuit_id, "penalty_credit_usd": 3800.0, "status": "CLAIM_APPROVED"}

agent = Agent(name="DarkFiber_SLA_Agent", model="gemini-2.5-pro", tools=[calculate_darkfiber_sla_penalty])`,
      capabilities: ['Optical Loss-of-Signal Audit', 'SLA Penalty Calculation', 'Vendor Portal Claim Submission'],
      dataSources: ['Ciena MCP', 'Zayo Carrier Portal', 'SAP S/4HANA']
    }
,
    {
      id: 'nocode-wholesale-interconnect-auditor',
      name: 'International Voice LCR Settlement Auditor',
      directorateId: 'wholesale',
      type: 'no-code',
      complexity: 'High',
      category: 'Interconnect Settlement',
      role: 'LCR Audit Specialist',
      description: "Gemini Enterprise prompt spec agent auditing international voice CDRs in BigQuery against carrier rate cards in OneDrive.",
      promptTemplate: "You are the International Voice LCR Settlement Auditor. Query international voice traffic volumes and minute rates in BigQuery, match against bilateral carrier contracts in OneDrive, and report margin leaks.",
      geminiPromptSpec: {
        systemInstruction: "Analyze wholesale CDR records in BigQuery and reconcile against carrier rate agreements in Microsoft OneDrive to identify margin leakage.",
        capabilities: ["Wholesale CDR Analysis","Bilateral Rate Card Reconciliation","Margin Leakage Detection"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.read_document","drive.mcp.search_files"],
      capabilities: ["Wholesale CDR Analysis","Bilateral Rate Card Reconciliation","Margin Leakage Detection"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Wholesale Billing & Settlement / L3: Least-Cost Routing Audit",
      odaMapping: "ODA Component: Wholesale Management"
    },
    {
      id: 'nocode-wholesale-capacity-notifier',
      name: 'Cross-Border Fiber Link Capacity Notifier',
      directorateId: 'wholesale',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Capacity Assurance',
      role: 'Wholesale Link Capacity Notifier',
      description: "No-Code agent monitoring subsea lambda utilization in BigQuery and broadcasting high-usage alerts in Teams.",
      promptTemplate: "You are the Cross-Border Fiber Link Capacity Notifier. Query international optical transport bandwidth utilization in BigQuery and post warning alerts to wholesale engineering in Microsoft Teams when link utilization exceeds 85%.",
      geminiPromptSpec: {
        systemInstruction: "Monitor optical wavelength utilization in BigQuery and send capacity warning cards to Microsoft Teams wholesale engineering channels.",
        capabilities: ["Bandwidth Telemetry Querying","Threshold Monitoring","Teams Capacity Alerting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.send_channel_message","teams.mcp.post_adaptive_card"],
      capabilities: ["Bandwidth Telemetry Querying","Threshold Monitoring","Teams Capacity Alerting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Wholesale Service Management / L3: Capacity SLA Alerting",
      odaMapping: "ODA Component: Wholesale Service"
    },
    {
      id: 'nocode-wholesale-contract-reviewer',
      name: 'Carrier Bilateral Peering Agreement Reviewer',
      directorateId: 'wholesale',
      type: 'no-code',
      complexity: 'Low',
      category: 'Peering Governance',
      role: 'Peering Contract Reviewer',
      description: "No-Code agent searching IP peering agreements in OneDrive to support wholesale account managers in Teams.",
      promptTemplate: "You are the Carrier Bilateral Peering Agreement Reviewer. Search IP transit and peering agreements in Microsoft OneDrive, providing quick contract term summaries to wholesale teams in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Search bilateral IP peering contracts in Microsoft OneDrive and summarize peering terms for account managers in Microsoft Teams.",
        capabilities: ["Peering Contract Search","Term Summarization","Teams Wholesale Assistance"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.get_channel_history"],
      capabilities: ["Peering Contract Search","Term Summarization","Teams Wholesale Assistance"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Party Relationship Management / L3: Peering Contract Review",
      odaMapping: "ODA Component: Wholesale Party Management"
    }
  ]
};
