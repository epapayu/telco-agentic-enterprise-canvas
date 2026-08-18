import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const salesMarketingDirectorate: Directorate = {
  id: 'sales_marketing',
  name: 'Sales & Digital Marketing',
  title: 'Sales & Digital Marketing',
  code: 'MKT',
  acronym: 'CMO',
  icon: 'Megaphone',
  color: 'from-pink-500 to-rose-600',
  bgGlow: 'rgba(236, 72, 153, 0.15)',
  description: 'Drives subscriber acquisition, digital campaign automation, next-best-offer (NBO) recommendations, retail store POS sync, and churn win-back.',
  leadRole: 'Chief Marketing Officer (CMO)',
  leaderTitle: 'Chief Marketing Officer',
  subOrganizations: [
    'Digital Sales, Campaign Operations & Ad Spend',
    'Commercial Lead Triage & B2B Sales Channel',
    'Brand Reputation & Lifecycle Customer Growth',
    'Retail Store Operations & Device Trade-In Logistics'
  ],
  kpis: [
    { name: 'Digital Conversion Rate', value: '4.8%', trend: '+1.2%' },
    { name: 'Customer Acquisition Cost (CAC)', value: '$64', trend: '-$18' },
    { name: 'NBO Campaign Click-Through', value: '18.4%', trend: '+3.8%' }
  ],
  keyObjectives: [
    'Maximize Subscriber Acquisition & Market Share Expansion',
    'Deliver Real-Time Hyper-Personalized Next-Best-Offer (NBO) Prompts',
    'Optimize Omnichannel Digital Marketing Spend & Attribution ROI'
  ],
  keyTasks: [
    'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
    'Automated Inbound Lead Triage & B2B Account Executive Assignment',
    'Retail Store POS & E-Commerce Inventory Synchronization'
  ],
  etomFocus: ['Marketing & Offer Management', 'Selling', 'Customer Relationship Management'],
  odaFocus: ['ODA Core Commerce (Sales)', 'ODA Engagement (Digital Marketing)'],
  journeys: [
    {
      id: 'j-sales-01',
      csvDataset: getJourneyCsvDataset('j-sales-01'),
      directorateId: 'sales_marketing',
      subOrganization: 'Digital Sales, Campaign Operations & Ad Spend',
      title: 'Hyper-Personalized Next-Best-Offer (NBO) Push Campaign',
      name: 'Hyper-Personalized Next-Best-Offer (NBO) Push Campaign',
      code: 'MKT-J01',
      description: 'Synthesizes real-time network usage, device age, and location data to deliver personalized 5G upgrade offers via push notification.',
      objective: 'Achieve 18%+ click-through rate on digital marketing offer campaigns.',
      etomL2: 'Selling',
      etomL3: 'Next-Best-Offer Personalization',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Engagement (Personalization Engine)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Real-Time Engagement Signal Detection',
          trigger: 'Subscriber opens Telco Mobile App home screen',
          actor: 'BSS',
          description: 'Evaluate customer device model (iPhone 12), current plan, and 5G network availability at home address.',
          systemInvolved: 'BigQuery CDP / Google Cloud Vertex AI',
          action: 'Generate real-time NBO recommendation score.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'nocode-sales-campaign-bot'
        },
        {
          stepNumber: 2,
          name: 'Personalized Offer Card Synthesis',
          trigger: 'NBO score > 0.85',
          actor: 'BSS',
          description: 'Construct personalized banner: "Upgrade to iPhone 16 Pro for $0 Down + $10/mo bill credit".',
          systemInvolved: 'Gemini Marketing Content Assistant',
          action: 'Formulate dynamic offer payload.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'adk-sales-nbo-orchestrator'
        },
        {
          stepNumber: 3,
          name: '1-Click In-App Upgrade Checkout',
          trigger: 'Subscriber taps offer banner',
          actor: 'BSS',
          description: 'Pre-fill checkout form with trade-in credit and complete device purchase.',
          systemInvolved: 'Amdocs Order Management / Salesforce Commerce',
          action: 'Dispatch device shipment order.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-nbo-orchestrator', 'nocode-sales-campaign-bot'],
      businessImpactMetrics: {
        mttrReductionPercent: 25,
        opexSavingsUSD: 200000,
        churnReductionPercent: 9.5,
        csatUpliftPoints: 12,
        mttrReduction: '-25%',
        opexSavings: '$200,000',
        churnReduction: '-9.5%',
        csatUplift: '+12 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery CDP & Salesforce Commerce',
        format: 'json',
        content: JSON.stringify({
          customer_id: "CUST-990182",
          current_device: "iPhone 12 64GB",
          nbo_recommended_product: "iPhone 16 Pro 128GB",
          tradein_credit_usd: 250.00,
          monthly_installment_usd: 15.00,
          campaign_id: "CAMP-5G-UPGRADE-2026",
          ctr_prediction: 0.22,
          status: "OFFER_DELIVERED_IN_APP"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-02',
      csvDataset: getJourneyCsvDataset('j-sales-02'),
      directorateId: 'sales_marketing',
      subOrganization: 'Commercial Lead Triage & B2B Sales Channel',
      title: 'Automated Inbound Lead Triage & B2B Account Assignment',
      name: 'Automated Inbound Lead Triage & B2B Account Assignment',
      code: 'MKT-J02',
      description: 'Scores inbound web leads for enterprise SD-WAN solutions, enriches company data via ZoomInfo, and assigns to local B2B Account Executive.',
      objective: 'Reduce inbound enterprise lead response time from 24 hours to 3 minutes.',
      etomL2: 'Selling',
      etomL3: 'Inbound Lead Qualification & Assignment',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Lead Management)',
      keyTaskAlignment: 'Automated Inbound Lead Triage & B2B Account Executive Assignment',
      steps: [
        {
          stepNumber: 1,
          name: 'Web Form Lead Ingestion',
          trigger: 'Prospect submits "Contact Sales" for 50-site SD-WAN quote',
          actor: 'BSS',
          description: 'Capture company name, employee count, and work email.',
          systemInvolved: 'Marketo / Salesforce Sales Cloud',
          action: 'Query ZoomInfo API for firmographic enrichment.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-sales-collateral-assistant'
        },
        {
          stepNumber: 2,
          name: 'Lead Scoring & Territory Assignment',
          trigger: 'Firmographic data enriched',
          actor: 'BSS',
          description: 'Score lead value (Score: 92 Hot Lead) and route to Chicago Enterprise AE based on postcode.',
          systemInvolved: 'Salesforce Sales Cloud / LeadIQ',
          tmfApi: 'TMF674 Geographic Location Management',
          action: 'Assign lead to Account Executive queue.',
          agentInvolved: 'adk-sales-lead-triager'
        },
        {
          stepNumber: 3,
          name: 'Automated Calendar Meeting Scheduling',
          trigger: 'Lead assigned to AE',
          actor: 'Human-in-the-Loop',
          description: 'Send instant calendar booking link to prospect on behalf of assigned AE.',
          systemInvolved: 'ChiliPiper / Google Calendar API',
          action: 'Confirm discovery call scheduled.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-lead-triager', 'nocode-sales-collateral-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 28.3,
        opexSavingsUSD: 250000,
        churnReductionPercent: 8.9,
        csatUpliftPoints: 13.1,
        mttrReduction: '-28.3%',
        opexSavings: '$250,000',
        churnReduction: '-8.9%',
        csatUplift: '+13.1 pts'
      },

      samplePayload: {
        sourceSystem: 'Marketo & Salesforce Sales Cloud',
        format: 'json',
        content: JSON.stringify({
          lead_id: "LEAD-B2B-90182",
          company_name: "Midwest Freight Systems",
          employees: 1400,
          annual_revenue_usd: 120000000.00,
          lead_score: 92,
          assigned_ae: "John.Doe@telecom.com",
          territory: "US-Midwest-Chicago",
          status: "MEETING_SCHEDULED"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-03',
      csvDataset: getJourneyCsvDataset('j-sales-03'),
      directorateId: 'sales_marketing',
      subOrganization: 'Brand Reputation & Lifecycle Customer Growth',
      title: 'Retail Store Inventory Allocation & POS Sync',
      name: 'Retail Store Inventory Allocation & POS Sync',
      code: 'MKT-J03',
      description: 'Syncs real-time inventory of flagship smartphones between e-commerce store and 500 retail stores to enable Buy-Online-Pick-Up-In-Store (BOPIS).',
      objective: 'Eliminate out-of-stock retail store visits and enable 1-hour BOPIS fulfillment.',
      etomL2: 'Selling',
      etomL3: 'Omnichannel Retail Inventory Sync',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Omnichannel Inventory)',
      keyTaskAlignment: 'Retail Store POS & E-Commerce Inventory Synchronization',
      steps: [
        {
          stepNumber: 1,
          name: 'BOPIS Order Ingestion',
          trigger: 'Customer selects "Pick up in 1 Hour at 5th Ave Store"',
          actor: 'BSS',
          description: 'Reserve physical handset in 5th Ave retail store POS inventory.',
          systemInvolved: 'Salesforce Omnichannel Inventory / Oracle Retail POS',
          action: 'Reserve store inventory item.',
          tmfApi: 'TMF638 Service Inventory',
          agentInvolved: 'nocode-sales-campaign-bot'
        },
        {
          stepNumber: 2,
          name: 'Retail Store Staff Handheld Pick Alert',
          trigger: 'Inventory reserved',
          actor: 'Human-in-the-Loop',
          description: 'Send pick-and-pack alert to retail store representative mobile device.',
          systemInvolved: 'Zebra Retail Handheld / Oracle POS',
          action: 'Scan handset barcode to confirm pick.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-sales-pos-inventory-agent'
        },
        {
          stepNumber: 3,
          name: 'Pickup Ready Locker SMS Dispatch',
          trigger: 'Barcode scanned',
          actor: 'BSS',
          description: 'Send SMS with pickup QR code and smart locker PIN code.',
          systemInvolved: 'Telco App / Twilio Gateway',
          action: 'Complete BOPIS order staging.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-pos-inventory-agent', 'nocode-sales-campaign-bot'],
      businessImpactMetrics: {
        mttrReductionPercent: 31.7,
        opexSavingsUSD: 300000,
        churnReductionPercent: 8.3,
        csatUpliftPoints: 14.2,
        mttrReduction: '-31.7%',
        opexSavings: '$300,000',
        churnReduction: '-8.3%',
        csatUplift: '+14.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce Omnichannel & Oracle POS',
        format: 'json',
        content: JSON.stringify({
          bopis_order_id: "BOPIS-NYC-9018",
          store_location: "Store #104 - 5th Ave NYC",
          item_sku: "IPHONE16-PRO-256-BLK",
          pickup_locker_number: "LOCKER-04",
          pickup_pin_code: "901823",
          pickup_ready_time_minutes: 24,
          status: "READY_FOR_CUSTOMER_PICKUP"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-04',
      csvDataset: getJourneyCsvDataset('j-sales-04'),
      directorateId: 'sales_marketing',
      subOrganization: 'Retail Store Operations & Device Trade-In Logistics',
      title: 'Digital Marketing Campaign ROI & Attribution Tracking',
      name: 'Digital Marketing Campaign ROI & Attribution Tracking',
      code: 'MKT-J04',
      description: 'Tracks ad spend across Google Ads, Meta, and TikTok to calculate exact Customer Acquisition Cost (CAC) and Return on Ad Spend (ROAS).',
      objective: 'Optimize digital ad spend allocation to achieve sub-$65 Customer Acquisition Cost.',
      etomL2: 'Marketing & Offer Management',
      etomL3: 'Digital Marketing Attribution Analytics',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Engagement (Ad Tech Integration)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Channel Ad Conversion Event Ingest',
          trigger: 'Customer completes online 5G plan order from Google Search Ad',
          actor: 'BSS',
          description: 'Capture GCLID (Google Click ID) and conversion value ($850 LTV).',
          systemInvolved: 'Google Analytics 4 / Google Ads Conversion API',
          action: 'Publish multi-touch attribution event.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-sales-commission-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Multi-Touch Attribution Modeling',
          trigger: 'Conversion event published',
          actor: 'BSS',
          description: 'Run Markov Chain attribution model across first-touch TikTok, middle-touch Meta, and last-touch Google Search.',
          systemInvolved: 'BigQuery Dataform / Vertex AI',
          action: 'Calculate channel ROAS (Google: 4.2x, Meta: 2.8x).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-sales-ad-attribution-agent'
        },
        {
          stepNumber: 3,
          name: 'Automated Bidding Budget Re-Allocation',
          trigger: 'ROAS calculated',
          actor: 'BSS',
          description: 'Increase Google Search daily budget by 20% while throttling underperforming display channels.',
          systemInvolved: 'Google Ads API / Meta Ads Manager API',
          action: 'Update ad campaign bid strategies.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-ad-attribution-agent', 'nocode-sales-commission-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 35,
        opexSavingsUSD: 350000,
        churnReductionPercent: 7.7,
        csatUpliftPoints: 15.3,
        mttrReduction: '-35%',
        opexSavings: '$350,000',
        churnReduction: '-7.7%',
        csatUplift: '+15.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Analytics 4 & Google Ads API',
        format: 'json',
        content: JSON.stringify({
          conversion_id: "CONV-2026-90182",
          attributed_channels: [
            { channel: "TikTok Ads", weight: 0.2, touchpoint: "FIRST_TOUCH" },
            { channel: "Meta Ads", weight: 0.3, touchpoint: "CONSIDERATION" },
            { channel: "Google Search", weight: 0.5, touchpoint: "LAST_TOUCH" }
          ],
          blended_cac_usd: 62.50,
          campaign_roas: 3.85,
          status: "BID_STRATEGY_AUTONOMOUSLY_ADJUSTED"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-05',
      csvDataset: getJourneyCsvDataset('j-sales-05'),
      directorateId: 'sales_marketing',
      subOrganization: 'Digital Sales, Campaign Operations & Ad Spend',
      title: 'E-Commerce Checkout Drop-off Recovery Automation',
      name: 'E-Commerce Checkout Drop-off Recovery Automation',
      code: 'MKT-J05',
      description: 'Detects abandoned cart events during online checkout and sends personalized SMS with 1-click checkout recovery link within 15 minutes.',
      objective: 'Recover 12% of abandoned e-commerce cart checkouts.',
      etomL2: 'Selling',
      etomL3: 'Cart Abandonment Recovery',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Cart Recovery)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Abandoned Cart Event Ingestion',
          trigger: 'User leaves checkout page at Step 3 (Plan Selection) for 15 minutes',
          actor: 'BSS',
          description: 'Extract abandoned items (iPhone 16 Pro + 5G Unlimited Plan).',
          systemInvolved: 'Salesforce Digital Commerce / Klaviyo',
          tmfApi: 'TMF688 Event Management',
          action: 'Trigger cart recovery workflow.',
          agentInvolved: 'nocode-sales-collateral-assistant'
        },
        {
          stepNumber: 2,
          name: 'Incentive Recovery Offer Generation',
          trigger: 'Cart abandonment confirmed',
          actor: 'BSS',
          description: 'Generate 1-click recovery link with waiving of $35 activation fee incentive.',
          systemInvolved: 'Gemini Cart Recovery Assistant',
          action: 'Formulate recovery SMS payload.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-sales-cart-recovery-agent'
        },
        {
          stepNumber: 3,
          name: 'SMS Recovery Dispatch & Conversion Track',
          trigger: 'SMS delivered',
          actor: 'BSS',
          description: 'Track link click and complete checkout when user taps recovery link.',
          systemInvolved: 'Twilio SMS / Salesforce Commerce',
          action: 'Complete recovered order checkout.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-cart-recovery-agent', 'nocode-sales-collateral-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 38.3,
        opexSavingsUSD: 400000,
        churnReductionPercent: 7.1,
        csatUpliftPoints: 16.4,
        mttrReduction: '-38.3%',
        opexSavings: '$400,000',
        churnReduction: '-7.1%',
        csatUplift: '+16.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce Commerce & Twilio',
        format: 'json',
        content: JSON.stringify({
          abandoned_cart_id: "CART-990182",
          customer_email: "user@example.com",
          cart_value_usd: 850.00,
          added_incentive: "WAIVED_35USD_ACTIVATION_FEE",
          recovery_link: "https://telecom.com/checkout/recover?token=xyz9901",
          conversion_status: "RECOVERED_CHECKOUT_COMPLETED"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-06',
      csvDataset: getJourneyCsvDataset('j-sales-06'),
      directorateId: 'sales_marketing',
      subOrganization: 'Brand Reputation & Lifecycle Customer Growth',
      title: 'Win-Back Campaign for Former Postpaid Subscribers',
      name: 'Win-Back Campaign for Former Postpaid Subscribers',
      code: 'MKT-J06',
      description: 'Identifies former high-ARPU subscribers who ported out 90 days ago and delivers competitive win-back offers with price lock guarantees.',
      objective: 'Win back 8% of churned postpaid subscribers within 120 days of port-out.',
      etomL2: 'Marketing & Offer Management',
      etomL3: 'Win-Back Campaign Management',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Engagement (Win-Back Engine)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Port-Out Cohort Audit',
          trigger: 'Subscriber port-out tenure reaches 90 days',
          actor: 'BSS',
          description: 'Filter churned users with prior tenure > 24 months and ARPU > $70.',
          systemInvolved: 'BigQuery CDP / Amdocs Churn Engine',
          action: 'Generate win-back target list (5,000 users).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'nocode-sales-campaign-bot'
        },
        {
          stepNumber: 2,
          name: 'Competitor Price Match Proposal',
          trigger: 'Target list generated',
          actor: 'BSS',
          description: 'Construct "Welcome Back" package offering 3-year $50/mo Price Lock + $200 bill credit.',
          systemInvolved: 'Salesforce Marketing Cloud',
          action: 'Deliver win-back direct mail & digital ad retargeting.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-sales-winback-agent'
        },
        {
          stepNumber: 3,
          name: '1-Click Express Re-Activation',
          trigger: 'Former subscriber clicks win-back link',
          actor: 'BSS',
          description: 'Re-activate original account profile and send new eSIM over-the-air.',
          systemInvolved: 'Amdocs CRM / Thales SM-DP+',
          action: 'Complete win-back subscription order.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-winback-agent', 'nocode-sales-campaign-bot'],
      businessImpactMetrics: {
        mttrReductionPercent: 41.7,
        opexSavingsUSD: 450000,
        churnReductionPercent: 6.4,
        csatUpliftPoints: 17.6,
        mttrReduction: '-41.7%',
        opexSavings: '$450,000',
        churnReduction: '-6.4%',
        csatUplift: '+17.6 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery CDP & Salesforce Marketing Cloud',
        format: 'json',
        content: JSON.stringify({
          subscriber_msisdn: "+14155558811",
          days_since_portout: 90,
          previous_arpu_usd: 85.00,
          winback_offer: "3YEAR_PRICE_LOCK_50USD_PLUS_200CREDIT",
          channel: "SMS_AND_FB_RETARGETING",
          winback_status: "RE_ACTIVATED_ESIM_SENT"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-07',
      csvDataset: getJourneyCsvDataset('j-sales-07'),
      directorateId: 'sales_marketing',
      subOrganization: 'Digital Sales, Campaign Operations & Ad Spend',
      title: 'Affiliate & Dealer Commission Calculation Journey',
      name: 'Affiliate & Dealer Commission Calculation Journey',
      code: 'MKT-J07',
      description: 'Calculates monthly commission payouts for 2,000 retail dealer partners and digital affiliates based on verified activations.',
      objective: 'Ensure accurate, audit-compliant commission payouts to third-party sales channels.',
      etomL2: 'Selling',
      etomL3: 'Partner Commission Accounting',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Commission Management)',
      keyTaskAlignment: 'Retail Store POS & E-Commerce Inventory Synchronization',
      steps: [
        {
          stepNumber: 1,
          name: 'Monthly Activation Reconciliation',
          trigger: 'Commission calculation window opens on 1st of month',
          actor: 'BSS',
          description: 'Aggregate verified new line activations credited to Dealer ID #402.',
          systemInvolved: 'Amdocs Commission Manager / SAP S/4HANA',
          action: 'Reconcile 1,420 new postpaid activations.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-sales-collateral-assistant'
        },
        {
          stepNumber: 2,
          name: 'Tiered Commission & Chargeback Deduction',
          trigger: 'Activations reconciled',
          actor: 'BSS',
          description: 'Apply tiered commission rate ($75/activation) and deduct 90-day early churn chargebacks.',
          systemInvolved: 'SAP Incentive Management (Callidus Cloud)',
          action: 'Calculate net payout amount ($98,500).',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-sales-commission-calculator'
        },
        {
          stepNumber: 3,
          name: 'Dealer Statement & Direct Deposit Release',
          trigger: 'Payout calculated',
          actor: 'BSS',
          description: 'Publish itemized commission statement to Dealer Portal and trigger ACH deposit.',
          systemInvolved: 'SAP S/4HANA Finance / Dealer Portal',
          action: 'Execute monthly dealer commission payment.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-commission-calculator', 'nocode-sales-collateral-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 45,
        opexSavingsUSD: 500000,
        churnReductionPercent: 5.8,
        csatUpliftPoints: 18.7,
        mttrReduction: '-45%',
        opexSavings: '$500,000',
        churnReduction: '-5.8%',
        csatUplift: '+18.7 pts'
      },

      samplePayload: {
        sourceSystem: 'SAP Callidus Cloud & Amdocs Commission',
        format: 'json',
        content: JSON.stringify({
          dealer_id: "DEALER-WEST-WIRELESS-402",
          verified_activations: 1420,
          gross_commission_usd: 106500.00,
          early_churn_chargebacks_usd: 8000.00,
          net_payout_usd: 98500.00,
          ach_payment_status: "DISBURSED"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-08',
      csvDataset: getJourneyCsvDataset('j-sales-08'),
      directorateId: 'sales_marketing',
      subOrganization: 'Commercial Lead Triage & B2B Sales Channel',
      title: 'Social Media Brand Sentiment Crisis Response',
      name: 'Social Media Brand Sentiment Crisis Response',
      code: 'MKT-J08',
      description: 'Monitors viral negative social media posts during regional network outage, alerting PR team and auto-publishing status updates.',
      objective: 'Mitigate brand reputation damage during high-visibility service interruptions.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Brand Sentiment Monitoring',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Engagement (Social Listening)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Social Media Spike Detection',
          trigger: 'Twitter/X mentions of #TelcoDown spike 500% in 10 minutes',
          actor: 'BSS',
          description: 'Capture real-time social listening sentiment stream.',
          systemInvolved: 'Sprinklr / Brandwatch Sentiment AI',
          action: 'Raise Level 1 Brand Sentiment Crisis alert.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-sales-campaign-bot'
        },
        {
          stepNumber: 2,
          name: 'Crisis Narrative & Statement Drafting',
          trigger: 'Crisis alert raised',
          actor: 'BSS',
          description: 'Draft empathetic official PR response incorporating NOC estimated repair times.',
          systemInvolved: 'Gemini PR Content Assistant',
          action: 'Formulate press statement for CMO approval.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-sales-pr-crisis-agent'
        },
        {
          stepNumber: 3,
          name: 'Social Media Broadcast & Customer Reply Bot',
          trigger: 'CMO approves statement',
          actor: 'Human-in-the-Loop',
          description: 'Publish official statement on X/Facebook and activate customer care auto-reply bot.',
          systemInvolved: 'Sprinklr Broadcast / X API',
          action: 'Execute brand response campaign.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-pr-crisis-agent', 'nocode-sales-campaign-bot'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.3,
        opexSavingsUSD: 550000,
        churnReductionPercent: 5.2,
        csatUpliftPoints: 19.8,
        mttrReduction: '-48.3%',
        opexSavings: '$550,000',
        churnReduction: '-5.2%',
        csatUplift: '+19.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Sprinklr & Brandwatch',
        format: 'json',
        content: JSON.stringify({
          hashtag_tracked: "#TelcoDown",
          mention_volume_per_min: 1450,
          sentiment_score: -0.84,
          pr_statement_approved: true,
          social_platforms_posted: ["Twitter_X", "Facebook", "LinkedIn"],
          status: "CRISIS_RESPONSE_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-09',
      csvDataset: getJourneyCsvDataset('j-sales-09'),
      directorateId: 'sales_marketing',
      subOrganization: 'Digital Sales, Campaign Operations & Ad Spend',
      title: 'Trade-In Phone Valuation & Upgrade Offer Automation',
      name: 'Trade-In Phone Valuation & Upgrade Offer Automation',
      code: 'MKT-J09',
      description: 'Evaluates trade-in phone model, screen condition, and storage capacity to issue instant guaranteed trade-in credit voucher.',
      objective: 'Increase device upgrade conversions by offering instant guaranteed trade-in valuations.',
      etomL2: 'Selling',
      etomL3: 'Device Trade-In Valuation',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (Trade-In Valuation)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Trade-In Self-Assessment Ingest',
          trigger: 'User selects "Trade-in iPhone 13 Pro 128GB (Good Condition)" in app',
          actor: 'BSS',
          description: 'Receive device condition survey answers.',
          systemInvolved: 'HYLA Mobile Trade-In API / Telco App',
          action: 'Query trade-in valuation matrix.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-sales-commission-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Algorithmic Valuation & Fraud Check',
          trigger: 'Survey answers received',
          actor: 'BSS',
          description: 'Check IMEI blacklists and calculate guaranteed trade-in credit ($380 value).',
          systemInvolved: 'HYLA Trade-In Engine / GSMA Blocklist API',
          action: 'Generate 30-day locked trade-in quote.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-sales-tradein-evaluator'
        },
        {
          stepNumber: 3,
          name: 'Pre-Paid Return Label Generation',
          trigger: 'Customer accepts trade-in quote',
          actor: 'BSS',
          description: 'Apply $380 credit to new device order and email pre-paid shipping label.',
          systemInvolved: 'Pitney Bowes / FedEx Shipping API',
          action: 'Deliver return shipping label PDF.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-tradein-evaluator', 'nocode-sales-commission-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 600000,
        churnReductionPercent: 4.6,
        csatUpliftPoints: 20.9,
        mttrReduction: '-51.7%',
        opexSavings: '$600,000',
        churnReduction: '-4.6%',
        csatUplift: '+20.9 pts'
      },

      samplePayload: {
        sourceSystem: 'HYLA Mobile & GSMA Blocklist API',
        format: 'json',
        content: JSON.stringify({
          device_model: "iPhone 13 Pro 128GB",
          imei: "353819109920192",
          condition_grade: "GOOD_NO_CRACKS",
          guaranteed_tradein_credit_usd: 380.00,
          quote_validity_days: 30,
          shipping_label_generated: true,
          status: "TRADEIN_CREDIT_APPLIED"
        }, null, 2)
      }
    },
    {
      id: 'j-sales-10',
      csvDataset: getJourneyCsvDataset('j-sales-10'),
      directorateId: 'sales_marketing',
      subOrganization: 'Retail Store Operations & Device Trade-In Logistics',
      title: 'Event-Based Location Target Marketing for Concerts',
      name: 'Event-Based Location Target Marketing for Concerts',
      code: 'MKT-J10',
      description: 'Detects 50,000 attendees arriving at stadium concert and pushes 1-day 5G Speed Boost pass offer to mobile devices.',
      objective: 'Monetize high-density event crowds with impulse 5G performance passes.',
      etomL2: 'Marketing & Offer Management',
      etomL3: 'Location-Based Event Marketing',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Engagement (Geo-Marketing)',
      keyTaskAlignment: 'Real-time Next-Best-Offer (NBO) Push Campaign Synthesis',
      steps: [
        {
          stepNumber: 1,
          name: 'Stadium Geofence Cell Attach Spike',
          trigger: 'Stadium cell site registers 45,000 subscriber attaches in 1 hour',
          actor: 'Network',
          description: 'Detect stadium concert crowd concentration event.',
          systemInvolved: 'Cisco Ultra-Location / Amdocs CDP',
          tmfApi: 'TMF674 Geographic Location Management',
          action: 'Trigger geo-targeted event campaign.',
          agentInvolved: 'nocode-sales-commission-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Concert 5G Speed Boost Pass Offer Push',
          trigger: 'Geo-campaign triggered',
          actor: 'BSS',
          description: 'Deliver SMS push: "Enjoy VIP 5G Speeds tonight for $3.00! Tap to activate instantly."',
          systemInvolved: 'Salesforce Marketing Cloud / Mobile App',
          action: 'Dispatch localized SMS campaign.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-sales-geomarketing-bot'
        },
        {
          stepNumber: 3,
          name: '1-Click Carrier Billing Charge & QCI Boost',
          trigger: 'User taps "Activate VIP Speed"',
          actor: 'Network',
          description: 'Charge $3.00 directly to mobile bill and boost session QoS QCI level to 6.',
          systemInvolved: 'Amdocs OCS / Ericsson Core UPF',
          action: 'Provision 6-hour event speed boost.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-sales-geomarketing-bot', 'nocode-sales-commission-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 55,
        opexSavingsUSD: 650000,
        churnReductionPercent: 4,
        csatUpliftPoints: 22,
        mttrReduction: '-55%',
        opexSavings: '$650,000',
        churnReduction: '-4%',
        csatUplift: '+22 pts'
      },

      samplePayload: {
        sourceSystem: 'Cisco Location & Salesforce Marketing',
        format: 'json',
        content: JSON.stringify({
          event_name: "MetLife Stadium Concert",
          geofence_id: "GEO-STADIUM-NYC-01",
          subscribers_in_zone: 45000,
          offer_name: "VIP 5G Event Speed Pass",
          price_usd: 3.00,
          take_rate_pct: 14.2,
          status: "GEO_CAMPAIGN_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-11',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-11'),
      directorateId: 'sales_marketing',
      subOrganization: 'Commercial Lead Triage & B2B Sales Channel',
      title: 'AI-Driven Contextual Next-Best-Action (NBA) Offer Journey',
      name: 'AI-Driven Contextual Next-Best-Action (NBA) Offer Journey',
      code: 'SALES-J11',
      description: 'Evaluates real-time subscriber activity to trigger relevant device upgrade or data top-up offers.',
      objective: 'Increase promotional offer click-through rates by 300%.',
      etomL2: 'Sales Management',
      etomL3: 'Next-Best-Action Recommendation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (NBA Engine)',
      keyTaskAlignment: 'Digital Sales & Omnichannel Growth',
      steps: [
        {
                stepNumber: 1,
                name: "AI-Driven Contextual Next-Best-Action (NBA) Offer Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for AI-Driven Contextual Next-Best-Action (NBA) Offer Journey.",
                systemInvolved: "Pega Customer Decision Hub / Vertex AI",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Next-Best-Action Recommendation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (NBA Engine) components.",
                systemInvolved: "Pega Customer Decision Hub / Vertex AI",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Pega Customer Decision Hub / Vertex AI',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-11","process_code":"SALES-J11","process_name":"AI-Driven Contextual Next-Best-Action (NBA) Offer Journey","domain":"Fulfillment","etom_l2":"Sales Management","etom_l3":"Next-Best-Action Recommendation","oda_component":"ODA Intelligence (NBA Engine)","target_system":"Pega Customer Decision Hub / Vertex AI","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-12',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-12'),
      directorateId: 'sales_marketing',
      subOrganization: 'Brand Reputation & Lifecycle Customer Growth',
      title: 'Retail Store POS Inventory & Device Allocation Journey',
      name: 'Retail Store POS Inventory & Device Allocation Journey',
      code: 'SALES-J12',
      description: 'Monitors store device inventory levels and auto-dispatches flagship smartphones during launches.',
      objective: 'Prevent out-of-stock scenarios at high-volume retail locations.',
      etomL2: 'Sales Management',
      etomL3: 'Retail Stock Allocation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Inventory)',
      keyTaskAlignment: 'Digital Sales & Omnichannel Growth',
      steps: [
        {
                stepNumber: 1,
                name: "Retail Store POS Inventory & Device Allocation Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Retail Store POS Inventory & Device Allocation Journey.",
                systemInvolved: "Salesforce Retail POS / SAP S/4HANA",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Retail Stock Allocation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Inventory) components.",
                systemInvolved: "Salesforce Retail POS / SAP S/4HANA",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Salesforce Retail POS / SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-12","process_code":"SALES-J12","process_name":"Retail Store POS Inventory & Device Allocation Journey","domain":"Fulfillment","etom_l2":"Sales Management","etom_l3":"Retail Stock Allocation","oda_component":"ODA Core Commerce (Inventory)","target_system":"Salesforce Retail POS / SAP S/4HANA","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-13',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-13'),
      directorateId: 'sales_marketing',
      subOrganization: 'Digital Sales, Campaign Operations & Ad Spend',
      title: 'Digital Ad Campaign Lead Qualification & Scoring Journey',
      name: 'Digital Ad Campaign Lead Qualification & Scoring Journey',
      code: 'SALES-J13',
      description: 'Scores incoming social media and Google Ads leads, assigning high-value prospects to sales reps.',
      objective: 'Accelerate enterprise B2B sales lead conversion cycles.',
      etomL2: 'Marketing Management',
      etomL3: 'Lead Scoring & Assignment',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (Lead Management)',
      keyTaskAlignment: 'Brand Marketing & Lifecycle Campaigns',
      steps: [
        {
                stepNumber: 1,
                name: "Digital Ad Campaign Lead Qualification & Scoring Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Digital Ad Campaign Lead Qualification & Scoring Journey.",
                systemInvolved: "Marketo Engage / Salesforce Sales Cloud",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Lead Scoring & Assignment policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Lead Management) components.",
                systemInvolved: "Marketo Engage / Salesforce Sales Cloud",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Marketo Engage / Salesforce Sales Cloud',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-13","process_code":"SALES-J13","process_name":"Digital Ad Campaign Lead Qualification & Scoring Journey","domain":"Fulfillment","etom_l2":"Marketing Management","etom_l3":"Lead Scoring & Assignment","oda_component":"ODA Engagement (Lead Management)","target_system":"Marketo Engage / Salesforce Sales Cloud","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-14',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-14'),
      directorateId: 'sales_marketing',
      subOrganization: 'Brand Reputation & Lifecycle Customer Growth',
      title: 'Partner Channel Incentive & Commission Payout Journey',
      name: 'Partner Channel Incentive & Commission Payout Journey',
      code: 'SALES-J14',
      description: 'Tracks third-party dealer sales performance and automatically disburses quarterly bonus tiers.',
      objective: 'Motivate retail channel partners through transparent incentive payouts.',
      etomL2: 'Sales Management',
      etomL3: 'Partner Incentive Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Enterprise B2B Sales & Channel Management',
      steps: [
        {
                stepNumber: 1,
                name: "Partner Channel Incentive & Commission Payout Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Partner Channel Incentive & Commission Payout Journey.",
                systemInvolved: "Spiff Incentive Compensation / Anaplan",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Partner Incentive Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Spiff Incentive Compensation / Anaplan",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Spiff Incentive Compensation / Anaplan',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-14","process_code":"SALES-J14","process_name":"Partner Channel Incentive & Commission Payout Journey","domain":"Fulfillment","etom_l2":"Sales Management","etom_l3":"Partner Incentive Management","oda_component":"ODA Core Commerce","target_system":"Spiff Incentive Compensation / Anaplan","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-15',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-15'),
      directorateId: 'sales_marketing',
      subOrganization: 'Retail Store Operations & Device Trade-In Logistics',
      title: 'E-Commerce Cart Abandonment Recovery & SMS Re-Engagement Journey',
      name: 'E-Commerce Cart Abandonment Recovery & SMS Re-Engagement Journey',
      code: 'SALES-J15',
      description: 'Detects abandoned smartphone checkout sessions and sends personalized SMS discount vouchers.',
      objective: 'Recover 15% of abandoned online order carts.',
      etomL2: 'Digital Sales',
      etomL3: 'Cart Abandonment Recovery',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (E-Commerce)',
      keyTaskAlignment: 'Digital Sales & Omnichannel Growth',
      steps: [
        {
                stepNumber: 1,
                name: "E-Commerce Cart Abandonment Recovery & SMS Re-Engagement Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for E-Commerce Cart Abandonment Recovery & SMS Re-Engagement Journey.",
                systemInvolved: "Adobe Experience Platform / Twilio",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Cart Abandonment Recovery policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (E-Commerce) components.",
                systemInvolved: "Adobe Experience Platform / Twilio",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Adobe Experience Platform / Twilio',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-15","process_code":"SALES-J15","process_name":"E-Commerce Cart Abandonment Recovery & SMS Re-Engagement Journey","domain":"Fulfillment","etom_l2":"Digital Sales","etom_l3":"Cart Abandonment Recovery","oda_component":"ODA Engagement (E-Commerce)","target_system":"Adobe Experience Platform / Twilio","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-16',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-16'),
      directorateId: 'sales_marketing',
      subOrganization: 'Commercial Lead Triage & B2B Sales Channel',
      title: 'Enterprise RFP Response Generation & Pricing Quote Journey',
      name: 'Enterprise RFP Response Generation & Pricing Quote Journey',
      code: 'SALES-J16',
      description: 'Uses generative AI to draft initial RFP technical proposals and pricing schedules for corporate bids.',
      objective: 'Reduce enterprise RFP response turnaround time from 2 weeks to 2 days.',
      etomL2: 'Sales Management',
      etomL3: 'RFP Proposal Generation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (B2B Portal)',
      keyTaskAlignment: 'Enterprise B2B Sales & Channel Management',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise RFP Response Generation & Pricing Quote Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise RFP Response Generation & Pricing Quote Journey.",
                systemInvolved: "Loopio RFP / Vertex AI Search",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies RFP Proposal Generation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (B2B Portal) components.",
                systemInvolved: "Loopio RFP / Vertex AI Search",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Loopio RFP / Vertex AI Search',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-16","process_code":"SALES-J16","process_name":"Enterprise RFP Response Generation & Pricing Quote Journey","domain":"Fulfillment","etom_l2":"Sales Management","etom_l3":"RFP Proposal Generation","oda_component":"ODA Engagement (B2B Portal)","target_system":"Loopio RFP / Vertex AI Search","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-17',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-17'),
      directorateId: 'sales_marketing',
      subOrganization: 'Brand Reputation & Lifecycle Customer Growth',
      title: 'Customer Loyalty Rewards Redemption & Upgrade Journey',
      name: 'Customer Loyalty Rewards Redemption & Upgrade Journey',
      code: 'SALES-J17',
      description: 'Allows subscribers to convert accumulated telecom points into concert tickets or data passes.',
      objective: 'Boost customer delight and brand advocacy.',
      etomL2: 'Marketing Management',
      etomL3: 'Loyalty Program Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement (Rewards)',
      keyTaskAlignment: 'Brand Marketing & Lifecycle Campaigns',
      steps: [
        {
                stepNumber: 1,
                name: "Customer Loyalty Rewards Redemption & Upgrade Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Customer Loyalty Rewards Redemption & Upgrade Journey.",
                systemInvolved: "SessionM Loyalty / Amdocs",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Loyalty Program Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement (Rewards) components.",
                systemInvolved: "SessionM Loyalty / Amdocs",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'SessionM Loyalty / Amdocs',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-17","process_code":"SALES-J17","process_name":"Customer Loyalty Rewards Redemption & Upgrade Journey","domain":"Fulfillment","etom_l2":"Marketing Management","etom_l3":"Loyalty Program Management","oda_component":"ODA Engagement (Rewards)","target_system":"SessionM Loyalty / Amdocs","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-18',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-18'),
      directorateId: 'sales_marketing',
      subOrganization: 'Retail Store Operations & Device Trade-In Logistics',
      title: 'Trade-In Value Calculation & Instant Credit Journey',
      name: 'Trade-In Value Calculation & Instant Credit Journey',
      code: 'SALES-J18',
      description: 'Assesses trade-in smartphone condition via mobile app camera AI, granting instant purchase credit.',
      objective: 'Accelerate new smartphone sales via instant trade-in valuations.',
      etomL2: 'Sales Management',
      etomL3: 'Trade-In Valuation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Digital Sales & Omnichannel Growth',
      steps: [
        {
                stepNumber: 1,
                name: "Trade-In Value Calculation & Instant Credit Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Trade-In Value Calculation & Instant Credit Journey.",
                systemInvolved: "HYLA Mobile / Phobio Trade-In",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Trade-In Valuation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "HYLA Mobile / Phobio Trade-In",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'HYLA Mobile / Phobio Trade-In',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-18","process_code":"SALES-J18","process_name":"Trade-In Value Calculation & Instant Credit Journey","domain":"Fulfillment","etom_l2":"Sales Management","etom_l3":"Trade-In Valuation","oda_component":"ODA Core Commerce","target_system":"HYLA Mobile / Phobio Trade-In","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-19',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-19'),
      directorateId: 'sales_marketing',
      subOrganization: 'Commercial Lead Triage & B2B Sales Channel',
      title: 'Outbound Sales Campaign Compliance & Do-Not-Call Audit Journey',
      name: 'Outbound Sales Campaign Compliance & Do-Not-Call Audit Journey',
      code: 'SALES-J19',
      description: 'Filters outbound telemarketing lists against national Do-Not-Call (DNC) registries automatically.',
      objective: 'Ensure 100% compliance with telemarketing regulations.',
      etomL2: 'Marketing Management',
      etomL3: 'DNC Compliance Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Engagement',
      keyTaskAlignment: 'Brand Marketing & Lifecycle Campaigns',
      steps: [
        {
                stepNumber: 1,
                name: "Outbound Sales Campaign Compliance & Do-Not-Call Audit Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Outbound Sales Campaign Compliance & Do-Not-Call Audit Journey.",
                systemInvolved: "Gryphon Networks DNC / Contact Center AI",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies DNC Compliance Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement components.",
                systemInvolved: "Gryphon Networks DNC / Contact Center AI",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Gryphon Networks DNC / Contact Center AI',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-19","process_code":"SALES-J19","process_name":"Outbound Sales Campaign Compliance & Do-Not-Call Audit Journey","domain":"Assurance","etom_l2":"Marketing Management","etom_l3":"DNC Compliance Audit","oda_component":"ODA Engagement","target_system":"Gryphon Networks DNC / Contact Center AI","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-sales_marketing-20',
      csvDataset: getJourneyCsvDataset('j-sales_marketing-20'),
      directorateId: 'sales_marketing',
      subOrganization: 'Digital Sales, Campaign Operations & Ad Spend',
      title: 'Omnichannel Lead Nurturing & Activation Follow-up Journey',
      name: 'Omnichannel Lead Nurturing & Activation Follow-up Journey',
      code: 'SALES-J20',
      description: 'Sends automated WhatsApp and email onboarding sequences to guide new subscribers through first-use.',
      objective: 'Reduce first-30-day subscriber churn.',
      etomL2: 'Marketing Management',
      etomL3: 'Lead Nurturing & Onboarding',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Engagement',
      keyTaskAlignment: 'Digital Sales & Omnichannel Growth',
      steps: [
        {
                stepNumber: 1,
                name: "Omnichannel Lead Nurturing & Activation Follow-up Event Ingestion",
                trigger: "Kafka Event Topic: sales_marketing.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Omnichannel Lead Nurturing & Activation Follow-up Journey.",
                systemInvolved: "Braze Customer Engagement / Salesforce",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-sales-nba-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Lead Nurturing & Onboarding policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-sales-rfp-drafter"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Engagement components.",
                systemInvolved: "Braze Customer Engagement / Salesforce",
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
      primaryAgents: ["adk-sales-nba-engine","nocode-sales-rfp-drafter"],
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
        sourceSystem: 'Braze Customer Engagement / Salesforce',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-sales_marketing-20","process_code":"SALES-J20","process_name":"Omnichannel Lead Nurturing & Activation Follow-up Journey","domain":"Fulfillment","etom_l2":"Marketing Management","etom_l3":"Lead Nurturing & Onboarding","oda_component":"ODA Engagement","target_system":"Braze Customer Engagement / Salesforce","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-sales-nba-engine',
      name: 'Contextual NBA Offer Engine',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Sales Recommendation Specialist',
      description: 'Google ADK agent evaluating subscriber real-time context for offers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Contextual NBA Offer Engine for SALES_MARKETING. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_sales_marketing_adk_sales_nba_engine_action"],
      pythonCode: `from google.adk import Agent

def execute_sales_marketing_adk_sales_nba_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "sales_marketing"}

agent = Agent(name="Contextual_NBA_Offer_Engine", model="gemini-2.5-pro", tools=[execute_sales_marketing_adk_sales_nba_engine_action])`,
      adkCodeTemplate: {
        filename: 'adk_sales_nba_engine.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_sales_marketing_adk_sales_nba_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "sales_marketing"}

agent = Agent(name="Contextual_NBA_Offer_Engine", model="gemini-2.5-pro", tools=[execute_sales_marketing_adk_sales_nba_engine_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","SALES_MARKETING Core API"]
    },
    {
      id: 'nocode-sales-rfp-drafter',
      name: 'Enterprise RFP Response Drafter',
      directorateId: 'sales_marketing',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'B2B Sales Specialist',
      description: 'Gemini Enterprise prompt spec agent drafting corporate RFP proposals.',
      promptTemplate: `You are the Enterprise RFP Response Drafter. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Enterprise RFP Response Drafter. Enforce SALES_MARKETING operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Enterprise RFP Response Drafter',
      odaMapping: 'ODA Component: ODA Intelligence (Enterprise RFP Response Drafter)'
    },

    {
      id: 'adk-sales-nbo-orchestrator',
      name: 'Next-Best-Offer (NBO) Personalization Orchestrator',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'High',
      category: 'Personalization',
      role: 'NBO Lead Agent',
      description: 'Google ADK Python agent synthesizing CDP signals, device age, and network availability to formulate hyper-targeted 5G upgrade offers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead NBO Personalization Orchestrator. Formulate targeted device upgrade and rate plan offers based on real-time CDP signals.`,
      tools: ['query_cdp_profile', 'calculate_nbo_score', 'generate_personalized_offer_card'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def calculate_nbo_score(customer_id: str) -> dict:
    return {"customer_id": customer_id, "recommended_offer": "iPhone 16 Pro + 5G Ultra", "nbo_score": 0.92}

nbo_agent = Agent(
    name="NBO_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Generate hyper-personalized next-best-offer recommendations.",
    tools=[calculate_nbo_score]
)

runner = Runner(agent=nbo_agent)`,
      adkCodeTemplate: {
        filename: 'sales_nbo_orchestrator.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef calculate_nbo_score(customer_id: str) -> dict:\n    return {"customer_id": customer_id, "nbo_score": 0.92}\n\nagent = Agent(name="NBO_Orchestrator", model="gemini-2.5-pro", tools=[calculate_nbo_score])`
      },
      capabilities: ['CDP Signal Evaluation', 'NBO Score Calculation', 'Personalized Banner Synthesis'],
      dataSources: ['BigQuery CDP', 'Google Cloud Vertex AI', 'Salesforce Commerce']
    },
        {
      id: 'adk-sales-lead-triager',
      name: 'B2B Enterprise Lead Triage Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Low',
      category: 'Lead Qualification',
      role: 'Lead Triage Bot',
      description: 'Scores inbound web leads using ZoomInfo firmographics and assigns qualified leads to local B2B Account Executives.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Enrich lead data, calculate B2B lead scores, and schedule AE calendar meetings.`,
      tools: ["execute_zoominfo_api_action","query_zoominfo_api","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_zoominfo_api_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "ZoomInfo API", "target_id": target_id}

agent = Agent(name="B2B_Enterprise_Lead_Triage_Agent", model="gemini-2.5-pro", tools=[execute_zoominfo_api_action])`,
      capabilities: ["Firmographic Enrichment","Lead Scoring","Territory AE Assignment"],
      dataSources: ["ZoomInfo API","Salesforce Sales Cloud"]
    },
    {
      id: 'adk-sales-pos-inventory-agent',
      name: 'Omnichannel POS & BOPIS Inventory Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Retail Operations',
      role: 'POS Inventory Agent',
      description: 'Google ADK agent syncing real-time smartphone inventory across 500 retail stores to enable 1-hour Buy-Online-Pick-Up-In-Store.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Sync retail store POS inventory and issue handheld pick alerts for 1-hour BOPIS orders.`,
      tools: ['reserve_store_pos_item', 'send_retail_pick_alert', 'generate_locker_pin'],
      pythonCode: `from google.adk import Agent

def reserve_store_pos_item(store_id: str, sku: str) -> dict:
    return {"store": store_id, "sku": sku, "reservation_status": "RESERVED", "locker": "LOCKER-04"}

agent = Agent(name="POS_Inventory_Agent", model="gemini-2.5-pro", tools=[reserve_store_pos_item])`,
      capabilities: ['POS Inventory Reservation', 'Handheld Pick Alert Dispatch', 'Smart Locker PIN Generation'],
      dataSources: ['Salesforce Omnichannel', 'Oracle Retail POS']
    },
    {
      id: 'adk-sales-ad-attribution-agent',
      name: 'Multi-Touch Ad Attribution & ROAS Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'High',
      category: 'Ad Tech Analytics',
      role: 'Ad Attribution Specialist',
      description: 'Google ADK agent running Markov Chain attribution across Google Ads, Meta, and TikTok to optimize digital ad spend.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Run Markov Chain multi-touch attribution modeling to calculate CAC and adjust ad bidding budgets.`,
      tools: ['run_markov_attribution', 'calculate_blended_cac', 'update_google_ads_bidding'],
      pythonCode: `from google.adk import Agent

def calculate_blended_cac(campaign_id: str) -> dict:
    return {"campaign": campaign_id, "cac_usd": 62.50, "roas": 3.85, "status": "OPTIMIZED"}

agent = Agent(name="Ad_Attribution_Agent", model="gemini-2.5-pro", tools=[calculate_blended_cac])`,
      capabilities: ['Markov Chain Attribution', 'CAC / ROAS Computation', 'Google Ads API Bidding Sync'],
      dataSources: ['Google Analytics 4', 'Google Ads API', 'Meta Ads API']
    },
        {
      id: 'adk-sales-cart-recovery-agent',
      name: 'Cart Abandonment Recovery Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Low',
      category: 'E-Commerce Recovery',
      role: 'Cart Recovery Bot',
      description: 'Detects abandoned e-commerce checkouts and delivers 1-click recovery links with waived activation fee incentives.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Formulate cart recovery offers and track conversion link click-throughs.`,
      tools: ["execute_salesforce_digital_commerce_action","query_salesforce_digital_commerce","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_salesforce_digital_commerce_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Salesforce Digital Commerce", "target_id": target_id}

agent = Agent(name="Cart_Abandonment_Recovery_Agent", model="gemini-2.5-pro", tools=[execute_salesforce_digital_commerce_action])`,
      capabilities: ["Cart Abandonment Detection","Incentive Recovery Link Generation","SMS Dispatch"],
      dataSources: ["Salesforce Digital Commerce","Twilio SMS"]
    },
    {
      id: 'adk-sales-winback-agent',
      name: 'Postpaid Subscriber Win-Back Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Win-Back Marketing',
      role: 'Win-Back Specialist',
      description: 'Google ADK agent identifying former high-value subscribers at 90-day port-out mark and delivering competitive price-lock offers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Target former high-value subscribers with 3-year price lock win-back offers.`,
      tools: ['identify_churned_cohort', 'generate_winback_offer', 'issue_express_esim'],
      pythonCode: `from google.adk import Agent

def generate_winback_offer(msisdn: str) -> dict:
    return {"msisdn": msisdn, "offer": "3YEAR_PRICE_LOCK_50USD", "status": "DELIVERED"}

agent = Agent(name="Winback_Agent", model="gemini-2.5-pro", tools=[generate_winback_offer])`,
      capabilities: ['Churn Cohort Identification', 'Competitor Price Matching', 'Express eSIM Re-activation'],
      dataSources: ['BigQuery CDP', 'Salesforce Marketing Cloud', 'Thales SM-DP+']
    },
    {
      id: 'adk-sales-commission-calculator',
      name: 'Retail Dealer Commission Accounting Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'High',
      category: 'Channel Compensation',
      role: 'Commission Accountant',
      description: 'Google ADK agent calculating monthly commission payouts and chargeback deductions for 2,000 retail dealer partners.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Reconcile verified activations, apply tiered commission rates, and deduct early churn chargebacks.`,
      tools: ['reconcile_dealer_activations', 'calculate_net_commission', 'disburse_ach_payout'],
      pythonCode: `from google.adk import Agent

def calculate_net_commission(dealer_id: str) -> dict:
    return {"dealer": dealer_id, "net_payout_usd": 98500.0, "status": "RECONCILED"}

agent = Agent(name="Commission_Calculator", model="gemini-2.5-pro", tools=[calculate_net_commission])`,
      capabilities: ['Activation Reconciliation', 'Chargeback Deduction Calculation', 'ACH Payout Disbursement'],
      dataSources: ['SAP Callidus Cloud', 'Amdocs Commission Manager']
    },
        {
      id: 'adk-sales-pr-crisis-agent',
      name: 'Social Media PR Crisis Response Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Low',
      category: 'Brand Governance',
      role: 'PR Crisis Bot',
      description: 'Monitors viral negative social sentiment during network outages and drafts official PR statements incorporate NOC repair ETAs.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Analyze social sentiment, incorporate NOC repair ETAs into PR statements, and publish approved responses.`,
      tools: ["execute_sprinklr_action","query_sprinklr","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_sprinklr_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Sprinklr", "target_id": target_id}

agent = Agent(name="Social_Media_PR_Crisis_Response_Agent", model="gemini-2.5-pro", tools=[execute_sprinklr_action])`,
      capabilities: ["Sentiment Spike Monitoring","PR Statement Drafting","Omnichannel Broadcast"],
      dataSources: ["Sprinklr","Brandwatch","X API"]
    },
    {
      id: 'adk-sales-tradein-evaluator',
      name: 'Smartphone Trade-In Valuation Agent',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Trade-In Valuation',
      role: 'Trade-In Evaluator',
      description: 'Google ADK agent assessing phone condition survey data and issuing instant guaranteed 30-day trade-in credit vouchers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Evaluate smartphone condition data and issue guaranteed trade-in credit quotes.`,
      tools: ['calculate_device_tradein_value', 'check_gsma_blocklist', 'generate_shipping_label_pdf'],
      pythonCode: `from google.adk import Agent

def calculate_device_tradein_value(model: str, condition: str) -> dict:
    return {"model": model, "condition": condition, "credit_usd": 380.0, "status": "VALUED"}

agent = Agent(name="TradeIn_Evaluator", model="gemini-2.5-pro", tools=[calculate_device_tradein_value])`,
      capabilities: ['Trade-In Valuation Matrix', 'GSMA Blocklist Audit', 'Pre-Paid Return Label Generation'],
      dataSources: ['HYLA Mobile API', 'GSMA Blocklist API', 'Pitney Bowes']
    },
        {
      id: 'adk-sales-geomarketing-bot',
      name: 'Stadium & Event Location Target Marketing Bot',
      directorateId: 'sales_marketing',
      type: 'high-code',
      complexity: 'Low',
      category: 'Geo-Marketing',
      role: 'Geo-Marketing Bot',
      description: 'Detects stadium concert crowd concentration and pushes 1-day $3.00 5G Speed Boost pass offers to mobile devices.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Identify high-density cell attaches and dispatch impulse 5G Speed Boost offers.`,
      tools: ["execute_cisco_location_action","query_cisco_location","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_cisco_location_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Cisco Location", "target_id": target_id}

agent = Agent(name="Stadium___Event_Location_Target_Marketing_Bot", model="gemini-2.5-pro", tools=[execute_cisco_location_action])`,
      capabilities: ["Geofence Attach Detection","Impulse Offer SMS Dispatch","Direct Carrier Billing Setup"],
      dataSources: ["Cisco Location","Salesforce Marketing Cloud"]
    }
,
    {
      id: 'nocode-sales-campaign-bot',
      name: 'Omnichannel Retail Sales Campaign Notifier',
      directorateId: 'sales_marketing',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Retail Sales',
      role: 'Retail Campaign Alerting Bot',
      description: "Gemini Enterprise prompt spec agent tracking retail store device sales in BigQuery and broadcasting goal updates in Teams.",
      promptTemplate: "You are the Omnichannel Retail Sales Campaign Notifier. Query real-time store device activation counts in BigQuery and broadcast hourly sales leaderboard cards to retail store leads in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Extract retail activation metrics from BigQuery and push motivational sales leaderboard cards to Microsoft Teams channel networks.",
        capabilities: ["Real-Time Activation Querying","Leaderboard Generation","Teams Sales Alerting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.send_channel_message","teams.mcp.post_adaptive_card"],
      capabilities: ["Real-Time Activation Querying","Leaderboard Generation","Teams Sales Alerting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Marketing Communication / L3: Channel Promotion Alerting",
      odaMapping: "ODA Component: Sales & Channel Management"
    },
    {
      id: 'nocode-sales-commission-reviewer',
      name: 'Retail Channel Commission Audit Assistant',
      directorateId: 'sales_marketing',
      type: 'no-code',
      complexity: 'High',
      category: 'Commission Operations',
      role: 'Commission Audit Bot',
      description: "No-Code agent checking dealer payout calculations in BigQuery against rate sheets in OneDrive.",
      promptTemplate: "You are the Retail Channel Commission Audit Assistant. Query dealer commission payout calculations in BigQuery, match against authorized commission rate structures in OneDrive, and flag clawback anomalies.",
      geminiPromptSpec: {
        systemInstruction: "Verify dealer commission payouts in BigQuery against commission schedule documents in Microsoft OneDrive to detect clawbacks and overpayments.",
        capabilities: ["BigQuery Payout Auditing","Rate Sheet Matching","Clawback Anomaly Detection"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.read_document","drive.mcp.search_files"],
      capabilities: ["BigQuery Payout Auditing","Rate Sheet Matching","Clawback Anomaly Detection"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Sales Management / L3: Commission Calculation Reconciliation",
      odaMapping: "ODA Component: Sales Management"
    },
    {
      id: 'nocode-sales-collateral-assistant',
      name: 'Enterprise Sales Enablement Doc Assistant',
      directorateId: 'sales_marketing',
      type: 'no-code',
      complexity: 'Low',
      category: 'Sales Enablement',
      role: 'Sales Collateral Specialist',
      description: "No-Code agent retrieving sales pitch decks from OneDrive to support enterprise reps in Teams.",
      promptTemplate: "You are the Enterprise Sales Enablement Doc Assistant. Search product battlecards and customer proposal decks in Microsoft OneDrive, delivering instant collateral links to account reps in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Locate current sales collateral and competitor battlecards in Microsoft OneDrive and provide quick responses in Microsoft Teams sales channels.",
        capabilities: ["Collateral File Search","Battlecard Retrieval","Teams Sales Support"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.get_channel_history"],
      capabilities: ["Collateral File Search","Battlecard Retrieval","Teams Sales Support"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Selling / L3: Sales Collateral Distribution",
      odaMapping: "ODA Component: Sales Enablement"
    }
  ]
};
