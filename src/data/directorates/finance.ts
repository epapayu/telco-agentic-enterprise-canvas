import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const financeDirectorate: Directorate = {
  id: 'finance',
  name: 'Finance, Revenue Assurance & Procurement',
  title: 'Finance, Revenue Assurance & Procurement',
  code: 'FIN',
  acronym: 'CFO',
  icon: 'DollarSign',
  color: 'from-emerald-600 to-green-700',
  bgGlow: 'rgba(5, 150, 105, 0.15)',
  description: 'Manages EBITDA margins, revenue assurance, CapEx network equipment procurement, inter-carrier settlement, and SAP S/4HANA financial ledgers.',
  leadRole: 'Chief Financial Officer (CFO)',
  leaderTitle: 'Chief Financial Officer',
  subOrganizations: [
    'Revenue Assurance & Fraud Management (RAFM)',
    'Financial Operations & Billing Ledger Settlement',
    'CapEx/OpEx Planning & Enterprise Treasury',
    'Tax Compliance & Regulatory Asset Accounting'
  ],
  kpis: [
    { name: 'Revenue Assurance Leakage', value: '0.01%', trend: '-0.04%' },
    { name: 'EBITDA Margin', value: '41.2%', trend: '+1.8%' },
    { name: 'Invoice Processing Automation', value: '94.5%', trend: '+12%' }
  ],
  keyObjectives: [
    'Eliminate Revenue Leakage across Mediation, Rating, and Invoicing',
    'Automate SAP S/4HANA Vendor Invoice Matching & PO Approvals',
    'Optimize CapEx Procurement for 5G Buildout & Fiber Deployment'
  ],
  keyTasks: [
    'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
    'SAP S/4HANA Automated Vendor Invoice Processing',
    'Network Equipment Purchase Order Authorization & Vendor Scoring'
  ],
  etomFocus: ['Billing & Revenue Management', 'Financial Management', 'Procurement Management'],
  odaFocus: ['ODA Core Commerce (Billing & Rating)', 'ODA Shared Domain (Financial ERP)'],
  journeys: [
    {
      id: 'j-fin-01',
      csvDataset: getJourneyCsvDataset('j-fin-01'),
      directorateId: 'finance',
      subOrganization: 'Revenue Assurance & Fraud Management (RAFM)',
      title: 'Telecom Revenue Leakage Auditing across Mediation & Billing',
      name: 'Telecom Revenue Leakage Auditing across Mediation & Billing',
      code: 'FIN-J01',
      description: 'Scans 100 million unbilled CDR usage records against rated billing transactions to catch rating discrepancies and unbilled roaming usage.',
      objective: 'Recover $4.5M in unbilled network usage per year with sub-0.01% revenue leakage.',
      etomL2: 'Applied Customer Billing Charge',
      etomL3: 'Revenue Assurance & Reconciliation',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Revenue Assurance)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Mediation vs Billing Reconciliation Run',
          trigger: 'Daily Revenue Assurance audit job executes at 02:00 AM',
          actor: 'BSS',
          description: 'Compare MSC switch call duration records against rated invoice line items.',
          systemInvolved: 'Subex ROC Revenue Assurance / BigQuery Data Lake',
          action: 'Identify 1,420 unbilled roaming CDRs.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-finance-revassurance-analyst'
        },
        {
          stepNumber: 2,
          name: 'Root Cause Tariff Discrepancy Audit',
          trigger: 'Unbilled CDRs identified',
          actor: 'BSS',
          description: 'Determine cause (missing roaming partner tariff rate code for MCC-MNC 234-15).',
          systemInvolved: 'Gemini Revenue Assurance Agent',
          action: 'Formulate corrective rating rule.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-fin-revenue-guard'
        },
        {
          stepNumber: 3,
          name: 'Re-Rating & Bill Adjustment Execution',
          trigger: 'Rating rule updated',
          actor: 'BSS',
          description: 'Re-rate unbilled CDR batch ($42,000 value) and post back-bill entries to SAP ledger.',
          systemInvolved: 'Amdocs Billing / SAP S/4HANA Finance',
          action: 'Recover unbilled revenue transaction.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-revenue-guard', 'nocode-finance-revassurance-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 35,
        opexSavingsUSD: 450000,
        churnReductionPercent: 3.8,
        csatUpliftPoints: 6,
        mttrReduction: '-35%',
        opexSavings: '$450,000',
        churnReduction: '-3.8%',
        csatUplift: '+6 pts'
      },

      samplePayload: {
        sourceSystem: 'Subex ROC & BigQuery Data Lake',
        format: 'json',
        content: JSON.stringify({
          audit_run_id: "RA-2026-0728-01",
          cdrs_reconciled: 100000000,
          unbilled_cdrs_found: 1420,
          missing_tariff_code: "ROAM-UK-VODA-2026",
          recovered_revenue_usd: 42000.00,
          leakage_percentage: 0.008,
          status: "REVENUE_RECOVERED_AND_BILLED"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-02',
      csvDataset: getJourneyCsvDataset('j-fin-02'),
      directorateId: 'finance',
      subOrganization: 'Financial Operations & Billing Ledger Settlement',
      title: 'SAP S/4HANA Vendor Invoice Processing & Auto-Matching',
      name: 'SAP S/4HANA Vendor Invoice Processing & Auto-Matching',
      code: 'FIN-J02',
      description: 'Ingests PDF invoices from network vendors (Ericsson, Nokia, Ciena), performs 3-way matching against PO and Goods Receipt, and posts payment.',
      objective: 'Achieve 95% straight-through processing for vendor accounts payable.',
      etomL2: 'Procurement Management',
      etomL3: 'Accounts Payable 3-Way Matching',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Accounts Payable)',
      keyTaskAlignment: 'SAP S/4HANA Automated Vendor Invoice Processing',
      steps: [
        {
          stepNumber: 1,
          name: 'Vendor Invoice PDF Ingestion',
          trigger: 'Nokia emails $1.4M invoice for 5G gNodeB hardware',
          actor: 'BSS',
          description: 'Extract line item prices, PO number, and tax amounts using Document AI.',
          systemInvolved: 'Google Cloud Document AI / SAP Concur',
          tmfApi: 'TMF688 Event Management',
          action: 'Parse vendor invoice fields.',
          agentInvolved: 'nocode-finance-vendor-invoice-reviewer'
        },
        {
          stepNumber: 2,
          name: '3-Way Purchase Order Matching',
          trigger: 'Invoice parsed',
          actor: 'BSS',
          description: 'Compare invoice line items against SAP PO-99102 and warehouse Goods Receipt GR-8810.',
          systemInvolved: 'SAP S/4HANA Finance Engine',
          action: 'Confirm 100% price and quantity match.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-fin-sap-invoice-matcher'
        },
        {
          stepNumber: 3,
          name: 'Automated Treasury Payment Release',
          trigger: '3-Way Match verified',
          actor: 'BSS',
          description: 'Schedule automated ACH/Wire payment release on net-30 due date.',
          systemInvolved: 'SAP S/4HANA Financial Ledger / Citi Direct API',
          action: 'Post AP payment voucher.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-sap-invoice-matcher', 'nocode-finance-vendor-invoice-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 38.3,
        opexSavingsUSD: 600000,
        churnReductionPercent: 3.5,
        csatUpliftPoints: 6.7,
        mttrReduction: '-38.3%',
        opexSavings: '$600,000',
        churnReduction: '-3.5%',
        csatUplift: '+6.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Document AI & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          invoice_id: "INV-NOKIA-2026-9901",
          po_number: "PO-99102-SAP",
          goods_receipt_id: "GR-8810",
          vendor_name: "Nokia Solutions and Networks",
          total_amount_usd: 1420000.00,
          three_way_match_status: "MATCHED_100PCT",
          payment_schedule_date: "2026-08-27",
          status: "PAYMENT_APPROVED_AUTONOMOUS"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-03',
      csvDataset: getJourneyCsvDataset('j-fin-03'),
      directorateId: 'finance',
      subOrganization: 'Financial Operations & Billing Ledger Settlement',
      title: 'Inter-Carrier Unbilled Usage Settlement & Netting',
      name: 'Inter-Carrier Unbilled Usage Settlement & Netting',
      code: 'FIN-J03',
      description: 'Calculates net roaming and interconnect balances with Vodafone and Deutsche Telekom to settle monthly wholesale balances.',
      objective: 'Optimize inter-carrier cash flow through multi-lateral financial netting.',
      etomL2: 'Financial Management',
      etomL3: 'Inter-Carrier Wholesale Netting',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Inter-Carrier Wholesale)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Wholesale Tap File Exchange Ingest',
          trigger: 'Monthly TAP3 file exchange window closes',
          actor: 'BSS',
          description: 'Consolidate inbound and outbound roaming usage charges with Vodafone UK.',
          systemInvolved: 'Mach Clearing House / Amdocs Wholesale Billing',
          action: 'Calculate gross inbound vs outbound position.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-finance-revassurance-analyst'
        },
        {
          stepNumber: 2,
          name: 'Multi-Lateral Netting Position Computation',
          trigger: 'Usage consolidated',
          actor: 'BSS',
          description: 'Calculate net settlement amount (Telco owes Vodafone $140,000 net after offsets).',
          systemInvolved: 'Gemini Inter-Carrier Settlement Agent',
          action: 'Generate net settlement statement.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-fin-wholesale-settler'
        },
        {
          stepNumber: 3,
          name: 'SWIFT Wire Transfer Authorization',
          trigger: 'Netting approved',
          actor: 'BSS',
          description: 'Execute SWIFT MT103 wire transfer to Vodafone UK treasury account.',
          systemInvolved: 'SAP S/4HANA / SWIFT Banking Gateway',
          action: 'Commit wholesale settlement transaction.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-wholesale-settler', 'nocode-finance-revassurance-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 41.7,
        opexSavingsUSD: 750000,
        churnReductionPercent: 3.2,
        csatUpliftPoints: 7.3,
        mttrReduction: '-41.7%',
        opexSavings: '$750,000',
        churnReduction: '-3.2%',
        csatUplift: '+7.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Mach Clearing House & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          carrier_partner: "Vodafone UK (MCC 234 MNC 15)",
          inbound_roaming_charges_usd: 450000.00,
          outbound_roaming_charges_usd: 310000.00,
          net_payable_usd: 140000.00,
          settlement_method: "SWIFT_WIRE_MT103",
          status: "NETTING_COMPLETED_PAID"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-04',
      csvDataset: getJourneyCsvDataset('j-fin-04'),
      directorateId: 'finance',
      subOrganization: 'CapEx/OpEx Planning & Enterprise Treasury',
      title: 'Network Equipment CapEx Procurement & PO Authorization',
      name: 'Network Equipment CapEx Procurement & PO Authorization',
      code: 'FIN-J04',
      description: 'Evaluates 5G tower hardware purchase requisitions against annual CapEx budget and routes PO approvals to CFO.',
      objective: 'Enforce CapEx budget governance and prevent over-budget procurement.',
      etomL2: 'Procurement Management',
      etomL3: 'CapEx Purchase Order Governance',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Procurement)',
      keyTaskAlignment: 'Network Equipment Purchase Order Authorization & Vendor Scoring',
      steps: [
        {
          stepNumber: 1,
          name: 'Purchase Requisition Ingest',
          trigger: 'CTO submits $5.2M Purchase Requisition for 200 Ericsson 5G Radios',
          actor: 'BSS',
          description: 'Check available regional CapEx budget pool.',
          systemInvolved: 'SAP Ariba / SAP S/4HANA Finance',
          action: 'Validate budget allocation.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-finance-vendor-invoice-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Budget Variance & Vendor Performance Audit',
          trigger: 'Requisition submitted',
          actor: 'BSS',
          description: 'Evaluate vendor SLA score (Ericsson: 98.4%) and current quarter CapEx burn rate.',
          systemInvolved: 'Gemini Procurement Intelligence Agent',
          action: 'Generate CFO approval package.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-fin-capex-approver'
        },
        {
          stepNumber: 3,
          name: 'CFO E-Signature & PO Dispatch',
          trigger: 'CFO approves requisition',
          actor: 'Human-in-the-Loop',
          description: 'Generate SAP Purchase Order PO-5G-90182 and transmit EDI 850 file to Ericsson sales portal.',
          systemInvolved: 'SAP S/4HANA / EDI Gateway',
          action: 'Dispatch formal Purchase Order.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-capex-approver', 'nocode-finance-vendor-invoice-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 45,
        opexSavingsUSD: 900000,
        churnReductionPercent: 2.9,
        csatUpliftPoints: 8,
        mttrReduction: '-45%',
        opexSavings: '$900,000',
        churnReduction: '-2.9%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'SAP Ariba & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          requisition_id: "REQ-5G-2026-9018",
          vendor: "Ericsson Inc",
          item_description: "200x 32T32R Massive MIMO 5G Radios",
          total_capex_usd: 5200000.00,
          regional_budget_remaining_usd: 14800000.00,
          vendor_sla_rating_pct: 98.4,
          cfo_approval_status: "APPROVED_EXECUTIVE_SIGNED",
          edi_po_dispatched: true
        }, null, 2)
      }
    },
    {
      id: 'j-fin-05',
      csvDataset: getJourneyCsvDataset('j-fin-05'),
      directorateId: 'finance',
      subOrganization: 'Revenue Assurance & Fraud Management (RAFM)',
      title: 'Bad Debt & Credit Risk Rating Evaluation Journey',
      name: 'Bad Debt & Credit Risk Rating Evaluation Journey',
      code: 'FIN-J05',
      description: 'Predicts default risk on 90-day overdue enterprise accounts and initiates structured debt recovery or write-off.',
      objective: 'Minimize bad debt write-offs by identifying default indicators 60 days early.',
      etomL2: 'Financial Management',
      etomL3: 'Bad Debt Risk Evaluation',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Credit Risk)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Overdue Account Ledger Audit',
          trigger: 'Daily aging schedule scans accounts > 60 days past due',
          actor: 'BSS',
          description: 'Identify enterprise accounts with unpaid balances exceeding $25,000.',
          systemInvolved: 'Amdocs Billing / HighRadius Collections Platform',
          action: 'Flag 15 high-risk enterprise accounts.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-finance-revassurance-analyst'
        },
        {
          stepNumber: 2,
          name: 'Credit Risk Score Recalculation',
          trigger: 'High-risk accounts flagged',
          actor: 'BSS',
          description: 'Query Dun & Bradstreet API for updated commercial credit rating.',
          systemInvolved: 'Dun & Bradstreet API / Vertex AI Risk Model',
          action: 'Re-evaluate default probability (Score: 0.88 High Default).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-fin-credit-risk-analyst'
        },
        {
          stepNumber: 3,
          name: 'Service Dunning & Collections Escalation',
          trigger: 'High default risk score',
          actor: 'Human-in-the-Loop',
          description: 'Issue formal legal Demand Letter and initiate soft service suspension.',
          systemInvolved: 'Salesforce Service Cloud / Collections Portal',
          action: 'Escalate to legal collections team.',
          tmfApi: 'TMF621 Trouble Ticket'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-credit-risk-analyst', 'nocode-finance-revassurance-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.3,
        opexSavingsUSD: 1050000,
        churnReductionPercent: 2.6,
        csatUpliftPoints: 8.7,
        mttrReduction: '-48.3%',
        opexSavings: '$1,050,000',
        churnReduction: '-2.6%',
        csatUplift: '+8.7 pts'
      },

      samplePayload: {
        sourceSystem: 'HighRadius Collections & D&B API',
        format: 'json',
        content: JSON.stringify({
          account_id: "ENT-ACCT-990182",
          overdue_balance_usd: 48500.00,
          days_past_due: 75,
          dnb_paydex_score: 42,
          default_probability: 0.88,
          action_taken: "LEGAL_DEMAND_LETTER_ISSUED",
          service_state: "SOFT_SUSPENSION_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-06',
      csvDataset: getJourneyCsvDataset('j-fin-06'),
      directorateId: 'finance',
      subOrganization: 'CapEx/OpEx Planning & Enterprise Treasury',
      title: 'Foreign Exchange (FX) Risk Exposure Hedging Calculation',
      name: 'Foreign Exchange (FX) Risk Exposure Hedging Calculation',
      code: 'FIN-J06',
      description: 'Calculates FX currency fluctuation risk across multi-country roaming operations and issues treasury hedging orders.',
      objective: 'Protect EBITDA margins against volatile currency exchange rate swings.',
      etomL2: 'Financial Management',
      etomL3: 'Treasury FX Risk Management',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Treasury Operations)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Currency Cash Position Aggregation',
          trigger: 'Daily Treasury FX scan executes',
          actor: 'BSS',
          description: 'Aggregate cash positions in EUR, GBP, JPY, and BRL across international operating companies.',
          systemInvolved: 'SAP Treasury and Risk Management (TRM)',
          action: 'Calculate net foreign currency exposure ($85M EUR equivalent).',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-finance-budget-notifier'
        },
        {
          stepNumber: 2,
          name: 'FX Volatility Stress Testing',
          trigger: 'Exposure calculated',
          actor: 'BSS',
          description: 'Simulate 5% EUR depreciation scenario on net group EBITDA.',
          systemInvolved: 'Gemini Treasury Intelligence Agent',
          action: 'Recommend $50M EUR/USD forward contract hedge.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-fin-fx-treasury-agent'
        },
        {
          stepNumber: 3,
          name: 'FX Forward Contract Execution',
          trigger: 'Hedging recommendation approved',
          actor: 'BSS',
          description: 'Execute EUR/USD forward contract trade order on Bloomberg Terminal API.',
          systemInvolved: 'Bloomberg Execution Management System (FIT)',
          action: 'Commit currency hedge trade.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-fx-treasury-agent', 'nocode-finance-budget-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 1200000,
        churnReductionPercent: 2.4,
        csatUpliftPoints: 9.3,
        mttrReduction: '-51.7%',
        opexSavings: '$1,200,000',
        churnReduction: '-2.4%',
        csatUplift: '+9.3 pts'
      },

      samplePayload: {
        sourceSystem: 'SAP TRM & Bloomberg Terminal API',
        format: 'json',
        content: JSON.stringify({
          net_fx_exposure_eur: 85000000.00,
          simulated_currency_shock: "-5% EUR/USD",
          hedging_recommendation: "BUY_FORWARD_50M_EURUSD_6MONTHS",
          forward_rate_locked: 1.0845,
          margin_protected_usd: 4250000.00,
          trade_status: "EXECUTED_ON_BLOOMBERG"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-07',
      csvDataset: getJourneyCsvDataset('j-fin-07'),
      directorateId: 'finance',
      subOrganization: 'Tax Compliance & Regulatory Asset Accounting',
      title: 'Regulatory Spectrum License Fee Amortization Sync',
      name: 'Regulatory Spectrum License Fee Amortization Sync',
      code: 'FIN-J07',
      description: 'Calculates monthly straight-line depreciation for $2.4B C-band 5G spectrum licenses and posts financial journal entries.',
      objective: 'Ensure GAAP / IFRS-16 compliance for 20-year spectrum license amortization.',
      etomL2: 'Financial Management',
      etomL3: 'Asset Amortization Accounting',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Asset Accounting)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Monthly Asset Amortization Schedule Run',
          trigger: 'Financial month-end closing process begins',
          actor: 'BSS',
          description: 'Query SAP Asset Accounting for active 5G spectrum license intangible assets.',
          systemInvolved: 'SAP S/4HANA Asset Accounting (FI-AA)',
          action: 'Calculate monthly amortization ($10.0M/mo for 20-year C-band license).',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-finance-revassurance-analyst'
        },
        {
          stepNumber: 2,
          name: 'IFRS-16 Compliance Audit Check',
          trigger: 'Amortization calculated',
          actor: 'BSS',
          description: 'Verify amortization schedules comply with IFRS-16 asset valuation guidelines.',
          systemInvolved: 'Gemini Financial Audit Assistant',
          action: 'Confirm zero accounting variance.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-fin-asset-accountant'
        },
        {
          stepNumber: 3,
          name: 'General Ledger Journal Entry Post',
          trigger: 'Audit passed',
          actor: 'BSS',
          description: 'Post debit to Amortization Expense account and credit to Accumulated Amortization asset account.',
          systemInvolved: 'SAP General Ledger (FI-GL)',
          action: 'Commit month-end journal entry.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-asset-accountant', 'nocode-finance-revassurance-analyst'],
      businessImpactMetrics: {
        mttrReductionPercent: 55,
        opexSavingsUSD: 1350000,
        churnReductionPercent: 2.1,
        csatUpliftPoints: 10,
        mttrReduction: '-55%',
        opexSavings: '$1,350,000',
        churnReduction: '-2.1%',
        csatUplift: '+10 pts'
      },

      samplePayload: {
        sourceSystem: 'SAP Asset Accounting (FI-AA)',
        format: 'json',
        content: JSON.stringify({
          asset_id: "ASSET-SPECTRUM-CBAND-01",
          original_cost_usd: 2400000000.00,
          useful_life_years: 20,
          monthly_amortization_usd: 10000000.00,
          accumulated_amortization_usd: 360000000.00,
          ifrs_16_compliant: true,
          status: "JOURNAL_ENTRY_POSTED"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-08',
      csvDataset: getJourneyCsvDataset('j-fin-08'),
      directorateId: 'finance',
      subOrganization: 'CapEx/OpEx Planning & Enterprise Treasury',
      title: 'OpEx Budget Variance Alert & Escalation',
      name: 'OpEx Budget Variance Alert & Escalation',
      code: 'FIN-J08',
      description: 'Monitors real-time operational expenses (tower power, cloud hosting, contractor labor) against monthly budget targets.',
      objective: 'Prevent OpEx overruns by flagging budget consumption breaches early.',
      etomL2: 'Financial Management',
      etomL3: 'OpEx Budget Controlling',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Financial Controlling)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'OpEx Spend Velocity Tracking',
          trigger: 'Mid-month financial controlling check executes on Day 15',
          actor: 'BSS',
          description: 'Calculate spent vs budgeted OpEx across all cost centers.',
          systemInvolved: 'SAP S/4HANA Controlling (CO) / PowerBI',
          action: 'Identify 85% budget consumption in Network Utility cost center.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-finance-vendor-invoice-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Root Cause Spend Analysis',
          trigger: 'Budget consumption threshold breached',
          actor: 'BSS',
          description: 'Pinpoint cause: 40% heatwave electricity rate surge on Texas cell towers.',
          systemInvolved: 'Gemini OpEx Analyst Agent',
          action: 'Formulate budget variance report.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-fin-opex-controller'
        },
        {
          stepNumber: 3,
          name: 'Controlling Escalation & Re-Allocation',
          trigger: 'Variance report compiled',
          actor: 'Human-in-the-Loop',
          description: 'Issue budget variance alert to VP Network Ops and initiate $450,000 budget re-allocation from reserve pool.',
          systemInvolved: 'SAP S/4HANA CO / Executive Email',
          action: 'Re-allocate budget pool.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-opex-controller', 'nocode-finance-vendor-invoice-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 58.3,
        opexSavingsUSD: 1500000,
        churnReductionPercent: 1.8,
        csatUpliftPoints: 10.7,
        mttrReduction: '-58.3%',
        opexSavings: '$1,500,000',
        churnReduction: '-1.8%',
        csatUplift: '+10.7 pts'
      },

      samplePayload: {
        sourceSystem: 'SAP Controlling (CO) & PowerBI',
        format: 'json',
        content: JSON.stringify({
          cost_center: "CC-NET-UTILITIES-TEXAS",
          monthly_budget_usd: 1200000.00,
          current_spend_day15_usd: 1020000.00,
          budget_consumption_pct: 85.0,
          root_cause: "HEATWAVE_ELECTRICITY_PRICE_SURGE",
          reallocation_approved_usd: 450000.00,
          status: "BUDGET_REALLOCATED_ESCALATED"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-09',
      csvDataset: getJourneyCsvDataset('j-fin-09'),
      directorateId: 'finance',
      subOrganization: 'Tax Compliance & Regulatory Asset Accounting',
      title: 'Automated Tax Compliance Filing for Multi-State Telecom Tax',
      name: 'Automated Tax Compliance Filing for Multi-State Telecom Tax',
      code: 'FIN-J09',
      description: 'Calculates complex municipal 911 surcharges, state Universal Service Fund (USF) taxes, and sales tax across 50 US states.',
      objective: 'Maintain 100% tax filing compliance with zero state audit penalties.',
      etomL2: 'Financial Management',
      etomL3: 'Telecom Tax Compliance',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Tax Governance)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Transaction Tax Log Aggregation',
          trigger: 'Monthly tax filing window opens',
          actor: 'BSS',
          description: 'Extract customer billing location postcodes and taxable service line items.',
          systemInvolved: 'Amdocs Billing / Avalara AvaTax for Telecom',
          action: 'Calculate federal, state, and local telecom taxes.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-finance-budget-notifier'
        },
        {
          stepNumber: 2,
          name: 'Multi-Jurisdictional Tax Return Generation',
          trigger: 'Tax calculated',
          actor: 'BSS',
          description: 'Generate 50 state tax return filings including USF contribution returns.',
          systemInvolved: 'Avalara Telecom Tax / SAP S/4HANA',
          action: 'Compile monthly tax filing package.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-fin-tax-compliance-agent'
        },
        {
          stepNumber: 3,
          name: 'Automated Tax Remittance Disbursement',
          trigger: 'Tax returns compiled',
          actor: 'BSS',
          description: 'Disburse $14.8M monthly tax remittance payments to state Departments of Revenue.',
          systemInvolved: 'SAP Financials / State Electronic Tax Portals',
          action: 'Commit tax payment transactions.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-tax-compliance-agent', 'nocode-finance-budget-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 61.7,
        opexSavingsUSD: 1650000,
        churnReductionPercent: 1.5,
        csatUpliftPoints: 11.3,
        mttrReduction: '-61.7%',
        opexSavings: '$1,650,000',
        churnReduction: '-1.5%',
        csatUplift: '+11.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Avalara AvaTax for Telecom & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          filing_period: "2026-06",
          jurisdictions_filed: 50,
          total_usf_tax_usd: 8200000.00,
          total_e911_surcharges_usd: 2400000.00,
          total_state_sales_tax_usd: 4200000.00,
          total_remittance_usd: 14800000.00,
          status: "TAX_RETURNS_FILED_AND_REMITTED"
        }, null, 2)
      }
    },
    {
      id: 'j-fin-10',
      csvDataset: getJourneyCsvDataset('j-fin-10'),
      directorateId: 'finance',
      subOrganization: 'CapEx/OpEx Planning & Enterprise Treasury',
      title: 'Asset Depreciation & Cell Tower Lease Valuation',
      name: 'Asset Depreciation & Cell Tower Lease Valuation',
      code: 'FIN-J10',
      description: 'Calculates Right-of-Use (ROU) asset values and lease liability schedules for 15,000 leased cell tower ground locations under IFRS-16.',
      objective: 'Automate cell tower lease accounting for 15,000 physical property locations.',
      etomL2: 'Financial Management',
      etomL3: 'Lease Asset Accounting (IFRS-16)',
      etomDomain: 'Billing',
      odaComponent: 'ODA Shared Domain (Lease Accounting)',
      keyTaskAlignment: 'End-to-End Revenue Leakage Auditing across Network & Billing Systems',
      steps: [
        {
          stepNumber: 1,
          name: 'Cell Tower Lease Contract Ingest',
          trigger: 'New 10-year ground lease signed for Chicago tower site',
          actor: 'BSS',
          description: 'Extract lease payment schedule ($2,500/mo) and escalation clauses (3% annual increment).',
          systemInvolved: 'Siterra Tower Management / SAP Real Estate Management (RE-FX)',
          action: 'Parse lease contract parameters.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-finance-vendor-invoice-reviewer'
        },
        {
          stepNumber: 2,
          name: 'ROU Asset & Lease Liability Calculation',
          trigger: 'Lease parameters parsed',
          actor: 'BSS',
          description: 'Compute Present Value (PV) of future lease payments using incremental borrowing rate (5.5%).',
          systemInvolved: 'SAP Financials (FI-AA / RE-FX)',
          action: 'Calculate $245,000 Initial ROU Asset Value.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-fin-lease-accountant'
        },
        {
          stepNumber: 3,
          name: 'Monthly Lease Payment & Interest Expense Posting',
          trigger: 'Monthly billing cycle executes',
          actor: 'BSS',
          description: 'Post monthly lease payment, interest expense, and ROU asset depreciation to general ledger.',
          systemInvolved: 'SAP General Ledger',
          action: 'Commit IFRS-16 lease accounting entries.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-fin-lease-accountant', 'nocode-finance-vendor-invoice-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 65,
        opexSavingsUSD: 1800000,
        churnReductionPercent: 1.2,
        csatUpliftPoints: 12,
        mttrReduction: '-65%',
        opexSavings: '$1,800,000',
        churnReduction: '-1.2%',
        csatUplift: '+12 pts'
      },

      samplePayload: {
        sourceSystem: 'Siterra & SAP Real Estate (RE-FX)',
        format: 'json',
        content: JSON.stringify({
          tower_site_id: "TOWER-CHI-99018",
          lease_term_years: 10,
          monthly_rent_usd: 2500.00,
          annual_escalation_pct: 3.0,
          calculated_rou_asset_usd: 245000.00,
          discount_rate_pct: 5.5,
          ifrs_16_schedule_status: "ACTIVE_IN_SAP"
        }, null, 2)
      }
    },
    {
      id: 'j-finance-11',
      csvDataset: getJourneyCsvDataset('j-finance-11'),
      directorateId: 'finance',
      subOrganization: 'Revenue Assurance & Fraud Management (RAFM)',
      title: 'Real-Time Revenue Leakage Detection & CDR Reconciliation Journey',
      name: 'Real-Time Revenue Leakage Detection & CDR Reconciliation Journey',
      code: 'FIN-J11',
      description: 'Reconciles switches CDRs against billing rating records to identify unbilled voice and data usage.',
      objective: 'Achieve zero revenue leakage across high-volume prepaid and postpaid CDRs.',
      etomL2: 'Revenue Assurance',
      etomL3: 'CDR Reconciliation & Leakage Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (RAFM)',
      keyTaskAlignment: 'Revenue Assurance & Fraud Management (RAFM)',
      steps: [
        {
                stepNumber: 1,
                name: "Real-Time Revenue Leakage Detection & CDR Reconciliation Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Real-Time Revenue Leakage Detection & CDR Reconciliation Journey.",
                systemInvolved: "Subex ROC Revenue Assurance / WeDo RAID",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies CDR Reconciliation & Leakage Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (RAFM) components.",
                systemInvolved: "Subex ROC Revenue Assurance / WeDo RAID",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'Subex ROC Revenue Assurance / WeDo RAID',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-11","process_code":"FIN-J11","process_name":"Real-Time Revenue Leakage Detection & CDR Reconciliation Journey","domain":"Assurance","etom_l2":"Revenue Assurance","etom_l3":"CDR Reconciliation & Leakage Audit","oda_component":"ODA Intelligence (RAFM)","target_system":"Subex ROC Revenue Assurance / WeDo RAID","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-12',
      csvDataset: getJourneyCsvDataset('j-finance-12'),
      directorateId: 'finance',
      subOrganization: 'Financial Operations & Billing Ledger Settlement',
      title: 'Automated Interconnect Settlement & Tap File Audit Journey',
      name: 'Automated Interconnect Settlement & Tap File Audit Journey',
      code: 'FIN-J12',
      description: 'Validates inbound and outbound TAP3 roaming files against international partner agreements.',
      objective: 'Eliminate overbilling in carrier-to-carrier wholesale settlements.',
      etomL2: 'Revenue Assurance',
      etomL3: 'Interconnect & TAP File Settlement',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Wholesale Billing)',
      keyTaskAlignment: 'Financial Operations & Billing Ledger Settlement',
      steps: [
        {
                stepNumber: 1,
                name: "Automated Interconnect Settlement & Tap File Audit Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Automated Interconnect Settlement & Tap File Audit Journey.",
                systemInvolved: "CSG Interconnect / Tomia Settlement",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Interconnect & TAP File Settlement policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Wholesale Billing) components.",
                systemInvolved: "CSG Interconnect / Tomia Settlement",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'CSG Interconnect / Tomia Settlement',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-12","process_code":"FIN-J12","process_name":"Automated Interconnect Settlement & Tap File Audit Journey","domain":"Fulfillment","etom_l2":"Revenue Assurance","etom_l3":"Interconnect & TAP File Settlement","oda_component":"ODA Core Commerce (Wholesale Billing)","target_system":"CSG Interconnect / Tomia Settlement","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-13',
      csvDataset: getJourneyCsvDataset('j-finance-13'),
      directorateId: 'finance',
      subOrganization: 'Revenue Assurance & Fraud Management (RAFM)',
      title: 'Subscriber Debt Collection & Payment Plan Restructuring Journey',
      name: 'Subscriber Debt Collection & Payment Plan Restructuring Journey',
      code: 'FIN-J13',
      description: 'Offers automated installment payment plans to overdue accounts before writing off bad debt.',
      objective: 'Recover outstanding receivables while maintaining customer relationships.',
      etomL2: 'Financial Operations',
      etomL3: 'Debt Collection & Payment Restructuring',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Financial Operations & Billing Ledger Settlement',
      steps: [
        {
                stepNumber: 1,
                name: "Subscriber Debt Collection & Payment Plan Restructuring Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Subscriber Debt Collection & Payment Plan Restructuring Journey.",
                systemInvolved: "SAP S/4HANA Finance / HighRadius",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Debt Collection & Payment Restructuring policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "SAP S/4HANA Finance / HighRadius",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'SAP S/4HANA Finance / HighRadius',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-13","process_code":"FIN-J13","process_name":"Subscriber Debt Collection & Payment Plan Restructuring Journey","domain":"Fulfillment","etom_l2":"Financial Operations","etom_l3":"Debt Collection & Payment Restructuring","oda_component":"ODA Core Commerce","target_system":"SAP S/4HANA Finance / HighRadius","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-14',
      csvDataset: getJourneyCsvDataset('j-finance-14'),
      directorateId: 'finance',
      subOrganization: 'Financial Operations & Billing Ledger Settlement',
      title: 'SAP S/4HANA General Ledger Period-End Closing Journey',
      name: 'SAP S/4HANA General Ledger Period-End Closing Journey',
      code: 'FIN-J14',
      description: 'Automates journal entry postings, deferred revenue recognition, and ledger reconciliation during month-end.',
      objective: 'Reduce financial month-end closing cycle from 7 days to 24 hours.',
      etomL2: 'Financial Operations',
      etomL3: 'General Ledger Period-End Close',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (ERP)',
      keyTaskAlignment: 'Financial Operations & Billing Ledger Settlement',
      steps: [
        {
                stepNumber: 1,
                name: "SAP S/4HANA General Ledger Period-End Closing Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for SAP S/4HANA General Ledger Period-End Closing Journey.",
                systemInvolved: "SAP S/4HANA Finance",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies General Ledger Period-End Close policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (ERP) components.",
                systemInvolved: "SAP S/4HANA Finance",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'SAP S/4HANA Finance',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-14","process_code":"FIN-J14","process_name":"SAP S/4HANA General Ledger Period-End Closing Journey","domain":"Strategy & Commit","etom_l2":"Financial Operations","etom_l3":"General Ledger Period-End Close","oda_component":"ODA Operations (ERP)","target_system":"SAP S/4HANA Finance","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-15',
      csvDataset: getJourneyCsvDataset('j-finance-15'),
      directorateId: 'finance',
      subOrganization: 'Tax Compliance & Regulatory Asset Accounting',
      title: 'Enterprise Customer Tax Exemption Validation & Audit Journey',
      name: 'Enterprise Customer Tax Exemption Validation & Audit Journey',
      code: 'FIN-J15',
      description: 'Verifies government and non-profit tax exemption certificates against state tax databases.',
      objective: 'Ensure 100% tax compliance without overcharging exempt enterprise clients.',
      etomL2: 'Financial Operations',
      etomL3: 'Tax Compliance & Certificate Audit',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Financial Operations & Billing Ledger Settlement',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise Customer Tax Exemption Validation & Audit Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise Customer Tax Exemption Validation & Audit Journey.",
                systemInvolved: "Avalara AvaTax / Vertex Tax Gateway",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Tax Compliance & Certificate Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Avalara AvaTax / Vertex Tax Gateway",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'Avalara AvaTax / Vertex Tax Gateway',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-15","process_code":"FIN-J15","process_name":"Enterprise Customer Tax Exemption Validation & Audit Journey","domain":"Fulfillment","etom_l2":"Financial Operations","etom_l3":"Tax Compliance & Certificate Audit","oda_component":"ODA Core Commerce","target_system":"Avalara AvaTax / Vertex Tax Gateway","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-16',
      csvDataset: getJourneyCsvDataset('j-finance-16'),
      directorateId: 'finance',
      subOrganization: 'Revenue Assurance & Fraud Management (RAFM)',
      title: 'Fraudulent Premium Rate Service (PRS) Billing Reversal Journey',
      name: 'Fraudulent Premium Rate Service (PRS) Billing Reversal Journey',
      code: 'FIN-J16',
      description: 'Detects artificial inflation of traffic (AIT) to high-cost international numbers and blocks payouts.',
      objective: 'Prevent million-dollar losses from international toll fraud schemes.',
      etomL2: 'Revenue Assurance',
      etomL3: 'Anti-Fraud & AIT Blocking',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Fraud)',
      keyTaskAlignment: 'Revenue Assurance & Fraud Management (RAFM)',
      steps: [
        {
                stepNumber: 1,
                name: "Fraudulent Premium Rate Service (PRS) Billing Reversal Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Fraudulent Premium Rate Service (PRS) Billing Reversal Journey.",
                systemInvolved: "Subex Fraud Management / Araxxe",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Anti-Fraud & AIT Blocking policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Fraud) components.",
                systemInvolved: "Subex Fraud Management / Araxxe",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'Subex Fraud Management / Araxxe',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-16","process_code":"FIN-J16","process_name":"Fraudulent Premium Rate Service (PRS) Billing Reversal Journey","domain":"Assurance","etom_l2":"Revenue Assurance","etom_l3":"Anti-Fraud & AIT Blocking","oda_component":"ODA Intelligence (Fraud)","target_system":"Subex Fraud Management / Araxxe","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-17',
      csvDataset: getJourneyCsvDataset('j-finance-17'),
      directorateId: 'finance',
      subOrganization: 'Revenue Assurance & Fraud Management (RAFM)',
      title: 'Credit Card Payment Gateway Tokenization & PCI Audit Journey',
      name: 'Credit Card Payment Gateway Tokenization & PCI Audit Journey',
      code: 'FIN-J17',
      description: 'Audits credit card processing tokens to ensure zero raw PAN storage in billing databases.',
      objective: 'Maintain strict PCI-DSS Level 1 payment security compliance.',
      etomL2: 'Financial Operations',
      etomL3: 'PCI Tokenization Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Security (Payments)',
      keyTaskAlignment: 'Financial Operations & Billing Ledger Settlement',
      steps: [
        {
                stepNumber: 1,
                name: "Credit Card Payment Gateway Tokenization & PCI Audit Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Credit Card Payment Gateway Tokenization & PCI Audit Journey.",
                systemInvolved: "CyberSource / Stripe Payments",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies PCI Tokenization Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Security (Payments) components.",
                systemInvolved: "CyberSource / Stripe Payments",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'CyberSource / Stripe Payments',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-17","process_code":"FIN-J17","process_name":"Credit Card Payment Gateway Tokenization & PCI Audit Journey","domain":"Assurance","etom_l2":"Financial Operations","etom_l3":"PCI Tokenization Audit","oda_component":"ODA Security (Payments)","target_system":"CyberSource / Stripe Payments","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-18',
      csvDataset: getJourneyCsvDataset('j-finance-18'),
      directorateId: 'finance',
      subOrganization: 'CapEx/OpEx Planning & Enterprise Treasury',
      title: 'Capital Expenditure (CapEx) Cell Site Budget Allocation Journey',
      name: 'Capital Expenditure (CapEx) Cell Site Budget Allocation Journey',
      code: 'FIN-J18',
      description: 'Tracks cell tower construction spend against approved CapEx budgets with real-time PO matching.',
      objective: 'Prevent budget overruns on 5G network expansion projects.',
      etomL2: 'CapEx/OpEx Planning',
      etomL3: 'Network CapEx Budget Tracking',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Treasury)',
      keyTaskAlignment: 'CapEx/OpEx Planning & Enterprise Treasury',
      steps: [
        {
                stepNumber: 1,
                name: "Capital Expenditure (CapEx) Cell Site Budget Allocation Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Capital Expenditure (CapEx) Cell Site Budget Allocation Journey.",
                systemInvolved: "Oracle Primavera / SAP Financials",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Network CapEx Budget Tracking policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Treasury) components.",
                systemInvolved: "Oracle Primavera / SAP Financials",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'Oracle Primavera / SAP Financials',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-18","process_code":"FIN-J18","process_name":"Capital Expenditure (CapEx) Cell Site Budget Allocation Journey","domain":"Strategy & Commit","etom_l2":"CapEx/OpEx Planning","etom_l3":"Network CapEx Budget Tracking","oda_component":"ODA Operations (Treasury)","target_system":"Oracle Primavera / SAP Financials","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-19',
      csvDataset: getJourneyCsvDataset('j-finance-19'),
      directorateId: 'finance',
      subOrganization: 'Financial Operations & Billing Ledger Settlement',
      title: 'Dealer Commission Calculation & Clam Reconciliation Journey',
      name: 'Dealer Commission Calculation & Clam Reconciliation Journey',
      code: 'FIN-J19',
      description: 'Calculates performance payouts for third-party retail stores based on subscriber activations.',
      objective: 'Pay retail channel partners accurately and prevent duplicate commission claims.',
      etomL2: 'Financial Operations',
      etomL3: 'Dealer Commission Settlement',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Financial Operations & Billing Ledger Settlement',
      steps: [
        {
                stepNumber: 1,
                name: "Dealer Commission Calculation & Clam Reconciliation Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dealer Commission Calculation & Clam Reconciliation Journey.",
                systemInvolved: "Varicent Incentive Compensation / CallidusCloud",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Dealer Commission Settlement policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Varicent Incentive Compensation / CallidusCloud",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'Varicent Incentive Compensation / CallidusCloud',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-19","process_code":"FIN-J19","process_name":"Dealer Commission Calculation & Clam Reconciliation Journey","domain":"Fulfillment","etom_l2":"Financial Operations","etom_l3":"Dealer Commission Settlement","oda_component":"ODA Core Commerce","target_system":"Varicent Incentive Compensation / CallidusCloud","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-finance-20',
      csvDataset: getJourneyCsvDataset('j-finance-20'),
      directorateId: 'finance',
      subOrganization: 'Financial Operations & Billing Ledger Settlement',
      title: 'International Carrier Accounting & Currency Swap Journey',
      name: 'International Carrier Accounting & Currency Swap Journey',
      code: 'FIN-J20',
      description: 'Executes automated forex hedging and multi-currency clearing for global carrier settlements.',
      objective: 'Mitigate currency fluctuation risks in international roaming payments.',
      etomL2: 'CapEx/OpEx Planning',
      etomL3: 'Forex Hedging & Treasury',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Operations (Treasury)',
      keyTaskAlignment: 'CapEx/OpEx Planning & Enterprise Treasury',
      steps: [
        {
                stepNumber: 1,
                name: "International Carrier Accounting & Currency Swap Event Ingestion",
                trigger: "Kafka Event Topic: finance.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for International Carrier Accounting & Currency Swap Journey.",
                systemInvolved: "Kyriba Treasury Management",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-fin-leakage-detector"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Forex Hedging & Treasury policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-fin-tax-verifier"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (Treasury) components.",
                systemInvolved: "Kyriba Treasury Management",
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
      primaryAgents: ["adk-fin-leakage-detector","nocode-fin-tax-verifier"],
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
        sourceSystem: 'Kyriba Treasury Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-finance-20","process_code":"FIN-J20","process_name":"International Carrier Accounting & Currency Swap Journey","domain":"Strategy & Commit","etom_l2":"CapEx/OpEx Planning","etom_l3":"Forex Hedging & Treasury","oda_component":"ODA Operations (Treasury)","target_system":"Kyriba Treasury Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-fin-leakage-detector',
      name: 'Revenue Leakage Detector',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Revenue Assurance Specialist',
      description: 'Google ADK agent reconciling switch CDRs against billing engines.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Revenue Leakage Detector for FINANCE. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_finance_adk_fin_leakage_detector_action"],
      pythonCode: `from google.adk import Agent

def execute_finance_adk_fin_leakage_detector_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "finance"}

agent = Agent(name="Revenue_Leakage_Detector", model="gemini-2.5-pro", tools=[execute_finance_adk_fin_leakage_detector_action])`,
      adkCodeTemplate: {
        filename: 'adk_fin_leakage_detector.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_finance_adk_fin_leakage_detector_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "finance"}

agent = Agent(name="Revenue_Leakage_Detector", model="gemini-2.5-pro", tools=[execute_finance_adk_fin_leakage_detector_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","FINANCE Core API"]
    },
    {
      id: 'nocode-fin-tax-verifier',
      name: 'Enterprise Tax Exemption Verifier',
      directorateId: 'finance',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Tax Compliance Specialist',
      description: 'Gemini Enterprise prompt spec agent auditing tax exemption certificates.',
      promptTemplate: `You are the Enterprise Tax Exemption Verifier. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Enterprise Tax Exemption Verifier. Enforce FINANCE operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Enterprise Tax Exemption Verifier',
      odaMapping: 'ODA Component: ODA Intelligence (Enterprise Tax Exemption Verifier)'
    },

    {
      id: 'adk-fin-revenue-guard',
      name: 'Revenue Assurance & Leakage Guard',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Revenue Assurance',
      role: 'Revenue Guard Lead',
      description: 'Google ADK Python agent scanning 100M CDRs against rated billing invoices to catch rating anomalies and recover unbilled revenue.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Revenue Assurance Guard. Reconcile network usage against billing ledgers and recover unbilled revenue.`,
      tools: ['audit_unbilled_cdrs', 'formulate_rating_rule', 'execute_backbill_transaction'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def audit_unbilled_cdrs(batch_id: str) -> dict:
    return {"batch_id": batch_id, "unbilled_cdrs": 1420, "recoverable_usd": 42000.0}

revenue_agent = Agent(
    name="Revenue_Guard",
    model="gemini-2.5-pro",
    instruction="Reconcile network usage against billing ledgers.",
    tools=[audit_unbilled_cdrs]
)

runner = Runner(agent=revenue_agent)`,
      adkCodeTemplate: {
        filename: 'fin_revenue_guard.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef audit_unbilled_cdrs(batch_id: str) -> dict:\n    return {"unbilled_cdrs": 1420, "recoverable_usd": 42000.0}\n\nagent = Agent(name="Revenue_Guard", model="gemini-2.5-pro", tools=[audit_unbilled_cdrs])`
      },
      capabilities: ['CDR Audit Reconciliation', 'Tariff Rule Formulator', 'SAP Back-Bill Execution'],
      dataSources: ['Subex ROC', 'BigQuery Data Lake', 'Amdocs Billing']
    },
    {
      id: 'adk-fin-sap-invoice-matcher',
      name: 'SAP S/4HANA 3-Way Invoice Matcher',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'High',
      category: 'Accounts Payable',
      role: 'Invoice Matcher Agent',
      description: 'Google ADK agent parsing vendor invoice PDFs via Document AI and performing 3-way matching against SAP POs.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Perform 3-way matching between vendor PDF invoices, SAP POs, and Goods Receipts.`,
      tools: ['parse_pdf_invoice_ai', 'execute_3way_sap_match', 'release_ach_payment'],
      pythonCode: `from google.adk import Agent

def execute_3way_sap_match(po_number: str, invoice_id: str) -> dict:
    return {"po": po_number, "invoice": invoice_id, "match_result": "100PCT_MATCH", "status": "APPROVED"}

agent = Agent(name="SAP_Invoice_Matcher", model="gemini-2.5-pro", tools=[execute_3way_sap_match])`,
      capabilities: ['Document AI PDF Extraction', 'SAP 3-Way PO Matching', 'Automated ACH Payment Release'],
      dataSources: ['Google Document AI', 'SAP S/4HANA Finance', 'Citi Direct API']
    },
        {
      id: 'adk-fin-wholesale-settler',
      name: 'Inter-Carrier Wholesale Netting Agent',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Wholesale Settlement',
      role: 'Wholesale Netting Bot',
      description: 'Consolidates international TAP3 roaming files and computes net settlement positions with carrier partners.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Calculate multi-lateral netting balances for carrier roaming partners.`,
      tools: ["execute_mach_clearing_house_action","query_mach_clearing_house","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_mach_clearing_house_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Mach Clearing House", "target_id": target_id}

agent = Agent(name="Inter_Carrier_Wholesale_Netting_Agent", model="gemini-2.5-pro", tools=[execute_mach_clearing_house_action])`,
      capabilities: ["TAP3 File Consolidation","Wholesale Netting Position Calculation","SWIFT Transfer Dispatch"],
      dataSources: ["Mach Clearing House","SAP S/4HANA"]
    },
    {
      id: 'adk-fin-capex-approver',
      name: 'CapEx Equipment PO Governance Agent',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'High',
      category: 'CapEx Procurement',
      role: 'CapEx Governance Specialist',
      description: 'Google ADK agent auditing 5G hardware purchase requisitions against regional CapEx budgets and vendor SLA ratings.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit network equipment purchase requisitions against regional CapEx budgets and vendor SLAs.`,
      tools: ['check_capex_budget_pool', 'score_vendor_performance', 'generate_cfo_approval_pack'],
      pythonCode: `from google.adk import Agent

def check_capex_budget_pool(requisition_amount_usd: float) -> dict:
    return {"requested": requisition_amount_usd, "budget_available": True, "status": "APPROVED"}

agent = Agent(name="CapEx_Approver", model="gemini-2.5-pro", tools=[check_capex_budget_pool])`,
      capabilities: ['CapEx Budget Governance', 'Vendor SLA Rating', 'EDI 850 PO Generation'],
      dataSources: ['SAP Ariba', 'SAP S/4HANA Finance']
    },
    {
      id: 'adk-fin-credit-risk-analyst',
      name: 'Enterprise Bad Debt Risk Analyst',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Credit Risk',
      role: 'Credit Risk Analyst Agent',
      description: 'Google ADK agent querying Dun & Bradstreet APIs to predict default risk on 60-day overdue enterprise accounts.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Predict default probability on overdue accounts and trigger legal demand letter escalations.`,
      tools: ['query_dnb_credit_rating', 'predict_default_probability', 'issue_dunning_escalation'],
      pythonCode: `from google.adk import Agent

def predict_default_probability(account_id: str) -> dict:
    return {"account": account_id, "default_prob": 0.88, "recommendation": "LEGAL_DEMAND_LETTER"}

agent = Agent(name="Credit_Risk_Analyst", model="gemini-2.5-pro", tools=[predict_default_probability])`,
      capabilities: ['Dun & Bradstreet API Query', 'Vertex AI Default Scoring', 'Automated Dunning Escalation'],
      dataSources: ['HighRadius Collections', 'Dun & Bradstreet', 'Amdocs Billing']
    },
        {
      id: 'adk-fin-fx-treasury-agent',
      name: 'Treasury FX Risk Exposure Hedger',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Low',
      category: 'Treasury & FX',
      role: 'Treasury Hedger Bot',
      description: 'Aggregates multi-currency cash positions and recommends FX forward contracts on Bloomberg to protect group EBITDA.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Calculate FX risk exposure and formulate currency hedging recommendations.`,
      tools: ["execute_sap_trm_action","query_sap_trm","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_sap_trm_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "SAP TRM", "target_id": target_id}

agent = Agent(name="Treasury_FX_Risk_Exposure_Hedger", model="gemini-2.5-pro", tools=[execute_sap_trm_action])`,
      capabilities: ["Multi-Currency Aggregation","FX Stress Testing","Bloomberg Trade Recommendation"],
      dataSources: ["SAP TRM","Bloomberg Terminal API"]
    },
    {
      id: 'adk-fin-asset-accountant',
      name: 'IFRS-16 Spectrum Amortization Accountant',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Asset Accounting',
      role: 'Asset Accountant Agent',
      description: 'Google ADK agent calculating 20-year C-band spectrum license straight-line amortization and posting SAP general ledger entries.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Calculate monthly straight-line amortization for spectrum assets under IFRS-16 guidelines.`,
      tools: ['calculate_asset_amortization', 'audit_ifrs16_compliance', 'post_gl_journal_entry'],
      pythonCode: `from google.adk import Agent

def post_gl_journal_entry(asset_id: str, monthly_usd: float) -> dict:
    return {"asset": asset_id, "debit_amount_usd": monthly_usd, "status": "GL_POSTED"}

agent = Agent(name="Asset_Accountant", model="gemini-2.5-pro", tools=[post_gl_journal_entry])`,
      capabilities: ['IFRS-16 Asset Valuation', 'Straight-Line Amortization', 'SAP GL Journal Posting'],
      dataSources: ['SAP Asset Accounting (FI-AA)']
    },
        {
      id: 'adk-fin-opex-controller',
      name: 'OpEx Budget Variance Controller',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Low',
      category: 'Financial Controlling',
      role: 'OpEx Controller Bot',
      description: 'Monitors real-time operational expenses against monthly targets and flags electricity/utility cost spikes.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit mid-month cost center spend and issue budget re-allocation requests.`,
      tools: ["execute_sap_controlling__co_action","query_sap_controlling__co","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_sap_controlling__co_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "SAP Controlling (CO)", "target_id": target_id}

agent = Agent(name="OpEx_Budget_Variance_Controller", model="gemini-2.5-pro", tools=[execute_sap_controlling__co_action])`,
      capabilities: ["OpEx Velocity Monitoring","Root Cause Spend Analysis","Budget Re-allocation Dispatch"],
      dataSources: ["SAP Controlling (CO)","PowerBI"]
    },
    {
      id: 'adk-fin-tax-compliance-agent',
      name: 'Multi-State Telecom Tax Compliance Agent',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'High',
      category: 'Tax Governance',
      role: 'Tax Compliance Specialist',
      description: 'Google ADK agent calculating E911 surcharges, USF fees, and sales tax across 50 state tax jurisdictions.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Calculate multi-state telecom tax liabilities and disburse automated electronic tax filings.`,
      tools: ['calculate_telecom_taxes', 'compile_state_tax_returns', 'disburse_tax_remittance'],
      pythonCode: `from google.adk import Agent

def disburse_tax_remittance(jurisdictions: int, total_usd: float) -> dict:
    return {"jurisdictions_count": jurisdictions, "amount_usd": total_usd, "status": "REMITTED"}

agent = Agent(name="Tax_Compliance_Agent", model="gemini-2.5-pro", tools=[disburse_tax_remittance])`,
      capabilities: ['Multi-State Tax Calculation', 'USF / E911 Surcharge Filing', 'State Portal Remittance'],
      dataSources: ['Avalara AvaTax for Telecom', 'SAP S/4HANA']
    },
    {
      id: 'adk-fin-lease-accountant',
      name: 'Cell Tower Lease Valuation Specialist',
      directorateId: 'finance',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Lease Accounting',
      role: 'Lease Valuation Agent',
      description: 'Google ADK agent calculating Right-of-Use asset values and lease liability schedules for 15,000 tower ground locations.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Calculate Right-of-Use asset values and lease liability schedules under IFRS-16.`,
      tools: ['calculate_rou_asset_pv', 'generate_lease_liability_schedule', 'post_lease_journal'],
      pythonCode: `from google.adk import Agent

def calculate_rou_asset_pv(monthly_rent: float, term_years: int) -> dict:
    return {"pv_rou_asset_usd": 245000.0, "discount_rate_pct": 5.5, "status": "SCHEDULE_CALCULATED"}

agent = Agent(name="Lease_Accountant", model="gemini-2.5-pro", tools=[calculate_rou_asset_pv])`,
      capabilities: ['IFRS-16 ROU Asset Calculation', 'Lease Liability Present Value', 'SAP RE-FX Integration'],
      dataSources: ['Siterra Tower Management', 'SAP Real Estate (RE-FX)']
    }
,
    {
      id: 'nocode-finance-revassurance-analyst',
      name: 'Revenue Leakage & CDR Dispute Analyst',
      directorateId: 'finance',
      type: 'no-code',
      complexity: 'High',
      category: 'Revenue Assurance',
      role: 'RevAssurance Analyst',
      description: "Gemini Enterprise prompt spec agent querying unbilled CDR volume in BigQuery and comparing with OneDrive dispute files.",
      promptTemplate: "You are the Revenue Leakage & CDR Dispute Analyst. Analyze unbilled unrated call records in BigQuery, match against carrier dispute files in OneDrive, and report unrecovered revenue risk.",
      geminiPromptSpec: {
        systemInstruction: "Detect unbilled network usage in BigQuery and cross-reference with wholesale dispute spreadsheets in Microsoft OneDrive to quantify revenue leakage.",
        capabilities: ["BigQuery Unbilled CDR Analysis","Dispute File Reconciliation","Revenue Leakage Quantification"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","bigquery.mcp.list_datasets","drive.mcp.read_document"],
      capabilities: ["BigQuery Unbilled CDR Analysis","Dispute File Reconciliation","Revenue Leakage Quantification"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Billing & Revenue Management / L3: Revenue Leakage Detection",
      odaMapping: "ODA Component: Core Commerce (Revenue Assurance)"
    },
    {
      id: 'nocode-finance-budget-notifier',
      name: 'CAPEX Budget Variance Alerting Bot',
      directorateId: 'finance',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Financial Planning',
      role: 'CAPEX Variance Monitor',
      description: "No-Code agent querying network build expenditure in BigQuery and posting budget alert cards in Teams.",
      promptTemplate: "You are the CAPEX Budget Variance Alerting Bot. Query quarterly 5G rollout expenditure in BigQuery, compare against baseline budgets, and alert finance leads in Microsoft Teams when variance exceeds 5%.",
      geminiPromptSpec: {
        systemInstruction: "Monitor capital expenditure records in BigQuery and send adaptive card alerts to Microsoft Teams finance management channels upon budget overrun.",
        capabilities: ["CAPEX Expense Querying","Variance Threshold Calculation","Teams Financial Alerting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["CAPEX Expense Querying","Variance Threshold Calculation","Teams Financial Alerting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Financial Management / L3: Capital Expenditure Tracking",
      odaMapping: "ODA Component: Financial Management"
    },
    {
      id: 'nocode-finance-vendor-invoice-reviewer',
      name: 'Telecom Vendor Invoice Reconciliation Bot',
      directorateId: 'finance',
      type: 'no-code',
      complexity: 'Low',
      category: 'Accounts Payable',
      role: 'Invoice Audit Bot',
      description: "No-Code agent parsing network vendor invoices in OneDrive and verifying approval statuses in Teams.",
      promptTemplate: "You are the Telecom Vendor Invoice Reconciliation Bot. Read incoming vendor invoices in Microsoft OneDrive, check line-item totals against purchase orders, and request manager signoff in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Parse equipment vendor PDF invoices in Microsoft OneDrive and initiate approval workflows in Microsoft Teams.",
        capabilities: ["Invoice Document Parsing","PO Matching","Teams Approval Request"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["Invoice Document Parsing","PO Matching","Teams Approval Request"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Supplier/Partner Settlement / L3: Invoice Verification",
      odaMapping: "ODA Component: Partner Management"
    }
  ]
};
