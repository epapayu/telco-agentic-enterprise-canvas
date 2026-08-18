import fs from 'fs';
import path from 'path';

interface StepDef {
  stepNumber: number;
  name: string;
  trigger: string;
  actor: string;
  description: string;
  systemInvolved: string;
  tmfApi: string;
  action: string;
  agentInvolved?: string;
}

interface NewJourneyDef {
  num: number;
  subOrgIdx: number;
  title: string;
  code: string;
  description: string;
  objective: string;
  etomL2: string;
  etomL3: string;
  etomDomain: string;
  odaComponent: string;
  keyTaskAlignment: string;
  steps: StepDef[];
  primaryAgents: string[];
  businessImpact: {
    mttrReductionPercent: number;
    opexSavingsUSD: number;
    churnReductionPercent: number;
    csatUpliftPoints: number;
    mttrReduction: string;
    opexSavings: string;
    churnReduction: string;
    csatUplift: string;
  };
  samplePayload: {
    sourceSystem: string;
    format: string;
    content: any;
  };
}

interface NewAgentDef {
  id: string;
  name: string;
  directorateId: string;
  type: 'high-code' | 'no-code';
  complexity: 'Low' | 'Medium' | 'High';
  category: string;
  role: string;
  description: string;
  adkFramework?: string;
  systemPrompt?: string;
  tools?: string[];
  pythonCode?: string;
  adkCodeTemplate?: {
    filename: string;
    language: string;
    framework: string;
    code: string;
  };
  promptTemplate?: string;
  geminiPromptSpec?: {
    systemInstruction: string;
    capabilities: string[];
    dataSourceBindings: string[];
  };
  mcpTools?: string[];
  etomMapping?: string;
  odaMapping?: string;
  capabilities: string[];
  dataSources: string[];
}

const directoratesData: Record<string, {
  file: string;
  varName: string;
  codePrefix: string;
  subOrgs: string[];
  newJourneys: NewJourneyDef[];
  newAgents: NewAgentDef[];
}> = {};

function buildDirectorateExpansions() {
  const dirConfigs: {
    id: string;
    file: string;
    varName: string;
    codePrefix: string;
    subOrgs: string[];
    journeyTopics: { title: string; desc: string; obj: string; l2: string; l3: string; domain: string; oda: string; task: string; sys: string }[];
    agentSpecs: { id: string; name: string; type: 'high-code' | 'no-code'; role: string; desc: string }[];
  }[] = [
    {
      id: 'cx',
      file: 'cx.ts',
      varName: 'cxDirectorate',
      codePrefix: 'CX',
      subOrgs: [
        'Omni-Channel Customer Care',
        'Digital Self-Service & Mobile App',
        'Customer Experience Analytics & Advocacy'
      ],
      journeyTopics: [
        {
          title: 'Smart IVR Intent Recognition & Predictive Routing Journey',
          desc: 'Applies real-time NLP and caller profile analysis to route inbound calls directly to specialized agents.',
          obj: 'Eliminate IVR menu frustration and reduce misrouted calls by 80%.',
          l2: 'Customer Relationship Management', l3: 'Contact Routing & Interaction', domain: 'Fulfillment', oda: 'ODA Engagement (IVR)', task: 'Omnichannel Service Request Orchestration & Escalation', sys: 'Genesys Cloud / Avaya Experience Platform'
        },
        {
          title: 'Retail Store Appointment & Digital Check-In Journey',
          desc: 'Coordinates QR-code check-ins, queue management, and staff tablet prep for store visits.',
          obj: 'Minimize in-store wait times and personalize face-to-face subscriber interactions.',
          l2: 'Retail Store Management', l3: 'Queue & Appointment Handling', domain: 'Fulfillment', oda: 'ODA Engagement (Retail POS)', task: 'Omnichannel Service Request Orchestration & Escalation', sys: 'Salesforce Retail Cloud'
        },
        {
          title: 'Autonomous Broadband Installation Self-Activation Journey',
          desc: 'Guides self-install customers through ONT fiber pairing, Wi-Fi SSID setup, and signal testing via mobile app.',
          obj: 'Achieve 90%+ self-installation success without truck rolls.',
          l2: 'Service Fulfilling', l3: 'Self-Installation Guidance', domain: 'Fulfillment', oda: 'ODA Core Commerce (Order Management)', task: 'Proactive SLA Breach Notification & Compensation', sys: 'Nokia Altiplano / Amdocs BSS'
        },
        {
          title: 'Real-Time Customer Sentiment & Escalation Prevention Journey',
          desc: 'Monitors active call transcripts and chat logs for frustration markers, triggering supervisor assistance.',
          obj: 'Detect dissatisfaction mid-interaction and prevent customer churn.',
          l2: 'Customer Quality of Service', l3: 'Sentiment Analysis & Coaching', domain: 'Assurance', oda: 'ODA Intelligence (Customer Analytics)', task: 'Real-time Customer Sentiment Analysis & QA Coaching', sys: 'Google Cloud Contact Center AI (CCAI)'
        },
        {
          title: 'Cross-Sell & Contract Renewal Concierge Journey',
          desc: 'Predicts contract expiration dates and dynamically offers tailored 5G & fiber upgrade proposals.',
          obj: 'Boost ARPU and secure multi-year contract renewals prior to expiration.',
          l2: 'Customer Retention & Loyalty', l3: 'Contract Renewal Automation', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Maximize Customer Lifetime Value (CLTV) & End-to-End Satisfaction', sys: 'BigQuery Customer Data Platform'
        },
        {
          title: 'Device Repair & Replacement Status Telemetry Journey',
          desc: 'Provides automated SMS updates, courier tracking, and loaner device activation during hardware repair.',
          obj: 'Maintain transparent communication during device servicing.',
          l2: 'Problem Handling', l3: 'Device Repair Lifecycle Management', domain: 'Assurance', oda: 'ODA Engagement', task: 'Omnichannel Service Request Orchestration & Escalation', sys: 'Asurion Platform / ServiceNow'
        },
        {
          title: 'Family Plan Billing Split & Sub-Account Management Journey',
          desc: 'Enables sub-account creators to split data caps, set parental controls, and customize individual bill shares.',
          obj: 'Empower primary account holders with granular control over shared family plans.',
          l2: 'Account Management', l3: 'Sub-Account & Family Controls', domain: 'Fulfillment', oda: 'ODA Engagement (Self-Care)', task: 'Maximize Customer Lifetime Value (CLTV) & End-to-End Satisfaction', sys: 'Amdocs Billing & Revenue Management'
        },
        {
          title: 'International Roaming Day-Pass Self-Service Activation Journey',
          desc: 'Detects foreign network latching and instantly sends one-click activation prompts for daily roaming passes.',
          obj: 'Prevent bill shock and monetize international travel seamlessly.',
          l2: 'Product Ordering Handling', l3: 'Roaming Activation Management', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Achieve 85%+ Autonomous Resolution on Digital Channels', sys: 'Syniverse Roaming Gateway'
        },
        {
          title: 'VIP Priority Service SLA Assurance & Concierge Journey',
          desc: 'Flags high-value enterprise executives for expedited 24/7 dedicated support and priority NOC monitoring.',
          obj: 'Guarantee 99.99% service SLA for VIP subscribers.',
          l2: 'Customer QoS & SLA Management', l3: 'VIP Concierge Handling', domain: 'Assurance', oda: 'ODA Engagement', task: 'Prevent Subscriber Churn through Proactive Intervention', sys: 'Salesforce Service Cloud'
        },
        {
          title: 'Autonomous Bill Inquiry & Usage Anomaly Explanation Journey',
          desc: 'Uses generative AI to break down monthly bill variances, explaining roaming charges or one-time fees.',
          obj: 'Resolve billing queries automatically and decrease contact center call volume.',
          l2: 'Customer Relationship Management', l3: 'Bill Inquiry Resolution', domain: 'Fulfillment', oda: 'ODA Engagement (Bot Platform)', task: 'Achieve 85%+ Autonomous Resolution on Digital Channels', sys: 'Amdocs Billing / Vertex AI'
        }
      ],
      agentSpecs: [
        { id: 'adk-cx-routing-optimizer', name: 'Smart IVR Routing Optimizer', type: 'high-code', role: 'IVR Optimization Specialist', desc: 'Google ADK agent that analyzes caller profiles and routes calls to optimal care queues.' },
        { id: 'nocode-cx-billing-explainer', name: 'Autonomous Bill Inquiry Explainer', type: 'no-code', role: 'Bill Inquiry Specialist', desc: 'Gemini Enterprise prompt spec agent breaking down monthly billing variances for subscribers.' }
      ]
    },
    {
      id: 'network',
      file: 'network.ts',
      varName: 'networkDirectorate',
      codePrefix: 'NET',
      subOrgs: [
        'Network Solution Planning & Architecture (5G Core, Open RAN & IP Transport)',
        'Customer Network Experience (QoE/QoS Optimization)',
        'Autonomous Network Operations & AIOps'
      ],
      journeyTopics: [
        {
          title: '5G Open RAN RIC xApp Dynamic Beamforming Tuning Journey',
          desc: 'Deploys real-time RIC xApps to adjust massive MIMO beamforming parameters based on crowd density.',
          obj: 'Maximize throughput and eliminate cell-edge interference during peak events.',
          l2: 'Resource Performance Management', l3: 'RAN Optimization & xApp Control', domain: 'Assurance', oda: 'ODA Production (RAN Controller)', task: 'Drive End-to-End 5G RAN, IP Transport & Core Network Capacity Planning', sys: 'Nokia Near-RT RIC / VMware RIC'
        },
        {
          title: 'Satellite Backhaul Latency Optimization & Handover Journey',
          desc: 'Orchestrates seamless handover between LEO satellite backhaul and terrestrial fiber for remote towers.',
          obj: 'Guarantee continuous connectivity for rural cell sites during fiber maintenance.',
          l2: 'Resource Provisioning', l3: 'Satellite & Terrestrial Hybrid Routing', domain: 'Fulfillment', oda: 'ODA Production (Transport)', task: 'Guarantee Superior Customer Network Experience & Low-Latency QoE Benchmark', sys: 'Starlink Enterprise / Hughes Gateway'
        },
        {
          title: 'Optical DWDM Wavelength Rerouting & Fiber Protection Journey',
          desc: 'Automatically shifts DWDM optical channels to redundant wavelengths upon physical fiber degradation.',
          obj: 'Prevent core transport outages via proactive optical layer rerouting.',
          l2: 'Resource Trouble Management', l3: 'Optical Layer Self-Healing', domain: 'Assurance', oda: 'ODA Production (Optical Core)', task: 'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)', sys: 'Ciena MCP / Huawei NCE'
        },
        {
          title: 'Zero-Touch Small Cell Densification & Commissioning Journey',
          desc: 'Automates gNodeB small cell discovery, IPsec tunnel establishment, and baseline RF configuration.',
          obj: 'Accelerate urban 5G mmWave densification deployments.',
          l2: 'Resource Provisioning', l3: 'Auto-Commissioning & Plug-and-Play', domain: 'Fulfillment', oda: 'ODA Production (RAN)', task: '5G Cell Site Capacity Planning & Radio Spectrum Topology Dimensioning', sys: 'Ericsson ENM / Airspan Netspan'
        },
        {
          title: 'Dynamic IP MPLS Core Traffic Engineering & Rebalancing Journey',
          desc: 'Uses Segment Routing over IPv6 (SRv6) to dynamically re-route IP core traffic around congested links.',
          obj: 'Maintain sub-10ms core network latency during unexpected traffic spikes.',
          l2: 'Resource Performance Management', l3: 'SRv6 Traffic Engineering', domain: 'Assurance', oda: 'ODA Production (IP Core)', task: 'Guarantee Superior Customer Network Experience & Low-Latency QoE Benchmark', sys: 'Cisco NSO / Juniper NorthStar'
        },
        {
          title: 'Private 5G Campus Network Slicing & QoS Guarantee Journey',
          desc: 'Instantiates dedicated URLLC network slices for smart factory robotics with guaranteed latency SLAs.',
          obj: 'Provide isolated, ultra-reliable wireless connectivity for enterprise automation.',
          l2: 'Resource Provisioning', l3: 'Network Slice Lifecycle Management', domain: 'Fulfillment', oda: 'ODA Production (Core Slicing)', task: 'Drive End-to-End 5G RAN, IP Transport & Core Network Capacity Planning', sys: 'Ericsson 5G Core / Amdocs Service Orchestrator'
        },
        {
          title: 'Energy-Saving Radio Sleep Mode Scheduling Journey',
          desc: 'Analyses historic cell traffic patterns to put unused MIMO transceivers into deep sleep mode at night.',
          obj: 'Reduce cell site electricity consumption by 25%.',
          l2: 'Resource Performance Management', l3: 'Green Telco Energy Optimization', domain: 'Strategy & Commit', oda: 'ODA Production (Energy Management)', task: 'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)', sys: 'Nokia EdenNet SON'
        },
        {
          title: 'Cell Tower Battery Backup & Disaster Power Failover Journey',
          desc: 'Monitors grid power stability and automatically triggers lithium-ion battery backup during storms.',
          obj: 'Prevent tower downtime during municipal power grid failures.',
          l2: 'Resource Trouble Management', l3: 'Power & Infrastructure Resilience', domain: 'Assurance', oda: 'ODA Production (Infrastructure)', task: '5G Cell Site Self-Healing & Antenna Tilt Optimization', sys: 'Vertiv NetSure / Schneider EcoStruxure'
        },
        {
          title: 'Autonomous Microwave Line-of-Sight Alignment Audit Journey',
          desc: 'Uses IoT accelerometer telemetry on microwave dishes to detect sway and auto-correct motorized alignment.',
          obj: 'Eliminate microwave backhaul fade during high-wind weather events.',
          l2: 'Resource Performance Management', l3: 'Microwave Link Maintenance', domain: 'Assurance', oda: 'ODA Production (Microwave)', task: '5G Cell Site Self-Healing & Antenna Tilt Optimization', sys: 'SIAE Microelettronica NMS'
        },
        {
          title: 'Network Function Virtualization (CNF) Auto-Scaling Journey',
          desc: 'Monitors UPF packet throughput and auto-spawns cloud-native 5G User Plane Functions on Kubernetes.',
          obj: 'Handle high-bandwidth video streaming events without core packet drops.',
          l2: 'Resource Performance Management', l3: 'CNF Elastic Scaling', domain: 'Assurance', oda: 'ODA Production (Cloud-Native Core)', task: 'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)', sys: 'Google Cloud Anthos Telecom / Red Hat OpenShift'
        }
      ],
      agentSpecs: [
        { id: 'adk-net-ric-tuner', name: 'Open RAN RIC xApp Tuner', type: 'high-code', role: 'xApp RAN Specialist', desc: 'Google ADK agent that adjusts beamforming parameters via Near-RT RIC.' },
        { id: 'nocode-net-energy-scheduler', name: 'Radio Power Energy Scheduler', type: 'no-code', role: 'Energy Efficiency Specialist', desc: 'Gemini Enterprise prompt spec agent regulating tower sleep modes.' }
      ]
    },
    {
      id: 'bss_oss',
      file: 'bss_oss.ts',
      varName: 'bssOssDirectorate',
      codePrefix: 'BSSOSS',
      subOrgs: [
        'Billing, Charging & Revenue Management',
        'Service Fulfillment & Order Management',
        'Telecom Asset Inventory & Resource Catalog'
      ],
      journeyTopics: [
        {
          title: 'Convergent Charging System (CCS) Real-Time Rating Journey',
          desc: 'Executes sub-millisecond balance checks and rate rating for 5G voice, data, and VAS sessions.',
          obj: 'Ensure zero revenue leakage during high-frequency micro-transactions.',
          l2: 'Billing & Revenue Management', l3: 'Real-Time Charging & Rating', domain: 'Fulfillment', oda: 'ODA Core Commerce (CCS)', task: 'Billing, Charging & Revenue Management Optimization', sys: 'Amdocs Convergent Charging System'
        },
        {
          title: 'TMF622 Product Order Catalog Sync & Mapping Journey',
          desc: 'Transforms incoming Open API TMF622 order requests into internal OSS orchestration commands.',
          obj: 'Standardize catalog-driven order decomposition across legacy and cloud OSS.',
          l2: 'Service Fulfilling', l3: 'Catalog-Driven Order Decomposition', domain: 'Fulfillment', oda: 'ODA Core Commerce (Order Management)', task: 'Service Fulfillment & Order Management', sys: 'ServiceNow Telecom Service Management'
        },
        {
          title: 'Real-Time Bill Calculation & Usage Aggregation Journey',
          desc: 'Aggregates multi-play subscription data, roaming charges, and equipment financing into single invoices.',
          obj: 'Deliver 100% accurate, error-free monthly billing statements.',
          l2: 'Billing & Revenue Management', l3: 'Invoice Calculation & Aggregation', domain: 'Fulfillment', oda: 'ODA Core Commerce (Billing)', task: 'Billing, Charging & Revenue Management Optimization', sys: 'Netcracker Billing & Revenue Management'
        },
        {
          title: 'eSIM SM-DP+ Server Activation & Profile Lifecycle Journey',
          desc: 'Integrates GSMA SM-DP+ servers to provision, download, and delete eSIM profiles on smartphones and IoT.',
          obj: 'Provide instant, digital-first SIM provisioning for connected devices.',
          l2: 'Service Fulfilling', l3: 'eSIM Lifecycle Management', domain: 'Fulfillment', oda: 'ODA Production (eSIM Management)', task: 'Telecom Asset Inventory & Resource Catalog', sys: 'Thales DIS SM-DP+ / G+D AirOn'
        },
        {
          title: 'Multi-Tenant Partner Revenue Sharing & Settlement Journey',
          desc: 'Calculates revenue splits for OTT bundle partners, app developers, and MVNO host networks.',
          obj: 'Automate monthly financial settlement for ecosystem partners.',
          l2: 'Billing & Revenue Management', l3: 'Partner Settlement & Revenue Sharing', domain: 'Fulfillment', oda: 'ODA Core Commerce (Partner Billing)', task: 'Billing, Charging & Revenue Management Optimization', sys: 'CSG Systems Revenue Management'
        },
        {
          title: 'Automated Billing Disputes & Dispute Ledger Settlement Journey',
          desc: 'Ingests subscriber billing dispute tickets, evaluates usage logs, and issues credit ledger entries.',
          obj: 'Resolve 80%+ of routine billing disputes autonomously.',
          l2: 'Billing & Revenue Management', l3: 'Dispute Resolution & Adjustment', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Billing, Charging & Revenue Management Optimization', sys: 'Amdocs CRM / SAP Financials'
        },
        {
          title: 'Pre-Paid to Post-Paid Migration & Credit Check Journey',
          desc: 'Evaluates subscriber payment history and credit scores to offer seamless pre-to-post transitions.',
          obj: 'Increase customer LTV by upgrading pre-paid users to high-tier post-paid plans.',
          l2: 'Customer Relationship Management', l3: 'Account Type Migration', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Service Fulfillment & Order Management', sys: 'Experian Credit Gateway / Amdocs BSS'
        },
        {
          title: 'Dynamic Discount & Loyalty Point Redemption Journey',
          desc: 'Validates loyalty points balance and applies promotional discounts directly to monthly bills.',
          obj: 'Drive subscriber engagement through zero-friction reward redemptions.',
          l2: 'Billing & Revenue Management', l3: 'Loyalty & Discount Management', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Billing, Charging & Revenue Management Optimization', sys: 'Salesforce Loyalty Management'
        },
        {
          title: 'Service Inventory (TMF638) Topology Reconciliation Journey',
          desc: 'Reconciles active physical network inventory against logical service instances in BSS.',
          obj: 'Eliminate stranded network inventory and ghost billing accounts.',
          l2: 'Telecom Asset Inventory', l3: 'TMF638 Inventory Reconciliation', domain: 'Assurance', oda: 'ODA Production (Service Inventory)', task: 'Telecom Asset Inventory & Resource Catalog', sys: 'Amdocs Master Inventory / Netcracker Inventory'
        },
        {
          title: 'Autonomous Dunning & Credit Hold Remediation Journey',
          desc: 'Triggers SMS payment reminders, sets soft credit holds, and restores service upon payment confirmation.',
          obj: 'Reduce bad debt write-offs while providing friendly payment options.',
          l2: 'Billing & Revenue Management', l3: 'Dunning & Collection Management', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Billing, Charging & Revenue Management Optimization', sys: 'CSG Ascendon Dunning Engine'
        }
      ],
      agentSpecs: [
        { id: 'adk-bssoss-rating-engine', name: 'Real-Time CCS Rating Engine', type: 'high-code', role: 'Charging System Specialist', desc: 'Google ADK agent executing sub-millisecond rating checks.' },
        { id: 'nocode-bssoss-dunning-bot', name: 'Autonomous Dunning & Reminders Bot', type: 'no-code', role: 'Credit & Dunning Specialist', desc: 'Gemini Enterprise prompt spec agent handling payment recovery notifications.' }
      ]
    },
    {
      id: 'b2b',
      file: 'b2b.ts',
      varName: 'b2bDirectorate',
      codePrefix: 'B2B',
      subOrgs: [
        'Enterprise SD-WAN & Managed Services',
        'Industrial IoT & M2M Solutions',
        'Private 5G & Edge Computing (MEC)'
      ],
      journeyTopics: [
        {
          title: 'Enterprise SD-WAN Multi-Cloud Gateways Provisioning Journey',
          desc: 'Deploys virtual SD-WAN edge routers and configures IPSec tunnels to AWS, Azure, and GCP.',
          obj: 'Provision enterprise multi-cloud connectivity in under 15 minutes.',
          l2: 'Service Fulfilling', l3: 'SD-WAN Gateway Deployment', domain: 'Fulfillment', oda: 'ODA Production (SD-WAN)', task: 'Enterprise SD-WAN & Managed Services Optimization', sys: 'Cisco Viptela / Fortinet Manager'
        },
        {
          title: 'Industrial IoT Fleet Connectivity & SIM Lifecycle Journey',
          desc: 'Provisions 10,000+ M2M eSIMs for connected logistics trucks with automated geo-fencing rules.',
          obj: 'Provide global IoT connectivity with automated data roaming controls.',
          l2: 'Service Fulfilling', l3: 'M2M SIM Management', domain: 'Fulfillment', oda: 'ODA Core Commerce (IoT Portal)', task: 'Industrial IoT & M2M Solutions Orchestration', sys: 'Cisco Jasper / Vodafone IoT Platform'
        },
        {
          title: 'Dedicated Dark Fiber Lease Circuit Activation Journey',
          desc: 'Validates optical OTDR fiber continuity and provisions dedicated 100Gbps point-to-point links.',
          obj: 'Deliver high-capacity dedicated bandwidth for financial data centers.',
          l2: 'Resource Provisioning', l3: 'Dark Fiber Provisioning', domain: 'Fulfillment', oda: 'ODA Production (Transport)', task: 'Enterprise SD-WAN & Managed Services Optimization', sys: 'Ciena BluePlanet / Nokia NCE'
        },
        {
          title: 'Managed Secure Access Service Edge (SASE) Rollout Journey',
          desc: 'Integrates cloud firewall, zero-trust network access (ZTNA), and CASB for corporate remote workers.',
          obj: 'Enforce enterprise security policies across distributed workforces.',
          l2: 'Service Fulfilling', l3: 'SASE Security Provisioning', domain: 'Fulfillment', oda: 'ODA Production (Security Edge)', task: 'Enterprise SD-WAN & Managed Services Optimization', sys: 'Zscaler Internet Access / Palo Alto Prisma'
        },
        {
          title: 'B2B SLA Availability Violation Credit Auto-Calculation Journey',
          desc: 'Monitors MPLS circuit uptime metrics and calculates contractual SLA credit payouts automatically.',
          obj: 'Maintain transparent B2B SLA compliance and automated billing adjustments.',
          l2: 'Customer QoS & SLA Management', l3: 'B2B SLA Credit Calculation', domain: 'Assurance', oda: 'ODA Core Commerce', task: 'Enterprise SD-WAN & Managed Services Optimization', sys: 'ServiceNow Telecommunications Service Management'
        },
        {
          title: 'Corporate Fleet APN Provisioning & Data Cap Tuning Journey',
          desc: 'Configures custom APN routing and dynamic QoS policies for enterprise mobile fleets.',
          obj: 'Secure enterprise mobile traffic with dedicated private APN tunnels.',
          l2: 'Service Fulfilling', l3: 'Private APN Configuration', domain: 'Fulfillment', oda: 'ODA Production (Packet Core)', task: 'Industrial IoT & M2M Solutions Orchestration', sys: 'Ericsson Packet Core Controller'
        },
        {
          title: 'Enterprise SIP Trunking Capacity Upgrade Journey',
          desc: 'Dynamically scales concurrent voice channel capacity on enterprise SBCs during peak call volume.',
          obj: 'Prevent busy signals for corporate call centers during promotional events.',
          l2: 'Resource Performance Management', l3: 'SIP Trunking Scaling', domain: 'Fulfillment', oda: 'ODA Production (Voice Edge)', task: 'Enterprise SD-WAN & Managed Services Optimization', sys: 'Ribbon SBC / Audiocodes Session Director'
        },
        {
          title: 'Smart City Edge Computing (MEC) Node Deployment Journey',
          desc: 'Instantiates containerized traffic management AI workloads on local 5G MEC edge nodes.',
          obj: 'Enable sub-5ms processing for smart city camera streams.',
          l2: 'Service Fulfilling', l3: 'MEC Workload Orchestration', domain: 'Fulfillment', oda: 'ODA Production (Edge Cloud)', task: 'Private 5G & Edge Computing (MEC)', sys: 'Google Cloud Distributed Cloud Edge / AWS Wavelength'
        },
        {
          title: 'Private LTE/5G Spectrum Allocation & RF Audit Journey',
          desc: 'Audits CBRS/n77 spectrum utilization inside enterprise manufacturing plants to avoid interference.',
          obj: 'Guarantee 99.999% wireless reliability for automated guided vehicles (AGVs).',
          l2: 'Resource Performance Management', l3: 'Private Spectrum Audit', domain: 'Assurance', oda: 'ODA Production (Private RAN)', task: 'Private 5G & Edge Computing (MEC)', sys: 'Celona Orchestrator / Nokia DAC'
        },
        {
          title: 'Enterprise Bulk SIM Activation & eUICC Profile Push Journey',
          desc: 'Executes bulk over-the-air (OTA) provisioning of corporate phone profiles across 5,000 employees.',
          obj: 'Streamline enterprise smartphone deployments during corporate onboarding.',
          l2: 'Service Fulfilling', l3: 'Bulk eUICC Provisioning', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Industrial IoT & M2M Solutions Orchestration', sys: 'IDEMIA Smart Connect / G+D AirOn'
        }
      ],
      agentSpecs: [
        { id: 'adk-b2b-sdwan-orchestrator', name: 'Multi-Cloud SD-WAN Orchestrator', type: 'high-code', role: 'SD-WAN Deployment Specialist', desc: 'Google ADK agent provisioning multi-cloud edge routers.' },
        { id: 'nocode-b2b-sla-auditor', name: 'Enterprise SLA Credit Auditor', type: 'no-code', role: 'B2B SLA Specialist', desc: 'Gemini Enterprise prompt spec agent validating SLA uptime agreements.' }
      ]
    },
    {
      id: 'security',
      file: 'security.ts',
      varName: 'securityDirectorate',
      codePrefix: 'SEC',
      subOrgs: [
        'Cyber Defense & Security Operations Center (SOC)',
        'Zero Trust Identity & Access Management',
        'Telecom Infrastructure & 5G Security'
      ],
      journeyTopics: [
        {
          title: 'Zero Trust IAM Privilege Escalation Remediation Journey',
          desc: 'Detects unauthorized privilege escalation attempts in GCP/AWS and immediately revokes IAM tokens.',
          obj: 'Eliminate insider threat risk and unauthorized cloud access.',
          l2: 'Security Management', l3: 'IAM Risk Mitigation', domain: 'Assurance', oda: 'ODA Security (IAM)', task: 'Zero Trust Identity & Access Management Enforcement', sys: 'Okta Identity Governance / CyberArk'
        },
        {
          title: 'Telecom API Gateway OAuth Token Anomaly Mitigation Journey',
          desc: 'Identifies high-frequency API abuse on TMF Open APIs and automatically rate-limits rogue IPs.',
          obj: 'Protect telecom customer BSS/OSS APIs against scraping and credential stuffing.',
          l2: 'Security Management', l3: 'API Security & Threat Mitigation', domain: 'Assurance', oda: 'ODA Security (API Gateway)', task: 'Cyber Defense & Security Operations Center (SOC)', sys: 'Apigee Sense / Noname Security'
        },
        {
          title: 'Distributed Denial of Service (DDoS) Volumetric Scrubbing Journey',
          desc: 'Reroutes incoming 500Gbps BGP DDoS attacks to cloud scrubbing centers within 30 seconds.',
          obj: 'Shield core IP routing infrastructure from malicious volumetric attacks.',
          l2: 'Security Management', l3: 'DDoS Mitigation & BGP Scrubbing', domain: 'Assurance', oda: 'ODA Production (IP Security)', task: 'Cyber Defense & Security Operations Center (SOC)', sys: 'Arbor Sightline / Cloudflare Magic Transit'
        },
        {
          title: '5G Core Subscriber Privacy (SUPI/SUCI) Encryption Audit Journey',
          desc: 'Audits 5G UDM/AUSF nodes to verify 100% compliance with SUPI-to-SUCI scheme encryption standards.',
          obj: 'Prevent IMSI catching and subscriber tracking on 5G standalone networks.',
          l2: 'Security Management', l3: '5G Privacy & Encryption Compliance', domain: 'Assurance', oda: 'ODA Security (5G Core)', task: 'Telecom Infrastructure & 5G Security Auditing', sys: 'Palo Alto 5G Security / Ericsson UDM'
        },
        {
          title: 'Ransomware Infection Isolation & Edge Quarantining Journey',
          desc: 'Isolates infected enterprise IT workstations from the corporate VLAN upon detecting malware signatures.',
          obj: 'Contain lateral ransomware movement across internal IT networks.',
          l2: 'Security Management', l3: 'Endpoint Threat Isolation', domain: 'Assurance', oda: 'ODA Security (EDR)', task: 'Cyber Defense & Security Operations Center (SOC)', sys: 'CrowdStrike Falcon / Microsoft Defender'
        },
        {
          title: 'SIM Swapping Fraud Correlation & Real-Time Lock Journey',
          desc: 'Correlates SIM swap requests with recent banking app login attempts, prompting extra biometrics.',
          obj: 'Block unauthorized SIM swaps used for financial account takeover.',
          l2: 'Security Management', l3: 'Anti-Fraud & Identity Protection', domain: 'Assurance', oda: 'ODA Security (CAMARA API)', task: 'Cyber Defense & Security Operations Center (SOC)', sys: 'TeleSign Fraud ID / GSMA Open Gateway'
        },
        {
          title: 'Cloud Infrastructure Security Posture Management (CSPM) Journey',
          desc: 'Scans GCP BigQuery buckets and AWS S3 storage for public exposure, auto-enforcing private ACLs.',
          obj: 'Ensure zero unencrypted or publicly exposed cloud data repositories.',
          l2: 'Security Management', l3: 'CSPM Compliance Enforcer', domain: 'Assurance', oda: 'ODA Security (Cloud Guard)', task: 'Zero Trust Identity & Access Management Enforcement', sys: 'Wiz.io / Palo Alto Prisma Cloud'
        },
        {
          title: 'Rogue Base Station (IMSI Catcher) Detection & Location Journey',
          desc: 'Analyzes mobile network measurement reports to detect false cell towers intercepting traffic.',
          obj: 'Protect subscribers against unauthorized eavesdropping near high-security zones.',
          l2: 'Security Management', l3: 'RF Threat Detection', domain: 'Assurance', oda: 'ODA Security (RAN Sentinel)', task: 'Telecom Infrastructure & 5G Security Auditing', sys: 'FirstPoint Mobile Guard / Cellular Forensics'
        },
        {
          title: 'Third-Party Vendor Access Risk Assessment & Revocation Journey',
          desc: 'Audits third-party contractor SSH/VPN sessions, auto-terminating idle or expired vendor credentials.',
          obj: 'Prevent supply chain cyber attacks stemming from contractor accounts.',
          l2: 'Security Management', l3: 'Vendor Access Control', domain: 'Assurance', oda: 'ODA Security (PAM)', task: 'Zero Trust Identity & Access Management Enforcement', sys: 'BeyondTrust PAM / Zscaler Private Access'
        },
        {
          title: 'Automated Container Image Vulnerability Patching Journey',
          desc: 'Scans Kubernetes container images in CI/CD registries for CVE vulnerabilities and triggers auto-rebuilds.',
          obj: 'Eliminate known software vulnerabilities before production deployment.',
          l2: 'Security Management', l3: 'Container Vulnerability Management', domain: 'Fulfillment', oda: 'ODA Security (DevSecOps)', task: 'Telecom Infrastructure & 5G Security Auditing', sys: 'JFrog Xray / Aqua Security'
        }
      ],
      agentSpecs: [
        { id: 'adk-sec-ddos-scrubber', name: 'DDoS Volumetric Scrubber', type: 'high-code', role: 'DDoS Mitigation Specialist', desc: 'Google ADK agent triggering automated BGP scrubbing.' },
        { id: 'nocode-sec-cspm-auditor', name: 'Cloud Security Posture Auditor', type: 'no-code', role: 'CSPM Specialist', desc: 'Gemini Enterprise prompt spec agent scanning cloud bucket permissions.' }
      ]
    },
    {
      id: 'cloud_it',
      file: 'cloud_it.ts',
      varName: 'cloudItDirectorate',
      codePrefix: 'CLOUD',
      subOrgs: [
        'Hybrid Multi-Cloud Architecture & FinOps',
        'IT Operations & Infrastructure Engineering',
        'Application Modernization & DevSecOps'
      ],
      journeyTopics: [
        {
          title: 'Hybrid Multi-Cloud Kubernetes Cluster Provisioning Journey',
          desc: 'Provisions GKE and EKS clusters with standardized CNI, mesh, and logging configurations.',
          obj: 'Standardize container infrastructure across hybrid cloud environments.',
          l2: 'Resource Provisioning', l3: 'Kubernetes Cluster Lifecyle', domain: 'Fulfillment', oda: 'ODA Production (Cloud Platform)', task: 'Hybrid Multi-Cloud Architecture & FinOps', sys: 'Google Cloud Anthos / Terraform Enterprise'
        },
        {
          title: 'Automated FinOps Cloud Instance Rightsizing Journey',
          desc: 'Identifies underutilized cloud VMs and automatically downsizes compute types to reduce waste.',
          obj: 'Cut monthly cloud infrastructure spend by 20%.',
          l2: 'Resource Performance Management', l3: 'FinOps Cost Optimization', domain: 'Strategy & Commit', oda: 'ODA Production (FinOps)', task: 'Hybrid Multi-Cloud Architecture & FinOps', sys: 'Google Cloud Recommender / Anodot'
        },
        {
          title: 'Multi-Region Cloud Database Disaster Recovery Failover Journey',
          desc: 'Executes automated DNS and database master failover between Iowa and Frankfurt cloud regions.',
          obj: 'Achieve RTO < 60 seconds and RPO = 0 for critical billing databases.',
          l2: 'Resource Trouble Management', l3: 'Disaster Recovery Automation', domain: 'Assurance', oda: 'ODA Production (Database Cloud)', task: 'IT Operations & Infrastructure Engineering', sys: 'Google Cloud Spanner / AWS Aurora Global'
        },
        {
          title: 'IT Service Management (ITSM) Incident Severity Escalation Journey',
          desc: 'Categorizes IT tickets, correlates log traces, and escalates P1 incidents to on-call engineers.',
          obj: 'Reduce Mean Time to Acknowledge (MTTA) for IT system failures to under 2 minutes.',
          l2: 'Resource Trouble Management', l3: 'ITSM Incident Escalation', domain: 'Assurance', oda: 'ODA Operations (ITSM)', task: 'IT Operations & Infrastructure Engineering', sys: 'PagerDuty / ServiceNow ITSM'
        },
        {
          title: 'Zero-Downtime Microservices Deployment & Rollback Journey',
          desc: 'Executes canary deployments on Kubernetes with automated health probe checks and instant rollbacks.',
          obj: 'Guarantee 100% uptime during software release deployments.',
          l2: 'Service Fulfilling', l3: 'Canary Deployment & Rollback', domain: 'Fulfillment', oda: 'ODA Production (CI/CD)', task: 'Application Modernization & DevSecOps', sys: 'ArgoCD / Spinnaker'
        },
        {
          title: 'Cloud Storage Encryption Key Rotation & Compliance Journey',
          desc: 'Rotates customer-managed encryption keys (CMEK) across Cloud Storage buckets automatically.',
          obj: 'Maintain PCI-DSS and ISO 27001 cryptographic compliance.',
          l2: 'Resource Provisioning', l3: 'Cryptographic Key Management', domain: 'Assurance', oda: 'ODA Security (KMS)', task: 'Hybrid Multi-Cloud Architecture & FinOps', sys: 'Google Cloud KMS / HashiCorp Vault'
        },
        {
          title: 'Enterprise Active Directory Federation Sync Journey',
          desc: 'Synchronizes employee identity lifecycle events between on-prem Active Directory and Okta/Google Workspace.',
          obj: 'Ensure immediate provisioning and de-provisioning of employee IT accounts.',
          l2: 'Resource Provisioning', l3: 'Directory Services Sync', domain: 'Fulfillment', oda: 'ODA Security (Identity)', task: 'IT Operations & Infrastructure Engineering', sys: 'Microsoft Entra ID / Google Cloud Identity'
        },
        {
          title: 'CI/CD Pipeline Security Scanning & Gate Approval Journey',
          desc: 'Runs static application security testing (SAST) in GitHub Actions before code merges to main.',
          obj: 'Prevent insecure code from entering production branches.',
          l2: 'Service Fulfilling', l3: 'DevSecOps Quality Gate', domain: 'Fulfillment', oda: 'ODA Production (DevSecOps)', task: 'Application Modernization & DevSecOps', sys: 'GitHub Actions / SonarQube'
        },
        {
          title: 'Virtual Desktop Infrastructure (VDI) Auto-Scaling Journey',
          desc: 'Scales virtual desktop instances up during shift starts and down during off-peak hours.',
          obj: 'Optimize VDI licensing and compute costs for call center agents.',
          l2: 'Resource Performance Management', l3: 'VDI Elastic Scaling', domain: 'Fulfillment', oda: 'ODA Production (VDI)', task: 'IT Operations & Infrastructure Engineering', sys: 'Citrix DaaS / Amazon WorkSpaces'
        },
        {
          title: 'Multi-Cloud Network Interconnect (Cloud Interconnect) Tuning Journey',
          desc: 'Monitors BGP session status and bandwidth utilization on dedicated 10Gbps Cloud Interconnect links.',
          obj: 'Prevent network bottlenecks between enterprise data centers and GCP/AWS.',
          l2: 'Resource Performance Management', l3: 'Cloud Interconnect Monitoring', domain: 'Assurance', oda: 'ODA Production (Networking)', task: 'Hybrid Multi-Cloud Architecture & FinOps', sys: 'Equinix Fabric / Google Cloud Interconnect'
        }
      ],
      agentSpecs: [
        { id: 'adk-cloud-finops-optimizer', name: 'FinOps Resource Rightsizer', type: 'high-code', role: 'FinOps Optimization Specialist', desc: 'Google ADK agent downsizing idle cloud compute instances.' },
        { id: 'nocode-cloud-itsm-escalator', name: 'ITSM Incident Severity Escalator', type: 'no-code', role: 'ITSM Escalation Specialist', desc: 'Gemini Enterprise prompt spec agent categorizing incident tickets.' }
      ]
    },
    {
      id: 'product',
      file: 'product.ts',
      varName: 'productDirectorate',
      codePrefix: 'PROD',
      subOrgs: [
        'Product Strategy & 5G Tariff Innovation',
        'Product Catalog Management & TMF Compliance',
        'Partnership Bundling & Ecosystem Commercialization'
      ],
      journeyTopics: [
        {
          title: '5G Fixed Wireless Access (FWA) Tiered Plan Rollout Journey',
          desc: 'Defines 300Mbps and 1Gbps FWA home broadband packages in product catalog with geofenced availability.',
          obj: 'Launch competitive wireless home broadband plans in 48 hours.',
          l2: 'Product Capability Delivery', l3: 'FWA Tariff Definition', domain: 'Fulfillment', oda: 'ODA Core Commerce (Product Catalog)', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Amdocs Product Catalog / Sigma Catalog'
        },
        {
          title: 'OTT Streaming Bundle Partner Integration Journey',
          desc: 'Integrates Netflix/Disney+ subscription entitlements into premium mobile plan offerings.',
          obj: 'Differentiate consumer mobile plans through zero-friction entertainment perks.',
          l2: 'Product Capability Delivery', l3: 'Partner Bundle Lifecycle', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Partnership Bundling & Ecosystem Commercialization', sys: 'Vubiquity / CSG Ascendon'
        },
        {
          title: 'Dynamic Real-Time Tariff Promotion & A/B Testing Journey',
          desc: 'Deploys localized data add-on promotions to targeted subscriber segments, tracking conversion rates.',
          obj: 'Identify highest-converting promotional pricing models dynamically.',
          l2: 'Product Development & Management', l3: 'Tariff A/B Testing', domain: 'Strategy & Commit', oda: 'ODA Intelligence (Marketing Analytics)', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Optimizely / Amdocs Digital Catalog'
        },
        {
          title: 'Product Catalog EOL Sunset & Subscriber Migration Journey',
          desc: 'Identifies legacy 3G/4G tariffs, maps subscribers to modern equivalent 5G plans, and triggers notification.',
          obj: 'Clean up legacy product catalog overhead and transition users to modern tariffs.',
          l2: 'Product Development & Management', l3: 'Catalog Sunset Management', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Product Catalog Management & TMF Compliance', sys: 'Netcracker Product Lifecycle Management'
        },
        {
          title: 'Zero-Rating Data Bundle Configuration & Audit Journey',
          desc: 'Configures zero-rated data charging rules for educational or government apps, verifying PCRF policies.',
          obj: 'Deliver zero-rated access in compliance with public sector mandates.',
          l2: 'Product Capability Delivery', l3: 'Zero-Rating Policy Definition', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Oracle Policy Management / Cisco PCRF'
        },
        {
          title: 'Family Multi-Device Shareable Data Pack Creation Journey',
          desc: 'Configures shared multi-SIM data pools with customizable usage limits per line.',
          obj: 'Increase multi-device adoption per household account.',
          l2: 'Product Capability Delivery', l3: 'Shared Bundle Packaging', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Amdocs Billing Catalog'
        },
        {
          title: 'B2B Cloud Telephony Bundle Packaging Journey',
          desc: 'Bundles SIP trunking, Microsoft Teams Direct Routing, and 5G backup into unified business packages.',
          obj: 'Simplify enterprise unified communications purchasing.',
          l2: 'Product Capability Delivery', l3: 'B2B UCaaS Packaging', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Partnership Bundling & Ecosystem Commercialization', sys: 'Metaswitch / AudioCodes Gateway'
        },
        {
          title: 'Green Telco Eco-Friendly Tariff & Carbon Offset Bundle Journey',
          desc: 'Introduces carbon-neutral mobile plans where a portion of monthly bill funds reforestation projects.',
          obj: 'Appeal to eco-conscious consumer segments and achieve corporate ESG goals.',
          l2: 'Product Development & Management', l3: 'ESG Tariff Innovation', domain: 'Strategy & Commit', oda: 'ODA Core Commerce', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Salesforce Net Zero Cloud / Amdocs'
        },
        {
          title: 'Gaming Low-Latency QoS Slice Product Offering Journey',
          desc: 'Packages on-demand 5G network slicing add-ons for mobile gamers promising sub-15ms ping.',
          obj: 'Monetize 5G standalone network slicing capabilities directly to consumers.',
          l2: 'Product Capability Delivery', l3: 'QoS Slice Commercialization', domain: 'Fulfillment', oda: 'ODA Core Commerce (Policy)', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Ericsson Dynamic End-User Boost'
        },
        {
          title: 'Dynamic Roaming Pass Bundle Packaging Journey',
          desc: 'Creates 3-day, 7-day, and 30-day regional roaming data passes with automatic activation.',
          obj: 'Maximize international roaming revenues during holiday travel seasons.',
          l2: 'Product Capability Delivery', l3: 'Roaming Bundle Definition', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Product Strategy & 5G Tariff Innovation', sys: 'Starhome Mach / Amdocs Product Catalog'
        }
      ],
      agentSpecs: [
        { id: 'adk-prod-bundle-creator', name: 'OTT Partner Bundle Creator', type: 'high-code', role: 'Product Bundling Specialist', desc: 'Google ADK agent configuring entertainment bundle entitlements.' },
        { id: 'nocode-prod-sunset-planner', name: 'Legacy Tariff Sunset Planner', type: 'no-code', role: 'Catalog Lifecycle Specialist', desc: 'Gemini Enterprise prompt spec agent mapping legacy subscribers to 5G plans.' }
      ]
    },
    {
      id: 'finance',
      file: 'finance.ts',
      varName: 'financeDirectorate',
      codePrefix: 'FIN',
      subOrgs: [
        'Revenue Assurance & Fraud Management (RAFM)',
        'Financial Operations & Billing Ledger Settlement',
        'CapEx/OpEx Planning & Enterprise Treasury'
      ],
      journeyTopics: [
        {
          title: 'Real-Time Revenue Leakage Detection & CDR Reconciliation Journey',
          desc: 'Reconciles switches CDRs against billing rating records to identify unbilled voice and data usage.',
          obj: 'Achieve zero revenue leakage across high-volume prepaid and postpaid CDRs.',
          l2: 'Revenue Assurance', l3: 'CDR Reconciliation & Leakage Audit', domain: 'Assurance', oda: 'ODA Intelligence (RAFM)', task: 'Revenue Assurance & Fraud Management (RAFM)', sys: 'Subex ROC Revenue Assurance / WeDo RAID'
        },
        {
          title: 'Automated Interconnect Settlement & Tap File Audit Journey',
          desc: 'Validates inbound and outbound TAP3 roaming files against international partner agreements.',
          obj: 'Eliminate overbilling in carrier-to-carrier wholesale settlements.',
          l2: 'Revenue Assurance', l3: 'Interconnect & TAP File Settlement', domain: 'Fulfillment', oda: 'ODA Core Commerce (Wholesale Billing)', task: 'Financial Operations & Billing Ledger Settlement', sys: 'CSG Interconnect / Tomia Settlement'
        },
        {
          title: 'Subscriber Debt Collection & Payment Plan Restructuring Journey',
          desc: 'Offers automated installment payment plans to overdue accounts before writing off bad debt.',
          obj: 'Recover outstanding receivables while maintaining customer relationships.',
          l2: 'Financial Operations', l3: 'Debt Collection & Payment Restructuring', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Financial Operations & Billing Ledger Settlement', sys: 'SAP S/4HANA Finance / HighRadius'
        },
        {
          title: 'SAP S/4HANA General Ledger Period-End Closing Journey',
          desc: 'Automates journal entry postings, deferred revenue recognition, and ledger reconciliation during month-end.',
          obj: 'Reduce financial month-end closing cycle from 7 days to 24 hours.',
          l2: 'Financial Operations', l3: 'General Ledger Period-End Close', domain: 'Strategy & Commit', oda: 'ODA Operations (ERP)', task: 'Financial Operations & Billing Ledger Settlement', sys: 'SAP S/4HANA Finance'
        },
        {
          title: 'Enterprise Customer Tax Exemption Validation & Audit Journey',
          desc: 'Verifies government and non-profit tax exemption certificates against state tax databases.',
          obj: 'Ensure 100% tax compliance without overcharging exempt enterprise clients.',
          l2: 'Financial Operations', l3: 'Tax Compliance & Certificate Audit', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Financial Operations & Billing Ledger Settlement', sys: 'Avalara AvaTax / Vertex Tax Gateway'
        },
        {
          title: 'Fraudulent Premium Rate Service (PRS) Billing Reversal Journey',
          desc: 'Detects artificial inflation of traffic (AIT) to high-cost international numbers and blocks payouts.',
          obj: 'Prevent million-dollar losses from international toll fraud schemes.',
          l2: 'Revenue Assurance', l3: 'Anti-Fraud & AIT Blocking', domain: 'Assurance', oda: 'ODA Intelligence (Fraud)', task: 'Revenue Assurance & Fraud Management (RAFM)', sys: 'Subex Fraud Management / Araxxe'
        },
        {
          title: 'Credit Card Payment Gateway Tokenization & PCI Audit Journey',
          desc: 'Audits credit card processing tokens to ensure zero raw PAN storage in billing databases.',
          obj: 'Maintain strict PCI-DSS Level 1 payment security compliance.',
          l2: 'Financial Operations', l3: 'PCI Tokenization Audit', domain: 'Assurance', oda: 'ODA Security (Payments)', task: 'Financial Operations & Billing Ledger Settlement', sys: 'CyberSource / Stripe Payments'
        },
        {
          title: 'Capital Expenditure (CapEx) Cell Site Budget Allocation Journey',
          desc: 'Tracks cell tower construction spend against approved CapEx budgets with real-time PO matching.',
          obj: 'Prevent budget overruns on 5G network expansion projects.',
          l2: 'CapEx/OpEx Planning', l3: 'Network CapEx Budget Tracking', domain: 'Strategy & Commit', oda: 'ODA Operations (Treasury)', task: 'CapEx/OpEx Planning & Enterprise Treasury', sys: 'Oracle Primavera / SAP Financials'
        },
        {
          title: 'Dealer Commission Calculation & Clam Reconciliation Journey',
          desc: 'Calculates performance payouts for third-party retail stores based on subscriber activations.',
          obj: 'Pay retail channel partners accurately and prevent duplicate commission claims.',
          l2: 'Financial Operations', l3: 'Dealer Commission Settlement', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Financial Operations & Billing Ledger Settlement', sys: 'Varicent Incentive Compensation / CallidusCloud'
        },
        {
          title: 'International Carrier Accounting & Currency Swap Journey',
          desc: 'Executes automated forex hedging and multi-currency clearing for global carrier settlements.',
          obj: 'Mitigate currency fluctuation risks in international roaming payments.',
          l2: 'CapEx/OpEx Planning', l3: 'Forex Hedging & Treasury', domain: 'Strategy & Commit', oda: 'ODA Operations (Treasury)', task: 'CapEx/OpEx Planning & Enterprise Treasury', sys: 'Kyriba Treasury Management'
        }
      ],
      agentSpecs: [
        { id: 'adk-fin-leakage-detector', name: 'Revenue Leakage Detector', type: 'high-code', role: 'Revenue Assurance Specialist', desc: 'Google ADK agent reconciling switch CDRs against billing engines.' },
        { id: 'nocode-fin-tax-verifier', name: 'Enterprise Tax Exemption Verifier', type: 'no-code', role: 'Tax Compliance Specialist', desc: 'Gemini Enterprise prompt spec agent auditing tax exemption certificates.' }
      ]
    },
    {
      id: 'regulatory',
      file: 'regulatory.ts',
      varName: 'regulatoryDirectorate',
      codePrefix: 'REG',
      subOrgs: [
        'Government Affairs & Spectrum Licensing',
        'Data Privacy, GDPR & Lawful Intercept Compliance',
        'Quality of Service (QoS) Regulatory Reporting'
      ],
      journeyTopics: [
        {
          title: 'Lawful Intercept (LI) Gateway Compliance Audit Journey',
          desc: 'Audits ETSI/3GPP lawful intercept gateway nodes to verify secure, tamper-proof warrant execution.',
          obj: 'Ensure 100% compliance with federal law enforcement intercept mandates.',
          l2: 'Regulatory Compliance', l3: 'Lawful Intercept Gateways', domain: 'Assurance', oda: 'ODA Security (LI)', task: 'Data Privacy, GDPR & Lawful Intercept Compliance', sys: 'SS8 X-Intercept / BAE Systems LI'
        },
        {
          title: 'FCC/National Telecom Authority Spectrum License Renewal Journey',
          desc: 'Compiles spectrum utilization telemetry and coverage maps for national regulator filing.',
          obj: 'Secure timely renewal of multi-billion dollar spectrum licenses.',
          l2: 'Regulatory Compliance', l3: 'Spectrum License Audit', domain: 'Strategy & Commit', oda: 'ODA Operations (Regulatory)', task: 'Government Affairs & Spectrum Licensing', sys: 'LS Telcom SPECTRA / Regulator Portal'
        },
        {
          title: 'Emergency Call (911/112) Location Accuracy Verification Journey',
          desc: 'Tests hybrid A-GPS and cell-tower location accuracy for emergency calls against FCC 50-meter rules.',
          obj: 'Save lives by guaranteeing sub-50 meter emergency caller positioning.',
          l2: 'Regulatory Compliance', l3: 'E911 Location Accuracy', domain: 'Assurance', oda: 'ODA Production (E911 Gateway)', task: 'Quality of Service (QoS) Regulatory Reporting', sys: 'Comtech E911 / TeleCommunication Systems'
        },
        {
          title: 'GDPR / Privacy Right-To-Be-Forgotten Execution Journey',
          desc: 'Orchestrates subscriber PII purging across 20+ BSS/OSS databases upon receiving privacy requests.',
          obj: 'Comply with GDPR 30-day data erasure mandates without data corruption.',
          l2: 'Data Privacy', l3: 'Right-To-Be-Forgotten Eradication', domain: 'Assurance', oda: 'ODA Security (Privacy)', task: 'Data Privacy, GDPR & Lawful Intercept Compliance', sys: 'OneTrust Privacy Platform / BigQuery'
        },
        {
          title: 'Net Neutrality Traffic Management Audit & Reporting Journey',
          desc: 'Audits DPI traffic management rules to verify equal treatment of internet content providers.',
          obj: 'Demonstrate strict compliance with national Net Neutrality regulations.',
          l2: 'Regulatory Compliance', l3: 'Net Neutrality Traffic Audit', domain: 'Assurance', oda: 'ODA Production (DPI)', task: 'Quality of Service (QoS) Regulatory Reporting', sys: 'Allot Service Gateway / Sandvine'
        },
        {
          title: 'Number Portability (MNP) SLA Compliance Verification Journey',
          desc: 'Monitors Mobile Number Portability port-in/port-out response times against regulatory SLAs.',
          obj: 'Avoid regulatory fines for delayed number porting transactions.',
          l2: 'Regulatory Compliance', l3: 'MNP SLA Verification', domain: 'Fulfillment', oda: 'ODA Core Commerce (MNP)', task: 'Quality of Service (QoS) Regulatory Reporting', sys: 'Iconectiv MNP Gateway'
        },
        {
          title: 'Accessibility Standards (ADA/Section 508) Audit Journey',
          desc: 'Audits digital self-service apps and websites for screen reader and TTY/RTT compatibility.',
          obj: 'Guarantee equal digital access for subscribers with disabilities.',
          l2: 'Regulatory Compliance', l3: 'Digital Accessibility Audit', domain: 'Assurance', oda: 'ODA Engagement (Accessibility)', task: 'Quality of Service (QoS) Regulatory Reporting', sys: 'Deque axe DevTools / Siteimprove'
        },
        {
          title: 'Environmental Impact Assessment for Cell Tower Sites Journey',
          desc: 'Generates RF radiation exposure and environmental protection reports for new tower permits.',
          obj: 'Streamline municipal approval for new cell site construction.',
          l2: 'Regulatory Compliance', l3: 'Environmental & RF Safety', domain: 'Strategy & Commit', oda: 'ODA Operations (Site Dev)', task: 'Government Affairs & Spectrum Licensing', sys: 'IXPlan RF Safety / EHS Software'
        },
        {
          title: 'Anti-Spam (Robocall/STIR-SHAKEN) Call Signalling Audit Journey',
          desc: 'Verifies STIR-SHAKEN cryptographic identity signatures on outgoing SIP calls to prevent spoofing.',
          obj: 'Eliminate robocalls and protect subscriber call integrity.',
          l2: 'Regulatory Compliance', l3: 'STIR-SHAKEN Call Attestation', domain: 'Assurance', oda: 'ODA Production (SIP Core)', task: 'Quality of Service (QoS) Regulatory Reporting', sys: 'TransNexus ClearIP / Neustar'
        },
        {
          title: 'Regulatory Tariff Filing & Price Ceiling Approval Journey',
          desc: 'Formats new consumer pricing structures for regulatory commission review and public filing.',
          obj: 'Ensure 100% compliance with regulated tariff price ceilings.',
          l2: 'Regulatory Compliance', l3: 'Tariff Filing & Approval', domain: 'Strategy & Commit', oda: 'ODA Operations', task: 'Government Affairs & Spectrum Licensing', sys: 'Regulatory Commission Portal'
        }
      ],
      agentSpecs: [
        { id: 'adk-reg-e911-verifier', name: 'E911 Location Accuracy Verifier', type: 'high-code', role: 'E911 Compliance Specialist', desc: 'Google ADK agent testing caller location accuracy.' },
        { id: 'nocode-reg-gdpr-purger', name: 'GDPR Data Erasure Purger', type: 'no-code', role: 'Privacy Compliance Specialist', desc: 'Gemini Enterprise prompt spec agent orchestrating subscriber PII purging.' }
      ]
    },
    {
      id: 'sales_marketing',
      file: 'sales_marketing.ts',
      varName: 'salesMarketingDirectorate',
      codePrefix: 'SALES',
      subOrgs: [
        'Digital Sales & Omnichannel Growth',
        'Enterprise B2B Sales & Channel Management',
        'Brand Marketing & Lifecycle Campaigns'
      ],
      journeyTopics: [
        {
          title: 'AI-Driven Contextual Next-Best-Action (NBA) Offer Journey',
          desc: 'Evaluates real-time subscriber activity to trigger relevant device upgrade or data top-up offers.',
          obj: 'Increase promotional offer click-through rates by 300%.',
          l2: 'Sales Management', l3: 'Next-Best-Action Recommendation', domain: 'Fulfillment', oda: 'ODA Intelligence (NBA Engine)', task: 'Digital Sales & Omnichannel Growth', sys: 'Pega Customer Decision Hub / Vertex AI'
        },
        {
          title: 'Retail Store POS Inventory & Device Allocation Journey',
          desc: 'Monitors store device inventory levels and auto-dispatches flagship smartphones during launches.',
          obj: 'Prevent out-of-stock scenarios at high-volume retail locations.',
          l2: 'Sales Management', l3: 'Retail Stock Allocation', domain: 'Fulfillment', oda: 'ODA Core Commerce (Inventory)', task: 'Digital Sales & Omnichannel Growth', sys: 'Salesforce Retail POS / SAP S/4HANA'
        },
        {
          title: 'Digital Ad Campaign Lead Qualification & Scoring Journey',
          desc: 'Scores incoming social media and Google Ads leads, assigning high-value prospects to sales reps.',
          obj: 'Accelerate enterprise B2B sales lead conversion cycles.',
          l2: 'Marketing Management', l3: 'Lead Scoring & Assignment', domain: 'Fulfillment', oda: 'ODA Engagement (Lead Management)', task: 'Brand Marketing & Lifecycle Campaigns', sys: 'Marketo Engage / Salesforce Sales Cloud'
        },
        {
          title: 'Partner Channel Incentive & Commission Payout Journey',
          desc: 'Tracks third-party dealer sales performance and automatically disburses quarterly bonus tiers.',
          obj: 'Motivate retail channel partners through transparent incentive payouts.',
          l2: 'Sales Management', l3: 'Partner Incentive Management', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Enterprise B2B Sales & Channel Management', sys: 'Spiff Incentive Compensation / Anaplan'
        },
        {
          title: 'E-Commerce Cart Abandonment Recovery & SMS Re-Engagement Journey',
          desc: 'Detects abandoned smartphone checkout sessions and sends personalized SMS discount vouchers.',
          obj: 'Recover 15% of abandoned online order carts.',
          l2: 'Digital Sales', l3: 'Cart Abandonment Recovery', domain: 'Fulfillment', oda: 'ODA Engagement (E-Commerce)', task: 'Digital Sales & Omnichannel Growth', sys: 'Adobe Experience Platform / Twilio'
        },
        {
          title: 'Enterprise RFP Response Generation & Pricing Quote Journey',
          desc: 'Uses generative AI to draft initial RFP technical proposals and pricing schedules for corporate bids.',
          obj: 'Reduce enterprise RFP response turnaround time from 2 weeks to 2 days.',
          l2: 'Sales Management', l3: 'RFP Proposal Generation', domain: 'Fulfillment', oda: 'ODA Engagement (B2B Portal)', task: 'Enterprise B2B Sales & Channel Management', sys: 'Loopio RFP / Vertex AI Search'
        },
        {
          title: 'Customer Loyalty Rewards Redemption & Upgrade Journey',
          desc: 'Allows subscribers to convert accumulated telecom points into concert tickets or data passes.',
          obj: 'Boost customer delight and brand advocacy.',
          l2: 'Marketing Management', l3: 'Loyalty Program Management', domain: 'Fulfillment', oda: 'ODA Engagement (Rewards)', task: 'Brand Marketing & Lifecycle Campaigns', sys: 'SessionM Loyalty / Amdocs'
        },
        {
          title: 'Trade-In Value Calculation & Instant Credit Journey',
          desc: 'Assesses trade-in smartphone condition via mobile app camera AI, granting instant purchase credit.',
          obj: 'Accelerate new smartphone sales via instant trade-in valuations.',
          l2: 'Sales Management', l3: 'Trade-In Valuation', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Digital Sales & Omnichannel Growth', sys: 'HYLA Mobile / Phobio Trade-In'
        },
        {
          title: 'Outbound Sales Campaign Compliance & Do-Not-Call Audit Journey',
          desc: 'Filters outbound telemarketing lists against national Do-Not-Call (DNC) registries automatically.',
          obj: 'Ensure 100% compliance with telemarketing regulations.',
          l2: 'Marketing Management', l3: 'DNC Compliance Audit', domain: 'Assurance', oda: 'ODA Engagement', task: 'Brand Marketing & Lifecycle Campaigns', sys: 'Gryphon Networks DNC / Contact Center AI'
        },
        {
          title: 'Omnichannel Lead Nurturing & Activation Follow-up Journey',
          desc: 'Sends automated WhatsApp and email onboarding sequences to guide new subscribers through first-use.',
          obj: 'Reduce first-30-day subscriber churn.',
          l2: 'Marketing Management', l3: 'Lead Nurturing & Onboarding', domain: 'Fulfillment', oda: 'ODA Engagement', task: 'Digital Sales & Omnichannel Growth', sys: 'Braze Customer Engagement / Salesforce'
        }
      ],
      agentSpecs: [
        { id: 'adk-sales-nba-engine', name: 'Contextual NBA Offer Engine', type: 'high-code', role: 'Sales Recommendation Specialist', desc: 'Google ADK agent evaluating subscriber real-time context for offers.' },
        { id: 'nocode-sales-rfp-drafter', name: 'Enterprise RFP Response Drafter', type: 'no-code', role: 'B2B Sales Specialist', desc: 'Gemini Enterprise prompt spec agent drafting corporate RFP proposals.' }
      ]
    },
    {
      id: 'data_ai',
      file: 'data_ai.ts',
      varName: 'dataAiDirectorate',
      codePrefix: 'CDO',
      subOrgs: [
        'Enterprise Data Governance & Data Mesh',
        'AI/ML Model Lifecycle & MLOps Infrastructure',
        'Big Data Analytics & Streaming Intelligence'
      ],
      journeyTopics: [
        {
          title: 'Feature Store Pipeline for Predictive Network Anomaly Models Journey',
          desc: 'Ingests sub-second RAN performance metrics into Vertex AI Feature Store for ML model training.',
          obj: 'Provide real-time feature engineering for predictive NOC AI models.',
          l2: 'Data Management', l3: 'Feature Store Engineering', domain: 'Fulfillment', oda: 'ODA Intelligence (Data Mesh)', task: 'Enterprise Data Governance & Data Mesh', sys: 'Google Cloud Vertex AI Feature Store / Feast'
        },
        {
          title: 'Enterprise Data Mesh Domain Governance & Lineage Journey',
          desc: 'Catalogues data products across BSS, OSS, and ERP domains with automated lineage tracing.',
          obj: 'Ensure 100% data governance and traceability across decentralized teams.',
          l2: 'Data Management', l3: 'Data Lineage & Governance', domain: 'Strategy & Commit', oda: 'ODA Intelligence (Data Catalog)', task: 'Enterprise Data Governance & Data Mesh', sys: 'Collibra Data Intelligence / Dataplex'
        },
        {
          title: 'Real-Time Streaming CDR Lakehouse Ingestion & Partitioning Journey',
          desc: 'Streams 50,000 CDR events/sec via Apache Kafka into BigLake Iceberg tables with dynamic partitioning.',
          obj: 'Enable real-time analytics on petabyte-scale telecom usage data.',
          l2: 'Data Management', l3: 'Streaming CDR Lakehouse', domain: 'Fulfillment', oda: 'ODA Intelligence (Big Data)', task: 'Big Data Analytics & Streaming Intelligence', sys: 'Google Cloud Dataflow / Apache Iceberg'
        },
        {
          title: 'AI Model Drift Detection & Auto-Retraining Trigger Journey',
          desc: 'Monitors accuracy metrics of churn prediction models and triggers retraining upon detecting drift.',
          obj: 'Maintain 95%+ predictive model precision over time.',
          l2: 'Data Management', l3: 'MLOps Drift Monitoring', domain: 'Assurance', oda: 'ODA Intelligence (MLOps)', task: 'AI/ML Model Lifecycle & MLOps Infrastructure', sys: 'Evidently AI / Vertex AI Pipelines'
        },
        {
          title: 'Customer Data Platform (CDP) Identity Resolution Journey',
          desc: 'Unifies cookie IDs, MSISDNs, and email addresses into single golden customer profiles.',
          obj: 'Eliminate duplicate customer records across marketing systems.',
          l2: 'Data Management', l3: 'CDP Identity Resolution', domain: 'Fulfillment', oda: 'ODA Intelligence (CDP)', task: 'Big Data Analytics & Streaming Intelligence', sys: 'Segment / ActionIQ / BigQuery'
        },
        {
          title: 'Synthetic Data Generation for Telecom Sandboxes Journey',
          desc: 'Generates privacy-compliant synthetic subscriber datasets for developer sandbox environments.',
          obj: 'Enable safe developer testing without exposing real customer PII.',
          l2: 'Data Management', l3: 'Synthetic Data Generation', domain: 'Fulfillment', oda: 'ODA Intelligence (Data Privacy)', task: 'Enterprise Data Governance & Data Mesh', sys: 'Gretel.ai / Mostly AI'
        },
        {
          title: 'Responsible AI Safety & Hallucination Audit Pipeline Journey',
          desc: 'Evaluates customer-facing LLM bot responses against safety, grounding, and bias metrics.',
          obj: 'Ensure 100% adherence to enterprise Responsible AI principles.',
          l2: 'Data Management', l3: 'Responsible AI Governance', domain: 'Assurance', oda: 'ODA Intelligence (AI Safety)', task: 'AI/ML Model Lifecycle & MLOps Infrastructure', sys: 'Google Cloud Vertex AI Evaluation'
        },
        {
          title: 'Vector Indexing & RAG Pipeline for Customer Care Knowledgebase Journey',
          desc: 'Embeds 50,000 technical manuals into Vertex AI Vector Search for agentic retrieval.',
          obj: 'Enable sub-second knowledge retrieval for customer support agents.',
          l2: 'Data Management', l3: 'Vector Search & RAG Indexing', domain: 'Fulfillment', oda: 'ODA Intelligence (RAG Engine)', task: 'Big Data Analytics & Streaming Intelligence', sys: 'Vertex AI Vector Search / LangChain'
        },
        {
          title: 'Data Privacy Anonymization & PII Masking Pipeline Journey',
          desc: 'Applies differential privacy and k-anonymity masking to analytics data before export.',
          obj: 'Comply with stringent telecom data protection laws during external sharing.',
          l2: 'Data Management', l3: 'PII Anonymization Pipeline', domain: 'Assurance', oda: 'ODA Intelligence (Data Privacy)', task: 'Enterprise Data Governance & Data Mesh', sys: 'Google Cloud Sensitive Data Protection (DLP)'
        },
        {
          title: 'Network Performance KPI Aggregation & Executive Dashboarding Journey',
          desc: 'Aggregates national throughput, dropped call rates, and ARPU into executive dashboards.',
          obj: 'Provide real-time business performance visibility for C-suite leadership.',
          l2: 'Data Management', l3: 'Executive KPI Aggregation', domain: 'Strategy & Commit', oda: 'ODA Intelligence (BI)', task: 'Big Data Analytics & Streaming Intelligence', sys: 'Looker / BigQuery / Tableau'
        }
      ],
      agentSpecs: [
        { id: 'adk-cdo-feature-store-mgr', name: 'Vertex AI Feature Store Manager', type: 'high-code', role: 'MLOps Feature Engineer', desc: 'Google ADK agent managing real-time feature store ingestion.' },
        { id: 'nocode-cdo-data-governor', name: 'Enterprise Data Mesh Governor', type: 'no-code', role: 'Data Governance Specialist', desc: 'Gemini Enterprise prompt spec agent cataloging data assets.' }
      ]
    },
    {
      id: 'field_ops',
      file: 'field_ops.ts',
      varName: 'fieldOpsDirectorate',
      codePrefix: 'FIELD',
      subOrgs: [
        'Workforce Management & Dispatch Optimization',
        'Cell Site Infrastructure & Power Maintenance',
        'Outside Plant (OSP) Fiber Engineering'
      ],
      journeyTopics: [
        {
          title: 'Autonomous Drone Inspection of Remote Cell Towers Journey',
          desc: 'Dispatches autonomous drones to capture high-res thermal imaging of tower antennas and cabling.',
          obj: 'Conduct cell site structural inspections safely without manual tower climbing.',
          l2: 'Resource Trouble Management', l3: 'Drone Site Inspection', domain: 'Assurance', oda: 'ODA Operations (Field Drones)', task: 'Cell Site Infrastructure & Power Maintenance', sys: 'Skydio Autonomy Platform / DroneDeploy'
        },
        {
          title: 'Urgent Fiber Outage Field Technician Route Optimization Journey',
          desc: 'Uses AI traffic routing to dispatch the nearest certified fiber splicer to physical cable cuts.',
          obj: 'Reduce field technician travel time by 35% during emergency outages.',
          l2: 'Resource Trouble Management', l3: 'Field Route Optimization', domain: 'Fulfillment', oda: 'ODA Operations (Dispatch)', task: 'Workforce Management & Dispatch Optimization', sys: 'Salesforce Field Service / TOA Technologies'
        },
        {
          title: 'Field Spare Parts Inventory & Mobile Van Stock Tracking Journey',
          desc: 'Tracks replacement SFP modules and routers inside technician vans with RFID scanners.',
          obj: 'Ensure zero first-time-fix failures due to missing spare parts.',
          l2: 'Resource Provisioning', l3: 'Mobile Van Inventory Tracking', domain: 'Fulfillment', oda: 'ODA Operations (Inventory)', task: 'Workforce Management & Dispatch Optimization', sys: 'SAP Inventory Management / Zebra RFID'
        },
        {
          title: 'Cell Site Generator Refueling & Routine Maintenance Journey',
          desc: 'Schedules fuel delivery trucks to remote diesel generators before fuel levels drop below 20%.',
          obj: 'Guarantee continuous power backup readiness for off-grid towers.',
          l2: 'Resource Trouble Management', l3: 'Generator Fuel Logistics', domain: 'Assurance', oda: 'ODA Operations (Facilities)', task: 'Cell Site Infrastructure & Power Maintenance', sys: 'Cummins PowerCommand / Oracle ERP'
        },
        {
          title: 'Enterprise Fiber Customer Premise Equipment (CPE) Install Journey',
          desc: 'Guides field engineers through installing rack-mounted optical CPE routers at enterprise customer sites.',
          obj: 'Achieve 100% right-first-time turn-up for B2B dedicated fiber links.',
          l2: 'Service Fulfilling', l3: 'Enterprise CPE Installation', domain: 'Fulfillment', oda: 'ODA Operations (Field Service)', task: 'Outside Plant (OSP) Fiber Engineering', sys: 'Cisco Field Provisioner / ServiceNow'
        },
        {
          title: 'Technician Hazard Safety Inspection & Checklist Journey',
          desc: 'Enforces mandatory AI camera checks for hard hats, harnesses, and voltage testers via mobile app.',
          obj: 'Ensure zero workplace safety incidents during field tower maintenance.',
          l2: 'Resource Trouble Management', l3: 'Field Safety Compliance', domain: 'Assurance', oda: 'ODA Operations (Safety)', task: 'Workforce Management & Dispatch Optimization', sys: 'SafetyCulture iAuditor / Vision AI'
        },
        {
          title: 'Remote HVAC Cooling Unit Repair at Edge Data Centers Journey',
          desc: 'Alerts HVAC technicians to temperature spikes at edge MEC locations, preventing thermal shutdown.',
          obj: 'Protect sensitive edge cloud servers from overheating.',
          l2: 'Resource Trouble Management', l3: 'Edge Data Center HVAC Maintenance', domain: 'Assurance', oda: 'ODA Operations (Facilities)', task: 'Cell Site Infrastructure & Power Maintenance', sys: 'Stulz HVAC Controller / Schneider Electric'
        },
        {
          title: 'Small Cell Pole Attachment Permit & Install Audit Journey',
          desc: 'Coordinates city utility pole attachment approvals and verifies physical mounting clearances.',
          obj: 'Accelerate municipal small cell deployment timelines.',
          l2: 'Resource Provisioning', l3: 'Utility Pole Attachment Management', domain: 'Fulfillment', oda: 'ODA Operations (OSP)', task: 'Outside Plant (OSP) Fiber Engineering', sys: 'Bentley Fiber / Esri ArcGIS'
        },
        {
          title: 'Fiber Optic Splice Testing & OTDR Reflectometer Validation Journey',
          desc: 'Captures OTDR light loss graphs from optical splicers, auto-validating dB loss against standards.',
          obj: 'Guarantee flawless optical signal quality before certifying new fiber runs.',
          l2: 'Resource Provisioning', l3: 'OTDR Fiber Testing Validation', domain: 'Assurance', oda: 'ODA Operations (OSP)', task: 'Outside Plant (OSP) Fiber Engineering', sys: 'EXFO FastReporter / Viavi Solutions'
        },
        {
          title: 'Disaster Recovery COOW (Cell on Wheels) Deployment Journey',
          desc: 'Deploys mobile cell towers to hurricane or wildfire disaster zones with satellite backhaul link.',
          obj: 'Restore emergency mobile coverage within 12 hours of natural disasters.',
          l2: 'Resource Trouble Management', l3: 'Disaster Recovery COW Deployment', domain: 'Assurance', oda: 'ODA Operations (Emergency Response)', task: 'Cell Site Infrastructure & Power Maintenance', sys: 'FirstNet Emergency Portal / Ericsson'
        }
      ],
      agentSpecs: [
        { id: 'adk-field-drone-inspector', name: 'Autonomous Tower Drone Inspector', type: 'high-code', role: 'Drone Inspection Specialist', desc: 'Google ADK agent analyzing tower thermal imaging.' },
        { id: 'nocode-field-dispatch-router', name: 'Emergency Field Route Optimizer', type: 'no-code', role: 'Field Dispatch Specialist', desc: 'Gemini Enterprise prompt spec agent optimizing field technician travel routes.' }
      ]
    },
    {
      id: 'wholesale',
      file: 'wholesale.ts',
      varName: 'wholesaleDirectorate',
      codePrefix: 'WS',
      subOrgs: [
        'International Voice & Messaging Trading',
        'Subsea Cable & Cross-Border Bandwidth',
        'MVNO Hosting & National Roaming'
      ],
      journeyTopics: [
        {
          title: 'International Voice Carrier Route Least-Cost Routing (LCR) Journey',
          desc: 'Updates session border controller (SBC) routing tables in real time based on carrier voice rates.',
          obj: 'Maximize profit margins on international wholesale voice traffic.',
          l2: 'Resource Performance Management', l3: 'Voice Least-Cost Routing', domain: 'Fulfillment', oda: 'ODA Production (Wholesale Voice)', task: 'International Voice & Messaging Trading', sys: 'Digitalk Carrier Cloud / Cataleya SBC'
        },
        {
          title: 'Subsea Cable Capacity Lease & Bandwidth Allocation Journey',
          desc: 'Allocates 400Gbps optical spectrum blocks across transatlantic subsea cable systems.',
          obj: 'Monetize subsea fiber assets through flexible bandwidth leases.',
          l2: 'Resource Provisioning', l3: 'Subsea Optical Spectrum Lease', domain: 'Fulfillment', oda: 'ODA Production (Subsea Core)', task: 'Subsea Cable & Cross-Border Bandwidth', sys: 'Ciena Subsea Assistant / SubCom'
        },
        {
          title: 'Roaming Data TAP/NRTRDE File Exchange & Settlement Journey',
          desc: 'Processes near-real-time roaming data exchange (NRTRDE) files with partner carriers.',
          obj: 'Detect high-volume roaming fraud within 4 hours.',
          l2: 'Billing & Revenue Management', l3: 'NRTRDE Roaming Settlement', domain: 'Fulfillment', oda: 'ODA Core Commerce (Roaming)', task: 'MVNO Hosting & National Roaming', sys: 'Tomia Clearinghouse / Syniverse'
        },
        {
          title: 'MVNO Wholesale Network Slicing & Usage Monitoring Journey',
          desc: 'Monitors MVNO partner bandwidth consumption against agreed megabyte caps and throttles excess.',
          obj: 'Guarantee fair network usage for hosted MVNO brands.',
          l2: 'Resource Performance Management', l3: 'MVNO Slice Monitoring', domain: 'Assurance', oda: 'ODA Core Commerce (MVNO Portal)', task: 'MVNO Hosting & National Roaming', sys: 'Amdocs MVNO Enablement / Cisco HSS'
        },
        {
          title: 'Carrier Interconnect Trunk Capacity Expansion Journey',
          desc: 'Adds 100G Ethernet interconnect interfaces between tier-1 carrier networks during traffic surges.',
          obj: 'Prevent cross-network packet drops during peak global internet events.',
          l2: 'Resource Provisioning', l3: 'Interconnect Trunk Expansion', domain: 'Fulfillment', oda: 'ODA Production (IPX)', task: 'Subsea Cable & Cross-Border Bandwidth', sys: 'Juniper PTX / Telstra Wholesale Portal'
        },
        {
          title: 'Wholesale Fraudulent Traffic (IRSF) Blocking & SLA Protection Journey',
          desc: 'Detects International Revenue Share Fraud (IRSF) patterns and auto-blocks compromised destination ranges.',
          obj: 'Shield wholesale carrier partners from unrecoverable fraud bills.',
          l2: 'Security Management', l3: 'IRSF Wholesale Fraud Blocking', domain: 'Assurance', oda: 'ODA Security (IRSF)', task: 'International Voice & Messaging Trading', sys: 'Araxxe International Fraud Shield'
        },
        {
          title: 'Cross-Border IPX Peering Session Provisioning Journey',
          desc: 'Configures BGP peering sessions over IP Exchange (IPX) networks for LTE/5G roaming data.',
          obj: 'Ensure secure, low-latency roaming interconnectivity globally.',
          l2: 'Resource Provisioning', l3: 'IPX BGP Peering Provisioning', domain: 'Fulfillment', oda: 'ODA Production (IPX Core)', task: 'Subsea Cable & Cross-Border Bandwidth', sys: 'BICS IPX Platform / iBasis'
        },
        {
          title: 'Dark Fiber Indefeasible Right of Use (IRU) Contract Audit Journey',
          desc: 'Tracks 20-year dark fiber IRU lease agreements, maintenance fees, and expiration dates.',
          obj: 'Maintain strict compliance with long-term infrastructure lease contracts.',
          l2: 'Contract Management', l3: 'IRU Contract Audit', domain: 'Strategy & Commit', oda: 'ODA Operations (Contracts)', task: 'Subsea Cable & Cross-Border Bandwidth', sys: 'Oracle Contract Lifecycle / SAP'
        },
        {
          title: 'Wholesale Customer Portal Billing & Invoice Reconciliation Journey',
          desc: 'Generates detailed monthly invoices for wholesale carrier clients with itemized usage breakdowns.',
          obj: 'Deliver transparent, zero-dispute wholesale billing statements.',
          l2: 'Billing & Revenue Management', l3: 'Wholesale Customer Invoicing', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'MVNO Hosting & National Roaming', sys: 'CSG Ascendon Wholesale Billing'
        },
        {
          title: 'Emergency Roaming Steering of Roaming (SoR) Policy Update Journey',
          desc: 'Updates OTAR (Over-the-Air Roaming) preferred network lists on SIM cards for traveling users.',
          obj: 'Steer roaming subscribers to lowest-cost partner networks dynamically.',
          l2: 'Resource Performance Management', l3: 'Steering of Roaming Policy', domain: 'Fulfillment', oda: 'ODA Production (SoR Gateway)', task: 'MVNO Hosting & National Roaming', sys: 'Mobileum Steering of Roaming'
        }
      ],
      agentSpecs: [
        { id: 'adk-ws-lcr-optimizer', name: 'Voice Carrier LCR Optimizer', type: 'high-code', role: 'Wholesale Voice Specialist', desc: 'Google ADK agent updating SBC routing tables based on carrier rates.' },
        { id: 'nocode-ws-nrtrde-auditor', name: 'NRTRDE Roaming Fraud Auditor', type: 'no-code', role: 'Roaming Fraud Specialist', desc: 'Gemini Enterprise prompt spec agent processing NRTRDE roaming exchange files.' }
      ]
    },
    {
      id: 'hr_workforce',
      file: 'hr_workforce.ts',
      varName: 'hrWorkforceDirectorate',
      codePrefix: 'HR',
      subOrgs: [
        'Talent Acquisition & Technical Upskilling',
        'Workforce Operations & Shift Scheduling',
        'Employee Experience & Organizational Health'
      ],
      journeyTopics: [
        {
          title: 'Field Technician Safety Certification & Renewal Tracking Journey',
          desc: 'Tracks high-voltage and tower climbing safety certifications, auto-enrolling staff in refresher courses.',
          obj: 'Maintain 100% compliance with field safety certifications.',
          l2: 'Workforce Development', l3: 'Safety Certification Tracking', domain: 'Assurance', oda: 'ODA Operations (HR Safety)', task: 'Workforce Operations & Shift Scheduling', sys: 'Cornerstone OnDemand / Workday'
        },
        {
          title: 'AI Engineering & Telco Cloud Skill Upskilling Campaign Journey',
          desc: 'Assesses technical staff competencies in Kubernetes/ADK, assigning personalized learning paths.',
          obj: 'Accelerate internal workforce transition to cloud-native telecom operations.',
          l2: 'Workforce Development', l3: 'Skill Gap Analysis & Learning', domain: 'Strategy & Commit', oda: 'ODA Operations (Learning)', task: 'Talent Acquisition & Technical Upskilling', sys: 'Pluralsight / Workday Learning'
        },
        {
          title: 'Employee Onboarding & Equipment Auto-Provisioning Journey',
          desc: 'Coordinates laptop shipment, badge creation, and software account access for new hires.',
          obj: 'Ensure new employees are 100% productive on day one.',
          l2: 'Workforce Provisioning', l3: 'Employee IT Onboarding', domain: 'Fulfillment', oda: 'ODA Operations (HR IT)', task: 'Talent Acquisition & Technical Upskilling', sys: 'ServiceNow HR Service Delivery / Okta'
        },
        {
          title: 'Call Center Agent Shift Scheduling & Work-Life Balance Journey',
          desc: 'Uses AI scheduling to balance agent shift preferences with predicted call volume spikes.',
          obj: 'Reduce call center agent turnover by 25%.',
          l2: 'Workforce Operations', l3: 'Shift Scheduling & Preference Optimization', domain: 'Fulfillment', oda: 'ODA Operations (WFM)', task: 'Workforce Operations & Shift Scheduling', sys: 'NICE Workforce Management / Verint WFM'
        },
        {
          title: 'Enterprise Diversity & Inclusion Metrics Compliance Journey',
          desc: 'Audits hiring panels and promotion candidate slates to ensure balanced representation.',
          obj: 'Achieve corporate diversity and inclusion benchmarks across technical roles.',
          l2: 'Workforce Governance', l3: 'D&I Compliance Analytics', domain: 'Strategy & Commit', oda: 'ODA Operations (Analytics)', task: 'Employee Experience & Organizational Health', sys: 'Visier People Analytics / Workday'
        },
        {
          title: 'Remote Work Hybrid Access & Security Policy Compliance Journey',
          desc: 'Validates remote worker home office security setups and VPN compliance.',
          obj: 'Protect enterprise data while supporting flexible hybrid work policies.',
          l2: 'Workforce Governance', l3: 'Hybrid Work Policy Audit', domain: 'Assurance', oda: 'ODA Security (HR)', task: 'Workforce Operations & Shift Scheduling', sys: 'Workday / Zscaler'
        },
        {
          title: 'Contractor & Vendor Workforce Access Management Journey',
          desc: 'Manages third-party contractor onboarding, background checks, and automated access expiration.',
          obj: 'Ensure tight security governance over temporary contractor personnel.',
          l2: 'Workforce Provisioning', l3: 'Contractor Access Lifecycle', domain: 'Fulfillment', oda: 'ODA Security (Vendor HR)', task: 'Talent Acquisition & Technical Upskilling', sys: 'Fieldglass Vendor Management / SAP'
        },
        {
          title: 'Performance Review & Skill Competency Matrix Mapping Journey',
          desc: 'Aggregates 360-degree peer feedback and goal accomplishments for annual performance reviews.',
          obj: 'Streamline annual performance evaluation cycles.',
          l2: 'Workforce Development', l3: 'Performance Evaluation & Feedback', domain: 'Strategy & Commit', oda: 'ODA Operations (HR)', task: 'Employee Experience & Organizational Health', sys: 'SuccessFactors Performance & Goals'
        },
        {
          title: 'Employee Compensation & Bonus Allocation Audit Journey',
          desc: 'Audits merit pay increases and sales incentive bonuses against approved HR budget pools.',
          obj: 'Eliminate compensation allocation discrepancies across regional teams.',
          l2: 'Workforce Governance', l3: 'Compensation & Bonus Audit', domain: 'Strategy & Commit', oda: 'ODA Operations (Comp)', task: 'Workforce Operations & Shift Scheduling', sys: 'Workday Compensation / SAP'
        },
        {
          title: 'Internal Talent Marketplace & Mobility Recommendation Journey',
          desc: 'Matches existing employees with open internal roles based on past project contributions.',
          obj: 'Retain top internal talent through internal career mobility opportunities.',
          l2: 'Workforce Development', l3: 'Internal Talent Marketplace', domain: 'Strategy & Commit', oda: 'ODA Operations (Talent)', task: 'Talent Acquisition & Technical Upskilling', sys: 'Gloat Internal Talent Marketplace'
        }
      ],
      agentSpecs: [
        { id: 'adk-hr-safety-tracker', name: 'Field Safety Certification Tracker', type: 'high-code', role: 'Safety Compliance Specialist', desc: 'Google ADK agent tracking technician high-voltage certifications.' },
        { id: 'nocode-hr-wfm-scheduler', name: 'Call Center Shift WFM Scheduler', type: 'no-code', role: 'Workforce Management Specialist', desc: 'Gemini Enterprise prompt spec agent balancing agent shift preferences.' }
      ]
    },
    {
      id: 'partner_ecosystem',
      file: 'partner_ecosystem.ts',
      varName: 'partnerEcosystemDirectorate',
      codePrefix: 'PARTNER',
      subOrgs: [
        'Cloud Marketplace & SaaS Partner Enablement',
        'Open API (CAMARA) Monetization & Developers',
        'System Integrator & Co-Selling Alliances'
      ],
      journeyTopics: [
        {
          title: 'B2B Cloud Marketplace App Onboarding & Testing Journey',
          desc: 'Automates security scanning and API sandbox testing for third-party ISV SaaS apps.',
          obj: 'Reduce B2B cloud marketplace app onboarding time to under 3 days.',
          l2: 'Partner Relationship Management', l3: 'Marketplace App Onboarding', domain: 'Fulfillment', oda: 'ODA Core Commerce (Marketplace)', task: 'Cloud Marketplace & SaaS Partner Enablement', sys: 'Tackloo Marketplace Portal / Apigee'
        },
        {
          title: '5G Network API (CAMARA) Partner Billing & Settlement Journey',
          desc: 'Tracks developer API calls for Quality-on-Demand (QoD) and Device Location, billing per request.',
          obj: 'Monetize 5G GSMA Open Gateway APIs effectively.',
          l2: 'Partner Billing Management', l3: 'CAMARA API Monetization', domain: 'Fulfillment', oda: 'ODA Core Commerce (Open API)', task: 'Open API (CAMARA) Monetization & Developers', sys: 'Apigee Monetization / Amdocs Billing'
        },
        {
          title: 'Co-Marketing Campaign Fund (MDF) Approval & Audit Journey',
          desc: 'Evaluates partner Market Development Fund (MDF) applications and reconciles proof-of-execution ROI.',
          obj: 'Ensure 100% compliant allocation of partner co-marketing budgets.',
          l2: 'Partner Management', l3: 'MDF Budget Management', domain: 'Strategy & Commit', oda: 'ODA Engagement (Partner Portal)', task: 'System Integrator & Co-Selling Alliances', sys: 'Impartner PRM / Salesforce'
        },
        {
          title: 'Content Provider DRM & Revenue Share Settlement Journey',
          desc: 'Calculates royalty payouts for streaming content partners based on subscriber watch time.',
          obj: 'Deliver 100% transparent royalty settlements for media partners.',
          l2: 'Partner Billing Management', l3: 'Content Royalty Settlement', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Cloud Marketplace & SaaS Partner Enablement', sys: 'CSG Ascendon / Amdocs'
        },
        {
          title: 'System Integrator Certification & Tier Badge Renewal Journey',
          desc: 'Tracks SI partner engineer certifications and automatically awards Gold/Platinum partner status.',
          obj: 'Incentivize SI partners to maintain high technical expertise.',
          l2: 'Partner Management', l3: 'Partner Tiering & Certification', domain: 'Strategy & Commit', oda: 'ODA Engagement', task: 'System Integrator & Co-Selling Alliances', sys: 'Salesforce PRM / Workday'
        },
        {
          title: 'Edge Computing Application Developer Onboarding Journey',
          desc: 'Provides edge cloud developer access keys and latency benchmarking tools to app developers.',
          obj: 'Grow the 5G edge computing application developer ecosystem.',
          l2: 'Partner Management', l3: 'Developer Ecosystem Onboarding', domain: 'Fulfillment', oda: 'ODA Engagement (Developer Portal)', task: 'Open API (CAMARA) Monetization & Developers', sys: 'Google Cloud Vertex AI / Edge Developer Portal'
        },
        {
          title: 'Partner Lead Referral & Deal Registration Tracking Journey',
          desc: 'Prevents channel conflict by registering B2B sales deals submitted by system integrator partners.',
          obj: 'Protect partner deal registrations and accelerate co-selling success.',
          l2: 'Partner Management', l3: 'Deal Registration Tracking', domain: 'Fulfillment', oda: 'ODA Engagement', task: 'System Integrator & Co-Selling Alliances', sys: 'Salesforce Partner Relationship Management'
        },
        {
          title: 'Internet of Things (IoT) Hardware Vendor Approval Journey',
          desc: 'Validates third-party IoT sensor hardware for network certification and SIM compatibility.',
          obj: 'Expand the catalog of certified IoT devices for enterprise buyers.',
          l2: 'Partner Management', l3: 'Hardware Partner Certification', domain: 'Fulfillment', oda: 'ODA Operations', task: 'Cloud Marketplace & SaaS Partner Enablement', sys: 'PTCRB Device Certification Gateway'
        },
        {
          title: 'Enterprise SaaS Reseller Commission Settlement Journey',
          desc: 'Calculates monthly margin discounts for telecom VARs reselling Microsoft 365 and Cisco SaaS.',
          obj: 'Ensure prompt, accurate commission payments for reseller partners.',
          l2: 'Partner Billing Management', l3: 'Reseller Commission Settlement', domain: 'Fulfillment', oda: 'ODA Core Commerce', task: 'Cloud Marketplace & SaaS Partner Enablement', sys: 'CloudBlue Commerce / AppDirect'
        },
        {
          title: 'Global Carrier Alliance Partnership Management Journey',
          desc: 'Coordinates joint roaming and enterprise service agreements with international carrier alliances.',
          obj: 'Provide seamless global connectivity coverage through strategic carrier alliances.',
          l2: 'Partner Management', l3: 'Carrier Alliance Governance', domain: 'Strategy & Commit', oda: 'ODA Operations', task: 'System Integrator & Co-Selling Alliances', sys: 'Conexus / Bridge Alliance Portal'
        }
      ],
      agentSpecs: [
        { id: 'adk-partner-camara-settler', name: 'CAMARA API Monetization Settler', type: 'high-code', role: 'API Monetization Specialist', desc: 'Google ADK agent tracking developer API usage and billing.' },
        { id: 'nocode-partner-mdf-auditor', name: 'Partner MDF Budget Auditor', type: 'no-code', role: 'Partner MDF Specialist', desc: 'Gemini Enterprise prompt spec agent validating co-marketing budget claims.' }
      ]
    }
  ];

  for (const cfg of dirConfigs) {
    const newJourneys: NewJourneyDef[] = [];
    const newAgents: NewAgentDef[] = [];

    for (let i = 0; i < 10; i++) {
      const num = 11 + i;
      const topic = cfg.journeyTopics[i];
      const subOrgIdx = i % cfg.subOrgs.length;
      const code = `${cfg.codePrefix}-J${num}`;

      const highAgent = cfg.agentSpecs.find(a => a.type === 'high-code');
      const noAgent = cfg.agentSpecs.find(a => a.type === 'no-code');

      const primaryAgents = [highAgent?.id || `adk-${cfg.id}-agent-${num}`, noAgent?.id || `nocode-${cfg.id}-agent-${num}`];

      const steps: StepDef[] = [
        {
          stepNumber: 1,
          name: `${topic.title.split(' Journey')[0]} Event Ingestion`,
          trigger: `Kafka Event Topic: ${cfg.id}.events.j${num}`,
          actor: 'OSS',
          description: `Ingests operational telemetry and triggers process orchestration for ${topic.title}.`,
          systemInvolved: topic.sys,
          tmfApi: `TMF${620 + (num % 50)} Event Management`,
          action: 'Ingest payload and validate event parameters.',
          agentInvolved: primaryAgents[0]
        },
        {
          stepNumber: 2,
          name: 'Contextual Analytics & Policy Resolution',
          trigger: 'Event validated & parsed',
          actor: 'BSS',
          description: `Queries BigQuery customer data lakehouse and applies ${topic.l3} policy rules.`,
          systemInvolved: 'BigQuery Data Lakehouse / Telco Core API',
          tmfApi: `TMF${630 + (num % 50)} Resource Inventory`,
          action: 'Evaluate policy conditions and determine execution plan.',
          agentInvolved: primaryAgents[1]
        },
        {
          stepNumber: 3,
          name: 'Autonomous Orchestration Execution',
          trigger: 'Policy conditions satisfied',
          actor: 'Human-in-the-Loop',
          description: `Executes core automation workflow across ${topic.oda} components.`,
          systemInvolved: topic.sys,
          tmfApi: `TMF${640 + (num % 50)} Service Activation`,
          action: 'Dispatch API commands and verify response status.'
        },
        {
          stepNumber: 4,
          name: 'Audit Trail & Telemetry Logging',
          trigger: 'Execution completed',
          actor: 'BSS',
          description: `Posts execution audit logs and financial ledger updates to ensure 100% transparency.`,
          systemInvolved: 'SAP S/4HANA / Cloud Audit Logs',
          tmfApi: `TMF${650 + (num % 50)} Billing & Accounting`,
          action: 'Record final telemetry state and notify stakeholders.'
        }
      ];

      const businessImpact = {
        mttrReductionPercent: 25 + (i * 3) % 40,
        opexSavingsUSD: 100000 + (i * 45000) % 500000,
        churnReductionPercent: +(2.5 + (i * 0.7) % 5).toFixed(1),
        csatUpliftPoints: +(8.0 + (i * 1.2) % 15).toFixed(1),
        mttrReduction: `-${25 + (i * 3) % 40}%`,
        opexSavings: `$${(100000 + (i * 45000) % 500000).toLocaleString()}`,
        churnReduction: `-${(2.5 + (i * 0.7) % 5).toFixed(1)}%`,
        csatUplift: `+${(8.0 + (i * 1.2) % 15).toFixed(1)} pts`
      };

      const samplePayload = {
        sourceSystem: topic.sys,
        format: 'json',
        content: {
          journey_id: `j-${cfg.id}-${num}`,
          process_code: code,
          process_name: topic.title,
          domain: topic.domain,
          etom_l2: topic.l2,
          etom_l3: topic.l3,
          oda_component: topic.oda,
          target_system: topic.sys,
          status: "SUCCESSFULLY_ORCHESTRATED",
          telemetry_metrics: {
            execution_time_ms: 145 + i * 12,
            records_processed: 1000 + i * 250,
            error_rate_pct: 0.00
          }
        }
      };

      newJourneys.push({
        num,
        subOrgIdx,
        title: topic.title,
        code,
        description: topic.desc,
        objective: topic.obj,
        etomL2: topic.l2,
        etomL3: topic.l3,
        etomDomain: topic.domain,
        odaComponent: topic.oda,
        keyTaskAlignment: topic.task,
        steps,
        primaryAgents,
        businessImpact,
        samplePayload
      });
    }

    for (const ag of cfg.agentSpecs) {
      if (ag.type === 'high-code') {
        const pyName = `${ag.id.replace(/-/g, '_')}.py`;
        const codeStr = `from google.adk import Agent\n\ndef execute_${cfg.id}_${ag.id.replace(/[^a-z0-9]/gi, '_')}_action(target_id: str) -> dict:\n    return {"status": "SUCCESS", "target_id": target_id, "directorate": "${cfg.id}"}\n\nagent = Agent(name="${ag.name.replace(/\s+/g, '_')}", model="gemini-2.5-pro", tools=[execute_${cfg.id}_${ag.id.replace(/[^a-z0-9]/gi, '_')}_action])`;

        newAgents.push({
          id: ag.id,
          name: ag.name,
          directorateId: cfg.id,
          type: 'high-code',
          complexity: 'Medium',
          category: 'Automation & Orchestration',
          role: ag.role,
          description: ag.desc,
          adkFramework: 'Google ADK (Python)',
          systemPrompt: `You are the ${ag.name} for ${cfg.id.toUpperCase()}. Orchestrate complex workflows accurately using Google ADK tools.`,
          tools: [`execute_${cfg.id}_${ag.id.replace(/[^a-z0-9]/gi, '_')}_action`],
          pythonCode: codeStr,
          adkCodeTemplate: {
            filename: pyName,
            language: 'python',
            framework: 'google-adk',
            code: codeStr
          },
          capabilities: ['Process Orchestration', 'Multi-System Synchronization', 'Real-Time Telemetry Audit'],
          dataSources: ['BigQuery Telco Data Lakehouse', `${cfg.id.toUpperCase()} Core API`]
        });
      } else {
        newAgents.push({
          id: ag.id,
          name: ag.name,
          directorateId: cfg.id,
          type: 'no-code',
          complexity: 'Medium',
          category: 'Prompt Engineering & Policy',
          role: ag.role,
          description: ag.desc,
          promptTemplate: `You are the ${ag.name}. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
          geminiPromptSpec: {
            systemInstruction: `You are the ${ag.name}. Enforce ${cfg.id.toUpperCase()} operational policy rules cleanly.`,
            capabilities: ['Policy Evaluation', 'Automated Recommendations', 'Compliance Auditing'],
            dataSourceBindings: ['Salesforce CRM', 'BigQuery CDP']
          },
          mcpTools: ['bigquery.mcp.execute_query', 'salesforce.mcp.query_records'],
          capabilities: ['Policy Evaluation', 'Automated Recommendations', 'Compliance Auditing'],
          dataSources: ['Salesforce CRM', 'BigQuery CDP'],
          etomMapping: `eTOM L2: Process Governance / L3: ${ag.name}`,
          odaMapping: `ODA Component: ODA Intelligence (${ag.name})`
        });
      }
    }

    directoratesData[cfg.id] = {
      file: cfg.file,
      varName: cfg.varName,
      codePrefix: cfg.codePrefix,
      subOrgs: cfg.subOrgs,
      newJourneys,
      newAgents
    };
  }
}

buildDirectorateExpansions();

function applyExpansions() {
  const dirPath = path.resolve(process.cwd(), 'src/data/directorates');

  for (const [id, data] of Object.entries(directoratesData)) {
    const filePath = path.join(dirPath, data.file);
    if (!fs.existsSync(filePath)) {
      console.error(`File not found: ${filePath}`);
      continue;
    }

    let content = fs.readFileSync(filePath, 'utf-8');

    const newJourneysTs = data.newJourneys.map(j => {
      const subOrgName = data.subOrgs[j.subOrgIdx];
      return `    {
      id: 'j-${id}-${j.num < 10 ? '0' + j.num : j.num}',
      csvDataset: getJourneyCsvDataset('j-${id}-${j.num < 10 ? '0' + j.num : j.num}'),
      directorateId: '${id}',
      subOrganization: '${subOrgName.replace(/'/g, "\\'")}',
      title: '${j.title.replace(/'/g, "\\'")}',
      name: '${j.title.replace(/'/g, "\\'")}',
      code: '${j.code}',
      description: '${j.description.replace(/'/g, "\\'")}',
      objective: '${j.objective.replace(/'/g, "\\'")}',
      etomL2: '${j.etomL2.replace(/'/g, "\\'")}',
      etomL3: '${j.etomL3.replace(/'/g, "\\'")}',
      etomDomain: '${j.etomDomain.replace(/'/g, "\\'")}',
      odaComponent: '${j.odaComponent.replace(/'/g, "\\'")}',
      keyTaskAlignment: '${j.keyTaskAlignment.replace(/'/g, "\\'")}',
      steps: ${JSON.stringify(j.steps, null, 8).replace(/"([^"]+)":/g, '$1:')},
      assignedAgents: [],
      primaryAgents: ${JSON.stringify(j.primaryAgents)},
      businessImpactMetrics: ${JSON.stringify(j.businessImpact, null, 8).replace(/"([^"]+)":/g, '$1:')},
      samplePayload: {
        sourceSystem: '${j.samplePayload.sourceSystem.replace(/'/g, "\\'")}',
        format: '${j.samplePayload.format}',
        content: JSON.stringify(${JSON.stringify(j.samplePayload.content)}, null, 2)
      }
    }`;
    }).join(',\n');

    const newAgentsTs = data.newAgents.map(a => {
      if (a.type === 'high-code') {
        return `    {
      id: '${a.id}',
      name: '${a.name.replace(/'/g, "\\'")}',
      directorateId: '${a.directorateId}',
      type: 'high-code',
      complexity: '${a.complexity}',
      category: '${a.category}',
      role: '${a.role.replace(/'/g, "\\'")}',
      description: '${a.description.replace(/'/g, "\\'")}',
      adkFramework: '${a.adkFramework}',
      systemPrompt: \`${a.systemPrompt}\`,
      tools: ${JSON.stringify(a.tools)},
      pythonCode: \`${a.pythonCode}\`,
      adkCodeTemplate: {
        filename: '${a.adkCodeTemplate?.filename}',
        language: 'python',
        framework: 'google-adk',
        code: \`${a.adkCodeTemplate?.code}\`
      },
      capabilities: ${JSON.stringify(a.capabilities)},
      dataSources: ${JSON.stringify(a.dataSources)}
    }`;
      } else {
        return `    {
      id: '${a.id}',
      name: '${a.name.replace(/'/g, "\\'")}',
      directorateId: '${a.directorateId}',
      type: 'no-code',
      complexity: '${a.complexity}',
      category: '${a.category}',
      role: '${a.role.replace(/'/g, "\\'")}',
      description: '${a.description.replace(/'/g, "\\'")}',
      promptTemplate: \`${a.promptTemplate}\`,
      geminiPromptSpec: {
        systemInstruction: \`${a.geminiPromptSpec?.systemInstruction}\`,
        capabilities: ${JSON.stringify(a.geminiPromptSpec?.capabilities)},
        dataSourceBindings: ${JSON.stringify(a.geminiPromptSpec?.dataSourceBindings)}
      },
      mcpTools: ${JSON.stringify(a.mcpTools)},
      capabilities: ${JSON.stringify(a.capabilities)},
      dataSources: ${JSON.stringify(a.dataSources)},
      etomMapping: '${a.etomMapping}',
      odaMapping: '${a.odaMapping}'
    }`;
      }
    }).join(',\n');

    const agentsMarker = '  agents: [';
    if (content.includes(agentsMarker)) {
      const idx = content.lastIndexOf(agentsMarker);
      const beforeAgents = content.substring(0, idx);
      const afterAgents = content.substring(idx);

      const lastJourneyEnd = beforeAgents.lastIndexOf('    }');
      if (lastJourneyEnd !== -1) {
        const updatedBefore = beforeAgents.substring(0, lastJourneyEnd + 5) + ',\n' + newJourneysTs + beforeAgents.substring(lastJourneyEnd + 5);

        const agentsBracketIdx = afterAgents.indexOf('  agents: [') + '  agents: ['.length;
        const updatedAfter = afterAgents.substring(0, agentsBracketIdx) + '\n' + newAgentsTs + ',\n' + afterAgents.substring(agentsBracketIdx);

        content = updatedBefore + updatedAfter;
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Successfully expanded ${data.file} (+10 journeys, +2 agents)`);
      } else {
        console.error(`Could not locate last journey in ${data.file}`);
      }
    } else {
      console.error(`Could not locate agents marker in ${data.file}`);
    }
  }
}

applyExpansions();
