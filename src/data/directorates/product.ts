import type { Directorate } from '../types.ts';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const productDirectorate: Directorate = {
  id: 'product',
  name: 'Product Management & Commercial Innovation',
  title: 'Product Management & Commercial Innovation',
  code: 'PROD',
  acronym: 'CPO',
  icon: 'Compass',
  color: 'from-amber-500 to-yellow-600',
  bgGlow: 'rgba(245, 158, 11, 0.15)',
  description: 'Conceives, packages, and launches competitive 5G rate plans, OTT partner bundles, satellite direct-to-cell services, and green tariffs.',
  leadRole: 'Chief Product Officer (CPO)',
  leaderTitle: 'Chief Product Officer',
  subOrganizations: [
    'Product Strategy & 5G Tariff Innovation',
    'Product Catalog Management & TMF Compliance',
    'Pricing Analytics, Elasticity & Dynamic Promotions',
    'Partnership Bundling & Ecosystem Commercialization'
  ],
  kpis: [
    { name: 'Time-to-Market for Tariffs', value: '3.2 days', trend: '-18 days' },
    { name: 'New Product Revenue Share', value: '28.4%', trend: '+4.5%' },
    { name: 'Catalog Sync Compliance', value: '100%', trend: 'TMF620 Verified' }
  ],
  keyObjectives: [
    'Accelerate Commercial Time-to-Market for New 5G SA Rate Plans',
    'Maximize Product Margin through AI Price Elasticity Modeling',
    'Expand OTT Streaming & Strategic Ecosystem Partnerships'
  ],
  keyTasks: [
    'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
    'Product Cannibalization Risk Modeling & Elasticity Simulation',
    'OTT Partner Bundle API Integration & Licensing Agreement'
  ],
  etomFocus: ['Product Lifecycle Management', 'Product Offering Development', 'Product Catalog Management'],
  odaFocus: ['ODA Core Commerce (Catalog Management)', 'ODA Intelligence (Product Analytics)'],
  journeys: [
    {
      id: 'j-prod-01',
      csvDataset: getJourneyCsvDataset('j-prod-01'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: 'Next-Gen 5G SA Rate Plan Launch & TMF620 Catalog Push',
      name: 'Next-Gen 5G SA Rate Plan Launch & TMF620 Catalog Push',
      code: 'PROD-J01',
      description: 'Designs tier-based 5G SA plan offering 2Gbps speeds, low latency gaming perk, and automated publication to TMF620 catalog.',
      objective: 'Reduce tariff launch timeframe from 4 weeks to 3 days using modular catalog components.',
      etomL2: 'Product Offering Development',
      etomL3: 'Catalog Offer Publication',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Product Catalog)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'Commercial Offer Spec Formulation',
          trigger: 'Product Manager defines "5G Ultra Gamer Plan" parameters',
          actor: 'BSS',
          description: 'Set price point ($85/mo), data quota (Unlimited 5G), and included perks (GeForce NOW pass).',
          systemInvolved: 'Amdocs Product Lifecycle Management / Sigma Catalog',
          action: 'Formulate commercial product specification.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-launch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'TMF620 Catalog Schema Validation',
          trigger: 'Parameters specified',
          actor: 'BSS',
          description: 'Validate pricing rules, discount logic, and eligibility criteria against TMF620 OpenAPI schema.',
          systemInvolved: 'TM Forum Open API Gateway / Amdocs Catalog',
          action: 'Run automated schema compliance check.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'adk-prod-catalog-architect'
        },
        {
          stepNumber: 3,
          name: 'Omnichannel Catalog Sync & Launch',
          trigger: 'Schema validated',
          actor: 'BSS',
          description: 'Publish offer to mobile app, web store, and retail POS systems simultaneously.',
          systemInvolved: 'Salesforce Digital Commerce / Amdocs BSS',
          action: 'Enable live customer order subscriptions.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-catalog-architect', 'nocode-product-launch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 30,
        opexSavingsUSD: 150000,
        churnReductionPercent: 8,
        csatUpliftPoints: 10,
        mttrReduction: '-30%',
        opexSavings: '$150,000',
        churnReduction: '-8%',
        csatUplift: '+10 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Catalog & TMF620 Gateway',
        format: 'json',
        content: JSON.stringify({
          offer_id: "OFFER-5G-ULTRA-GAMER",
          name: "5G SA Ultra Gamer Plan",
          price_usd_monthly: 85.00,
          speed_cap_downlink_mbps: 2000,
          qci_tier: 3,
          included_perks: ["GeForce NOW Priority 12mo", "Uncapped Hotspot"],
          tmf620_compliance: "VERIFIED_100PCT",
          status: "PUBLISHED_TO_OMNICHANNEL"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-02',
      csvDataset: getJourneyCsvDataset('j-prod-02'),
      directorateId: 'product',
      subOrganization: 'Pricing Analytics, Elasticity & Dynamic Promotions',
      title: 'Product Cannibalization Analysis & Elasticity Modeling',
      name: 'Product Cannibalization Analysis & Elasticity Modeling',
      code: 'PROD-J02',
      description: 'Simulates subscriber migration patterns before launching new price plan to prevent existing $90/mo users downgrading to $60/mo plan.',
      objective: 'Protect core ARPU and predict net revenue impact prior to commercial rollout.',
      etomL2: 'Product Lifecycle Management',
      etomL3: 'Price Elasticity & Cannibalization Simulation',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Intelligence (Commercial Analytics)',
      keyTaskAlignment: 'Product Cannibalization Risk Modeling & Elasticity Simulation',
      steps: [
        {
          stepNumber: 1,
          name: 'Proposed Tariff Parameter Submission',
          trigger: 'Pricing Team submits draft $60 5G plan specification',
          actor: 'BSS',
          description: 'Submit target price points and data allowances to predictive analytics engine.',
          systemInvolved: 'BigQuery ML / Google Cloud Vertex AI',
          action: 'Initiate subscriber migration simulation.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'nocode-product-pricing-analyst'
        },
        {
          stepNumber: 2,
          name: 'Monte Carlo Elasticity Simulation',
          trigger: 'Parameters submitted',
          actor: 'BSS',
          description: 'Run 100,000 Monte Carlo iterations predicting upgrade vs downgrade subscriber velocity.',
          systemInvolved: 'Gemini Commercial Intelligence Agent',
          action: 'Predict ARPU dilution risk (Estimated -$1.2M/mo if unconstrained).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-prod-price-elasticity-agent'
        },
        {
          stepNumber: 3,
          name: 'Eligibility Guardrail Adjustment',
          trigger: 'ARPU dilution risk identified',
          actor: 'BSS',
          description: 'Add eligibility constraint restricting offer to new lines or 24-month contract renewals.',
          systemInvolved: 'Amdocs Catalog Rule Engine',
          action: 'Mitigate cannibalization risk and approve plan launch.',
          tmfApi: 'TMF620 Product Catalog'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-price-elasticity-agent', 'nocode-product-pricing-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 33.3,
        opexSavingsUSD: 190000,
        churnReductionPercent: 7.4,
        csatUpliftPoints: 11.1,
        mttrReduction: '-33.3%',
        opexSavings: '$190,000',
        churnReduction: '-7.4%',
        csatUplift: '+11.1 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery ML & Vertex AI',
        format: 'json',
        content: JSON.stringify({
          proposed_plan: "5G_STARTER_UNLIMITED_60USD",
          simulated_downgrade_velocity_subscribers: 42000,
          gross_arpu_dilution_usd: 1260000.00,
          applied_guardrail: "NEW_LINES_OR_RENEWAL_ONLY",
          mitigated_net_revenue_impact_usd: 480000.00,
          simulation_status: "PASSED_WITH_GUARDRAILS"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-03',
      csvDataset: getJourneyCsvDataset('j-prod-03'),
      directorateId: 'product',
      subOrganization: 'Partnership Bundling & Ecosystem Commercialization',
      title: 'OTT Streaming Partner Bundle (Netflix/Disney+) Onboarding',
      name: 'OTT Streaming Partner Bundle (Netflix/Disney+) Onboarding',
      code: 'PROD-J03',
      description: 'Integrates third-party subscription APIs to bundle Disney+ and Apple Music with postpaid mobile contracts.',
      objective: 'Increase subscriber retention by 30% through zero-friction OTT partner perks.',
      etomL2: 'Business Relationship Management',
      etomL3: 'OTT Partner Integration',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Partner Management)',
      keyTaskAlignment: 'OTT Partner Bundle API Integration & Licensing Agreement',
      steps: [
        {
          stepNumber: 1,
          name: 'Partner Offer Configuration',
          trigger: 'New partnership signed with Disney+',
          actor: 'BSS',
          description: 'Configure 12-month free Disney+ Premium add-on in product catalog.',
          systemInvolved: 'Amdocs Catalog / Disney Partner API',
          action: 'Create partner bundle catalog entry.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-lifecycle-auditor'
        },
        {
          stepNumber: 2,
          name: 'Partner API Account Linking',
          trigger: 'Subscriber selects Disney+ perk in self-care app',
          actor: 'BSS',
          description: 'Issue OAuth2 token request to Disney Partner Provisioning Gateway.',
          systemInvolved: 'Disney+ Partner Gateway / Apigee API Management',
          action: 'Generate account activation URL.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'adk-prod-ott-bundler'
        },
        {
          stepNumber: 3,
          name: 'Activation Verification & Wholesale Settlement',
          trigger: 'Subscriber completes Disney+ login',
          actor: 'BSS',
          description: 'Confirm account activation status and register wholesale rev-share fee ($8.00/mo) in wholesale ledger.',
          systemInvolved: 'SAP S/4HANA Finance / Amdocs Billing',
          action: 'Commit partner settlement record.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-ott-bundler', 'nocode-product-lifecycle-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 36.7,
        opexSavingsUSD: 230000,
        churnReductionPercent: 6.9,
        csatUpliftPoints: 12.2,
        mttrReduction: '-36.7%',
        opexSavings: '$230,000',
        churnReduction: '-6.9%',
        csatUplift: '+12.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Disney+ Partner Gateway & Amdocs Catalog',
        format: 'json',
        content: JSON.stringify({
          partner_name: "Disney Plus",
          perk_id: "PERK-DISNEY-12MO",
          wholesale_cost_per_sub_usd: 8.00,
          activation_url: "https://disneyplus.com/redeem?token=TELCO-990182",
          subscriber_msisdn: "+14155557788",
          status: "PARTNER_PERK_ACTIVATED"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-04',
      csvDataset: getJourneyCsvDataset('j-prod-04'),
      directorateId: 'product',
      subOrganization: 'Product Catalog Management & TMF Compliance',
      title: 'Tariff Plan Retirement & Migration Campaign Creation',
      name: 'Tariff Plan Retirement & Migration Campaign Creation',
      code: 'PROD-J04',
      description: 'Retires legacy 3G/4G tariff plans and automatically transitions subscribers to equivalent or better 5G plans at no extra charge.',
      objective: 'Decommission legacy billing tariffs and simplify customer plan portfolio.',
      etomL2: 'Product Lifecycle Management',
      etomL3: 'Tariff Sunset & Migration',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Catalog Lifecycle)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'Sunset Tariff Identification',
          trigger: 'Product Team flags "Legacy 3G Data 2015 Plan" for retirement',
          actor: 'BSS',
          description: 'Identify 14,000 active subscribers on legacy tariff.',
          systemInvolved: 'Amdocs Catalog / BigQuery CDP',
          action: 'Generate migration target cohort.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-launch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Equivalent 5G Plan Mapping',
          trigger: 'Cohort generated',
          actor: 'BSS',
          description: 'Map legacy $45 3G plan to modern $45 5G Unlimited plan with 10x faster speeds.',
          systemInvolved: 'Gemini Tariff Migration Assistant',
          action: 'Generate migration mapping matrix.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-prod-tariff-migrator'
        },
        {
          stepNumber: 3,
          name: 'Regulatory 30-Day Notice & Auto-Migration',
          trigger: 'Mapping approved',
          actor: 'BSS',
          description: 'Deliver mandatory 30-day regulatory SMS notice and schedule automated batch plan update.',
          systemInvolved: 'Salesforce Marketing Cloud / Amdocs CRM',
          action: 'Execute batch plan migration.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-tariff-migrator', 'nocode-product-launch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 40,
        opexSavingsUSD: 265000,
        churnReductionPercent: 6.3,
        csatUpliftPoints: 13.3,
        mttrReduction: '-40%',
        opexSavings: '$265,000',
        churnReduction: '-6.3%',
        csatUplift: '+13.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Catalog & Salesforce Marketing Cloud',
        format: 'json',
        content: JSON.stringify({
          sunset_tariff_id: "PLAN-3G-DATA-2015",
          target_migration_tariff_id: "PLAN-5G-MODERN-45USD",
          impacted_subscribers_count: 14000,
          price_delta_usd: 0.00,
          speed_improvement: "10x_FASTER_5G",
          regulatory_notice_sent_date: "2026-07-28",
          migration_execution_date: "2026-08-28"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-05',
      csvDataset: getJourneyCsvDataset('j-prod-05'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: 'Fiber-to-the-Home (FTTH) Speed Tier Packaging',
      name: 'Fiber-to-the-Home (FTTH) Speed Tier Packaging',
      code: 'PROD-J05',
      description: 'Packages symmetrical 1Gbps, 2.5Gbps, and 5Gbps FTTH broadband offers bundled with Wi-Fi 7 mesh routers.',
      objective: 'Drive broadband ARPU growth by upselling high-speed multi-gigabit fiber tiers.',
      etomL2: 'Product Offering Development',
      etomL3: 'Broadband Portfolio Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Broadband Packaging)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Gigabit Offer Design',
          trigger: 'GPON XGS-PON upgrade complete in 50,000 homes',
          actor: 'BSS',
          description: 'Create 2.5Gbps symmetrical broadband tier offer ($95/mo) with Wi-Fi 7 hardware included.',
          systemInvolved: 'Amdocs Product Catalog',
          action: 'Publish broadband offer spec.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-pricing-analyst'
        },
        {
          stepNumber: 2,
          name: 'Address Serviceability Availability Mapping',
          trigger: 'Offer published',
          actor: 'BSS',
          description: 'Bind offer availability to postcodes upgraded to XGS-PON optical tech.',
          systemInvolved: 'SpatialNet GIS / Amdocs Inventory',
          action: 'Update address serviceability checker.',
          tmfApi: 'TMF638 Service Inventory',
          agentInvolved: 'adk-prod-fiber-packager'
        },
        {
          stepNumber: 3,
          name: 'Targeted Fiber Speed Upgrade Campaign Launch',
          trigger: 'Serviceability mapped',
          actor: 'BSS',
          description: 'Launch digital campaign targeting existing 300Mbps customers with free 1-month 2.5Gbps trial.',
          systemInvolved: 'Salesforce Marketing Cloud',
          action: 'Deliver targeted email & app notifications.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-fiber-packager', 'nocode-product-pricing-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 43.3,
        opexSavingsUSD: 305000,
        churnReductionPercent: 5.8,
        csatUpliftPoints: 14.4,
        mttrReduction: '-43.3%',
        opexSavings: '$305,000',
        churnReduction: '-5.8%',
        csatUplift: '+14.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Catalog & SpatialNet GIS',
        format: 'json',
        content: JSON.stringify({
          tier_name: "FTTH Ultra 2.5Gbps Symmetrical",
          downlink_mbps: 2500,
          uplink_mbps: 2500,
          included_hardware: "Wi-Fi 7 Tri-Band Mesh Gateway",
          monthly_price_usd: 95.00,
          serviceable_homes_count: 50000,
          status: "COMMERCIALLY_AVAILABLE"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-06',
      csvDataset: getJourneyCsvDataset('j-prod-06'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: 'Satellite-Direct-to-Cell Commercial Offering Definition',
      name: 'Satellite-Direct-to-Cell Commercial Offering Definition',
      code: 'PROD-J06',
      description: 'Launches non-terrestrial network (NTN) satellite direct-to-cell messaging add-on for hikers and remote emergency coverage.',
      objective: 'Monetize Starlink / AST SpaceMobile satellite partnership across premium postpaid tiers.',
      etomL2: 'Product Offering Development',
      etomL3: 'Satellite Direct-to-Cell Packaging',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (NTN Services)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'NTN Satellite Add-On Packaging',
          trigger: '3GPP Rel-17 Satellite Direct-to-Cell network live',
          actor: 'BSS',
          description: 'Create "Global Satellite Emergency & SMS Pass" ($10/mo add-on or free on VIP Unlimited).',
          systemInvolved: 'Amdocs Product Catalog / Starlink NTN API',
          action: 'Formulate NTN product spec.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-launch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Device Compatibility Matrix Validation',
          trigger: 'Add-on created',
          actor: 'BSS',
          description: 'Restrict add-on eligibility to smartphones supporting 3GPP Rel-17 NTN frequencies.',
          systemInvolved: 'GSMA TAC Device Database',
          action: 'Bind device compatibility rule.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'adk-prod-satellite-packager'
        },
        {
          stepNumber: 3,
          name: 'Satellite Service Provisioning Sync',
          trigger: 'Subscriber adds NTN pass',
          actor: 'Network',
          description: 'Register subscriber IMSI in Starlink / AST SpaceMobile HLR satellite gateway.',
          systemInvolved: 'AST SpaceMobile Gateway / Telco HSS',
          action: 'Enable satellite SMS routing.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-satellite-packager', 'nocode-product-launch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 46.7,
        opexSavingsUSD: 345000,
        churnReductionPercent: 5.2,
        csatUpliftPoints: 15.6,
        mttrReduction: '-46.7%',
        opexSavings: '$345,000',
        churnReduction: '-5.2%',
        csatUplift: '+15.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Catalog & Starlink NTN API',
        format: 'json',
        content: JSON.stringify({
          addon_name: "Satellite Direct-to-Cell Global Pass",
          price_usd_monthly: 10.00,
          partner_network: "AST SpaceMobile / Starlink",
          supported_services: ["EMERGENCY_SOS", "SMS_TEXT_MESSAGING"],
          compatible_device_standard: "3GPP_REL_17_NTN",
          status: "OFFER_LIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-07',
      csvDataset: getJourneyCsvDataset('j-prod-07'),
      directorateId: 'product',
      subOrganization: 'Pricing Analytics, Elasticity & Dynamic Promotions',
      title: 'Micro-Loan Data Credit Emergency Add-on Launch',
      name: 'Micro-Loan Data Credit Emergency Add-on Launch',
      code: 'PROD-J07',
      description: 'Allows prepaid subscribers out of balance to request emergency 1GB data loan auto-repaid on next top-up.',
      objective: 'Reduce prepaid data outage churn and monetize emergency connectivity.',
      etomL2: 'Product Offering Development',
      etomL3: 'Micro-Finance Product Packaging',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Micro-Credit)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'Data Exhaustion Micro-Loan Prompt',
          trigger: 'Prepaid user reaches $0 balance while browsing',
          actor: 'BSS',
          description: 'Present interactive prompt: "Get 1GB Emergency Data now for $2 (Deducted on next reload)".',
          systemInvolved: 'Amdocs OCS / Telco App',
          action: 'Display micro-loan offer.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'nocode-product-pricing-analyst'
        },
        {
          stepNumber: 2,
          name: 'Credit Risk Micro-Scoring',
          trigger: 'User accepts loan prompt',
          actor: 'BSS',
          description: 'Verify subscriber has completed at least 3 previous top-ups.',
          systemInvolved: 'Gemini Prepaid Micro-Finance Agent',
          action: 'Approve 1GB micro-loan.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'adk-prod-microloan-advisor'
        },
        {
          stepNumber: 3,
          name: 'Immediate 1GB Provisioning & Recovery Ledger Marker',
          trigger: 'Loan approved',
          actor: 'BSS',
          description: 'Provision 1GB data bucket and attach $2.00 debt flag to account ledger.',
          systemInvolved: 'Amdocs OCS / Charging Engine',
          action: 'Restore data access instantly.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-microloan-advisor', 'nocode-product-pricing-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 50,
        opexSavingsUSD: 385000,
        churnReductionPercent: 4.7,
        csatUpliftPoints: 16.7,
        mttrReduction: '-50%',
        opexSavings: '$385,000',
        churnReduction: '-4.7%',
        csatUplift: '+16.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs OCS & Micro-Finance Engine',
        format: 'json',
        content: JSON.stringify({
          loan_id: "LOAN-2026-9901",
          msisdn: "+14155552233",
          granted_data_gb: 1.0,
          loan_fee_usd: 2.00,
          repayment_trigger: "NEXT_TOPUP_AUTOMATIC_DEDUCTION",
          status: "LOAN_GRANTED_DATA_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-08',
      csvDataset: getJourneyCsvDataset('j-prod-08'),
      directorateId: 'product',
      subOrganization: 'Pricing Analytics, Elasticity & Dynamic Promotions',
      title: 'Green Energy Carbon-Neutral Tariff Plan Promotion',
      name: 'Green Energy Carbon-Neutral Tariff Plan Promotion',
      code: 'PROD-J08',
      description: 'Launches eco-friendly mobile tariff where 100% of cell tower energy is matched with certified solar/wind renewable credits.',
      objective: 'Attract ESG-conscious subscribers and strengthen brand sustainability ratings.',
      etomL2: 'Product Offering Development',
      etomL3: 'Sustainable Product Packaging',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (ESG Packaging)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'Green Tariff Definition',
          trigger: 'Sustainability Taskforce approves Carbon-Neutral Plan',
          actor: 'BSS',
          description: 'Create "Eco 5G Plan" ($55/mo) including digital tree-planting certificate per month.',
          systemInvolved: 'Amdocs Product Catalog / Ecologi Carbon API',
          action: 'Publish Green Tariff specification.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-launch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Carbon Offset Certificate Automation',
          trigger: 'Subscriber subscribes to Eco Plan',
          actor: 'BSS',
          description: 'Issue API call to Ecologi to plant 1 tree and purchase 25kg carbon offset credit.',
          systemInvolved: 'Ecologi Carbon Offset API',
          action: 'Generate digital sustainability badge for subscriber app.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-prod-green-tariff-agent'
        },
        {
          stepNumber: 3,
          name: 'ESG Impact Dashboard Update',
          trigger: 'Tree planted',
          actor: 'BSS',
          description: 'Update customer mobile app with total CO2 offset tracking counter.',
          systemInvolved: 'Telco App UI',
          action: 'Display customer ESG impact dashboard.',
          tmfApi: 'TMF677 Customer Impact'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-green-tariff-agent', 'nocode-product-launch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 53.3,
        opexSavingsUSD: 420000,
        churnReductionPercent: 4.1,
        csatUpliftPoints: 17.8,
        mttrReduction: '-53.3%',
        opexSavings: '$420,000',
        churnReduction: '-4.1%',
        csatUplift: '+17.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Catalog & Ecologi API',
        format: 'json',
        content: JSON.stringify({
          plan_name: "Eco 5G Carbon-Neutral Plan",
          monthly_price_usd: 55.00,
          trees_planted_per_month: 1,
          carbon_offset_kg_monthly: 25.0,
          renewable_energy_match_pct: 100.0,
          status: "COMMERCIALLY_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-09',
      csvDataset: getJourneyCsvDataset('j-prod-09'),
      directorateId: 'product',
      subOrganization: 'Pricing Analytics, Elasticity & Dynamic Promotions',
      title: 'Gamified Loyalty Points & Rewards Catalog Update',
      name: 'Gamified Loyalty Points & Rewards Catalog Update',
      code: 'PROD-J09',
      description: 'Refreshes mobile app loyalty rewards catalog with instantly redeemable 5G data passes, coffee vouchers, and concert tickets.',
      objective: 'Increase daily active users (DAU) on mobile app by 25%.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Loyalty Rewards Catalog',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Loyalty Engine)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'Loyalty Rewards Catalog Refresh',
          trigger: 'Monthly rewards catalog update schedule',
          actor: 'BSS',
          description: 'Add Starbucks $5 e-gift cards and 5GB Weekend Data passes to loyalty store.',
          systemInvolved: 'SessionM Loyalty Engine / Amdocs Catalog',
          action: 'Publish loyalty rewards catalog.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-pricing-analyst'
        },
        {
          stepNumber: 2,
          name: 'Points Balance Redemption Execution',
          trigger: 'User redeems 500 points for Starbucks card',
          actor: 'BSS',
          description: 'Deduct 500 points from subscriber balance and request e-gift voucher code from Starbucks API.',
          systemInvolved: 'Starbucks Merchant API / SessionM',
          action: 'Generate digital barcode voucher.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-prod-loyalty-manager'
        },
        {
          stepNumber: 3,
          name: 'In-App Voucher Wallet Delivery',
          trigger: 'Voucher code received',
          actor: 'BSS',
          description: 'Deliver interactive barcode into mobile app wallet with push notification.',
          systemInvolved: 'Telco App Wallet UI',
          action: 'Display redeemable barcode to user.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-loyalty-manager', 'nocode-product-pricing-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 56.7,
        opexSavingsUSD: 460000,
        churnReductionPercent: 3.6,
        csatUpliftPoints: 18.9,
        mttrReduction: '-56.7%',
        opexSavings: '$460,000',
        churnReduction: '-3.6%',
        csatUplift: '+18.9 pts'
      },

      samplePayload: {
        sourceSystem: 'SessionM Loyalty & Starbucks Merchant API',
        format: 'json',
        content: JSON.stringify({
          redemption_id: "RED-2026-9901",
          customer_id: "CUST-990182",
          points_redeemed: 500,
          reward_item: "Starbucks $5 e-Gift Card",
          voucher_barcode: "6019283746501928",
          status: "REDEEMED_STORED_IN_WALLET"
        }, null, 2)
      }
    },
    {
      id: 'j-prod-10',
      csvDataset: getJourneyCsvDataset('j-prod-10'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: 'Enterprise Edge AI Compute Bundle Packaging',
      name: 'Enterprise Edge AI Compute Bundle Packaging',
      code: 'PROD-J10',
      description: 'Packages dedicated MEC edge server hosting bundled with 5G Private Slicing for enterprise computer vision clients.',
      objective: 'Monetize 5G Edge computing infrastructure for industrial automation clients.',
      etomL2: 'Product Offering Development',
      etomL3: 'B2B Edge Computing Bundles',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (B2B Edge Offers)',
      keyTaskAlignment: 'Next-Gen 5G Tariff Packaging & TMF620 Catalog Publication',
      steps: [
        {
          stepNumber: 1,
          name: 'B2B Edge AI Bundle Formulation',
          trigger: 'B2B Product Team creates "Factory Edge AI Package"',
          actor: 'BSS',
          description: 'Bundle 1x NVIDIA GPU MEC server + 100Mbps 5G Private Slice ($1,800/mo).',
          systemInvolved: 'Amdocs BSS / Salesforce CPQ',
          action: 'Publish B2B Edge AI offer spec.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-product-lifecycle-auditor'
        },
        {
          stepNumber: 2,
          name: 'CPQ Custom Configuration Matrix',
          trigger: 'Enterprise Sales Rep configures deal',
          actor: 'BSS',
          description: 'Validate edge location capacity and GPU availability.',
          systemInvolved: 'Salesforce CPQ / Google Distributed Cloud Edge',
          action: 'Generate enterprise quote.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'adk-prod-b2b-edge-packager'
        },
        {
          stepNumber: 3,
          name: 'Unified B2B Billing & Service Activation',
          trigger: 'Quote signed by client',
          actor: 'BSS',
          description: 'Dispatches TMF641 order to deploy MEC containers and provision 5G slice.',
          systemInvolved: 'Netcracker Orchestrator / Amdocs Billing',
          action: 'Activate enterprise B2B service bundle.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-prod-b2b-edge-packager', 'nocode-product-lifecycle-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 60,
        opexSavingsUSD: 500000,
        churnReductionPercent: 3,
        csatUpliftPoints: 20,
        mttrReduction: '-60%',
        opexSavings: '$500,000',
        churnReduction: '-3%',
        csatUplift: '+20 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce CPQ & Amdocs Catalog',
        format: 'json',
        content: JSON.stringify({
          bundle_name: "Smart Factory Edge AI Bundle",
          monthly_mrc_usd: 1800.00,
          included_components: [
            "1x NVIDIA A100 GPU MEC Node",
            "100Mbps Ultra-Low Latency 5G Slice",
            "24/7 Managed Edge Support"
          ],
          contract_duration_months: 36,
          status: "QUOTE_READY_FOR_SIGNATURE"
        }, null, 2)
      }
    },
    {
      id: 'j-product-11',
      csvDataset: getJourneyCsvDataset('j-product-11'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: '5G Fixed Wireless Access (FWA) Tiered Plan Rollout Journey',
      name: '5G Fixed Wireless Access (FWA) Tiered Plan Rollout Journey',
      code: 'PROD-J11',
      description: 'Defines 300Mbps and 1Gbps FWA home broadband packages in product catalog with geofenced availability.',
      objective: 'Launch competitive wireless home broadband plans in 48 hours.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'FWA Tariff Definition',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Product Catalog)',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "5G Fixed Wireless Access (FWA) Tiered Plan Rollout Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for 5G Fixed Wireless Access (FWA) Tiered Plan Rollout Journey.",
                systemInvolved: "Amdocs Product Catalog / Sigma Catalog",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies FWA Tariff Definition policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Product Catalog) components.",
                systemInvolved: "Amdocs Product Catalog / Sigma Catalog",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Amdocs Product Catalog / Sigma Catalog',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-11","process_code":"PROD-J11","process_name":"5G Fixed Wireless Access (FWA) Tiered Plan Rollout Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"FWA Tariff Definition","oda_component":"ODA Core Commerce (Product Catalog)","target_system":"Amdocs Product Catalog / Sigma Catalog","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-12',
      csvDataset: getJourneyCsvDataset('j-product-12'),
      directorateId: 'product',
      subOrganization: 'Partnership Bundling & Ecosystem Commercialization',
      title: 'OTT Streaming Bundle Partner Integration Journey',
      name: 'OTT Streaming Bundle Partner Integration Journey',
      code: 'PROD-J12',
      description: 'Integrates Netflix/Disney+ subscription entitlements into premium mobile plan offerings.',
      objective: 'Differentiate consumer mobile plans through zero-friction entertainment perks.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'Partner Bundle Lifecycle',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Partnership Bundling & Ecosystem Commercialization',
      steps: [
        {
                stepNumber: 1,
                name: "OTT Streaming Bundle Partner Integration Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for OTT Streaming Bundle Partner Integration Journey.",
                systemInvolved: "Vubiquity / CSG Ascendon",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Partner Bundle Lifecycle policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Vubiquity / CSG Ascendon",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Vubiquity / CSG Ascendon',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-12","process_code":"PROD-J12","process_name":"OTT Streaming Bundle Partner Integration Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"Partner Bundle Lifecycle","oda_component":"ODA Core Commerce","target_system":"Vubiquity / CSG Ascendon","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-13',
      csvDataset: getJourneyCsvDataset('j-product-13'),
      directorateId: 'product',
      subOrganization: 'Pricing Analytics, Elasticity & Dynamic Promotions',
      title: 'Dynamic Real-Time Tariff Promotion & A/B Testing Journey',
      name: 'Dynamic Real-Time Tariff Promotion & A/B Testing Journey',
      code: 'PROD-J13',
      description: 'Deploys localized data add-on promotions to targeted subscriber segments, tracking conversion rates.',
      objective: 'Identify highest-converting promotional pricing models dynamically.',
      etomL2: 'Product Development & Management',
      etomL3: 'Tariff A/B Testing',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Intelligence (Marketing Analytics)',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "Dynamic Real-Time Tariff Promotion & A/B Testing Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dynamic Real-Time Tariff Promotion & A/B Testing Journey.",
                systemInvolved: "Optimizely / Amdocs Digital Catalog",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Tariff A/B Testing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Marketing Analytics) components.",
                systemInvolved: "Optimizely / Amdocs Digital Catalog",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Optimizely / Amdocs Digital Catalog',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-13","process_code":"PROD-J13","process_name":"Dynamic Real-Time Tariff Promotion & A/B Testing Journey","domain":"Strategy & Commit","etom_l2":"Product Development & Management","etom_l3":"Tariff A/B Testing","oda_component":"ODA Intelligence (Marketing Analytics)","target_system":"Optimizely / Amdocs Digital Catalog","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-14',
      csvDataset: getJourneyCsvDataset('j-product-14'),
      directorateId: 'product',
      subOrganization: 'Product Catalog Management & TMF Compliance',
      title: 'Product Catalog EOL Sunset & Subscriber Migration Journey',
      name: 'Product Catalog EOL Sunset & Subscriber Migration Journey',
      code: 'PROD-J14',
      description: 'Identifies legacy 3G/4G tariffs, maps subscribers to modern equivalent 5G plans, and triggers notification.',
      objective: 'Clean up legacy product catalog overhead and transition users to modern tariffs.',
      etomL2: 'Product Development & Management',
      etomL3: 'Catalog Sunset Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Product Catalog Management & TMF Compliance',
      steps: [
        {
                stepNumber: 1,
                name: "Product Catalog EOL Sunset & Subscriber Migration Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Product Catalog EOL Sunset & Subscriber Migration Journey.",
                systemInvolved: "Netcracker Product Lifecycle Management",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Catalog Sunset Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Netcracker Product Lifecycle Management",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Netcracker Product Lifecycle Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-14","process_code":"PROD-J14","process_name":"Product Catalog EOL Sunset & Subscriber Migration Journey","domain":"Fulfillment","etom_l2":"Product Development & Management","etom_l3":"Catalog Sunset Management","oda_component":"ODA Core Commerce","target_system":"Netcracker Product Lifecycle Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-15',
      csvDataset: getJourneyCsvDataset('j-product-15'),
      directorateId: 'product',
      subOrganization: 'Product Catalog Management & TMF Compliance',
      title: 'Zero-Rating Data Bundle Configuration & Audit Journey',
      name: 'Zero-Rating Data Bundle Configuration & Audit Journey',
      code: 'PROD-J15',
      description: 'Configures zero-rated data charging rules for educational or government apps, verifying PCRF policies.',
      objective: 'Deliver zero-rated access in compliance with public sector mandates.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'Zero-Rating Policy Definition',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "Zero-Rating Data Bundle Configuration & Audit Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Zero-Rating Data Bundle Configuration & Audit Journey.",
                systemInvolved: "Oracle Policy Management / Cisco PCRF",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Zero-Rating Policy Definition policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Oracle Policy Management / Cisco PCRF",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Oracle Policy Management / Cisco PCRF',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-15","process_code":"PROD-J15","process_name":"Zero-Rating Data Bundle Configuration & Audit Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"Zero-Rating Policy Definition","oda_component":"ODA Core Commerce","target_system":"Oracle Policy Management / Cisco PCRF","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-16',
      csvDataset: getJourneyCsvDataset('j-product-16'),
      directorateId: 'product',
      subOrganization: 'Pricing Analytics, Elasticity & Dynamic Promotions',
      title: 'Family Multi-Device Shareable Data Pack Creation Journey',
      name: 'Family Multi-Device Shareable Data Pack Creation Journey',
      code: 'PROD-J16',
      description: 'Configures shared multi-SIM data pools with customizable usage limits per line.',
      objective: 'Increase multi-device adoption per household account.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'Shared Bundle Packaging',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "Family Multi-Device Shareable Data Pack Creation Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Family Multi-Device Shareable Data Pack Creation Journey.",
                systemInvolved: "Amdocs Billing Catalog",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Shared Bundle Packaging policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Amdocs Billing Catalog",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Amdocs Billing Catalog',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-16","process_code":"PROD-J16","process_name":"Family Multi-Device Shareable Data Pack Creation Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"Shared Bundle Packaging","oda_component":"ODA Core Commerce","target_system":"Amdocs Billing Catalog","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-17',
      csvDataset: getJourneyCsvDataset('j-product-17'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: 'B2B Cloud Telephony Bundle Packaging Journey',
      name: 'B2B Cloud Telephony Bundle Packaging Journey',
      code: 'PROD-J17',
      description: 'Bundles SIP trunking, Microsoft Teams Direct Routing, and 5G backup into unified business packages.',
      objective: 'Simplify enterprise unified communications purchasing.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'B2B UCaaS Packaging',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Partnership Bundling & Ecosystem Commercialization',
      steps: [
        {
                stepNumber: 1,
                name: "B2B Cloud Telephony Bundle Packaging Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for B2B Cloud Telephony Bundle Packaging Journey.",
                systemInvolved: "Metaswitch / AudioCodes Gateway",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies B2B UCaaS Packaging policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Metaswitch / AudioCodes Gateway",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Metaswitch / AudioCodes Gateway',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-17","process_code":"PROD-J17","process_name":"B2B Cloud Telephony Bundle Packaging Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"B2B UCaaS Packaging","oda_component":"ODA Core Commerce","target_system":"Metaswitch / AudioCodes Gateway","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-18',
      csvDataset: getJourneyCsvDataset('j-product-18'),
      directorateId: 'product',
      subOrganization: 'Product Catalog Management & TMF Compliance',
      title: 'Green Telco Eco-Friendly Tariff & Carbon Offset Bundle Journey',
      name: 'Green Telco Eco-Friendly Tariff & Carbon Offset Bundle Journey',
      code: 'PROD-J18',
      description: 'Introduces carbon-neutral mobile plans where a portion of monthly bill funds reforestation projects.',
      objective: 'Appeal to eco-conscious consumer segments and achieve corporate ESG goals.',
      etomL2: 'Product Development & Management',
      etomL3: 'ESG Tariff Innovation',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "Green Telco Eco-Friendly Tariff & Carbon Offset Bundle Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Green Telco Eco-Friendly Tariff & Carbon Offset Bundle Journey.",
                systemInvolved: "Salesforce Net Zero Cloud / Amdocs",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies ESG Tariff Innovation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Salesforce Net Zero Cloud / Amdocs",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Salesforce Net Zero Cloud / Amdocs',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-18","process_code":"PROD-J18","process_name":"Green Telco Eco-Friendly Tariff & Carbon Offset Bundle Journey","domain":"Strategy & Commit","etom_l2":"Product Development & Management","etom_l3":"ESG Tariff Innovation","oda_component":"ODA Core Commerce","target_system":"Salesforce Net Zero Cloud / Amdocs","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-19',
      csvDataset: getJourneyCsvDataset('j-product-19'),
      directorateId: 'product',
      subOrganization: 'Product Strategy & 5G Tariff Innovation',
      title: 'Gaming Low-Latency QoS Slice Product Offering Journey',
      name: 'Gaming Low-Latency QoS Slice Product Offering Journey',
      code: 'PROD-J19',
      description: 'Packages on-demand 5G network slicing add-ons for mobile gamers promising sub-15ms ping.',
      objective: 'Monetize 5G standalone network slicing capabilities directly to consumers.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'QoS Slice Commercialization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Policy)',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "Gaming Low-Latency QoS Slice Product Offering Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Gaming Low-Latency QoS Slice Product Offering Journey.",
                systemInvolved: "Ericsson Dynamic End-User Boost",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies QoS Slice Commercialization policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Policy) components.",
                systemInvolved: "Ericsson Dynamic End-User Boost",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Ericsson Dynamic End-User Boost',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-19","process_code":"PROD-J19","process_name":"Gaming Low-Latency QoS Slice Product Offering Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"QoS Slice Commercialization","oda_component":"ODA Core Commerce (Policy)","target_system":"Ericsson Dynamic End-User Boost","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-product-20',
      csvDataset: getJourneyCsvDataset('j-product-20'),
      directorateId: 'product',
      subOrganization: 'Product Catalog Management & TMF Compliance',
      title: 'Dynamic Roaming Pass Bundle Packaging Journey',
      name: 'Dynamic Roaming Pass Bundle Packaging Journey',
      code: 'PROD-J20',
      description: 'Creates 3-day, 7-day, and 30-day regional roaming data passes with automatic activation.',
      objective: 'Maximize international roaming revenues during holiday travel seasons.',
      etomL2: 'Product Capability Delivery',
      etomL3: 'Roaming Bundle Definition',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Product Strategy & 5G Tariff Innovation',
      steps: [
        {
                stepNumber: 1,
                name: "Dynamic Roaming Pass Bundle Packaging Event Ingestion",
                trigger: "Kafka Event Topic: product.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dynamic Roaming Pass Bundle Packaging Journey.",
                systemInvolved: "Starhome Mach / Amdocs Product Catalog",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-prod-bundle-creator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Roaming Bundle Definition policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-prod-sunset-planner"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Starhome Mach / Amdocs Product Catalog",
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
      primaryAgents: ["adk-prod-bundle-creator","nocode-prod-sunset-planner"],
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
        sourceSystem: 'Starhome Mach / Amdocs Product Catalog',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-product-20","process_code":"PROD-J20","process_name":"Dynamic Roaming Pass Bundle Packaging Journey","domain":"Fulfillment","etom_l2":"Product Capability Delivery","etom_l3":"Roaming Bundle Definition","oda_component":"ODA Core Commerce","target_system":"Starhome Mach / Amdocs Product Catalog","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-prod-bundle-creator',
      name: 'OTT Partner Bundle Creator',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Product Bundling Specialist',
      description: 'Google ADK agent configuring entertainment bundle entitlements.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the OTT Partner Bundle Creator for PRODUCT. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_product_adk_prod_bundle_creator_action"],
      pythonCode: `from google.adk import Agent

def execute_product_adk_prod_bundle_creator_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "product"}

agent = Agent(name="OTT_Partner_Bundle_Creator", model="gemini-2.5-pro", tools=[execute_product_adk_prod_bundle_creator_action])`,
      adkCodeTemplate: {
        filename: 'adk_prod_bundle_creator.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_product_adk_prod_bundle_creator_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "product"}

agent = Agent(name="OTT_Partner_Bundle_Creator", model="gemini-2.5-pro", tools=[execute_product_adk_prod_bundle_creator_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","PRODUCT Core API"]
    },
    {
      id: 'nocode-prod-sunset-planner',
      name: 'Legacy Tariff Sunset Planner',
      directorateId: 'product',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Catalog Lifecycle Specialist',
      description: 'Gemini Enterprise prompt spec agent mapping legacy subscribers to 5G plans.',
      promptTemplate: `You are the Legacy Tariff Sunset Planner. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Legacy Tariff Sunset Planner. Enforce PRODUCT operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Legacy Tariff Sunset Planner',
      odaMapping: 'ODA Component: ODA Intelligence (Legacy Tariff Sunset Planner)'
    },

    {
      id: 'adk-prod-catalog-architect',
      name: 'TMF620 Catalog Offer Architect',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'High',
      category: 'Catalog Architecture',
      role: 'Catalog Architect Lead',
      description: 'Google ADK Python agent validating commercial tariff specifications against TMF620 schema and triggering omnichannel publication.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead TMF620 Product Catalog Architect. Validate offer schemas and trigger omnichannel catalog sync.`,
      tools: ['validate_tmf620_schema', 'publish_catalog_offer', 'sync_omnichannel_stores'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def validate_tmf620_schema(offer_json: dict) -> dict:
    return {"offer_id": offer_json.get("offer_id"), "tmf620_status": "COMPLIANT_100PCT"}

catalog_agent = Agent(
    name="Catalog_Architect",
    model="gemini-2.5-pro",
    instruction="Validate and publish TMF620 catalog offers.",
    tools=[validate_tmf620_schema]
)

runner = Runner(agent=catalog_agent)`,
      adkCodeTemplate: {
        filename: 'prod_catalog_architect.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef validate_tmf620_schema(offer_json: dict) -> dict:\n    return {"status": "COMPLIANT"}\n\nagent = Agent(name="Catalog_Architect", model="gemini-2.5-pro", tools=[validate_tmf620_schema])`
      },
      capabilities: ['TMF620 Schema Validation', 'Omnichannel Catalog Sync', 'Tariff Rule Enforcement'],
      dataSources: ['Amdocs Product Catalog', 'Salesforce Digital Commerce']
    },
    {
      id: 'adk-prod-price-elasticity-agent',
      name: 'Price Elasticity & Cannibalization Agent',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'High',
      category: 'Commercial Analytics',
      role: 'Elasticity Analyst Agent',
      description: 'Google ADK agent running 100,000 Monte Carlo subscriber migration simulations to prevent ARPU dilution before plan launches.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Simulate subscriber migration patterns to protect core ARPU against cannibalization.`,
      tools: ['run_monte_carlo_simulation', 'calculate_arpu_dilution', 'formulate_eligibility_guardrail'],
      pythonCode: `from google.adk import Agent

def run_monte_carlo_simulation(price_usd: float) -> dict:
    return {"downgrade_risk_subscribers": 42000, "arpu_dilution_usd": 1260000.0}

agent = Agent(name="Elasticity_Agent", model="gemini-2.5-pro", tools=[run_monte_carlo_simulation])`,
      capabilities: ['Monte Carlo Simulation', 'ARPU Dilution Modeling', 'Eligibility Guardrail Creation'],
      dataSources: ['BigQuery ML', 'Google Cloud Vertex AI']
    },
        {
      id: 'adk-prod-ott-bundler',
      name: 'OTT Partner Bundle Onboarding Agent',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Low',
      category: 'Partner Integration',
      role: 'OTT Bundler Bot',
      description: 'Integrates third-party streaming APIs (Disney+, Netflix) to generate instant perk redemption links for postpaid subscribers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Automate OTT streaming partner perk activation and record wholesale rev-share fees.`,
      tools: ["execute_disney__partner_api_action","query_disney__partner_api","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_disney__partner_api_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Disney+ Partner API", "target_id": target_id}

agent = Agent(name="OTT_Partner_Bundle_Onboarding_Agent", model="gemini-2.5-pro", tools=[execute_disney__partner_api_action])`,
      capabilities: ["OTT API Integration","OAuth Token Request","Wholesale Rev-Share Logging"],
      dataSources: ["Disney+ Partner API","Amdocs Catalog"]
    },
        {
      id: 'adk-prod-tariff-migrator',
      name: 'Tariff Sunset & Migration Assistant',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Low',
      category: 'Portfolio Management',
      role: 'Tariff Sunset Bot',
      description: 'Identifies legacy 3G/4G plans for retirement and maps subscribers to modern 5G plans with 30-day notice automation.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Map sunset tariff subscribers to equivalent 5G plans and schedule regulatory notifications.`,
      tools: ["execute_amdocs_catalog_action","query_amdocs_catalog","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_amdocs_catalog_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Amdocs Catalog", "target_id": target_id}

agent = Agent(name="Tariff_Sunset___Migration_Assistant", model="gemini-2.5-pro", tools=[execute_amdocs_catalog_action])`,
      capabilities: ["Legacy Tariff Audit","Migration Matrix Mapping","Regulatory SMS Notice Generation"],
      dataSources: ["Amdocs Catalog","Salesforce Marketing Cloud"]
    },
    {
      id: 'adk-prod-fiber-packager',
      name: 'FTTH Multi-Gigabit Fiber Packager',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Broadband Products',
      role: 'Fiber Packager Agent',
      description: 'Google ADK agent packaging symmetrical 2.5Gbps FTTH tiers and binding address serviceability from GIS maps.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Package multi-gigabit FTTH tiers and bind address serviceability via GIS API.`,
      tools: ['query_gis_fiber_serviceability', 'create_ftth_offer_spec', 'launch_upgrade_campaign'],
      pythonCode: `from google.adk import Agent

def query_gis_fiber_serviceability(postcode: str) -> dict:
    return {"xgs_pon_active": True, "max_speed_mbps": 5000}

agent = Agent(name="Fiber_Packager", model="gemini-2.5-pro", tools=[query_gis_fiber_serviceability])`,
      capabilities: ['GIS Serviceability Binding', 'FTTH Offer Packaging', 'Wi-Fi 7 Hardware Bundling'],
      dataSources: ['SpatialNet GIS', 'Amdocs Catalog']
    },
    {
      id: 'adk-prod-satellite-packager',
      name: 'Satellite Direct-to-Cell Offer Packager',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'High',
      category: 'Satellite Communications',
      role: 'Satellite Product Agent',
      description: 'Google ADK agent defining 3GPP Rel-17 NTN satellite direct-to-cell messaging add-on offers and verifying device TACs.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Define 3GPP Rel-17 NTN Satellite Direct-to-Cell add-on offers and validate handset compatibility.`,
      tools: ['validate_tac_ntn_support', 'create_sat_addon_offer', 'sync_starlink_hlr_gateway'],
      pythonCode: `from google.adk import Agent

def validate_tac_ntn_support(imei_tac: str) -> dict:
    return {"tac": imei_tac, "rel_17_ntn_supported": True, "status": "COMPATIBLE"}

agent = Agent(name="Satellite_Packager", model="gemini-2.5-pro", tools=[validate_tac_ntn_support])`,
      capabilities: ['3GPP Rel-17 NTN Validation', 'GSMA TAC Database Check', 'Starlink HLR Integration'],
      dataSources: ['GSMA TAC Database', 'Starlink NTN API', 'Amdocs Catalog']
    },
        {
      id: 'adk-prod-microloan-advisor',
      name: 'Prepaid Emergency Micro-Loan Advisor',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Low',
      category: 'Prepaid Micro-Finance',
      role: 'Micro-Loan Bot',
      description: 'Scores prepaid user reload stability and offers instant 1GB emergency data loans auto-deducted on next top-up.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Evaluate prepaid top-up credit risk and grant emergency data micro-loans.`,
      tools: ["execute_amdocs_ocs_action","query_amdocs_ocs","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_amdocs_ocs_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Amdocs OCS", "target_id": target_id}

agent = Agent(name="Prepaid_Emergency_Micro_Loan_Advisor", model="gemini-2.5-pro", tools=[execute_amdocs_ocs_action])`,
      capabilities: ["Credit Risk Scoring","Emergency Micro-Loan Approval","Auto-Deduction Flagging"],
      dataSources: ["Amdocs OCS","Prepaid Engine"]
    },
    {
      id: 'adk-prod-green-tariff-agent',
      name: 'Green Energy Tariff & Carbon Offset Agent',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Sustainability',
      role: 'Green Tariff Agent',
      description: 'Google ADK agent automating monthly tree planting and carbon offset credit purchases for Eco 5G subscribers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Automate Ecologi API carbon offset purchases and update subscriber mobile app ESG dashboards.`,
      tools: ['purchase_ecologi_offset', 'issue_tree_certificate', 'update_app_esg_dashboard'],
      pythonCode: `from google.adk import Agent

def purchase_ecologi_offset(subscriber_id: str) -> dict:
    return {"subscriber": subscriber_id, "trees_planted": 1, "co2_offset_kg": 25.0, "status": "CERTIFICATE_ISSUED"}

agent = Agent(name="Green_Tariff_Agent", model="gemini-2.5-pro", tools=[purchase_ecologi_offset])`,
      capabilities: ['Ecologi API Integration', 'Carbon Credit Purchase', 'Mobile App ESG Badge Rendering'],
      dataSources: ['Ecologi Carbon API', 'Amdocs Catalog', 'Telco App UI']
    },
        {
      id: 'adk-prod-loyalty-manager',
      name: 'Gamified Loyalty & Rewards Manager',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'Low',
      category: 'Loyalty & Engagement',
      role: 'Loyalty Manager Bot',
      description: 'Manages points balance redemptions and issues digital merchant gift card barcodes directly to app wallets.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Automate loyalty points deduction and fetch merchant gift card barcodes via API.`,
      tools: ["execute_sessionm_loyalty_engine_action","query_sessionm_loyalty_engine","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_sessionm_loyalty_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "SessionM Loyalty Engine", "target_id": target_id}

agent = Agent(name="Gamified_Loyalty___Rewards_Manager", model="gemini-2.5-pro", tools=[execute_sessionm_loyalty_engine_action])`,
      capabilities: ["Points Balance Deduction","Merchant Gift Card Fetch","In-App Wallet Delivery"],
      dataSources: ["SessionM Loyalty Engine","Starbucks Merchant API"]
    },
    {
      id: 'adk-prod-b2b-edge-packager',
      name: 'Enterprise B2B Edge AI Offer Packager',
      directorateId: 'product',
      type: 'high-code',
      complexity: 'High',
      category: 'B2B Enterprise Offers',
      role: 'Edge Product Agent',
      description: 'Google ADK agent bundling dedicated MEC GPU servers with 5G Private Slicing for industrial automation clients.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Bundle MEC GPU servers with 5G Private Network Slices for B2B enterprise CPQ quotes.`,
      tools: ['check_mec_gpu_capacity', 'bundle_5g_private_slice', 'generate_b2b_cpq_quote'],
      pythonCode: `from google.adk import Agent

def generate_b2b_cpq_quote(client_name: str, bundle_type: str) -> dict:
    return {"client": client_name, "mrc_usd": 1800.0, "status": "QUOTE_GENERATED"}

agent = Agent(name="Edge_AI_Packager", model="gemini-2.5-pro", tools=[generate_b2b_cpq_quote])`,
      capabilities: ['GPU Capacity Checking', '5G Slice Packaging', 'Salesforce CPQ Quote Generation'],
      dataSources: ['Salesforce CPQ', 'Google Distributed Cloud Edge', 'Amdocs Catalog']
    }
,
    {
      id: 'nocode-product-launch-coordinator',
      name: '5G Tariff Launch Readiness Coordinator',
      directorateId: 'product',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Product Launch',
      role: 'Launch Readiness Coordinator',
      description: "Gemini Enterprise prompt spec agent evaluating launch checklists in OneDrive and updating product managers in Teams.",
      promptTemplate: "You are the 5G Tariff Launch Readiness Coordinator. Track commercial readiness sign-offs across product, billing, and legal folders in Microsoft OneDrive, posting daily launch updates in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Audit launch checklist milestones stored in Microsoft OneDrive and broadcast launch status summaries to Microsoft Teams product channels.",
        capabilities: ["Launch Checklist Audit","Cross-Functional Tracking","Teams Status Broadcast"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["Launch Checklist Audit","Cross-Functional Tracking","Teams Status Broadcast"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Product & Offer Development / L3: Commercial Launch Readiness",
      odaMapping: "ODA Component: Product Catalog Management"
    },
    {
      id: 'nocode-product-pricing-analyst',
      name: 'Competitor Tariff & Bundle Analyst',
      directorateId: 'product',
      type: 'no-code',
      complexity: 'Low',
      category: 'Pricing Strategy',
      role: 'Competitive Intelligence Analyst',
      description: "No-Code agent querying market elasticity data in BigQuery and broadcasting pricing recommendations in Teams.",
      promptTemplate: "You are the Competitor Tariff & Bundle Analyst. Query regional ARPU trends and competitor rate benchmarking in BigQuery, producing adaptive card recommendations for product leads in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Query competitive pricing datasets in BigQuery and post pricing optimization suggestions to Microsoft Teams product strategy channels.",
        capabilities: ["BigQuery ARPU Analysis","Pricing Elasticity Modeling","Teams Recommendation Alerts"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["BigQuery ARPU Analysis","Pricing Elasticity Modeling","Teams Recommendation Alerts"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Product Portfolio Management / L3: Pricing & Promotion Evaluation",
      odaMapping: "ODA Component: Product Catalog"
    },
    {
      id: 'nocode-product-lifecycle-auditor',
      name: 'Legacy Tariff Retirement & Migration Auditor',
      directorateId: 'product',
      type: 'no-code',
      complexity: 'High',
      category: 'Product Lifecycle',
      role: 'Tariff Sunset Auditor',
      description: "No-Code agent matching subscriber counts on legacy plans in BigQuery against sunset policies in OneDrive.",
      promptTemplate: "You are the Legacy Tariff Retirement & Migration Auditor. Query active subscriber counts on legacy 3G/4G plans in BigQuery, evaluate sunset timelines in Microsoft OneDrive, and project migration revenue.",
      geminiPromptSpec: {
        systemInstruction: "Identify active base on obsolete plans in BigQuery and cross-reference migration incentive rules in Microsoft OneDrive.",
        capabilities: ["Legacy Base Querying","Sunset Policy Evaluation","Migration Revenue Projection"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.read_document","drive.mcp.search_files"],
      capabilities: ["Legacy Base Querying","Sunset Policy Evaluation","Migration Revenue Projection"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Product Lifecycle Management / L3: Sunset Plan Audit",
      odaMapping: "ODA Component: Product Management"
    }
  ]
};
