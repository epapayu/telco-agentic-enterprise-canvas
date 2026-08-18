import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const partnerEcosystemDirectorate: Directorate = {
  id: 'partner_ecosystem',
  name: 'Strategic Sourcing, Procurement & Partner Ecosystem',
  title: 'Strategic Sourcing, Procurement & Partner Ecosystem',
  code: 'PARTNER',
  acronym: 'ECOSYSTEM',
  icon: 'Network',
  color: 'from-teal-500 to-emerald-600',
  bgGlow: 'rgba(20, 184, 166, 0.15)',
  description: 'Governs strategic sourcing, 5G equipment RFP tender evaluation, Tier-1 vendor performance scorecards, GSMA CAMARA API monetization, and B2B2X multi-party revenue settlements.',
  leadRole: 'Chief Procurement Officer & Head of Ecosystem',
  leaderTitle: 'Chief Procurement Officer',
  subOrganizations: [
    'Strategic Sourcing & Vendor Scorecard Governance',
    'Open API (GSMA CAMARA) & Developer Ecosystem',
    'Cloud Marketplace & SaaS Partner Enablement',
    'System Integrator & Co-Selling Alliances'
  ],
  kpis: [
    { name: 'RFP Cycle Reduction', value: '-65%', trend: 'Fast-Track' },
    { name: 'Vendor SLA Audit Compliance', value: '98.4%', trend: '+3.1%' },
    { name: 'Active API Developers', value: '18,400', trend: '+35%' }
  ],
  keyObjectives: [
    'Automate 5G Network Equipment RFP Tender Parsing & Commercial Bid Evaluation',
    'Execute Continuous Tier-1 Vendor Performance Audits & QBR Scorecards',
    'Monetize 5G Programmable Network APIs via GSMA CAMARA Standards'
  ],
  keyTasks: [
    '5G Equipment RFP Tender Proposal Parsing & Technical Bid Scoring',
    'Tier-1 Network Vendor Performance Scorecard & QBR Audit Execution',
    'Developer API Portal Onboarding & GSMA CAMARA Key Issuance'
  ],
  etomFocus: ['Supplier/Partner Relationship Management', 'Partner Performance Management', 'API Monetization'],
  odaFocus: ['ODA Procurement & Governance', 'ODA Core Commerce (Multi-Party Settlement)'],
  journeys: [
    {
      id: 'j-partner-01',
      csvDataset: getJourneyCsvDataset('j-partner-01'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Open API (GSMA CAMARA) & Developer Ecosystem',
      title: 'Developer API Portal Onboarding & GSMA CAMARA Key Issuance',
      name: 'Developer API Portal Onboarding & GSMA CAMARA Key Issuance',
      code: 'PARTNER-J01',
      description: 'Zero-touch onboarding of third-party developers, issuing OAuth2 API keys for GSMA CAMARA SIM Swap and Device Location APIs.',
      objective: 'Onboard new API developers in under 15 minutes with instant sandbox key generation.',
      etomL2: 'Business Relationship Management',
      etomL3: 'Developer API Portal Onboarding',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Developer Portal)',
      keyTaskAlignment: 'Developer API Portal Onboarding & GSMA CAMARA Key Issuance',
      steps: [
        {
          stepNumber: 1,
          name: 'Developer Registration Ingest',
          trigger: 'FinTech developer signs up on Telco Developer Portal',
          actor: 'BSS',
          description: 'Verify developer company registration and tax ID.',
          systemInvolved: 'Google Cloud Apigee Developer Portal / Stripe Identity',
          action: 'Validate developer organization.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-partner-onboarding-reviewer'
        },
        {
          stepNumber: 2,
          name: 'CAMARA OAuth2 Client ID & Secret Generation',
          trigger: 'Registration validated',
          actor: 'BSS',
          description: 'Generate OAuth2 client credentials and assign 10,000 call monthly free sandbox quota.',
          systemInvolved: 'Google Cloud Apigee API Management Platform',
          action: 'Issue CAMARA API keys.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-partner-api-onboarder'
        },
        {
          stepNumber: 3,
          name: 'Interactive API Sandbox Access Grant',
          trigger: 'Keys generated',
          actor: 'BSS',
          description: 'Grant access to interactive Postman collection and Mock CAMARA API sandbox.',
          systemInvolved: 'Apigee Developer Portal / Postman Gateway',
          action: 'Publish sandbox access credentials.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-api-onboarder', 'nocode-partner-onboarding-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 40,
        opexSavingsUSD: 200000,
        churnReductionPercent: 5,
        csatUpliftPoints: 8,
        mttrReduction: '-40%',
        opexSavings: '$200,000',
        churnReduction: '-5%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Apigee Developer Portal',
        format: 'json',
        content: JSON.stringify({
          developer_id: "DEV-PAYSAFE-FINTECH-01",
          assigned_apis: ["GSMA_CAMARA_SIM_SWAP_V1", "GSMA_CAMARA_LOCATION_V1"],
          sandbox_quota_calls_monthly: 10000,
          oauth_client_id: "client_9901823_prod",
          onboarding_duration_minutes: 11,
          status: "KEYS_ISSUED_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-02',
      csvDataset: getJourneyCsvDataset('j-partner-02'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Cloud Marketplace & SaaS Partner Enablement',
      title: 'Enterprise Marketplace Application Licensing & Rev-Share',
      name: 'Enterprise Marketplace Application Licensing & Rev-Share',
      code: 'PARTNER-J02',
      description: 'Manages 70/30 revenue-share settlements for third-party enterprise B2B SaaS applications sold on Telco Marketplace.',
      objective: 'Automate multi-vendor B2B marketplace licensing and financial revenue-share splits.',
      etomL2: 'Partner Performance Management',
      etomL3: 'Marketplace Rev-Share Settlement',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Marketplace Billing)',
      keyTaskAlignment: 'B2B2X Multi-Party Solution Revenue Settlement & Royalty Split',
      steps: [
        {
          stepNumber: 1,
          name: 'Marketplace Software Purchase Event',
          trigger: 'Enterprise client buys 100 licenses of "Cisco Webex" via Telco Portal',
          actor: 'BSS',
          description: 'Capture total purchase amount ($25,000/yr).',
          systemInvolved: 'Salesforce B2B Commerce / Amdocs Billing',
          action: 'Record marketplace transaction.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-partner-settlement-reporter'
        },
        {
          stepNumber: 2,
          name: '70/30 Revenue Share Split Calculation',
          trigger: 'Purchase recorded',
          actor: 'BSS',
          description: 'Calculate 70% vendor payout ($17,500 to Cisco) and 30% Telco margin ($7,500).',
          systemInvolved: 'SAP S/4HANA Finance / AppDirect Engine',
          action: 'Calculate partner rev-share ledger entries.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-partner-revshare-settler'
        },
        {
          stepNumber: 3,
          name: 'Partner ACH Payout & License Delivery',
          trigger: 'Rev-share calculated',
          actor: 'BSS',
          description: 'Disburse $17,500 to Cisco vendor account and deliver software license keys to enterprise customer.',
          systemInvolved: 'SAP S/4HANA / Cisco Partner Portal',
          action: 'Complete marketplace transaction.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-revshare-settler', 'nocode-partner-settlement-reporter'],
      businessImpactMetrics: {
        mttrReductionPercent: 43.9,
        opexSavingsUSD: 255000,
        churnReductionPercent: 4.7,
        csatUpliftPoints: 8.9,
        mttrReduction: '-43.9%',
        opexSavings: '$255,000',
        churnReduction: '-4.7%',
        csatUplift: '+8.9 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce Commerce & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          marketplace_order_id: "MKT-CISCO-990182",
          gross_sale_usd: 25000.00,
          vendor_payout_70pct_usd: 17500.00,
          telco_margin_30pct_usd: 7500.00,
          software_vendor: "Cisco Systems Inc",
          status: "REVENUE_SPLIT_AND_PAID"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-03',
      csvDataset: getJourneyCsvDataset('j-partner-03'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Cloud Marketplace & SaaS Partner Enablement',
      title: 'B2B2X Multi-Party Solution Revenue Settlement',
      name: 'B2B2X Multi-Party Solution Revenue Settlement',
      code: 'PARTNER-J03',
      description: 'Settles multi-party financial split between Telco (5G connectivity), Drone Vendor (hardware), and AI Cloud Partner (analytics) for Smart Agriculture deal.',
      objective: 'Orchestrate complex B2B2X multi-party revenue distribution automatically.',
      etomL2: 'Financial Management',
      etomL3: 'B2B2X Multi-Party Settlement',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (B2B2X Settlement)',
      keyTaskAlignment: 'B2B2X Multi-Party Solution Revenue Settlement & Royalty Split',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Party Smart Agriculture Invoice Receipt',
          trigger: 'Agricultural Enterprise pays $120,000 annual B2B2X solution invoice',
          actor: 'BSS',
          description: 'Ingest single customer payment for 3-party bundled solution.',
          systemInvolved: 'Amdocs Billing / SAP S/4HANA Finance',
          action: 'Lock payment allocation in settlement ledger.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-partner-settlement-reporter'
        },
        {
          stepNumber: 2,
          name: 'Contractual Royalty Split Execution',
          trigger: 'Payment locked',
          actor: 'BSS',
          description: 'Execute split: Telco Connectivity ($48k), Skydio Drones ($42k), Climate AI Software ($30k).',
          systemInvolved: 'Gemini Multi-Party Settlement Agent',
          action: 'Generate 3 vendor payout vouchers.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-partner-b2b2x-settler'
        },
        {
          stepNumber: 3,
          name: 'Multi-Party Direct Disbursement',
          trigger: 'Payout vouchers generated',
          actor: 'BSS',
          description: 'Execute wire transfers to Skydio and Climate AI bank accounts.',
          systemInvolved: 'SAP S/4HANA / SWIFT Gateway',
          action: 'Complete multi-party settlement.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-b2b2x-settler', 'nocode-partner-settlement-reporter'],
      businessImpactMetrics: {
        mttrReductionPercent: 47.8,
        opexSavingsUSD: 310000,
        churnReductionPercent: 4.3,
        csatUpliftPoints: 9.8,
        mttrReduction: '-47.8%',
        opexSavings: '$310,000',
        churnReduction: '-4.3%',
        csatUplift: '+9.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Billing & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          solution_name: "Smart Agriculture 5G Drone Analytics",
          total_collected_usd: 120000.00,
          telco_connectivity_share_usd: 48000.00,
          skydio_drone_share_usd: 42000.00,
          climate_ai_share_usd: 30000.00,
          settlement_status: "ALL_PARTIES_PAID"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-04',
      csvDataset: getJourneyCsvDataset('j-partner-04'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Open API (GSMA CAMARA) & Developer Ecosystem',
      title: 'Edge Compute App Store Developer Verification',
      name: 'Edge Compute App Store Developer Verification',
      code: 'PARTNER-J04',
      description: 'Audits containerized edge apps submitted by third-party ISVs for memory leaks and security vulnerabilities before publishing to Edge App Store.',
      objective: 'Ensure zero-trust security and stability for third-party MEC edge applications.',
      etomL2: 'Partner Performance Management',
      etomL3: 'ISV Edge App Certification',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Edge App Certification)',
      keyTaskAlignment: 'Edge Compute App Store Developer Verification & Sandbox Testing',
      steps: [
        {
          stepNumber: 1,
          name: 'ISV Edge App Container Upload',
          trigger: 'AI Startup uploads "Smart Vision Traffic Control" container image',
          actor: 'BSS',
          description: 'Receive Helm chart and Docker image package.',
          systemInvolved: 'Google Artifact Registry / Telco Developer Portal',
          action: 'Initiate ISV app verification sandbox.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-partner-onboarding-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Sandbox Performance & Vulnerability Scan',
          trigger: 'Package received',
          actor: 'BSS',
          description: 'Run 2-hour sandbox stress test analyzing CPU/vRAM limits and scanning for CVEs.',
          systemInvolved: 'Tenable.io / Google Cloud Sandbox',
          action: 'Pass security and performance gate (Result: Zero Critical CVEs).',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-partner-isv-certifier'
        },
        {
          stepNumber: 3,
          name: 'Edge App Store Listing Publication',
          trigger: 'Sandbox test passed',
          actor: 'BSS',
          description: 'Publish app to Enterprise Edge App Store catalog for B2B client one-click deployment.',
          systemInvolved: 'Telco B2B Marketplace Catalog',
          action: 'Publish certified ISV application.',
          tmfApi: 'TMF620 Product Catalog'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-isv-certifier', 'nocode-partner-onboarding-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 365000,
        churnReductionPercent: 4,
        csatUpliftPoints: 10.7,
        mttrReduction: '-51.7%',
        opexSavings: '$365,000',
        churnReduction: '-4%',
        csatUplift: '+10.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Artifact Registry & Tenable',
        format: 'json',
        content: JSON.stringify({
          isv_name: "VisionAI Robotics Inc",
          app_name: "Smart Vision Traffic Control v2.1",
          sandbox_test_duration_hrs: 2,
          critical_cves_found: 0,
          ram_leak_detected: false,
          certification_status: "CERTIFIED_FOR_EDGE_APP_STORE"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-05',
      csvDataset: getJourneyCsvDataset('j-partner-05'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Open API (GSMA CAMARA) & Developer Ecosystem',
      title: 'Partner API Rate Limit Breach & Escalation',
      name: 'Partner API Rate Limit Breach & Escalation',
      code: 'PARTNER-J05',
      description: 'Detects third-party partner exceeding agreed API call quotas and auto-upgrades developer tier to higher monetization tier.',
      objective: 'Monetize API quota bursts seamlessly without breaking developer integrations.',
      etomL2: 'Partner Performance Management',
      etomL3: 'API Quota Monetization',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (API Monetization)',
      keyTaskAlignment: 'Developer API Portal Onboarding & GSMA CAMARA Key Issuance',
      steps: [
        {
          stepNumber: 1,
          name: 'API Quota Threshold Breach Alert',
          trigger: 'Ride-Share Partner reaches 100% of 1M/month CAMARA Location API quota',
          actor: 'BSS',
          description: 'Detect quota exhaustion on developer client ID.',
          systemInvolved: 'Google Cloud Apigee API Management Platform',
          action: 'Raise API Quota Exhaustion alert.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-partner-sla-tracker'
        },
        {
          stepNumber: 2,
          name: 'Auto-Upgrade Tier Recommendation',
          trigger: 'Alert raised',
          actor: 'BSS',
          description: 'Offer auto-upgrade to 5M/month Enterprise API Tier with 20% volume discount.',
          systemInvolved: 'Gemini Developer Monetization Assistant',
          action: 'Send interactive upgrade prompt to developer contact.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-partner-api-monetizer'
        },
        {
          stepNumber: 3,
          name: 'Instant Quota Increase & Billing Update',
          trigger: 'Developer accepts tier upgrade',
          actor: 'BSS',
          description: 'Increase Apigee rate limit to 5M calls/month and update monthly subscription charge.',
          systemInvolved: 'Google Cloud Apigee / Amdocs Billing',
          action: 'Commit upgraded API tier contract.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-api-monetizer', 'nocode-partner-sla-tracker'],
      businessImpactMetrics: {
        mttrReductionPercent: 55.6,
        opexSavingsUSD: 420000,
        churnReductionPercent: 3.7,
        csatUpliftPoints: 11.6,
        mttrReduction: '-55.6%',
        opexSavings: '$420,000',
        churnReduction: '-3.7%',
        csatUplift: '+11.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Apigee & Amdocs Billing',
        format: 'json',
        content: JSON.stringify({
          developer_id: "DEV-RIDESHARE-GLOBAL",
          api_name: "GSMA_CAMARA_LOCATION_V1",
          previous_quota: "1M_CALLS_MONTHLY",
          upgraded_quota: "5M_CALLS_MONTHLY",
          new_mrc_usd: 4500.00,
          status: "QUOTA_UPGRADED_AUTONOMOUSLY"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-06',
      csvDataset: getJourneyCsvDataset('j-partner-06'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'System Integrator & Co-Selling Alliances',
      title: 'Co-Marketing Campaign Fund Approval & Claims Audit',
      name: 'Co-Marketing Campaign Fund Approval & Claims Audit',
      code: 'PARTNER-J06',
      description: 'Audits retail partner co-marketing ad campaigns (Apple/Samsung 5G promos) and reimburses 50% Marketing Development Funds (MDF).',
      objective: 'Streamline partner MDF fund management and proof-of-performance verification.',
      etomL2: 'Business Relationship Management',
      etomL3: 'Partner MDF Fund Audit',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (MDF Governance)',
      keyTaskAlignment: 'B2B2X Multi-Party Solution Revenue Settlement & Royalty Split',
      steps: [
        {
          stepNumber: 1,
          name: 'Partner MDF Claim Submission',
          trigger: 'Retailer Best Buy submits $50,000 MDF reimbursement claim for 5G TV ad',
          actor: 'BSS',
          description: 'Ingest proof of performance (TV ad tear sheet & media buy invoices).',
          systemInvolved: 'Salesforce Partner Relationship Management (PRM)',
          action: 'Initiate MDF proof-of-performance audit.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-partner-settlement-reporter'
        },
        {
          stepNumber: 2,
          name: 'Proof-of-Performance AI Media Audit',
          trigger: 'Claim submitted',
          actor: 'BSS',
          description: 'Verify Telco brand logo placement and 5G messaging in submitted TV ad video file.',
          systemInvolved: 'Gemini Media Vision AI / Salesforce PRM',
          action: 'Pass proof-of-performance audit (Result: 100% Compliant).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-partner-mdf-auditor'
        },
        {
          stepNumber: 3,
          name: 'MDF Reimbursement Disbursement',
          trigger: 'Audit passed',
          actor: 'BSS',
          description: 'Reimburse $25,000 (50% MDF match) to Best Buy vendor ledger in SAP.',
          systemInvolved: 'SAP S/4HANA Finance',
          action: 'Disburse partner MDF credit.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-mdf-auditor', 'nocode-partner-settlement-reporter'],
      businessImpactMetrics: {
        mttrReductionPercent: 59.4,
        opexSavingsUSD: 480000,
        churnReductionPercent: 3.3,
        csatUpliftPoints: 12.4,
        mttrReduction: '-59.4%',
        opexSavings: '$480,000',
        churnReduction: '-3.3%',
        csatUplift: '+12.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce PRM & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          partner_name: "Best Buy Co Inc",
          mdf_claim_id: "MDF-CLAIM-2026-9018",
          total_ad_spend_usd: 50000.00,
          reimbursement_match_usd: 25000.00,
          brand_guideline_compliance: "VERIFIED_100PCT",
          status: "MDF_REIMBURSEMENT_PAID"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-07',
      csvDataset: getJourneyCsvDataset('j-partner-07'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Strategic Sourcing & Vendor Scorecard Governance',
      title: 'IoT Hardware Vendor Device Certification',
      name: 'IoT Hardware Vendor Device Certification',
      code: 'PARTNER-J07',
      description: 'Tests new third-party 5G IoT tracker module in Telco lab environment to grant "Network Certified" stamp before mass sales.',
      objective: 'Ensure zero network interference from third-party 5G IoT devices.',
      etomL2: 'Partner Performance Management',
      etomL3: 'IoT Hardware Network Certification',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Device Certification)',
      keyTaskAlignment: 'Edge Compute App Store Developer Verification & Sandbox Testing',
      steps: [
        {
          stepNumber: 1,
          name: 'IoT Hardware Lab Test Submission',
          trigger: 'Quectel submits 5G RedCap IoT module for network certification',
          actor: 'BSS',
          description: 'Receive hardware sample and 3GPP conformance test reports.',
          systemInvolved: 'Telco Device Certification Portal / Anritsu Lab Test Rig',
          action: 'Initiate automated lab RF testing.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-partner-onboarding-reviewer'
        },
        {
          stepNumber: 2,
          name: 'RF Emission & Protocol Conformance Test',
          trigger: 'Lab test started',
          actor: 'Network',
          description: 'Run 48-hour automated RF spurious emission and SIM OTA registration tests.',
          systemInvolved: 'Anritsu MT8821C Radio Communication Analyzer',
          action: 'Pass 3GPP Rel-17 compliance gates.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-partner-iot-hardware-certifier'
        },
        {
          stepNumber: 3,
          name: 'Certified TAC Registration & Badge Issue',
          trigger: 'Compliance passed',
          actor: 'BSS',
          description: 'Register device TAC in network HSS whitelist and issue official "Telco 5G Certified" badge.',
          systemInvolved: 'GSMA TAC Database / Amdocs Inventory',
          action: 'Publish device certification record.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-iot-hardware-certifier', 'nocode-partner-onboarding-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 63.3,
        opexSavingsUSD: 535000,
        churnReductionPercent: 3,
        csatUpliftPoints: 13.3,
        mttrReduction: '-63.3%',
        opexSavings: '$535,000',
        churnReduction: '-3%',
        csatUplift: '+13.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Anritsu Test System & GSMA TAC Database',
        format: 'json',
        content: JSON.stringify({
          vendor_name: "Quectel Wireless Solutions",
          module_model: "Rx500Q-EM 5G RedCap",
          "3gpp_standard": "Rel-17 5G RedCap",
          rf_spurious_emissions_result: "PASS",
          tac_assigned: "86901823",
          status: "DEVICE_OFFICIALLY_CERTIFIED"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-08',
      csvDataset: getJourneyCsvDataset('j-partner-08'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Strategic Sourcing & Vendor Scorecard Governance',
      title: 'FinTech Payment Gateway Integration Health Check',
      name: 'FinTech Payment Gateway Integration Health Check',
      code: 'PARTNER-J08',
      description: 'Monitors real-time API latency and success rates for PayPal and Apple Pay checkout integrations.',
      objective: 'Maintain 99.99% payment gateway API success rate during peak sales events.',
      etomL2: 'Partner Performance Management',
      etomL3: 'Payment Gateway Partner Health',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Core Commerce (Payment Health)',
      keyTaskAlignment: 'Developer API Portal Onboarding & GSMA CAMARA Key Issuance',
      steps: [
        {
          stepNumber: 1,
          name: 'Payment API Latency Monitoring',
          trigger: 'PayPal payment gateway latency spikes to 4.2s (Threshold: 1.0s)',
          actor: 'BSS',
          description: 'Detect synthetic transaction probe slowdown on PayPal API endpoint.',
          systemInvolved: 'Datadog Synthetic Probes / Google Cloud Apigee',
          action: 'Raise Payment Partner Degradation alert.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-partner-sla-tracker'
        },
        {
          stepNumber: 2,
          name: 'Payment Gateway Failover Switching',
          trigger: 'Degradation alert raised',
          actor: 'BSS',
          description: 'Dynamically shift 50% of checkout traffic to Stripe payment gateway backup path.',
          systemInvolved: 'Telco API Gateway / Stripe Gateway',
          action: 'Execute payment route failover.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-partner-payment-health-agent'
        },
        {
          stepNumber: 3,
          name: 'Partner Incident Notification & Auto-Recovery',
          trigger: 'Traffic failover complete',
          actor: 'BSS',
          description: 'Notify PayPal Partner Operations team via webhook and restore 100% traffic once PayPal latency normalizes.',
          systemInvolved: 'PayPal Merchant Ops API / Datadog',
          action: 'Restore primary payment routing.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-payment-health-agent', 'nocode-partner-sla-tracker'],
      businessImpactMetrics: {
        mttrReductionPercent: 67.2,
        opexSavingsUSD: 590000,
        churnReductionPercent: 2.7,
        csatUpliftPoints: 14.2,
        mttrReduction: '-67.2%',
        opexSavings: '$590,000',
        churnReduction: '-2.7%',
        csatUplift: '+14.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Datadog & Google Cloud Apigee',
        format: 'json',
        content: JSON.stringify({
          degraded_partner: "PayPal Holdings Inc",
          measured_latency_ms: 4200,
          threshold_latency_ms: 1000,
          failover_target_partner: "Stripe Inc",
          traffic_shifted_pct: 50.0,
          checkout_error_rate_impact_pct: 0.0,
          status: "PAYMENT_ROUTING_FAILOVER_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-09',
      csvDataset: getJourneyCsvDataset('j-partner-09'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Cloud Marketplace & SaaS Partner Enablement',
      title: 'Content Provider Rights Management & Royalty Accounting',
      name: 'Content Provider Rights Management & Royalty Accounting',
      code: 'PARTNER-J09',
      description: 'Tracks subscriber streaming views of Sony Music and Universal content to compute monthly royalty payouts.',
      objective: 'Settle digital content royalties with 100% audit precision.',
      etomL2: 'Financial Management',
      etomL3: 'Content Rights Royalty Accounting',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Content Royalty)',
      keyTaskAlignment: 'B2B2X Multi-Party Solution Revenue Settlement & Royalty Split',
      steps: [
        {
          stepNumber: 1,
          name: 'Content Play Stream Ingest',
          trigger: 'Monthly music streaming log aggregation window closes',
          actor: 'BSS',
          description: 'Aggregate 45 million track plays on Telco Music App.',
          systemInvolved: 'BigQuery Data Lake / SessionM Content Meter',
          action: 'Parse track play counts by publisher.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-partner-settlement-reporter'
        },
        {
          stepNumber: 2,
          name: 'Publisher Royalty Rate Computation',
          trigger: 'Play counts parsed',
          actor: 'BSS',
          description: 'Apply per-stream royalty rate ($0.004 per play for Sony Music).',
          systemInvolved: 'Gemini Royalty Accounting Agent',
          action: 'Calculate $180,000 royalty payout.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-partner-royalty-accountant'
        },
        {
          stepNumber: 3,
          name: 'Publisher Disbursement & Audit Statement',
          trigger: 'Royalty calculated',
          actor: 'BSS',
          description: 'Deliver itemized play audit statement and release ACH payment to Sony Music.',
          systemInvolved: 'SAP S/4HANA Finance / Publisher Portal',
          action: 'Execute royalty disbursement.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-royalty-accountant', 'nocode-partner-settlement-reporter'],
      businessImpactMetrics: {
        mttrReductionPercent: 71.1,
        opexSavingsUSD: 645000,
        churnReductionPercent: 2.3,
        csatUpliftPoints: 15.1,
        mttrReduction: '-71.1%',
        opexSavings: '$645,000',
        churnReduction: '-2.3%',
        csatUplift: '+15.1 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery Data Lake & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          publisher_name: "Sony Music Entertainment",
          tracks_streamed_count: 45000000,
          royalty_rate_per_stream_usd: 0.004,
          net_royalty_payout_usd: 180000.00,
          audit_statement_url: "https://publisher.telecom.com/statements/ROY-2026-06.pdf",
          status: "ROYALTY_DISBURSED"
        }, null, 2)
      }
    },
    {
      id: 'j-partner-10',
      csvDataset: getJourneyCsvDataset('j-partner-10'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Strategic Sourcing & Vendor Scorecard Governance',
      title: 'Zero-Trust API Partner Security Access Audit',
      name: 'Zero-Trust API Partner Security Access Audit',
      code: 'PARTNER-J10',
      description: 'Audits 300 third-party partner API integrations quarterly for compliance with OWASP API Security Top 10.',
      objective: 'Eliminate partner API security vulnerabilities before production exploitation.',
      etomL2: 'Partner Performance Management',
      etomL3: 'Partner API Security Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (API Security Audit)',
      keyTaskAlignment: 'Developer API Portal Onboarding & GSMA CAMARA Key Issuance',
      steps: [
        {
          stepNumber: 1,
          name: 'Quarterly Partner API Audit Trigger',
          trigger: 'Quarterly security audit schedule executes across 300 partner integrations',
          actor: 'BSS',
          description: 'Scan partner API call patterns for BOLA (Broken Object Level Authorization) vulnerabilities.',
          systemInvolved: 'Noname Security / Salt Security API Engine',
          action: 'Identify 2 partner APIs with BOLA vulnerabilities.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-partner-sla-tracker'
        },
        {
          stepNumber: 2,
          name: 'Partner API Remediation Notice Dispatch',
          trigger: 'Vulnerabilities identified',
          actor: 'BSS',
          description: 'Issue 14-day security remediation notice to partner CTO and restrict API rate limits.',
          systemInvolved: 'Google Cloud Apigee / Salesforce PRM',
          action: 'Send automated security remediation ticket.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-partner-security-auditor'
        },
        {
          stepNumber: 3,
          name: 'Partner Re-Scan & Compliance Attestation',
          trigger: 'Partner deploys security fix',
          actor: 'BSS',
          description: 'Re-scan partner API endpoint to confirm BOLA fix and restore full API quota.',
          systemInvolved: 'Salt Security API Engine / Apigee',
          action: 'Confirm partner security compliance.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-partner-security-auditor', 'nocode-partner-sla-tracker'],
      businessImpactMetrics: {
        mttrReductionPercent: 75,
        opexSavingsUSD: 700000,
        churnReductionPercent: 2,
        csatUpliftPoints: 16,
        mttrReduction: '-75%',
        opexSavings: '$700,000',
        churnReduction: '-2%',
        csatUplift: '+16 pts'
      },

      samplePayload: {
        sourceSystem: 'Salt Security & Google Cloud Apigee',
        format: 'json',
        content: JSON.stringify({
          audited_partners_count: 300,
          vulnerable_apis_found: 2,
          vulnerability_type: "OWASP_API1_BROKEN_OBJECT_LEVEL_AUTH",
          remediation_deadline_days: 14,
          re_scan_verdict: "VULNERABILITY_FIXED",
          status: "PARTNER_SECURITY_AUDIT_PASSED"
        }, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-11',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-11'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Cloud Marketplace & SaaS Partner Enablement',
      title: 'B2B Cloud Marketplace App Onboarding & Testing Journey',
      name: 'B2B Cloud Marketplace App Onboarding & Testing Journey',
      code: 'PARTNER-J11',
      description: 'Automates security scanning and API sandbox testing for third-party ISV SaaS apps.',
      objective: 'Reduce B2B cloud marketplace app onboarding time to under 3 days.',
      etomL2: 'Partner Relationship Management',
      etomL3: 'Marketplace App Onboarding',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Marketplace)',
      keyTaskAlignment: 'Cloud Marketplace & SaaS Partner Enablement',
      steps: [
        {
                stepNumber: 1,
                name: "B2B Cloud Marketplace App Onboarding & Testing Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for B2B Cloud Marketplace App Onboarding & Testing Journey.",
                systemInvolved: "Tackloo Marketplace Portal / Apigee",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Marketplace App Onboarding policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Marketplace) components.",
                systemInvolved: "Tackloo Marketplace Portal / Apigee",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Tackloo Marketplace Portal / Apigee',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-11","process_code":"PARTNER-J11","process_name":"B2B Cloud Marketplace App Onboarding & Testing Journey","domain":"Fulfillment","etom_l2":"Partner Relationship Management","etom_l3":"Marketplace App Onboarding","oda_component":"ODA Core Commerce (Marketplace)","target_system":"Tackloo Marketplace Portal / Apigee","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-12',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-12'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Open API (GSMA CAMARA) & Developer Ecosystem',
      title: '5G Network API (CAMARA) Partner Billing & Settlement Journey',
      name: '5G Network API (CAMARA) Partner Billing & Settlement Journey',
      code: 'PARTNER-J12',
      description: 'Tracks developer API calls for Quality-on-Demand (QoD) and Device Location, billing per request.',
      objective: 'Monetize 5G GSMA Open Gateway APIs effectively.',
      etomL2: 'Partner Billing Management',
      etomL3: 'CAMARA API Monetization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Open API)',
      keyTaskAlignment: 'Open API (CAMARA) Monetization & Developers',
      steps: [
        {
                stepNumber: 1,
                name: "5G Network API (CAMARA) Partner Billing & Settlement Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for 5G Network API (CAMARA) Partner Billing & Settlement Journey.",
                systemInvolved: "Apigee Monetization / Amdocs Billing",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies CAMARA API Monetization policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Open API) components.",
                systemInvolved: "Apigee Monetization / Amdocs Billing",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Apigee Monetization / Amdocs Billing',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-12","process_code":"PARTNER-J12","process_name":"5G Network API (CAMARA) Partner Billing & Settlement Journey","domain":"Fulfillment","etom_l2":"Partner Billing Management","etom_l3":"CAMARA API Monetization","oda_component":"ODA Core Commerce (Open API)","target_system":"Apigee Monetization / Amdocs Billing","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-13',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-13'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'System Integrator & Co-Selling Alliances',
      title: 'Co-Marketing Campaign Fund (MDF) Approval & Audit Journey',
      name: 'Co-Marketing Campaign Fund (MDF) Approval & Audit Journey',
      code: 'PARTNER-J13',
      description: 'Evaluates partner Market Development Fund (MDF) applications and reconciles proof-of-execution ROI.',
      objective: 'Ensure 100% compliant allocation of partner co-marketing budgets.',
      etomL2: 'Partner Management',
      etomL3: 'MDF Budget Management',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Engagement (Partner Portal)',
      keyTaskAlignment: 'System Integrator & Co-Selling Alliances',
      steps: [
        {
                stepNumber: 1,
                name: "Co-Marketing Campaign Fund (MDF) Approval & Audit Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Co-Marketing Campaign Fund (MDF) Approval & Audit Journey.",
                systemInvolved: "Impartner PRM / Salesforce",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies MDF Budget Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Partner Portal) components.",
                systemInvolved: "Impartner PRM / Salesforce",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Impartner PRM / Salesforce',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-13","process_code":"PARTNER-J13","process_name":"Co-Marketing Campaign Fund (MDF) Approval & Audit Journey","domain":"Strategy & Commit","etom_l2":"Partner Management","etom_l3":"MDF Budget Management","oda_component":"ODA Engagement (Partner Portal)","target_system":"Impartner PRM / Salesforce","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-14',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-14'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Cloud Marketplace & SaaS Partner Enablement',
      title: 'Content Provider DRM & Revenue Share Settlement Journey',
      name: 'Content Provider DRM & Revenue Share Settlement Journey',
      code: 'PARTNER-J14',
      description: 'Calculates royalty payouts for streaming content partners based on subscriber watch time.',
      objective: 'Deliver 100% transparent royalty settlements for media partners.',
      etomL2: 'Partner Billing Management',
      etomL3: 'Content Royalty Settlement',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Cloud Marketplace & SaaS Partner Enablement',
      steps: [
        {
                stepNumber: 1,
                name: "Content Provider DRM & Revenue Share Settlement Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Content Provider DRM & Revenue Share Settlement Journey.",
                systemInvolved: "CSG Ascendon / Amdocs",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Content Royalty Settlement policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "CSG Ascendon / Amdocs",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'CSG Ascendon / Amdocs',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-14","process_code":"PARTNER-J14","process_name":"Content Provider DRM & Revenue Share Settlement Journey","domain":"Fulfillment","etom_l2":"Partner Billing Management","etom_l3":"Content Royalty Settlement","oda_component":"ODA Core Commerce","target_system":"CSG Ascendon / Amdocs","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-15',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-15'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'System Integrator & Co-Selling Alliances',
      title: 'System Integrator Certification & Tier Badge Renewal Journey',
      name: 'System Integrator Certification & Tier Badge Renewal Journey',
      code: 'PARTNER-J15',
      description: 'Tracks SI partner engineer certifications and automatically awards Gold/Platinum partner status.',
      objective: 'Incentivize SI partners to maintain high technical expertise.',
      etomL2: 'Partner Management',
      etomL3: 'Partner Tiering & Certification',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Engagement',
      keyTaskAlignment: 'System Integrator & Co-Selling Alliances',
      steps: [
        {
                stepNumber: 1,
                name: "System Integrator Certification & Tier Badge Renewal Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for System Integrator Certification & Tier Badge Renewal Journey.",
                systemInvolved: "Salesforce PRM / Workday",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Partner Tiering & Certification policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement components.",
                systemInvolved: "Salesforce PRM / Workday",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Salesforce PRM / Workday',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-15","process_code":"PARTNER-J15","process_name":"System Integrator Certification & Tier Badge Renewal Journey","domain":"Strategy & Commit","etom_l2":"Partner Management","etom_l3":"Partner Tiering & Certification","oda_component":"ODA Engagement","target_system":"Salesforce PRM / Workday","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-16',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-16'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Open API (GSMA CAMARA) & Developer Ecosystem',
      title: 'Edge Computing Application Developer Onboarding Journey',
      name: 'Edge Computing Application Developer Onboarding Journey',
      code: 'PARTNER-J16',
      description: 'Provides edge cloud developer access keys and latency benchmarking tools to app developers.',
      objective: 'Grow the 5G edge computing application developer ecosystem.',
      etomL2: 'Partner Management',
      etomL3: 'Developer Ecosystem Onboarding',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (Developer Portal)',
      keyTaskAlignment: 'Open API (CAMARA) Monetization & Developers',
      steps: [
        {
                stepNumber: 1,
                name: "Edge Computing Application Developer Onboarding Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Edge Computing Application Developer Onboarding Journey.",
                systemInvolved: "Google Cloud Vertex AI / Edge Developer Portal",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Developer Ecosystem Onboarding policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Developer Portal) components.",
                systemInvolved: "Google Cloud Vertex AI / Edge Developer Portal",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Google Cloud Vertex AI / Edge Developer Portal',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-16","process_code":"PARTNER-J16","process_name":"Edge Computing Application Developer Onboarding Journey","domain":"Fulfillment","etom_l2":"Partner Management","etom_l3":"Developer Ecosystem Onboarding","oda_component":"ODA Engagement (Developer Portal)","target_system":"Google Cloud Vertex AI / Edge Developer Portal","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-17',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-17'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'System Integrator & Co-Selling Alliances',
      title: 'Partner Lead Referral & Deal Registration Tracking Journey',
      name: 'Partner Lead Referral & Deal Registration Tracking Journey',
      code: 'PARTNER-J17',
      description: 'Prevents channel conflict by registering B2B sales deals submitted by system integrator partners.',
      objective: 'Protect partner deal registrations and accelerate co-selling success.',
      etomL2: 'Partner Management',
      etomL3: 'Deal Registration Tracking',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement',
      keyTaskAlignment: 'System Integrator & Co-Selling Alliances',
      steps: [
        {
                stepNumber: 1,
                name: "Partner Lead Referral & Deal Registration Tracking Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Partner Lead Referral & Deal Registration Tracking Journey.",
                systemInvolved: "Salesforce Partner Relationship Management",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Deal Registration Tracking policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement components.",
                systemInvolved: "Salesforce Partner Relationship Management",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Salesforce Partner Relationship Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-17","process_code":"PARTNER-J17","process_name":"Partner Lead Referral & Deal Registration Tracking Journey","domain":"Fulfillment","etom_l2":"Partner Management","etom_l3":"Deal Registration Tracking","oda_component":"ODA Engagement","target_system":"Salesforce Partner Relationship Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-18',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-18'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Strategic Sourcing & Vendor Scorecard Governance',
      title: 'Internet of Things (IoT) Hardware Vendor Approval Journey',
      name: 'Internet of Things (IoT) Hardware Vendor Approval Journey',
      code: 'PARTNER-J18',
      description: 'Validates third-party IoT sensor hardware for network certification and SIM compatibility.',
      objective: 'Expand the catalog of certified IoT devices for enterprise buyers.',
      etomL2: 'Partner Management',
      etomL3: 'Hardware Partner Certification',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Operations',
      keyTaskAlignment: 'Cloud Marketplace & SaaS Partner Enablement',
      steps: [
        {
                stepNumber: 1,
                name: "Internet of Things (IoT) Hardware Vendor Approval Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Internet of Things (IoT) Hardware Vendor Approval Journey.",
                systemInvolved: "PTCRB Device Certification Gateway",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Hardware Partner Certification policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations components.",
                systemInvolved: "PTCRB Device Certification Gateway",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'PTCRB Device Certification Gateway',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-18","process_code":"PARTNER-J18","process_name":"Internet of Things (IoT) Hardware Vendor Approval Journey","domain":"Fulfillment","etom_l2":"Partner Management","etom_l3":"Hardware Partner Certification","oda_component":"ODA Operations","target_system":"PTCRB Device Certification Gateway","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-19',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-19'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Cloud Marketplace & SaaS Partner Enablement',
      title: 'Enterprise SaaS Reseller Commission Settlement Journey',
      name: 'Enterprise SaaS Reseller Commission Settlement Journey',
      code: 'PARTNER-J19',
      description: 'Calculates monthly margin discounts for telecom VARs reselling Microsoft 365 and Cisco SaaS.',
      objective: 'Ensure prompt, accurate commission payments for reseller partners.',
      etomL2: 'Partner Billing Management',
      etomL3: 'Reseller Commission Settlement',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Cloud Marketplace & SaaS Partner Enablement',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise SaaS Reseller Commission Settlement Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise SaaS Reseller Commission Settlement Journey.",
                systemInvolved: "CloudBlue Commerce / AppDirect",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Reseller Commission Settlement policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "CloudBlue Commerce / AppDirect",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'CloudBlue Commerce / AppDirect',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-19","process_code":"PARTNER-J19","process_name":"Enterprise SaaS Reseller Commission Settlement Journey","domain":"Fulfillment","etom_l2":"Partner Billing Management","etom_l3":"Reseller Commission Settlement","oda_component":"ODA Core Commerce","target_system":"CloudBlue Commerce / AppDirect","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-partner_ecosystem-20',
      csvDataset: getJourneyCsvDataset('j-partner_ecosystem-20'),
      directorateId: 'partner_ecosystem',
      subOrganization: 'Strategic Sourcing & Vendor Scorecard Governance',
      title: 'Global Carrier Alliance Partnership Management Journey',
      name: 'Global Carrier Alliance Partnership Management Journey',
      code: 'PARTNER-J20',
      description: 'Coordinates joint roaming and enterprise service agreements with international carrier alliances.',
      objective: 'Provide seamless global connectivity coverage through strategic carrier alliances.',
      etomL2: 'Partner Management',
      etomL3: 'Carrier Alliance Governance',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations',
      keyTaskAlignment: 'System Integrator & Co-Selling Alliances',
      steps: [
        {
                stepNumber: 1,
                name: "Global Carrier Alliance Partnership Management Event Ingestion",
                trigger: "Kafka Event Topic: partner_ecosystem.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Global Carrier Alliance Partnership Management Journey.",
                systemInvolved: "Conexus / Bridge Alliance Portal",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-partner-camara-settler"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Carrier Alliance Governance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-partner-mdf-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations components.",
                systemInvolved: "Conexus / Bridge Alliance Portal",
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
      primaryAgents: ["adk-partner-camara-settler","nocode-partner-mdf-auditor"],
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
        sourceSystem: 'Conexus / Bridge Alliance Portal',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-partner_ecosystem-20","process_code":"PARTNER-J20","process_name":"Global Carrier Alliance Partnership Management Journey","domain":"Strategy & Commit","etom_l2":"Partner Management","etom_l3":"Carrier Alliance Governance","oda_component":"ODA Operations","target_system":"Conexus / Bridge Alliance Portal","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-partner-camara-settler',
      name: 'CAMARA API Monetization Settler',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'API Monetization Specialist',
      description: 'Google ADK agent tracking developer API usage and billing.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the CAMARA API Monetization Settler for PARTNER_ECOSYSTEM. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_partner_ecosystem_adk_partner_camara_settler_action"],
      pythonCode: `from google.adk import Agent

def execute_partner_ecosystem_adk_partner_camara_settler_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "partner_ecosystem"}

agent = Agent(name="CAMARA_API_Monetization_Settler", model="gemini-2.5-pro", tools=[execute_partner_ecosystem_adk_partner_camara_settler_action])`,
      adkCodeTemplate: {
        filename: 'adk_partner_camara_settler.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_partner_ecosystem_adk_partner_camara_settler_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "partner_ecosystem"}

agent = Agent(name="CAMARA_API_Monetization_Settler", model="gemini-2.5-pro", tools=[execute_partner_ecosystem_adk_partner_camara_settler_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","PARTNER_ECOSYSTEM Core API"]
    },
    {
      id: 'nocode-partner-mdf-auditor',
      name: 'Partner MDF Budget Auditor',
      directorateId: 'partner_ecosystem',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Partner MDF Specialist',
      description: 'Gemini Enterprise prompt spec agent validating co-marketing budget claims.',
      promptTemplate: `You are the Partner MDF Budget Auditor. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Partner MDF Budget Auditor. Enforce PARTNER_ECOSYSTEM operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Partner MDF Budget Auditor',
      odaMapping: 'ODA Component: ODA Intelligence (Partner MDF Budget Auditor)'
    },

    {
      id: 'adk-partner-api-onboarder',
      name: 'GSMA CAMARA Developer API Onboarder',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Developer Onboarding',
      role: 'API Onboarding Lead',
      description: 'Google ADK Python agent issuing OAuth2 client credentials and provisioning sandbox quotas for GSMA CAMARA developer APIs.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Developer API Onboarder. Issue OAuth2 client credentials and assign CAMARA API sandbox quotas.`,
      tools: ['validate_developer_company', 'generate_camara_oauth_keys', 'assign_apigee_sandbox_quota'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def generate_camara_oauth_keys(dev_id: str) -> dict:
    return {"dev": dev_id, "client_id": f"client_{dev_id}", "quota": 10000, "status": "KEYS_ISSUED"}

onboarder_agent = Agent(
    name="CAMARA_API_Onboarder",
    model="gemini-2.5-pro",
    instruction="Onboard developers and issue GSMA CAMARA API keys.",
    tools=[generate_camara_oauth_keys]
)

runner = Runner(agent=onboarder_agent)`,
      adkCodeTemplate: {
        filename: 'partner_api_onboarder.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef generate_camara_oauth_keys(dev_id: str) -> dict:\n    return {"dev": dev_id, "status": "ISSUED"}\n\nagent = Agent(name="CAMARA_API_Onboarder", model="gemini-2.5-pro", tools=[generate_camara_oauth_keys])`
      },
      capabilities: ['Developer Company Validation', 'OAuth2 Key Generation', 'Apigee Quota Provisioning'],
      dataSources: ['Google Cloud Apigee', 'Stripe Identity', 'Postman Gateway']
    },
    {
      id: 'adk-partner-revshare-settler',
      name: 'Marketplace B2B 70/30 Rev-Share Settler',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'High',
      category: 'Marketplace Billing',
      role: 'Rev-Share Settler Agent',
      description: 'Google ADK agent calculating 70/30 revenue-share splits for third-party B2B software sales on Telco Marketplace.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Calculate 70/30 marketplace revenue splits and disburse partner vendor payouts in SAP S/4HANA.`,
      tools: ['calculate_revshare_split', 'disburse_vendor_ach', 'deliver_software_licenses'],
      pythonCode: `from google.adk import Agent

def calculate_revshare_split(sale_amount_usd: float) -> dict:
    return {"vendor_70pct_usd": sale_amount_usd * 0.70, "telco_30pct_usd": sale_amount_usd * 0.30, "status": "SPLIT_CALCULATED"}

agent = Agent(name="RevShare_Settler", model="gemini-2.5-pro", tools=[calculate_revshare_split])`,
      capabilities: ['Marketplace Revenue Split Calculation', 'SAP ACH Vendor Payout', 'License Key Delivery'],
      dataSources: ['Salesforce Commerce', 'SAP S/4HANA Finance', 'AppDirect']
    },
    {
      id: 'adk-partner-b2b2x-settler',
      name: 'B2B2X Multi-Party Solution Settlement Agent',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'High',
      category: 'B2B2X Settlement',
      role: 'Multi-Party Settlement Agent',
      description: 'Google ADK agent orchestrating multi-party financial royalty splits for bundled IoT, drone, and cloud solution deals.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Orchestrate multi-party B2B2X solution revenue distribution across network, hardware, and AI partners.`,
      tools: ['parse_b2b2x_contract_splits', 'generate_vendor_payout_vouchers', 'execute_swift_wire_payouts'],
      pythonCode: `from google.adk import Agent

def parse_b2b2x_contract_splits(total_collected_usd: float) -> dict:
    return {"telco_share": total_collected_usd * 0.40, "drone_share": total_collected_usd * 0.35, "status": "VOUCHERS_GENERATED"}

agent = Agent(name="B2B2X_Settler", model="gemini-2.5-pro", tools=[parse_b2b2x_contract_splits])`,
      capabilities: ['B2B2X Contract Parsing', 'Multi-Vendor Payout Voucher Generation', 'SWIFT Direct Disbursement'],
      dataSources: ['Amdocs Billing', 'SAP S/4HANA Finance']
    },
    {
      id: 'adk-partner-isv-certifier',
      name: 'Edge Compute ISV App Certifier',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'High',
      category: 'ISV App Certification',
      role: 'ISV Certifier Agent',
      description: 'Google ADK agent running 2-hour sandbox stress tests on third-party MEC containers to verify zero memory leaks or CVEs.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Run sandbox stress tests on third-party MEC edge containers and publish certified apps to Edge App Store.`,
      tools: ['scan_container_cves_isv', 'run_sandbox_stress_test', 'publish_edge_app_store'],
      pythonCode: `from google.adk import Agent

def run_sandbox_stress_test(container_id: str) -> dict:
    return {"container": container_id, "ram_leak": False, "cves": 0, "status": "CERTIFIED"}

agent = Agent(name="ISV_Certifier", model="gemini-2.5-pro", tools=[run_sandbox_stress_test])`,
      capabilities: ['MEC Container CVE Scan', 'Sandbox RAM Leak Stress Test', 'Edge App Store Publication'],
      dataSources: ['Google Artifact Registry', 'Tenable.io', 'Google Cloud Sandbox']
    },
        {
      id: 'adk-partner-api-monetizer',
      name: 'Apigee Partner API Quota Monetizer',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'Low',
      category: 'API Monetization',
      role: 'API Monetizer Bot',
      description: 'Monitors developer API call velocity and auto-promotes developer clients to higher paid subscription tiers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit developer API call consumption and issue dynamic subscription upgrade recommendations.`,
      tools: ["execute_google_cloud_apigee_action","query_google_cloud_apigee","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_google_cloud_apigee_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Google Cloud Apigee", "target_id": target_id}

agent = Agent(name="Apigee_Partner_API_Quota_Monetizer", model="gemini-2.5-pro", tools=[execute_google_cloud_apigee_action])`,
      capabilities: ["API Call Velocity Audit","Dynamic Tier Upgrade Prompt","Apigee Rate Limit Update"],
      dataSources: ["Google Cloud Apigee","Amdocs Billing"]
    },
    {
      id: 'adk-partner-mdf-auditor',
      name: 'Partner Co-Marketing MDF Audit Agent',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'Medium',
      category: 'MDF Governance',
      role: 'MDF Auditor Agent',
      description: 'Google ADK agent analyzing retail partner TV ad video files using Gemini Vision AI to verify 50% MDF reimbursement claims.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit partner co-marketing ad video files using Gemini Vision AI and approve 50% MDF match payouts in SAP.`,
      tools: ['analyze_ad_video_vision_ai', 'verify_mdf_guidelines', 'reimburse_sap_mdf_credit'],
      pythonCode: `from google.adk import Agent

def analyze_ad_video_vision_ai(video_url: str) -> dict:
    return {"video": video_url, "logo_found": True, "compliance_pct": 100.0, "status": "PROOF_VERIFIED"}

agent = Agent(name="MDF_Auditor", model="gemini-2.5-pro", tools=[analyze_ad_video_vision_ai])`,
      capabilities: ['Gemini Vision Video Analysis', 'Brand Guideline Compliance Check', 'SAP MDF Reimbursement Post'],
      dataSources: ['Salesforce PRM', 'Gemini Vision AI', 'SAP S/4HANA']
    },
    {
      id: 'adk-partner-iot-hardware-certifier',
      name: '5G IoT Hardware Module Certifier',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'High',
      category: 'Hardware Certification',
      role: 'Hardware Certifier Agent',
      description: 'Google ADK agent orchestrating 48-hour RF spurious emission lab tests for new 3GPP Rel-17 IoT modules.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Orchestrate RF spurious emission lab tests for new 5G IoT modules and assign whitelisted TACs.`,
      tools: ['run_anritsu_rf_lab_test', 'verify_3gpp_rel17_compliance', 'register_whitelisted_tac'],
      pythonCode: `from google.adk import Agent

def run_anritsu_rf_lab_test(module_id: str) -> dict:
    return {"module": module_id, "rf_emissions": "PASS", "tac": "86901823", "status": "CERTIFIED"}

agent = Agent(name="IoT_Hardware_Certifier", model="gemini-2.5-pro", tools=[run_anritsu_rf_lab_test])`,
      capabilities: ['Anritsu RF Lab Test Orchestration', '3GPP Rel-17 Compliance Verification', 'GSMA TAC Whitelisting'],
      dataSources: ['Anritsu Test System', 'GSMA TAC Database', 'Amdocs Inventory']
    },
        {
      id: 'adk-partner-payment-health-agent',
      name: 'FinTech Payment Gateway Health Agent',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'Low',
      category: 'Payment Health',
      role: 'Payment Health Bot',
      description: 'Monitors real-time PayPal/Stripe API latency and triggers automatic traffic failover if latency breaches 1.0s.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit payment gateway API latency and shift checkout traffic to backup payment partners.`,
      tools: ["execute_datadog_action","query_datadog","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_datadog_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Datadog", "target_id": target_id}

agent = Agent(name="FinTech_Payment_Gateway_Health_Agent", model="gemini-2.5-pro", tools=[execute_datadog_action])`,
      capabilities: ["Synthetic API Probe Monitoring","Payment Traffic Failover","Merchant Incident Dispatch"],
      dataSources: ["Datadog","Google Cloud Apigee","Stripe Gateway"]
    },
    {
      id: 'adk-partner-royalty-accountant',
      name: 'Digital Content Royalty Accounting Agent',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Content Royalty',
      role: 'Royalty Accountant Agent',
      description: 'Google ADK agent parsing 45M track plays from BigQuery and computing per-stream royalty payouts for Sony Music.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Compute digital content royalty payouts based on aggregated BigQuery stream logs and contract rates.`,
      tools: ['aggregate_track_play_logs', 'calculate_publisher_royalties', 'disburse_publisher_ach'],
      pythonCode: `from google.adk import Agent

def calculate_publisher_royalties(publisher: str, plays: int) -> dict:
    return {"publisher": publisher, "plays": plays, "royalty_usd": 180000.0, "status": "CALCULATED"}

agent = Agent(name="Royalty_Accountant", model="gemini-2.5-pro", tools=[calculate_publisher_royalties])`,
      capabilities: ['BigQuery Stream Log Aggregation', 'Per-Stream Royalty Rate Computation', 'Publisher Statement PDF Issue'],
      dataSources: ['BigQuery Data Lake', 'SessionM Content Meter', 'SAP S/4HANA']
    },
    {
      id: 'adk-partner-security-auditor',
      name: 'Zero-Trust Partner API Security Auditor',
      directorateId: 'partner_ecosystem',
      type: 'high-code',
      complexity: 'High',
      category: 'API Security Audit',
      role: 'API Security Auditor',
      description: 'Google ADK agent auditing 300 third-party partner API integrations quarterly for OWASP BOLA vulnerabilities.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit third-party partner API call patterns for OWASP BOLA vulnerabilities and issue 14-day remediation tickets.`,
      tools: ['scan_partner_api_bola', 'issue_remediation_ticket', 'rescan_partner_endpoint'],
      pythonCode: `from google.adk import Agent

def scan_partner_api_bola(partner_id: str) -> dict:
    return {"partner": partner_id, "vulnerabilities_found": 0, "status": "PASSED_AUDIT"}

agent = Agent(name="Partner_Security_Auditor", model="gemini-2.5-pro", tools=[scan_partner_api_bola])`,
      capabilities: ['OWASP BOLA Vulnerability Scan', 'Partner Remediation Ticket Issue', 'Apigee Rate Limit Restriction'],
      dataSources: ['Salt Security API Engine', 'Noname Security', 'Google Cloud Apigee']
    }
,
    {
      id: 'nocode-partner-onboarding-reviewer',
      name: 'MVNO & Reseller Onboarding Reviewer',
      directorateId: 'partner_ecosystem',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Partner Onboarding',
      role: 'MVNO Compliance Reviewer',
      description: "Gemini Enterprise prompt spec agent reviewing wholesale partner contracts in OneDrive and notifying onboarding teams in Teams.",
      promptTemplate: "You are the MVNO & Reseller Onboarding Reviewer. Examine prospective MVNO agreements in Microsoft OneDrive, verify wholesale credit terms, and post status updates in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Review partner contract documentation in Microsoft OneDrive and communicate approval milestones to ecosystem leads in Microsoft Teams.",
        capabilities: ["Wholesale Contract Review","Credit Term Verification","Teams Partner Updates"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["Wholesale Contract Review","Credit Term Verification","Teams Partner Updates"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Party Relationship Management / L3: Partner Agreement Verification",
      odaMapping: "ODA Component: Partner Management"
    },
    {
      id: 'nocode-partner-settlement-reporter',
      name: 'Partner Revenue Sharing Settlement Reporter',
      directorateId: 'partner_ecosystem',
      type: 'no-code',
      complexity: 'High',
      category: 'Partner Settlement',
      role: 'Revenue Share Analyst',
      description: "No-Code agent summarizing monthly OTT app revenue shares from BigQuery and generating settlement cards in Teams.",
      promptTemplate: "You are the Partner Revenue Sharing Settlement Reporter. Query monthly digital partner transaction volumes in BigQuery, compute net revenue splits, and broadcast settlement summaries in Teams.",
      geminiPromptSpec: {
        systemInstruction: "Query OTT partnership transaction data in BigQuery and post monthly revenue distribution cards to Microsoft Teams partner management channels.",
        capabilities: ["Partner Revenue Querying","RevShare Split Calculation","Teams Settlement Posting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["Partner Revenue Querying","RevShare Split Calculation","Teams Settlement Posting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Supplier/Partner Revenue Management / L3: Revenue Share Reconciliation",
      odaMapping: "ODA Component: Partner Settlement"
    },
    {
      id: 'nocode-partner-sla-tracker',
      name: 'Inter-Carrier Roaming SLA Tracker',
      directorateId: 'partner_ecosystem',
      type: 'no-code',
      complexity: 'Low',
      category: 'Roaming Governance',
      role: 'Roaming SLA Tracker',
      description: "No-Code agent monitoring roaming QoS parameters in BigQuery against bilateral SLA agreements in OneDrive.",
      promptTemplate: "You are the Inter-Carrier Roaming SLA Tracker. Analyze inbound roaming latency and packet loss metrics in BigQuery, map against roaming agreement benchmarks in OneDrive, and report SLA health.",
      geminiPromptSpec: {
        systemInstruction: "Cross-examine roaming network quality metrics in BigQuery against carrier agreement terms in Microsoft OneDrive.",
        capabilities: ["Roaming Telemetry Querying","Bilateral SLA Audit","Roaming Health Reporting"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.read_document","drive.mcp.search_files"],
      capabilities: ["Roaming Telemetry Querying","Bilateral SLA Audit","Roaming Health Reporting"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Party SLA Governance / L3: Roaming Quality Monitoring",
      odaMapping: "ODA Component: Partner Management Domain"
    }
  ]
};
