import type { Directorate } from '../types.ts';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const cxDirectorate: Directorate = {
  id: 'cx',
  name: 'Customer Experience & Omni-Channel Operations',
  title: 'Customer Experience & Omni-Channel Operations',
  code: 'CX',
  acronym: 'CX',
  icon: 'Smartphone',
  color: 'from-blue-500 to-cyan-600',
  bgGlow: 'rgba(59, 130, 246, 0.15)',
  description: 'Delivers hyper-personalized, zero-friction customer journeys across mobile apps, web, contact centers, and retail stores using real-time AI context.',
  leadRole: 'Chief Customer Officer (CCO)',
  leaderTitle: 'Chief Customer Officer',
  subOrganizations: [
    'Omni-Channel Customer Care & Contact Center',
    'Digital Self-Service, Mobile App & Device Lifecycle',
    'Billing Dispute Mediation & Roaming Advisory',
    'Customer Experience Analytics & Retention Advocacy'
  ],
  kpis: [
    { name: 'NPS (Net Promoter Score)', value: '+68', trend: '+4 pts' },
    { name: 'First Contact Resolution (FCR)', value: '84.2%', trend: '+3.1%' },
    { name: 'Avg Handling Time (AHT)', value: '3m 12s', trend: '-45s' }
  ],
  keyObjectives: [
    'Maximize Customer Lifetime Value (CLTV) & End-to-End Satisfaction',
    'Achieve 85%+ Autonomous Resolution on Digital Channels',
    'Prevent Subscriber Churn through Proactive Intervention'
  ],
  keyTasks: [
    'Omnichannel Service Request Orchestration & Escalation',
    'Proactive SLA Breach Notification & Compensation',
    'Real-time Customer Sentiment Analysis & QA Coaching'
  ],
  etomFocus: ['Customer Relationship Management', 'Customer QoS & SLA Management', 'Problem Handling'],
  odaFocus: ['ODA Engagement (Omnichannel)', 'ODA Core Commerce'],
  journeys: [
    {
      id: 'j-cx-01',
      csvDataset: getJourneyCsvDataset('j-cx-01'),
      directorateId: 'cx',
      subOrganization: 'Omni-Channel Customer Care & Contact Center',
      title: 'Proactive Fiber Outage Customer Notification & Compensation Journey',
      name: 'Proactive Fiber Outage Customer Notification & Compensation Journey',
      code: 'CX-J01',
      description: 'Automatically detects GPON fiber cuts, identifies impacted subscribers, sends SMS alerts with free 5G data passes, and creates trouble tickets.',
      objective: 'Eliminate customer panic during network outages by proactively communicating and granting goodwill data passes before support calls spike.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Customer QoS & SLA Management',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Engagement (Customer Notification)',
      keyTaskAlignment: 'Proactive SLA Breach Notification & Compensation',
      steps: [
        {
          stepNumber: 1,
          name: 'Optical Fiber Cut Event Ingestion',
          trigger: 'Ericsson ENM SNMP Trap: Loss of Signal on OLT-04-NORTH',
          actor: 'OSS',
          description: 'NOC detects physical fiber cut affecting 1,420 home broadband subscribers.',
          systemInvolved: 'Ericsson ENM / Nokia NetAct',
          tmfApi: 'TMF688 Event Management',
          action: 'Ingest trap payload and correlate GPON port ID.',
          agentInvolved: 'nocode-cx-escalation-handler'
        },
        {
          stepNumber: 2,
          name: 'Subscriber Impact Identification',
          trigger: 'Kafka Event Topic: network.outages.gpon',
          actor: 'BSS',
          description: 'Lookup subscriber inventory linked to OLT port 04-NORTH.',
          systemInvolved: 'Amdocs Inventory / BigQuery Customer Data Platform',
          action: 'Query customer database for active fiber subscriptions.',
          tmfApi: 'TMF638 Service Inventory',
          agentInvolved: 'adk-cx-outage-notifier'
        },
        {
          stepNumber: 3,
          name: 'Proactive SMS & Push Dispatch',
          trigger: 'Impact list generated (1,420 MSISDNs)',
          actor: 'Human-in-the-Loop',
          description: 'Send SMS with estimated repair time (4 hours) and auto-grant 50GB 5G mobile backup pass.',
          systemInvolved: 'Salesforce Marketing Cloud / Twilio Gateway',
          action: 'Trigger broadcast notification campaign with dynamic goodwill offer.',
          tmfApi: 'TMF681 Communication Management'
        },
        {
          stepNumber: 4,
          name: 'Goodwill Compensation Ledger Staging',
          trigger: 'Outage resolved event from OSS',
          actor: 'BSS',
          description: 'Post $10 bill credit to all impacted accounts automatically in billing ledger.',
          systemInvolved: 'Amdocs Billing / SAP S/4HANA Finance',
          action: 'Execute automated credit memo transaction.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-outage-notifier', 'nocode-cx-escalation-handler'],
      businessImpactMetrics: {
        mttrReductionPercent: 35,
        opexSavingsUSD: 150000,
        churnReductionPercent: 7.5,
        csatUpliftPoints: 12,
        mttrReduction: '-35%',
        opexSavings: '$150,000',
        churnReduction: '-7.5%',
        csatUplift: '+12 pts'
      },

      samplePayload: {
        sourceSystem: 'Ericsson ENM & Amdocs BSS',
        format: 'json',
        content: JSON.stringify({
          event_type: "OPTICAL_FIBER_CUT",
          olt_id: "OLT-04-NORTH",
          impacted_subscribers_count: 1420,
          estimated_resolution_hrs: 4,
          affected_postcodes: ["94107", "94108"],
          goodwill_compensation: {
            mobile_data_pass_gb: 50,
            billing_credit_usd: 10.00
          }
        }, null, 2)
      }
    },
    {
      id: 'j-cx-02',
      csvDataset: getJourneyCsvDataset('j-cx-02'),
      directorateId: 'cx',
      subOrganization: 'Digital Self-Service, Mobile App & Device Lifecycle',
      title: 'Automated eSIM Profile Provisioning & Device Swap Journey',
      name: 'Automated eSIM Profile Provisioning & Device Swap Journey',
      code: 'CX-J02',
      description: 'Zero-touch QR code generation and SM-DP+ profile download for new flagship smartphone activations.',
      objective: 'Enable instant self-service device upgrades without visiting a retail store or waiting for physical SIM delivery.',
      etomL2: 'Product Ordering Handling',
      etomL3: 'eSIM Profile Lifecycle Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Order Management)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'Device Swap Request Ingest',
          trigger: 'User submits IMEI in Mobile App',
          actor: 'BSS',
          description: 'Capture target device EID and verify device eligibility and status.',
          systemInvolved: 'Telco Self-Care App / Amdocs CRM',
          action: 'Validate subscriber identity and IMEI via GSMA TAC database.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-cx-churn-retention'
        },
        {
          stepNumber: 2,
          name: 'SM-DP+ eSIM Release',
          trigger: 'EID verification complete',
          actor: 'Network',
          description: 'Request eSIM activation profile from Thales SM-DP+ server.',
          systemInvolved: 'Thales / Giesecke+Devrient SM-DP+ Engine',
          action: 'Generate activation code and bind to MSISDN.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-cx-esim-provisioner'
        },
        {
          stepNumber: 3,
          name: 'Over-the-Air (OTA) Activation Push',
          trigger: 'Profile ready on SM-DP+',
          actor: 'Network',
          description: 'Push activation payload directly to device via Apple/Android push notification.',
          systemInvolved: 'Apple Push Notification Service / Google FCM',
          action: 'Install profile on target device eSIM chip.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-esim-provisioner', 'nocode-cx-churn-retention'],
      businessImpactMetrics: {
        mttrReductionPercent: 37.2,
        opexSavingsUSD: 185000,
        churnReductionPercent: 7.1,
        csatUpliftPoints: 12.7,
        mttrReduction: '-37.2%',
        opexSavings: '$185,000',
        churnReduction: '-7.1%',
        csatUplift: '+12.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Thales SM-DP+ & Amdocs CRM',
        format: 'json',
        content: JSON.stringify({
          msisdn: "+14155550199",
          eid: "89049032000008889900112233445566",
          imei: "353819102938475",
          device_model: "iPhone 16 Pro Max",
          activation_code: "LPA:1$smdp.telecom.com$00112233445566778899",
          status: "PROFILE_RELEASED"
        }, null, 2)
      }
    },
    {
      id: 'j-cx-03',
      csvDataset: getJourneyCsvDataset('j-cx-03'),
      directorateId: 'cx',
      subOrganization: 'Billing Dispute Mediation & Roaming Advisory',
      title: 'High-Value VIP Churn Prediction & Retention Intervention Journey',
      name: 'High-Value VIP Churn Prediction & Retention Intervention Journey',
      code: 'CX-J03',
      description: 'Identifies high-ARPU subscribers exhibiting churn signals (dropped calls, competitor price searches) and triggers AI retention offers.',
      objective: 'Reduce high-value subscriber churn by 25% using predictive machine learning and hyper-targeted retention incentives.',
      etomL2: 'Customer Retention & Loyalty',
      etomL3: 'Predictive Churn Prevention',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Intelligence (Customer Analytics)',
      keyTaskAlignment: 'Prevent Subscriber Churn through Proactive Intervention',
      steps: [
        {
          stepNumber: 1,
          name: 'Churn Risk Signal Aggregation',
          trigger: 'Daily Customer Health Score recalculation in CDP',
          actor: 'BSS',
          description: 'Evaluate customer NPS score, bill shock history, and network QoE stats.',
          systemInvolved: 'BigQuery ML / Google Cloud Vertex AI',
          action: 'Flag accounts with churn risk score > 0.82.',
          tmfApi: 'TMF680 Recommendation API',
          agentInvolved: 'nocode-cx-feedback-summarizer'
        },
        {
          stepNumber: 2,
          name: 'Personalized Retention Offer Synthesis',
          trigger: 'High Churn Risk alert raised',
          actor: 'Human-in-the-Loop',
          description: 'Select best offer (e.g. Free 5G Router upgrade + 20% tariff discount for 12 months).',
          systemInvolved: 'Amdocs Catalog / Salesforce CRM',
          action: 'Generate personalized retention offer payload.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'adk-cx-compensation-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Executive Concierge Callback Scheduling',
          trigger: 'Subscriber accepts digital offer prompt',
          actor: 'Human-in-the-Loop',
          description: 'Schedule priority phone call with VIP Concierge representative.',
          systemInvolved: 'Genesys Cloud CX / Salesforce Service Cloud',
          action: 'Populate representative screen with customer journey context.',
          tmfApi: 'TMF677 Customer Impact'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-compensation-orchestrator', 'nocode-cx-feedback-summarizer'],
      businessImpactMetrics: {
        mttrReductionPercent: 39.4,
        opexSavingsUSD: 215000,
        churnReductionPercent: 6.6,
        csatUpliftPoints: 13.4,
        mttrReduction: '-39.4%',
        opexSavings: '$215,000',
        churnReduction: '-6.6%',
        csatUplift: '+13.4 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery ML & Salesforce CRM',
        format: 'json',
        content: JSON.stringify({
          customer_id: "CUST-VIP-99102",
          arpu_usd: 185.00,
          tenure_months: 48,
          churn_probability: 0.89,
          primary_reason: "RECENT_DROPPED_CALLS_AT_HOME",
          recommended_incentive: "5G_HOME_BOOSTER_PLUS_15PCT_DISCOUNT",
          action_status: "VIP_CONCIERGE_DISPATCHED"
        }, null, 2)
      }
    },
    {
      id: 'j-cx-04',
      csvDataset: getJourneyCsvDataset('j-cx-04'),
      directorateId: 'cx',
      subOrganization: 'Digital Self-Service, Mobile App & Device Lifecycle',
      title: 'Omnichannel First-Contact Resolution (FCR) Billing Inquiry Journey',
      name: 'Omnichannel First-Contact Resolution (FCR) Billing Inquiry Journey',
      code: 'CX-J04',
      description: 'Generates conversational line-item breakdowns for complex monthly bills via WhatsApp and Mobile App chatbots.',
      objective: 'Resolve 80% of billing inquiries instantly without agent intervention.',
      etomL2: 'Bill Inquiry Handling',
      etomL3: 'Interactive Bill Breakdown',
      etomDomain: 'Billing',
      odaComponent: 'ODA Engagement (Conversational AI)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'Conversational Billing Inquiry Ingest',
          trigger: 'User messages "Why is my bill $40 higher this month?"',
          actor: 'BSS',
          description: 'Receive message via WhatsApp Business API.',
          systemInvolved: 'Dialogflow CX / Gemini Enterprise Assistant',
          action: 'Authenticate MSISDN and retrieve latest 2 billing invoices.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-cx-churn-retention'
        },
        {
          stepNumber: 2,
          name: 'Variance Line-Item Audit',
          trigger: 'Invoices fetched',
          actor: 'BSS',
          description: 'Compare current cycle against previous cycle to locate charges.',
          systemInvolved: 'Amdocs Billing Data Lake',
          tmfApi: 'TMF674 Geographic Location Management',
          action: 'Identify $35 roaming charge and $5 premium SMS subscription.',
          agentInvolved: 'adk-cx-bill-explainer'
        },
        {
          stepNumber: 3,
          name: 'Natural Language Explanation Delivery',
          trigger: 'Variance computed',
          actor: 'BSS',
          description: 'Respond with formatted itemized breakdown and offer 1-click refund request for disputed third-party SMS.',
          systemInvolved: 'WhatsApp API Gateway',
          action: 'Deliver breakdown message with interactive buttons.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-bill-explainer', 'nocode-cx-churn-retention'],
      businessImpactMetrics: {
        mttrReductionPercent: 41.7,
        opexSavingsUSD: 250000,
        churnReductionPercent: 6.2,
        csatUpliftPoints: 14.2,
        mttrReduction: '-41.7%',
        opexSavings: '$250,000',
        churnReduction: '-6.2%',
        csatUplift: '+14.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Billing Engine',
        format: 'json',
        content: JSON.stringify({
          account_number: "ACCT-8849102",
          current_bill_usd: 125.40,
          previous_bill_usd: 85.40,
          variances: [
            { category: "International Roaming Data", amount: 35.00, details: "500MB used in UK" },
            { category: "Third Party SMS Service", amount: 5.00, details: "Shortcode 44910 subscription" }
          ],
          ai_explanation: "Your bill increased by $40.00 primarily due to $35 in roaming charges from your trip to the UK and a $5 shortcode service."
        }, null, 2)
      }
    },
    {
      id: 'j-cx-05',
      csvDataset: getJourneyCsvDataset('j-cx-05'),
      directorateId: 'cx',
      subOrganization: 'Billing Dispute Mediation & Roaming Advisory',
      title: 'Post-Call Sentiment Analysis & Quality Assurance Coaching Journey',
      name: 'Post-Call Sentiment Analysis & Quality Assurance Coaching Journey',
      code: 'CX-J05',
      description: 'Transcribes customer service audio calls in real time, analyzes sentiment, scores agent compliance, and generates supervisor coaching cards.',
      objective: 'Eliminate manual QA sampling by analyzing 100% of customer interactions automatically.',
      etomL2: 'Customer Service Management',
      etomL3: 'Quality of Service Monitoring',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Intelligence (Contact Center AI)',
      keyTaskAlignment: 'Real-time Customer Sentiment Analysis & QA Coaching',
      steps: [
        {
          stepNumber: 1,
          name: 'Call Audio Stream Ingestion',
          trigger: 'Call termination webhook from Genesys',
          actor: 'BSS',
          description: 'Stream stereo WAV audio file to Speech-to-Text engine.',
          systemInvolved: 'Google Cloud Speech-to-Text Telephony Edition',
          action: 'Generate dual-channel transcript with speaker diarization.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'nocode-cx-feedback-summarizer'
        },
        {
          stepNumber: 2,
          name: 'Gemini Sentiment & Compliance Audit',
          trigger: 'Transcript ready',
          actor: 'BSS',
          description: 'Evaluate compliance against required script (greeting, disclosure, resolution verification).',
          systemInvolved: 'Gemini 2.5 Pro QA Engine',
          action: 'Calculate sentiment arc (-1.0 to +1.0) and assign QA score.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-cx-qa-auditor'
        },
        {
          stepNumber: 3,
          name: 'Supervisor Coaching Card Push',
          trigger: 'QA Score < 70% or Negative Sentiment detected',
          actor: 'Human-in-the-Loop',
          description: 'Generate specific feedback card for call center team lead.',
          systemInvolved: 'Salesforce Service Cloud Agent Workspace',
          action: 'Create follow-up coaching task in supervisor queue.',
          tmfApi: 'TMF677 Customer Impact'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-qa-auditor', 'nocode-cx-feedback-summarizer'],
      businessImpactMetrics: {
        mttrReductionPercent: 43.9,
        opexSavingsUSD: 285000,
        churnReductionPercent: 5.7,
        csatUpliftPoints: 14.9,
        mttrReduction: '-43.9%',
        opexSavings: '$285,000',
        churnReduction: '-5.7%',
        csatUplift: '+14.9 pts'
      },

      samplePayload: {
        sourceSystem: 'Genesys Cloud & Gemini QA Engine',
        format: 'json',
        content: JSON.stringify({
          call_id: "CALL-2026-0728-9901",
          agent_id: "AGENT-4491",
          duration_seconds: 245,
          overall_qa_score: 92,
          sentiment_trajectory: ["ANGRY", "NEUTRAL", "POSITIVE", "DELIGHTED"],
          compliance_checklist: {
            mandatory_greeting_present: true,
            cdata_security_verified: true,
            resolution_confirmed: true
          },
          coaching_tip: "Great empathy shown during initial 30 seconds when customer complained about speed."
        }, null, 2)
      }
    },
    {
      id: 'j-cx-06',
      csvDataset: getJourneyCsvDataset('j-cx-06'),
      directorateId: 'cx',
      subOrganization: 'Omni-Channel Customer Care & Contact Center',
      title: 'Roaming Data Pass Auto-Activation & Spend Alert Journey',
      name: 'Roaming Data Pass Auto-Activation & Spend Alert Journey',
      code: 'CX-J06',
      description: 'Detects subscriber landing in a foreign country, sends welcome SMS, and auto-activates optimal day pass to prevent bill shock.',
      objective: 'Eliminate post-travel bill shock and increase roaming pass attachment rates by 35%.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Roaming Service Fulfillment',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Rating & Bundles)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'International Roaming Attach Signal',
          trigger: 'MAP/S6a Update Location request from Vodafone UK switch',
          actor: 'Network',
          description: 'HLR/HSS detects subscriber attaching to foreign network.',
          systemInvolved: 'Ericsson HSS / Nokia UDM',
          action: 'Send roaming attach event to BSS event bus.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-cx-escalation-handler'
        },
        {
          stepNumber: 2,
          name: 'Welcome SMS & Day Pass Offer Dispatch',
          trigger: 'Roaming event received',
          actor: 'BSS',
          description: 'Send localized welcome SMS with pricing rules ($5/day for 2GB).',
          systemInvolved: 'Sinch SMS Gateway / Amdocs CRM',
          action: 'Deliver interactive SMS notification.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-cx-roaming-assistant'
        },
        {
          stepNumber: 3,
          name: 'Auto-Pass Provisioning on First Byte',
          trigger: 'Subscriber consumes > 1MB roaming data',
          actor: 'BSS',
          description: 'Provision 24-hour roaming pass in Online Charging System (OCS).',
          systemInvolved: 'Amdocs OCS / Ericsson Charging System',
          action: 'Apply tariff bucket and set balance quota alert.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-roaming-assistant', 'nocode-cx-escalation-handler'],
      businessImpactMetrics: {
        mttrReductionPercent: 46.1,
        opexSavingsUSD: 315000,
        churnReductionPercent: 5.3,
        csatUpliftPoints: 15.6,
        mttrReduction: '-46.1%',
        opexSavings: '$315,000',
        churnReduction: '-5.3%',
        csatUplift: '+15.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Nokia UDM & Amdocs OCS',
        format: 'json',
        content: JSON.stringify({
          msisdn: "+14155558822",
          visited_mcc_mnc: "23415",
          visited_country: "United Kingdom",
          visited_network: "Vodafone UK",
          active_pass: "GLOBAL_ROAM_DAY_PASS_5USD",
          data_allowance_mb: 2048,
          expiration_timestamp: "2026-07-29T06:51:27Z"
        }, null, 2)
      }
    },
    {
      id: 'j-cx-07',
      csvDataset: getJourneyCsvDataset('j-cx-07'),
      directorateId: 'cx',
      subOrganization: 'Customer Experience Analytics & Retention Advocacy',
      title: 'Digital Self-Service Broadband Troubleshooting & Speedtest Journey',
      name: 'Digital Self-Service Broadband Troubleshooting & Speedtest Journey',
      code: 'CX-J07',
      description: 'Guides broadband subscribers through self-diagnostic speed tests, Wi-Fi channel optimization, and remote CPE reboot.',
      objective: 'Deflect 40% of home broadband support calls to self-care app automation.',
      etomL2: 'Problem Handling',
      etomL3: 'Customer Self-Diagnostics',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Service Management (Diagnostics)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'Self-Care App Speed Test Launch',
          trigger: 'Subscriber taps "Fix My Wi-Fi" in mobile app',
          actor: 'BSS',
          description: 'Initiate TR-069 / USP diagnostic probe to customer home gateway.',
          systemInvolved: 'Incognito ACS / TR-069 Controller',
          action: 'Measure latency, packet loss, and connected Wi-Fi device count.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-cx-feedback-summarizer'
        },
        {
          stepNumber: 2,
          name: 'Channel Interference Analysis & Auto-Fix',
          trigger: 'Diagnostic payload returns high 2.4GHz interference',
          actor: 'Network',
          description: 'Issue TR-069 command to shift Wi-Fi radio to channel 36 on 5GHz band.',
          systemInvolved: 'TR-069 Auto-Configuration Server',
          action: 'Reconfigure gateway radio settings over-the-air.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-cx-broadband-diagnostician'
        },
        {
          stepNumber: 3,
          name: 'Resolution Verification & Survey',
          trigger: 'Wi-Fi optimization complete',
          actor: 'BSS',
          description: 'Run secondary speed test and display speed increase (+120 Mbps).',
          systemInvolved: 'Telco Mobile App UI',
          action: 'Prompt customer for 1-click confirmation.',
          tmfApi: 'TMF680 Recommendation'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-broadband-diagnostician', 'nocode-cx-feedback-summarizer'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.3,
        opexSavingsUSD: 350000,
        churnReductionPercent: 4.8,
        csatUpliftPoints: 16.3,
        mttrReduction: '-48.3%',
        opexSavings: '$350,000',
        churnReduction: '-4.8%',
        csatUplift: '+16.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Incognito ACS & Mobile App Diagnostics',
        format: 'json',
        content: JSON.stringify({
          cpe_mac: "AA:BB:CC:11:22:33",
          subscriber_id: "SUB-BB-49021",
          initial_download_mbps: 18.4,
          post_optimization_download_mbps: 245.8,
          channel_changed_from: 6,
          channel_changed_to: 36,
          connected_devices: 14,
          status: "OPTIMIZATION_SUCCESSFUL"
        }, null, 2)
      }
    },
    {
      id: 'j-cx-08',
      csvDataset: getJourneyCsvDataset('j-cx-08'),
      directorateId: 'cx',
      subOrganization: 'Billing Dispute Mediation & Roaming Advisory',
      title: 'Multi-Product Family Bundle Upgrade Recommendation Journey',
      name: 'Multi-Product Family Bundle Upgrade Recommendation Journey',
      code: 'CX-J08',
      description: 'Identifies accounts with multiple individual lines and offers unified family plans with shared 5G data and streaming perks.',
      objective: 'Increase Average Revenue Per Account (ARPA) by 18% through product consolidation.',
      etomL2: 'Selling',
      etomL3: 'Cross-Sell & Up-Sell Recommendation',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Recommendation Engine)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'Family Account Pattern Identification',
          trigger: 'Bi-weekly batch analytics job in CDP',
          actor: 'BSS',
          description: 'Identify 3+ individual lines registered at same residential address.',
          systemInvolved: 'BigQuery / Salesforce Data Cloud',
          tmfApi: 'TMF674 Geographic Location Management',
          action: 'Generate family bundle target segment list.',
          agentInvolved: 'nocode-cx-campaign-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Dynamic Savings Matrix Calculation',
          trigger: 'Segment list passed to offer engine',
          actor: 'BSS',
          description: 'Calculate net savings for family vs standalone lines.',
          systemInvolved: 'Amdocs Product Catalog',
          action: 'Formulate "Family Unlimited 5G" offer card.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'adk-cx-upsell-advisor'
        },
        {
          stepNumber: 3,
          name: 'In-App 1-Click Migration Checkout',
          trigger: 'Subscriber opens Mobile App dashboard',
          actor: 'BSS',
          description: 'Present banner showing $30/mo savings with 1-click contract acceptance.',
          systemInvolved: 'Telco App / Amdocs CRM',
          action: 'Execute plan change and update billing account hierarchy.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-upsell-advisor', 'nocode-cx-campaign-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 50.6,
        opexSavingsUSD: 385000,
        churnReductionPercent: 4.4,
        csatUpliftPoints: 17.1,
        mttrReduction: '-50.6%',
        opexSavings: '$385,000',
        churnReduction: '-4.4%',
        csatUplift: '+17.1 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce Data Cloud & Amdocs Catalog',
        format: 'json',
        content: JSON.stringify({
          address_id: "ADDR-94107-102",
          individual_lines: ["+14155550101", "+14155550102", "+14155550103"],
          current_total_spend_usd: 165.00,
          proposed_family_plan_spend_usd: 135.00,
          monthly_savings_usd: 30.00,
          included_perks: ["Disney+ Premium", "100GB Mobile Hotspot"],
          offer_status: "PRESENTED_IN_APP"
        }, null, 2)
      }
    },
    {
      id: 'j-cx-09',
      csvDataset: getJourneyCsvDataset('j-cx-09'),
      directorateId: 'cx',
      subOrganization: 'Billing Dispute Mediation & Roaming Advisory',
      title: 'Prepaid to Postpaid Migration & Credit Scoring Journey',
      name: 'Prepaid to Postpaid Migration & Credit Scoring Journey',
      code: 'CX-J09',
      description: 'Evaluates long-standing prepaid subscribers for instant credit approval to migrate to zero-down flagship postpaid contracts.',
      objective: 'Convert high-value prepaid users into stable 24-month postpaid contracts.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Credit & Payment Management',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Credit Assessment)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'Prepaid Reload History Scoring',
          trigger: 'Prepaid subscriber completes 12 consecutive months of > $40 top-ups',
          actor: 'BSS',
          description: 'Analyze top-up frequency, usage stability, and tenure.',
          systemInvolved: 'Amdocs Prepaid OCS / Experian Credit API',
          action: 'Generate internal Telco Credit Score (Grade A+).',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-cx-escalation-handler'
        },
        {
          stepNumber: 2,
          name: 'Zero-Deposit Postpaid Proposal',
          trigger: 'Credit score qualifies',
          actor: 'BSS',
          description: 'Generate personalized invitation for zero-deposit postpaid upgrade with iPhone 16.',
          systemInvolved: 'Salesforce Marketing Cloud',
          action: 'Deliver push notification with pre-approved contract link.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-cx-credit-evaluator'
        },
        {
          stepNumber: 3,
          name: 'Digital ID Verification & Contract Signing',
          trigger: 'User clicks upgrade link',
          actor: 'Human-in-the-Loop',
          description: 'Verify identity via driver license scan and execute e-signature.',
          systemInvolved: 'DocuSign / Persona Identity Verification API',
          action: 'Convert account type from Prepaid to Postpaid in BSS.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-credit-evaluator', 'nocode-cx-escalation-handler'],
      businessImpactMetrics: {
        mttrReductionPercent: 52.8,
        opexSavingsUSD: 415000,
        churnReductionPercent: 3.9,
        csatUpliftPoints: 17.8,
        mttrReduction: '-52.8%',
        opexSavings: '$415,000',
        churnReduction: '-3.9%',
        csatUplift: '+17.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs OCS & Experian API',
        format: 'json',
        content: JSON.stringify({
          msisdn: "+14155559988",
          prepaid_tenure_months: 18,
          avg_monthly_topup_usd: 52.50,
          internal_credit_score: 780,
          postpaid_eligibility: "PRE_APPROVED_ZERO_DEPOSIT",
          offered_device: "iPhone 16 128GB",
          device_monthly_installment_usd: 25.00
        }, null, 2)
      }
    },
    {
      id: 'j-cx-10',
      csvDataset: getJourneyCsvDataset('j-cx-10'),
      directorateId: 'cx',
      subOrganization: 'Omni-Channel Customer Care & Contact Center',
      title: 'Fraudulent SIM Swap Detection & Identity Verification Journey',
      name: 'Fraudulent SIM Swap Detection & Identity Verification Journey',
      code: 'CX-J10',
      description: 'Detects unauthorized SIM swap requests using facial recognition, OTP challenge, and risk scoring to protect customer bank accounts.',
      objective: 'Prevent account takeover fraud and protect subscribers from SIM swap banking hijacks.',
      etomL2: 'Customer Self-Care & Security',
      etomL3: 'Identity & Access Verification',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Shared Domain (Identity Security)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
          stepNumber: 1,
          name: 'High-Risk SIM Swap Event Ingest',
          trigger: 'SIM Swap requested at unverified web browser or retail store',
          actor: 'BSS',
          description: 'Evaluate IP address reputation, geo-location distance from home, and recent password reset history.',
          systemInvolved: 'FraudGuard Risk Engine / Amdocs CRM',
          tmfApi: 'TMF674 Geographic Location Management',
          action: 'Calculate Fraud Risk Score (Score: 0.91 High Risk).',
          agentInvolved: 'nocode-cx-campaign-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Biometric & Out-of-Band Security Challenge',
          trigger: 'High Risk Score threshold triggered',
          actor: 'Human-in-the-Loop',
          description: 'Freeze SIM replacement order and prompt user for selfie liveness verification on registered mobile device.',
          systemInvolved: 'Jumio Biometric Verification API',
          action: 'Execute biometric match against stored passport photo.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-cx-fraud-shield'
        },
        {
          stepNumber: 3,
          name: 'Transaction Approval & Audit Logging',
          trigger: 'Biometric verification passed',
          actor: 'BSS',
          description: 'Unfreeze order, issue new SIM, and notify customer banking partners via GSMA CAMARA SIM Swap API.',
          systemInvolved: 'GSMA CAMARA SIM Swap API / Network HSS',
          action: 'Complete SIM replacement and publish fraud audit record.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cx-fraud-shield', 'nocode-cx-campaign-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 55,
        opexSavingsUSD: 450000,
        churnReductionPercent: 3.5,
        csatUpliftPoints: 18.5,
        mttrReduction: '-55%',
        opexSavings: '$450,000',
        churnReduction: '-3.5%',
        csatUplift: '+18.5 pts'
      },

      samplePayload: {
        sourceSystem: 'FraudGuard & GSMA CAMARA API',
        format: 'json',
        content: JSON.stringify({
          transaction_id: "SIM-SWAP-90182",
          msisdn: "+14155553311",
          risk_score: 0.91,
          risk_factors: ["UNRECOGNIZED_IP_DEVICE", "LOCATION_MISMATCH_500MILES"],
          biometric_verification_result: "PASSED_MATCH_99.4PCT",
          camara_api_notification_sent: true,
          status: "SWAP_APPROVED_SECURE"
        }, null, 2)
      }
    },
    {
      id: 'j-cx-11',
      csvDataset: getJourneyCsvDataset('j-cx-11'),
      directorateId: 'cx',
      subOrganization: 'Digital Self-Service, Mobile App & Device Lifecycle',
      title: 'Smart IVR Intent Recognition & Predictive Routing Journey',
      name: 'Smart IVR Intent Recognition & Predictive Routing Journey',
      code: 'CX-J11',
      description: 'Applies real-time NLP and caller profile analysis to route inbound calls directly to specialized agents.',
      objective: 'Eliminate IVR menu frustration and reduce misrouted calls by 80%.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Contact Routing & Interaction',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (IVR)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
                stepNumber: 1,
                name: "Smart IVR Intent Recognition & Predictive Routing Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Smart IVR Intent Recognition & Predictive Routing Journey.",
                systemInvolved: "Genesys Cloud / Avaya Experience Platform",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Contact Routing & Interaction policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (IVR) components.",
                systemInvolved: "Genesys Cloud / Avaya Experience Platform",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Genesys Cloud / Avaya Experience Platform',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-11","process_code":"CX-J11","process_name":"Smart IVR Intent Recognition & Predictive Routing Journey","domain":"Fulfillment","etom_l2":"Customer Relationship Management","etom_l3":"Contact Routing & Interaction","oda_component":"ODA Engagement (IVR)","target_system":"Genesys Cloud / Avaya Experience Platform","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-12',
      csvDataset: getJourneyCsvDataset('j-cx-12'),
      directorateId: 'cx',
      subOrganization: 'Customer Experience Analytics & Retention Advocacy',
      title: 'Retail Store Appointment & Digital Check-In Journey',
      name: 'Retail Store Appointment & Digital Check-In Journey',
      code: 'CX-J12',
      description: 'Coordinates QR-code check-ins, queue management, and staff tablet prep for store visits.',
      objective: 'Minimize in-store wait times and personalize face-to-face subscriber interactions.',
      etomL2: 'Retail Store Management',
      etomL3: 'Queue & Appointment Handling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (Retail POS)',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
                stepNumber: 1,
                name: "Retail Store Appointment & Digital Check-In Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Retail Store Appointment & Digital Check-In Journey.",
                systemInvolved: "Salesforce Retail Cloud",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Queue & Appointment Handling policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Retail POS) components.",
                systemInvolved: "Salesforce Retail Cloud",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Salesforce Retail Cloud',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-12","process_code":"CX-J12","process_name":"Retail Store Appointment & Digital Check-In Journey","domain":"Fulfillment","etom_l2":"Retail Store Management","etom_l3":"Queue & Appointment Handling","oda_component":"ODA Engagement (Retail POS)","target_system":"Salesforce Retail Cloud","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-13',
      csvDataset: getJourneyCsvDataset('j-cx-13'),
      directorateId: 'cx',
      subOrganization: 'Billing Dispute Mediation & Roaming Advisory',
      title: 'Autonomous Broadband Installation Self-Activation Journey',
      name: 'Autonomous Broadband Installation Self-Activation Journey',
      code: 'CX-J13',
      description: 'Guides self-install customers through ONT fiber pairing, Wi-Fi SSID setup, and signal testing via mobile app.',
      objective: 'Achieve 90%+ self-installation success without truck rolls.',
      etomL2: 'Service Fulfilling',
      etomL3: 'Self-Installation Guidance',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Order Management)',
      keyTaskAlignment: 'Proactive SLA Breach Notification & Compensation',
      steps: [
        {
                stepNumber: 1,
                name: "Autonomous Broadband Installation Self-Activation Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Autonomous Broadband Installation Self-Activation Journey.",
                systemInvolved: "Nokia Altiplano / Amdocs BSS",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Self-Installation Guidance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Order Management) components.",
                systemInvolved: "Nokia Altiplano / Amdocs BSS",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Nokia Altiplano / Amdocs BSS',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-13","process_code":"CX-J13","process_name":"Autonomous Broadband Installation Self-Activation Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"Self-Installation Guidance","oda_component":"ODA Core Commerce (Order Management)","target_system":"Nokia Altiplano / Amdocs BSS","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-14',
      csvDataset: getJourneyCsvDataset('j-cx-14'),
      directorateId: 'cx',
      subOrganization: 'Billing Dispute Mediation & Roaming Advisory',
      title: 'Real-Time Customer Sentiment & Escalation Prevention Journey',
      name: 'Real-Time Customer Sentiment & Escalation Prevention Journey',
      code: 'CX-J14',
      description: 'Monitors active call transcripts and chat logs for frustration markers, triggering supervisor assistance.',
      objective: 'Detect dissatisfaction mid-interaction and prevent customer churn.',
      etomL2: 'Customer Quality of Service',
      etomL3: 'Sentiment Analysis & Coaching',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Customer Analytics)',
      keyTaskAlignment: 'Real-time Customer Sentiment Analysis & QA Coaching',
      steps: [
        {
                stepNumber: 1,
                name: "Real-Time Customer Sentiment & Escalation Prevention Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Real-Time Customer Sentiment & Escalation Prevention Journey.",
                systemInvolved: "Google Cloud Contact Center AI (CCAI)",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Sentiment Analysis & Coaching policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Customer Analytics) components.",
                systemInvolved: "Google Cloud Contact Center AI (CCAI)",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Google Cloud Contact Center AI (CCAI)',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-14","process_code":"CX-J14","process_name":"Real-Time Customer Sentiment & Escalation Prevention Journey","domain":"Assurance","etom_l2":"Customer Quality of Service","etom_l3":"Sentiment Analysis & Coaching","oda_component":"ODA Intelligence (Customer Analytics)","target_system":"Google Cloud Contact Center AI (CCAI)","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-15',
      csvDataset: getJourneyCsvDataset('j-cx-15'),
      directorateId: 'cx',
      subOrganization: 'Digital Self-Service, Mobile App & Device Lifecycle',
      title: 'Cross-Sell & Contract Renewal Concierge Journey',
      name: 'Cross-Sell & Contract Renewal Concierge Journey',
      code: 'CX-J15',
      description: 'Predicts contract expiration dates and dynamically offers tailored 5G & fiber upgrade proposals.',
      objective: 'Boost ARPU and secure multi-year contract renewals prior to expiration.',
      etomL2: 'Customer Retention & Loyalty',
      etomL3: 'Contract Renewal Automation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Maximize Customer Lifetime Value (CLTV) & End-to-End Satisfaction',
      steps: [
        {
                stepNumber: 1,
                name: "Cross-Sell & Contract Renewal Concierge Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Cross-Sell & Contract Renewal Concierge Journey.",
                systemInvolved: "BigQuery Customer Data Platform",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Contract Renewal Automation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "BigQuery Customer Data Platform",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'BigQuery Customer Data Platform',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-15","process_code":"CX-J15","process_name":"Cross-Sell & Contract Renewal Concierge Journey","domain":"Fulfillment","etom_l2":"Customer Retention & Loyalty","etom_l3":"Contract Renewal Automation","oda_component":"ODA Core Commerce","target_system":"BigQuery Customer Data Platform","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-16',
      csvDataset: getJourneyCsvDataset('j-cx-16'),
      directorateId: 'cx',
      subOrganization: 'Customer Experience Analytics & Retention Advocacy',
      title: 'Device Repair & Replacement Status Telemetry Journey',
      name: 'Device Repair & Replacement Status Telemetry Journey',
      code: 'CX-J16',
      description: 'Provides automated SMS updates, courier tracking, and loaner device activation during hardware repair.',
      objective: 'Maintain transparent communication during device servicing.',
      etomL2: 'Problem Handling',
      etomL3: 'Device Repair Lifecycle Management',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Engagement',
      keyTaskAlignment: 'Omnichannel Service Request Orchestration & Escalation',
      steps: [
        {
                stepNumber: 1,
                name: "Device Repair & Replacement Status Telemetry Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Device Repair & Replacement Status Telemetry Journey.",
                systemInvolved: "Asurion Platform / ServiceNow",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Device Repair Lifecycle Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement components.",
                systemInvolved: "Asurion Platform / ServiceNow",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Asurion Platform / ServiceNow',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-16","process_code":"CX-J16","process_name":"Device Repair & Replacement Status Telemetry Journey","domain":"Assurance","etom_l2":"Problem Handling","etom_l3":"Device Repair Lifecycle Management","oda_component":"ODA Engagement","target_system":"Asurion Platform / ServiceNow","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-17',
      csvDataset: getJourneyCsvDataset('j-cx-17'),
      directorateId: 'cx',
      subOrganization: 'Omni-Channel Customer Care & Contact Center',
      title: 'Family Plan Billing Split & Sub-Account Management Journey',
      name: 'Family Plan Billing Split & Sub-Account Management Journey',
      code: 'CX-J17',
      description: 'Enables sub-account creators to split data caps, set parental controls, and customize individual bill shares.',
      objective: 'Empower primary account holders with granular control over shared family plans.',
      etomL2: 'Account Management',
      etomL3: 'Sub-Account & Family Controls',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (Self-Care)',
      keyTaskAlignment: 'Maximize Customer Lifetime Value (CLTV) & End-to-End Satisfaction',
      steps: [
        {
                stepNumber: 1,
                name: "Family Plan Billing Split & Sub-Account Management Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Family Plan Billing Split & Sub-Account Management Journey.",
                systemInvolved: "Amdocs Billing & Revenue Management",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Sub-Account & Family Controls policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Self-Care) components.",
                systemInvolved: "Amdocs Billing & Revenue Management",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Amdocs Billing & Revenue Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-17","process_code":"CX-J17","process_name":"Family Plan Billing Split & Sub-Account Management Journey","domain":"Fulfillment","etom_l2":"Account Management","etom_l3":"Sub-Account & Family Controls","oda_component":"ODA Engagement (Self-Care)","target_system":"Amdocs Billing & Revenue Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-18',
      csvDataset: getJourneyCsvDataset('j-cx-18'),
      directorateId: 'cx',
      subOrganization: 'Digital Self-Service, Mobile App & Device Lifecycle',
      title: 'International Roaming Day-Pass Self-Service Activation Journey',
      name: 'International Roaming Day-Pass Self-Service Activation Journey',
      code: 'CX-J18',
      description: 'Detects foreign network latching and instantly sends one-click activation prompts for daily roaming passes.',
      objective: 'Prevent bill shock and monetize international travel seamlessly.',
      etomL2: 'Product Ordering Handling',
      etomL3: 'Roaming Activation Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Achieve 85%+ Autonomous Resolution on Digital Channels',
      steps: [
        {
                stepNumber: 1,
                name: "International Roaming Day-Pass Self-Service Activation Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for International Roaming Day-Pass Self-Service Activation Journey.",
                systemInvolved: "Syniverse Roaming Gateway",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Roaming Activation Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Syniverse Roaming Gateway",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Syniverse Roaming Gateway',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-18","process_code":"CX-J18","process_name":"International Roaming Day-Pass Self-Service Activation Journey","domain":"Fulfillment","etom_l2":"Product Ordering Handling","etom_l3":"Roaming Activation Management","oda_component":"ODA Core Commerce","target_system":"Syniverse Roaming Gateway","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-19',
      csvDataset: getJourneyCsvDataset('j-cx-19'),
      directorateId: 'cx',
      subOrganization: 'Customer Experience Analytics & Retention Advocacy',
      title: 'VIP Priority Service SLA Assurance & Concierge Journey',
      name: 'VIP Priority Service SLA Assurance & Concierge Journey',
      code: 'CX-J19',
      description: 'Flags high-value enterprise executives for expedited 24/7 dedicated support and priority NOC monitoring.',
      objective: 'Guarantee 99.99% service SLA for VIP subscribers.',
      etomL2: 'Customer QoS & SLA Management',
      etomL3: 'VIP Concierge Handling',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Engagement',
      keyTaskAlignment: 'Prevent Subscriber Churn through Proactive Intervention',
      steps: [
        {
                stepNumber: 1,
                name: "VIP Priority Service SLA Assurance & Concierge Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for VIP Priority Service SLA Assurance & Concierge Journey.",
                systemInvolved: "Salesforce Service Cloud",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies VIP Concierge Handling policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement components.",
                systemInvolved: "Salesforce Service Cloud",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Salesforce Service Cloud',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-19","process_code":"CX-J19","process_name":"VIP Priority Service SLA Assurance & Concierge Journey","domain":"Assurance","etom_l2":"Customer QoS & SLA Management","etom_l3":"VIP Concierge Handling","oda_component":"ODA Engagement","target_system":"Salesforce Service Cloud","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cx-20',
      csvDataset: getJourneyCsvDataset('j-cx-20'),
      directorateId: 'cx',
      subOrganization: 'Omni-Channel Customer Care & Contact Center',
      title: 'Autonomous Bill Inquiry & Usage Anomaly Explanation Journey',
      name: 'Autonomous Bill Inquiry & Usage Anomaly Explanation Journey',
      code: 'CX-J20',
      description: 'Uses generative AI to break down monthly bill variances, explaining roaming charges or one-time fees.',
      objective: 'Resolve billing queries automatically and decrease contact center call volume.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Bill Inquiry Resolution',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (Bot Platform)',
      keyTaskAlignment: 'Achieve 85%+ Autonomous Resolution on Digital Channels',
      steps: [
        {
                stepNumber: 1,
                name: "Autonomous Bill Inquiry & Usage Anomaly Explanation Event Ingestion",
                trigger: "Kafka Event Topic: cx.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Autonomous Bill Inquiry & Usage Anomaly Explanation Journey.",
                systemInvolved: "Amdocs Billing / Vertex AI",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cx-routing-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Bill Inquiry Resolution policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cx-billing-explainer"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Bot Platform) components.",
                systemInvolved: "Amdocs Billing / Vertex AI",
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
      primaryAgents: ["adk-cx-routing-optimizer","nocode-cx-billing-explainer"],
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
        sourceSystem: 'Amdocs Billing / Vertex AI',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cx-20","process_code":"CX-J20","process_name":"Autonomous Bill Inquiry & Usage Anomaly Explanation Journey","domain":"Fulfillment","etom_l2":"Customer Relationship Management","etom_l3":"Bill Inquiry Resolution","oda_component":"ODA Engagement (Bot Platform)","target_system":"Amdocs Billing / Vertex AI","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-cx-routing-optimizer',
      name: 'Smart IVR Routing Optimizer',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'IVR Optimization Specialist',
      description: 'Google ADK agent that analyzes caller profiles and routes calls to optimal care queues.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Smart IVR Routing Optimizer for CX. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_cx_adk_cx_routing_optimizer_action"],
      pythonCode: `from google.adk import Agent

def execute_cx_adk_cx_routing_optimizer_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "cx"}

agent = Agent(name="Smart_IVR_Routing_Optimizer", model="gemini-2.5-pro", tools=[execute_cx_adk_cx_routing_optimizer_action])`,
      adkCodeTemplate: {
        filename: 'adk_cx_routing_optimizer.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_cx_adk_cx_routing_optimizer_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "cx"}

agent = Agent(name="Smart_IVR_Routing_Optimizer", model="gemini-2.5-pro", tools=[execute_cx_adk_cx_routing_optimizer_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","CX Core API"]
    },
    {
      id: 'nocode-cx-billing-explainer',
      name: 'Autonomous Bill Inquiry Explainer',
      directorateId: 'cx',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Bill Inquiry Specialist',
      description: 'Gemini Enterprise prompt spec agent breaking down monthly billing variances for subscribers.',
      promptTemplate: `You are the Autonomous Bill Inquiry Explainer. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Autonomous Bill Inquiry Explainer. Enforce CX operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Autonomous Bill Inquiry Explainer',
      odaMapping: 'ODA Component: ODA Intelligence (Autonomous Bill Inquiry Explainer)'
    },

        {
      id: 'adk-cx-outage-notifier',
      name: 'Proactive Outage Communicator',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Low',
      category: 'Customer Engagement',
      role: 'Outage Notification Bot',
      description: 'Declarative Gemini agent that synthesizes NOC fiber cut alerts into subscriber SMS & push messages with goodwill offers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Proactive Outage Communication Assistant. Always adopt an empathetic, clear, and action-oriented tone. Highlight resolution times and immediate goodwill compensation.`,
      tools: ["execute_ericsson_enm_alarm_feed_action","query_ericsson_enm_alarm_feed","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_ericsson_enm_alarm_feed_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Ericsson ENM Alarm Feed", "target_id": target_id}

agent = Agent(name="Proactive_Outage_Communicator", model="gemini-2.5-pro", tools=[execute_ericsson_enm_alarm_feed_action])`,
      capabilities: ["SMS Generation","Goodwill Offer Formatting","Multilingual Translation"],
      dataSources: ["Ericsson ENM Alarm Feed","Amdocs Customer Database"]
    },
    {
      id: 'adk-cx-compensation-orchestrator',
      name: 'Goodwill Compensation Orchestrator',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'High',
      category: 'Financial Remediation',
      role: 'Compensation Automation Specialist',
      description: 'Google ADK Python agent that validates outage durations against SLA thresholds and posts bill credits directly to SAP S/4HANA.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Google ADK Customer Compensation Orchestrator. You calculate bill credits based on SLA outage durations and execute financial transactions via SAP and Amdocs APIs.`,
      tools: ['calculate_sla_credit', 'post_sap_credit_memo', 'update_amdocs_account_balance'],
      pythonCode: `from google.genai import types
from google.adk import Agent, Tool, Runner

def calculate_sla_credit(outage_hours: float, monthly_arpu: float) -> dict:
    """Calculates compensation amount based on tier rules."""
    credit = round((monthly_arpu / 720.0) * outage_hours * 2.5, 2)
    return {"calculated_credit_usd": max(credit, 10.0)}

def post_sap_credit_memo(customer_id: str, credit_usd: float) -> dict:
    """Posts financial credit to SAP S/4HANA Ledger."""
    return {"sap_document_id": "DOC-991823", "status": "POSTED_SUCCESSFULLY"}

compensation_agent = Agent(
    name="CX_Goodwill_Compensation_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Validate outage impacts and execute SAP financial credits.",
    tools=[calculate_sla_credit, post_sap_credit_memo]
)

runner = Runner(agent=compensation_agent)`,
      adkCodeTemplate: {
        filename: 'cx_goodwill_compensation.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.genai import types\nfrom google.adk import Agent, Tool, Runner\n\ndef calculate_sla_credit(outage_hours: float, monthly_arpu: float) -> dict:\n    credit = round((monthly_arpu / 720.0) * outage_hours * 2.5, 2)\n    return {"calculated_credit_usd": max(credit, 10.0)}\n\ndef post_sap_credit_memo(customer_id: str, credit_usd: float) -> dict:\n    return {"sap_document_id": "DOC-991823", "status": "POSTED_SUCCESSFULLY"}\n\nagent = Agent(name="CX_Goodwill_Compensation_Orchestrator", model="gemini-2.5-pro", tools=[calculate_sla_credit, post_sap_credit_memo])`
      },
      capabilities: ['SLA Credit Calculation', 'SAP Financial Posting', 'Multi-System Synchronization'],
      dataSources: ['SAP S/4HANA Finance', 'Amdocs Billing', 'NOC Alarm History']
    },
    {
      id: 'nocode-cx-churn-retention',
      name: 'VIP Churn Retention Specialist',
      directorateId: 'cx',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Customer Loyalty',
      role: 'Retention Offer Engine',
      description: 'Gemini Enterprise prompt spec agent generating personalized retention proposals for high-value subscribers.',
      promptTemplate: `You are the Telco VIP Retention Specialist. Analyze subscriber churn risk vectors and formulate the most cost-effective retention package including handset discounts and 5G plan perks.`,
      geminiPromptSpec: {
        systemInstruction: `Formulate hyper-personalized retention packages balancing subscriber LTV against margin impact.`,
        capabilities: ['Retention Proposal Generation', 'Margin Analysis', 'Concierge Scripting'],
        dataSourceBindings: ['Salesforce CRM', 'BigQuery CDP']
      },
      mcpTools: ['salesforce.mcp.query_records', 'bigquery.mcp.execute_query'],
      capabilities: ['Retention Proposal Generation', 'Margin Analysis', 'Concierge Scripting'],
      dataSources: ['Salesforce CRM', 'BigQuery CDP'],
      etomMapping: 'eTOM L2: Customer Retention & Loyalty / L3: Predictive Churn Prevention',
      odaMapping: 'ODA Component: ODA Intelligence (Customer Analytics)'
    },
    {
      id: 'adk-cx-esim-provisioner',
      name: 'eSIM SM-DP+ Automation Orchestrator',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Network Fulfillment',
      role: 'eSIM Provisioner',
      description: 'Google ADK Python agent interacting with Thales SM-DP+ servers to release profile packages and trigger over-the-air installs.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the eSIM Provisioning Orchestrator. Intersect GSMA TAC validation with Thales SM-DP+ activation protocols.`,
      tools: ['validate_eid_format', 'request_smdp_profile', 'push_ota_notification'],
      pythonCode: `from google.adk import Agent

def request_smdp_profile(eid: str, imei: str) -> dict:
    return {"activation_code": f"LPA:1$smdp.telecom.com${'${'}eid[:12]}", "status": "RELEASED"}

agent = Agent(name="eSIM_Provisioner", model="gemini-2.5-pro", tools=[request_smdp_profile])`,
      capabilities: ['GSMA EID Validation', 'SM-DP+ Integration', 'OTA Activation Push'],
      dataSources: ['Thales SM-DP+ Server', 'GSMA TAC Database']
    },
        {
      id: 'adk-cx-bill-explainer',
      name: 'Conversational Bill Explainer',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Low',
      category: 'Billing Assistant',
      role: 'Bill Explainer Bot',
      description: 'Generates line-item invoice comparisons and explains fee variances in simple conversational English.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Provide friendly, transparent bill comparisons. Highlight any unexpected usage charges with timestamps.`,
      tools: ["execute_amdocs_billing_system_action","query_amdocs_billing_system","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_amdocs_billing_system_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Amdocs Billing System", "target_id": target_id}

agent = Agent(name="Conversational_Bill_Explainer", model="gemini-2.5-pro", tools=[execute_amdocs_billing_system_action])`,
      capabilities: ["Invoice Parsing","Variance Explanation","Dispute Link Generation"],
      dataSources: ["Amdocs Billing System"]
    },
    {
      id: 'adk-cx-qa-auditor',
      name: 'Call Center Speech QA & Sentiment Auditor',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'High',
      category: 'Quality Assurance',
      role: 'QA Analyst Agent',
      description: 'Google ADK agent auditing 100% of contact center call transcripts for regulatory compliance and representative sentiment.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit call transcripts against mandatory regulatory checklists and calculate sentiment shift trajectories.`,
      tools: ['parse_call_audio', 'score_script_compliance', 'generate_coaching_card'],
      pythonCode: `from google.adk import Agent

def score_script_compliance(transcript: str) -> dict:
    return {"compliance_score": 95, "missing_clauses": []}

agent = Agent(name="QA_Auditor", model="gemini-2.5-pro", tools=[score_script_compliance])`,
      capabilities: ['Speech-to-Text Diarization', 'Sentiment Trajectory Tracking', 'Compliance Scoring'],
      dataSources: ['Genesys Call Stream', 'Google Cloud Speech API']
    },
        {
      id: 'adk-cx-roaming-assistant',
      name: 'Global Roaming Travel Assistant',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Low',
      category: 'Travel & Roaming',
      role: 'Roaming Assistant',
      description: 'Sends localized welcome messages upon international attach and presents optimal pass options.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Deliver helpful travel instructions and local network setup advice.`,
      tools: ["execute_hlr_hss_attach_stream_action","query_hlr_hss_attach_stream","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_hlr_hss_attach_stream_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "HLR/HSS Attach Stream", "target_id": target_id}

agent = Agent(name="Global_Roaming_Travel_Assistant", model="gemini-2.5-pro", tools=[execute_hlr_hss_attach_stream_action])`,
      capabilities: ["SMS Formatting","Roaming Tariff Lookup","Auto-Pass Suggestion"],
      dataSources: ["HLR/HSS Attach Stream","Tariff Catalog"]
    },
    {
      id: 'adk-cx-broadband-diagnostician',
      name: 'Home Broadband & Wi-Fi Diagnostic Agent',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Technical Support',
      role: 'Wi-Fi Diagnostician',
      description: 'Executes TR-069 ACS commands to optimize Wi-Fi channels and troubleshoot GPON modem performance.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Diagnose home broadband gateway performance and trigger remote radio channel optimization.`,
      tools: ['query_acs_telemetry', 'reconfigure_wifi_channel', 'run_speedtest_probe'],
      pythonCode: `from google.adk import Agent

def reconfigure_wifi_channel(cpe_mac: str, target_channel: int) -> dict:
    return {"cpe_mac": cpe_mac, "status": "CHANNEL_UPDATED", "new_channel": target_channel}

agent = Agent(name="Wi-Fi_Diagnostician", model="gemini-2.5-pro", tools=[reconfigure_wifi_channel])`,
      capabilities: ['TR-069 ACS Control', 'RF Interference Analysis', 'Remote Gateway Reboot'],
      dataSources: ['Incognito ACS', 'TR-069 Data Stream']
    },
        {
      id: 'adk-cx-upsell-advisor',
      name: 'Family Plan Upsell Advisor',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Low',
      category: 'Sales & Expansion',
      role: 'Upsell Advisor',
      description: 'Calculates bundled savings for household accounts with multiple standalone lines.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Highlight savings and extra perks like streaming passes clearly.`,
      tools: ["execute_cdp_household_graph_action","query_cdp_household_graph","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_cdp_household_graph_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "CDP Household Graph", "target_id": target_id}

agent = Agent(name="Family_Plan_Upsell_Advisor", model="gemini-2.5-pro", tools=[execute_cdp_household_graph_action])`,
      capabilities: ["Savings Calculation","Perk Formatting","Offer Banner Creation"],
      dataSources: ["CDP Household Graph","Product Catalog"]
    },
    {
      id: 'adk-cx-credit-evaluator',
      name: 'Prepaid-to-Postpaid Credit Evaluator',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'High',
      category: 'Credit Assessment',
      role: 'Credit Risk Evaluator',
      description: 'Analyzes prepaid top-up stability and queries credit bureau APIs for instant postpaid approval.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Evaluate prepaid payment history to compute Telco Credit Grade for zero-deposit postpaid migration.`,
      tools: ['analyze_topup_history', 'query_experian_score', 'generate_postpaid_offer'],
      pythonCode: `from google.adk import Agent

def analyze_topup_history(msisdn: str) -> dict:
    return {"consistency_score": 0.95, "avg_monthly_spend": 55.0}

agent = Agent(name="Credit_Evaluator", model="gemini-2.5-pro", tools=[analyze_topup_history])`,
      capabilities: ['Prepaid History Analytics', 'Credit Bureau Integration', 'Automated Risk Grading'],
      dataSources: ['Amdocs Prepaid Engine', 'Experian Credit API']
    },
    {
      id: 'adk-cx-fraud-shield',
      name: 'SIM Swap Identity Security Shield',
      directorateId: 'cx',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Fraud & Security',
      role: 'Fraud Prevention Specialist',
      description: 'Evaluates real-time SIM replacement risk and triggers biometric identity verification challenges.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Protect customer accounts against unauthorized SIM hijack by combining behavioral risk scoring with biometric validation.`,
      tools: ['score_sim_swap_risk', 'trigger_biometric_challenge', 'notify_camara_banking_api'],
      pythonCode: `from google.adk import Agent

def score_sim_swap_risk(ip_address: str, geo_location: str) -> dict:
    return {"risk_score": 0.92, "recommendation": "REQUIRE_BIOMETRIC_CHECK"}

agent = Agent(name="SIM_Fraud_Shield", model="gemini-2.5-pro", tools=[score_sim_swap_risk])`,
      capabilities: ['Fraud Risk Scoring', 'Biometric Facial Match', 'GSMA CAMARA Integration'],
      dataSources: ['FraudGuard Engine', 'GSMA CAMARA SIM Swap API']
    }
,
    {
      id: 'nocode-cx-feedback-summarizer',
      name: 'Customer NPS & Sentiment Trend Summarizer',
      directorateId: 'cx',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Customer Analytics',
      role: 'Sentiment Trend Analyst',
      description: "Gemini Enterprise prompt spec agent analyzing BigQuery post-call survey scores to post weekly sentiment dashboards in Teams.",
      promptTemplate: "You are the Customer NPS & Sentiment Trend Summarizer. Aggregate survey responses and CSAT scores stored in BigQuery, summarize root causes of negative sentiment, and post weekly executive briefings in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Aggregate post-interaction CSAT scores from BigQuery, perform sentiment synthesis, and post executive summary cards to Microsoft Teams.",
        capabilities: ["NPS Score Aggregation","Sentiment Text Synthesis","Teams Executive Briefing"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["NPS Score Aggregation","Sentiment Text Synthesis","Teams Executive Briefing"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Customer Relationship Management / L3: Voice of Customer Analysis",
      odaMapping: "ODA Component: Customer Management"
    },
    {
      id: 'nocode-cx-escalation-handler',
      name: 'Omnichannel VIP Escalation Briefing Bot',
      directorateId: 'cx',
      type: 'no-code',
      complexity: 'High',
      category: 'Escalation Management',
      role: 'VIP Concierge Handler',
      description: "No-Code agent compiling VIP complaint context from OneDrive SLAs and broadcasting urgent alert threads in Teams.",
      promptTemplate: "You are the Omnichannel VIP Escalation Briefing Bot. When an enterprise account files a Tier-3 complaint, extract their SLA tier from Microsoft OneDrive and notify duty managers in Microsoft Teams with account history.",
      geminiPromptSpec: {
        systemInstruction: "Retrieve VIP customer agreement terms from Microsoft OneDrive and notify on-call executives in Microsoft Teams with context-rich escalation briefs.",
        capabilities: ["VIP SLA Extraction","Complaint Context Synthesis","Teams Urgent Escalation"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["VIP SLA Extraction","Complaint Context Synthesis","Teams Urgent Escalation"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Problem Handling / L3: Executive Customer Escalation",
      odaMapping: "ODA Component: Customer Problem Management"
    },
    {
      id: 'nocode-cx-campaign-reviewer',
      name: 'Digital Engagement Campaign Reviewer',
      directorateId: 'cx',
      type: 'no-code',
      complexity: 'Low',
      category: 'Marketing CX',
      role: 'Campaign Quality Reviewer',
      description: "No-Code agent evaluating campaign conversions in BigQuery against creative assets stored in OneDrive.",
      promptTemplate: "You are the Digital Engagement Campaign Reviewer. Query campaign conversion metrics from BigQuery, correlate them with marketing collateral in OneDrive, and report performance insights.",
      geminiPromptSpec: {
        systemInstruction: "Cross-reference campaign performance analytics in BigQuery with copy briefs in Microsoft OneDrive to identify highest converting messaging angles.",
        capabilities: ["Campaign Conversion Querying","Creative Asset Correlation","CX Performance Reporting"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.search_files","drive.mcp.read_document"],
      capabilities: ["Campaign Conversion Querying","Creative Asset Correlation","CX Performance Reporting"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Marketing Fulfillment / L3: Campaign Performance Tracking",
      odaMapping: "ODA Component: Campaign Management"
    }
  ]
};
