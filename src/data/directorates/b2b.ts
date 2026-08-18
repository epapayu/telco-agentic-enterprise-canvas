import type { Directorate } from '../types.ts';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const b2bDirectorate: Directorate = {
  id: 'b2b',
  name: 'Enterprise B2B & Vertical Solutions',
  title: 'Enterprise B2B & Vertical Solutions',
  code: 'B2B',
  acronym: 'B2B',
  icon: 'Building2',
  color: 'from-blue-600 to-indigo-700',
  bgGlow: 'rgba(37, 99, 235, 0.15)',
  description: 'Delivers high-margin B2B solutions including multi-site SD-WAN, private 5G, IoT fleet management, and cloud direct interconnects to Fortune 500 enterprises.',
  leadRole: 'Chief Enterprise Officer (VP B2B)',
  leaderTitle: 'VP Enterprise B2B',
  subOrganizations: [
    'Enterprise Solution Architecture & CPQ Sales',
    'Enterprise SD-WAN & Managed Corporate Services',
    'Private 5G, MEC & Industrial IoT Solutions',
    'Enterprise SLA Engineering & VIP Operations'
  ],
  kpis: [
    { name: 'B2B ARR Growth', value: '$420M', trend: '+14.2%' },
    { name: 'Quote-to-Cash Cycle', value: '2.4 days', trend: '-5.1 days' },
    { name: 'Enterprise SLA Compliance', value: '99.98%', trend: 'Met Target' }
  ],
  keyObjectives: [
    'Expand Enterprise B2B Revenue to 35% of Total Group Portfolio',
    'Automate Complex Multi-Site CPQ & Service Contracting',
    'Scale Industrial IoT Managed Connections to 10M Units'
  ],
  keyTasks: [
    'Automated B2B CPQ Pricing & Multi-Tier Executive Discount Approval',
    'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
    'Enterprise SLA Guarantee Audit & Credit Penalty Calculation'
  ],
  etomFocus: ['Business Relationship Management', 'Selling', 'Service Level Agreement Management'],
  odaFocus: ['ODA Core Commerce (B2B CPQ)', 'ODA Production (Virtual Network Functions)'],
  journeys: [
    {
      id: 'j-b2b-01',
      csvDataset: getJourneyCsvDataset('j-b2b-01'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SD-WAN & Managed Corporate Services',
      title: 'Multi-Site SD-WAN & SASE Enterprise Onboarding Journey',
      name: 'Multi-Site SD-WAN & SASE Enterprise Onboarding Journey',
      code: 'B2B-J01',
      description: 'Zero-touch provisioning of Fortinet/Cisco SD-WAN VNF nodes across 50 regional branch offices for retail banking client.',
      objective: 'Reduce 50-site enterprise network deployment timeframe from 8 weeks to 2 hours.',
      etomL2: 'Service Configuration & Activation',
      etomL3: 'SD-WAN Edge Node Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Network Function Virtualization)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Enterprise Contract Signature Event',
          trigger: 'Bank signs $1.2M annual SD-WAN agreement in Salesforce',
          actor: 'BSS',
          description: 'Receive multi-site branch location list (50 postcodes).',
          systemInvolved: 'Salesforce CPQ / Amdocs Enterprise BSS',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Trigger enterprise onboarding workflow.',
          agentInvolved: 'nocode-b2b-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Virtual VNF Edge Configuration Render',
          trigger: 'Location list parsed',
          actor: 'BSS',
          description: 'Generate IPsec tunnel configs, BGP routing tables, and SASE firewall policy rules.',
          systemInvolved: 'Fortinet FortiManager / Cisco vManage',
          action: 'Generate zero-touch provisioning (ZTP) templates.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-b2b-sdwan-provisioner'
        },
        {
          stepNumber: 3,
          name: 'ZTP Activation & Encryption Verification',
          trigger: 'Branch CPE hardware plugged in by field team',
          actor: 'Network',
          description: 'CPE downloads encrypted ZTP config file and establishes IPsec mesh to primary data center.',
          systemInvolved: 'FortiManager ZTP Cloud Server',
          action: 'Verify dual-active WAN link health.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-sdwan-provisioner', 'nocode-b2b-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 45,
        opexSavingsUSD: 500000,
        churnReductionPercent: 6.5,
        csatUpliftPoints: 9,
        mttrReduction: '-45%',
        opexSavings: '$500,000',
        churnReduction: '-6.5%',
        csatUplift: '+9 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce CPQ & Fortinet FortiManager',
        format: 'json',
        content: JSON.stringify({
          enterprise_account: "BANK-GLOBAL-TRUST",
          sites_count: 50,
          primary_wan: "1Gbps Direct Fiber",
          secondary_wan: "5G Business Backup",
          sase_security_profile: "FINANCIAL_STRICT_ZERO_TRUST",
          ztp_activation_status: "50_NODES_ACTIVE",
          total_contract_value_usd: 1200000
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-02',
      csvDataset: getJourneyCsvDataset('j-b2b-02'),
      directorateId: 'b2b',
      subOrganization: 'Private 5G, MEC & Industrial IoT Solutions',
      title: 'B2B CPQ Automated RFQ Pricing & Discount Approval Journey',
      name: 'B2B CPQ Automated RFQ Pricing & Discount Approval Journey',
      code: 'B2B-J02',
      description: 'Parses complex 200-page enterprise RFQ requirements, calculates fiber build CapEx, and routes steep discount requests (> 25%) to VP B2B.',
      objective: 'Accelerate RFQ response speed from 14 days to 15 minutes with dynamic margin protection.',
      etomL2: 'Selling',
      etomL3: 'B2B CPQ & Margin Optimization',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Core Commerce (B2B CPQ)',
      keyTaskAlignment: 'Automated B2B CPQ Pricing & Multi-Tier Executive Discount Approval',
      steps: [
        {
          stepNumber: 1,
          name: 'Enterprise RFQ Document Ingest',
          trigger: 'Sales Rep uploads PDF RFQ from logistics client',
          actor: 'BSS',
          description: 'Extract requested bandwidth, SLA tier (99.99%), and location postcodes using Document AI.',
          systemInvolved: 'Google Cloud Document AI / Salesforce CPQ',
          action: 'Parse RFQ line item requirements.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-b2b-lead-triage'
        },
        {
          stepNumber: 2,
          name: 'Fiber Build CapEx & Margin Calculation',
          trigger: 'Line items parsed',
          actor: 'BSS',
          description: 'Query GIS fiber map to calculate distance from nearest splice point and estimate trenching costs.',
          systemInvolved: 'SpatialNet GIS / SAP S/4HANA Finance',
          action: 'Calculate Net Present Value (NPV) and target IRR.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-b2b-cpq-architect'
        },
        {
          stepNumber: 3,
          name: 'Executive Discount Approval Dispatch',
          trigger: 'Discount request exceeds 25% margin threshold',
          actor: 'Human-in-the-Loop',
          description: 'Send interactive Slack/Teams approval card to VP B2B with margin impact summary.',
          systemInvolved: 'Slack Enterprise / Salesforce Approval Workflow',
          action: 'Obtain VP B2B e-signature on custom quote.',
          tmfApi: 'TMF622 Product Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-cpq-architect', 'nocode-b2b-lead-triage'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.9,
        opexSavingsUSD: 610000,
        churnReductionPercent: 6.1,
        csatUpliftPoints: 9.8,
        mttrReduction: '-48.9%',
        opexSavings: '$610,000',
        churnReduction: '-6.1%',
        csatUplift: '+9.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Salesforce CPQ & SpatialNet GIS',
        format: 'json',
        content: JSON.stringify({
          rfq_id: "RFQ-LOGISTICS-2026-90",
          client_name: "Apex Logistics Global",
          requested_service: "Dedicated 10Gbps Dark Fiber Ring",
          fiber_trenching_required_meters: 450,
          capex_build_cost_usd: 68000,
          standard_mrc_usd: 8500,
          requested_discount_pct: 28.0,
          approval_route: "VP_B2B_EXECUTIVE_APPROVAL_REQUIRED",
          calculated_irr_pct: 19.4
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-03',
      csvDataset: getJourneyCsvDataset('j-b2b-03'),
      directorateId: 'b2b',
      subOrganization: 'Private 5G, MEC & Industrial IoT Solutions',
      title: 'Industrial IoT Fleet Connectivity Management Journey',
      name: 'Industrial IoT Fleet Connectivity Management Journey',
      code: 'B2B-J03',
      description: 'Manages multi-country roaming SIM profiles for 50,000 connected shipping containers across global maritime routes.',
      objective: 'Guarantee continuous GPS tracking and climate monitoring for refrigerated pharmaceutical containers.',
      etomL2: 'Service Operations',
      etomL3: 'IoT Fleet Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (IoT Connectivity)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Container Departure Geofence Trigger',
          trigger: 'IoT SIM connects to Port of Rotterdam LTE-M network',
          actor: 'Network',
          description: 'Detect container entering international transit corridor.',
          systemInvolved: 'Cisco Jasper IoT Control Center / Nokia IMPACT',
          action: 'Switch SIM profile to Global Roaming Data Bucket.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'nocode-b2b-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Refrigeration Sensor Anomaly Telemetry',
          trigger: 'Container #CONT-8802 temperature rises above 4°C limit',
          actor: 'BSS',
          description: 'Ingest MQTT telemetry stream from container temperature sensor.',
          systemInvolved: 'Google Cloud IoT Core / BigQuery Engine',
          tmfApi: 'TMF688 Event Management',
          action: 'Raise urgent perishable cargo breach alert.',
          agentInvolved: 'adk-b2b-iot-fleet-monitor'
        },
        {
          stepNumber: 3,
          name: 'Port Logistics Dispatch Notification',
          trigger: 'Alert raised',
          actor: 'Human-in-the-Loop',
          description: 'Dispatch immediate maintenance request to destination port team via API webhook.',
          systemInvolved: 'Maersk Logistics API / Salesforce Service Cloud',
          action: 'Schedule priority technician inspection on arrival.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-iot-fleet-monitor', 'nocode-b2b-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 52.8,
        opexSavingsUSD: 720000,
        churnReductionPercent: 5.6,
        csatUpliftPoints: 10.6,
        mttrReduction: '-52.8%',
        opexSavings: '$720,000',
        churnReduction: '-5.6%',
        csatUplift: '+10.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Cisco Jasper IoT & Google Cloud IoT',
        format: 'json',
        content: JSON.stringify({
          container_id: "CONT-PHARMA-8802",
          client_id: "CLIENT-NOVARTIS-GLOBAL",
          iccid: "893104109920192837",
          current_location: "Port of Rotterdam",
          current_temp_celsius: 6.8,
          max_allowed_temp_celsius: 4.0,
          cargo_type: "TEMPERATURE_SENSITIVE_VACCINES",
          alert_status: "CRITICAL_MAINTENANCE_DISPATCHED"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-04',
      csvDataset: getJourneyCsvDataset('j-b2b-04'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise Solution Architecture & CPQ Sales',
      title: 'Dedicated Enterprise Dedicated APN Provisioning Journey',
      name: 'Dedicated Enterprise Dedicated APN Provisioning Journey',
      code: 'B2B-J04',
      description: 'Instantiates custom Access Point Name (APN) with static IP allocation and IPsec tunnel back to enterprise corporate intranet.',
      objective: 'Secure mobile workforce traffic via isolated private cellular APN in under 10 minutes.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Private Cellular APN Allocation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Network Core Configuration)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Private APN Request Ingest',
          trigger: 'Enterprise Admin requests "apn.corp-finance.telecom.com"',
          actor: 'BSS',
          description: 'Receive request for 500 employee devices requiring static IP addresses.',
          systemInvolved: 'Amdocs BSS / Salesforce B2B Portal',
          action: 'Validate account permissions and available IP subnet.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-b2b-lead-triage'
        },
        {
          stepNumber: 2,
          name: '5G Core SMF APN Entry Provisioning',
          trigger: 'Subnet assigned',
          actor: 'Network',
          description: 'Create DNN (Data Network Name) entry on Session Management Function (SMF) and RADIUS server.',
          systemInvolved: 'Ericsson 5G SMF / Cisco Prime Access Registrar',
          action: 'Bind APN to enterprise IPsec Gateway.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-b2b-apn-provisioner'
        },
        {
          stepNumber: 3,
          name: 'OTA Device Profile Push',
          trigger: 'APN live on SMF',
          actor: 'Network',
          description: 'Push MDM payload to corporate devices to automatically configure enterprise APN settings.',
          systemInvolved: 'Microsoft Intune / VMware Workspace ONE',
          action: 'Complete enterprise device fleet configuration.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-apn-provisioner', 'nocode-b2b-lead-triage'],
      businessImpactMetrics: {
        mttrReductionPercent: 56.7,
        opexSavingsUSD: 835000,
        churnReductionPercent: 5.2,
        csatUpliftPoints: 11.3,
        mttrReduction: '-56.7%',
        opexSavings: '$835,000',
        churnReduction: '-5.2%',
        csatUplift: '+11.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Ericsson SMF & Microsoft Intune',
        format: 'json',
        content: JSON.stringify({
          enterprise_id: "ENT-FINANCE-CORP",
          apn_name: "apn.corp-finance.telecom.com",
          allocated_subnet: "10.192.0.0/20",
          static_ip_range: "10.192.0.10 - 10.192.1.250",
          ipsec_gateway_ip: "198.51.100.45",
          devices_provisioned: 500,
          status: "APN_LIVE_AND_ROUTING"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-05',
      csvDataset: getJourneyCsvDataset('j-b2b-05'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SD-WAN & Managed Corporate Services',
      title: 'Enterprise SLA Breach Dispute & Penalty Calculation Journey',
      name: 'Enterprise SLA Breach Dispute & Penalty Calculation Journey',
      code: 'B2B-J05',
      description: 'Audits multi-site connectivity availability logs following regional outage and calculates automatic contract penalty bill credits.',
      objective: 'Automate SLA penalty processing to maintain enterprise trust and compliance.',
      etomL2: 'Service Level Agreement Management',
      etomL3: 'SLA Breach Penalty Calculation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Service Management (SLA Governance)',
      keyTaskAlignment: 'Enterprise SLA Guarantee Audit & Credit Penalty Calculation',
      steps: [
        {
          stepNumber: 1,
          name: 'Dispute Claim Submission',
          trigger: 'Enterprise Client files claim for 99.5% monthly uptime (Contract: 99.99%)',
          actor: 'BSS',
          description: 'Receive ticket claim via Enterprise Support Portal.',
          systemInvolved: 'Salesforce Service Cloud B2B',
          action: 'Retrieve network probe logs for affected circuits.',
          tmfApi: 'TMF621 Trouble Ticket',
          agentInvolved: 'nocode-b2b-sla-reporter'
        },
        {
          stepNumber: 2,
          name: 'Net Uptime Calculation Audit',
          trigger: 'Probe logs retrieved',
          actor: 'OSS',
          description: 'Calculate net downtime minutes excluding scheduled maintenance windows.',
          systemInvolved: 'BigQuery Network Data Lake',
          action: 'Determine SLA breach of 142 minutes.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-b2b-sla-auditor'
        },
        {
          stepNumber: 3,
          name: 'Automated Credit Penalty Posting',
          trigger: 'Breach confirmed',
          actor: 'BSS',
          description: 'Post 15% monthly billing credit ($12,400) to SAP invoice ledger.',
          systemInvolved: 'SAP S/4HANA Finance / Amdocs BSS',
          action: 'Issue formal SLA resolution report to client CIO.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-sla-auditor', 'nocode-b2b-sla-reporter'],
      businessImpactMetrics: {
        mttrReductionPercent: 60.6,
        opexSavingsUSD: 945000,
        churnReductionPercent: 4.7,
        csatUpliftPoints: 12.1,
        mttrReduction: '-60.6%',
        opexSavings: '$945,000',
        churnReduction: '-4.7%',
        csatUplift: '+12.1 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery Data Lake & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          ticket_id: "TICK-B2B-90182",
          client_name: "Global Retail Holdings",
          contracted_uptime_pct: 99.99,
          measured_uptime_pct: 99.52,
          unexcused_downtime_minutes: 142,
          penalty_clause: "15%_MONTHLY_MRC_CREDIT",
          calculated_credit_usd: 12400.00,
          status: "CREDIT_APPROVED_AND_POSTED"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-06',
      csvDataset: getJourneyCsvDataset('j-b2b-06'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SLA Engineering & VIP Operations',
      title: 'B2B Managed Security Service (MSSP) Log Ingestion Journey',
      name: 'B2B Managed Security Service (MSSP) Log Ingestion Journey',
      code: 'B2B-J06',
      description: 'Ingests firewall security logs from 200 corporate clients, correlates threat patterns, and blocks zero-day malware vectors.',
      objective: 'Provide turnkey Managed SOC protection for B2B enterprise customers.',
      etomL2: 'Security Management',
      etomL3: 'MSSP Threat Correlation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Security Operations)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Syslog Ingestion Stream',
          trigger: 'Client Fortinet firewalls stream 50,000 EPS (events/sec)',
          actor: 'Network',
          description: 'Ingest encrypted syslog stream at Telco MSSP Gateway.',
          systemInvolved: 'Palo Alto Cortex XSOAR / Splunk Enterprise Security',
          action: 'Parse firewall traffic logs.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-b2b-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Cross-Tenant Threat Correlation',
          trigger: 'Brute force SSH attack detected on 4 separate client networks',
          actor: 'BSS',
          description: 'Correlate attacker IP address (198.51.100.99) across multiple B2B tenants.',
          systemInvolved: 'Gemini MSSP Intelligence Engine',
          action: 'Flag global botnet threat vector.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'adk-b2b-mssp-analyst'
        },
        {
          stepNumber: 3,
          name: 'Automated Fleet Rule Push',
          trigger: 'Global threat identified',
          actor: 'Network',
          description: 'Push IP block rule to all 200 client firewalls simultaneously.',
          systemInvolved: 'Palo Alto Panorama / FortiManager',
          action: 'Mitigate threat fleet-wide in under 30 seconds.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-mssp-analyst', 'nocode-b2b-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 64.4,
        opexSavingsUSD: 1055000,
        churnReductionPercent: 4.3,
        csatUpliftPoints: 12.9,
        mttrReduction: '-64.4%',
        opexSavings: '$1,055,000',
        churnReduction: '-4.3%',
        csatUplift: '+12.9 pts'
      },

      samplePayload: {
        sourceSystem: 'Palo Alto XSOAR & Splunk',
        format: 'json',
        content: JSON.stringify({
          mssp_alert_id: "MSSP-2026-9018",
          affected_tenants_count: 4,
          malicious_ip: "198.51.100.99",
          attack_type: "DISTRIBUTED_SSH_BRUTE_FORCE",
          fleet_firewalls_updated: 200,
          action_taken: "GLOBAL_IP_DENY_RULE_PUSHED",
          mitigation_time_sec: 22
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-07',
      csvDataset: getJourneyCsvDataset('j-b2b-07'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise Solution Architecture & CPQ Sales',
      title: 'Smart City IoT Sensor Data Gateway Rollout Journey',
      name: 'Smart City IoT Sensor Data Gateway Rollout Journey',
      code: 'B2B-J07',
      description: 'Deploys NB-IoT connectivity for 100,000 smart water meters for municipal government client with 15-year battery life profile.',
      objective: 'Enable municipal water grid automation with 99.9% packet delivery success rate.',
      etomL2: 'Service Provisioning',
      etomL3: 'NB-IoT Smart Grid Activation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (IoT Services)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Municipal Order Bulk Registration',
          trigger: 'City of San Jose uploads 100,000 water meter IMEIs',
          actor: 'BSS',
          description: 'Register meter identities in NB-IoT device registry.',
          systemInvolved: 'Amdocs BSS / Software AG Cumulocity IoT',
          action: 'Create bulk NB-IoT subscription profiles.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-b2b-sla-reporter'
        },
        {
          stepNumber: 2,
          name: 'NB-IoT Power Saving Mode (eDRX) Configuration',
          trigger: 'Profiles created',
          actor: 'Network',
          description: 'Configure Extended Discontinuous Reception (eDRX) timer for 15-year battery life.',
          systemInvolved: 'Nokia HSS / Ericsson MME',
          action: 'Provision power-optimized subscriber profile.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-b2b-nbiot-provisioner'
        },
        {
          stepNumber: 3,
          name: 'Municipal Data Stream Webhook Setup',
          trigger: 'Devices active',
          actor: 'BSS',
          description: 'Configure real-time telemetry forwarding to City SCADA cloud.',
          systemInvolved: 'AWS IoT Core / City SCADA System',
          action: 'Initiate continuous hourly water consumption reporting.',
          tmfApi: 'TMF635 Usage Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-nbiot-provisioner', 'nocode-b2b-sla-reporter'],
      businessImpactMetrics: {
        mttrReductionPercent: 68.3,
        opexSavingsUSD: 1165000,
        churnReductionPercent: 3.8,
        csatUpliftPoints: 13.7,
        mttrReduction: '-68.3%',
        opexSavings: '$1,165,000',
        churnReduction: '-3.8%',
        csatUplift: '+13.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Software AG Cumulocity & Nokia HSS',
        format: 'json',
        content: JSON.stringify({
          client_name: "City of San Jose Municipal Water",
          meters_provisioned: 100000,
          rat_type: "NB-IoT",
          edrx_timer_val: "81.92s",
          psm_timer_val: "310_hours",
          expected_battery_life_years: 15.2,
          scada_webhook_status: "ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-08',
      csvDataset: getJourneyCsvDataset('j-b2b-08'),
      directorateId: 'b2b',
      subOrganization: 'Private 5G, MEC & Industrial IoT Solutions',
      title: 'Government Emergency Services Priority Line Allocation',
      name: 'Government Emergency Services Priority Line Allocation',
      code: 'B2B-J08',
      description: 'Provisions Wireless Priority Service (WPS) and FirstNet ARP levels for police and fire department mobile lines.',
      objective: 'Ensure emergency responder calls get 100% priority queueing during disaster events.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Emergency Priority Allocation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Government & Compliance)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'WPS Designation Order Ingest',
          trigger: 'Department of Homeland Security submits WPS authorization code',
          actor: 'BSS',
          description: 'Validate government authorization credential.',
          systemInvolved: 'Amdocs BSS / Government Portal',
          action: 'Flag 1,200 MSISDNs for priority access level.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-b2b-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'HSS Allocation Retention Priority (ARP) Update',
          trigger: 'Authorization validated',
          actor: 'Network',
          description: 'Update subscriber profile ARP to Level 1 (Highest Priority) and set Pre-emption Capability to YES.',
          systemInvolved: 'Ericsson HSS / Nokia UDM',
          action: 'Push priority profile to HSS database.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-b2b-wps-provisioner'
        },
        {
          stepNumber: 3,
          name: 'Tower Pre-emption Feature Testing',
          trigger: 'HSS updated',
          actor: 'Network',
          description: 'Execute test call verifying civilian call pre-emption on congested cell tower.',
          systemInvolved: 'O-RAN RIC / Network Test System',
          action: 'Confirm emergency call preempts civilian traffic successfully.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-wps-provisioner', 'nocode-b2b-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 72.2,
        opexSavingsUSD: 1280000,
        churnReductionPercent: 3.4,
        csatUpliftPoints: 14.4,
        mttrReduction: '-72.2%',
        opexSavings: '$1,280,000',
        churnReduction: '-3.4%',
        csatUplift: '+14.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Ericsson HSS & DHS Authorization Portal',
        format: 'json',
        content: JSON.stringify({
          government_agency: "Metropolitan Police Department",
          authorized_lines_count: 1200,
          wps_priority_level: 1,
          allocation_retention_priority: 1,
          preemption_capability: "ENABLED",
          status: "WPS_PRIORITY_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-09',
      csvDataset: getJourneyCsvDataset('j-b2b-09'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SLA Engineering & VIP Operations',
      title: 'Corporate Employee Mobility Plan Portal Provisioning',
      name: 'Corporate Employee Mobility Plan Portal Provisioning',
      code: 'B2B-J09',
      description: 'Allows corporate HR administrators to order, suspend, or upgrade employee mobile lines with custom cost center tags.',
      objective: 'Provide zero-friction self-service portal for enterprise IT managers.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'B2B Self-Service Portal Management',
      etomDomain: 'Customer Domain',
      odaComponent: 'ODA Engagement (B2B Self-Service)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Bulk HR Employee Onboarding File Ingest',
          trigger: 'HR Admin uploads Workday CSV file with 50 new hire lines',
          actor: 'BSS',
          description: 'Parse employee names, email addresses, and assigned cost centers.',
          systemInvolved: 'Enterprise B2B Self-Service Portal / ServiceNow',
          action: 'Create pending order batch.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-b2b-lead-triage'
        },
        {
          stepNumber: 2,
          name: 'eSIM QR Code Email Dispatch',
          trigger: 'Order batch created',
          actor: 'BSS',
          description: 'Generate eSIM activation QR codes and deliver welcome emails directly to employee inboxes.',
          systemInvolved: 'Thales SM-DP+ / SendGrid Email API',
          action: 'Deliver onboarding emails.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-b2b-mobility-admin'
        },
        {
          stepNumber: 3,
          name: 'Cost Center Ledger Assignment',
          trigger: 'eSIMs claimed',
          actor: 'BSS',
          description: 'Assign monthly billing line items to specific corporate GL codes.',
          systemInvolved: 'SAP S/4HANA Finance / Amdocs Billing',
          action: 'Update corporate billing hierarchy.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-mobility-admin', 'nocode-b2b-lead-triage'],
      businessImpactMetrics: {
        mttrReductionPercent: 76.1,
        opexSavingsUSD: 1390000,
        churnReductionPercent: 2.9,
        csatUpliftPoints: 15.2,
        mttrReduction: '-76.1%',
        opexSavings: '$1,390,000',
        churnReduction: '-2.9%',
        csatUplift: '+15.2 pts'
      },

      samplePayload: {
        sourceSystem: 'Workday & Enterprise B2B Portal',
        format: 'json',
        content: JSON.stringify({
          corporate_account: "DELOITTE-CONSULTING-US",
          new_hires_count: 50,
          assigned_plan: "ENTERPRISE_UNLIMITED_5G",
          cost_center_id: "CC-US-TAX-9901",
          esim_delivery_method: "EMAIL_QR_CODE",
          status: "ONBOARDING_COMPLETED"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-10',
      csvDataset: getJourneyCsvDataset('j-b2b-10'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise Solution Architecture & CPQ Sales',
      title: 'Cloud Direct Connect Subsea Bandwidth Expansion Journey',
      name: 'Cloud Direct Connect Subsea Bandwidth Expansion Journey',
      code: 'B2B-J10',
      description: 'Dynamically scales AWS DirectConnect subsea cable capacity from 10Gbps to 100Gbps for hyper-scaler client during seasonal traffic demand.',
      objective: 'Provide bandwidth-on-demand subsea interconnects with automated monthly billing.',
      etomL2: 'Service Provisioning',
      etomL3: 'Subsea Interconnect Scaling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Transport Network)',
      keyTaskAlignment: 'SD-WAN / SASE Virtual Edge Node Auto-Provisioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Bandwidth Increase Intent Ingest',
          trigger: 'AWS API requests subsea expansion on Trans-Pacific cable',
          actor: 'BSS',
          description: 'Receive API request for 100Gbps capacity boost for 30 days.',
          systemInvolved: 'Telco Interconnect API Gateway / Amdocs BSS',
          action: 'Validate optical spectrum availability.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-b2b-contract-reviewer'
        },
        {
          stepNumber: 2,
          name: 'Subsea SLTE Optical Capacity Boost',
          trigger: 'Capacity validated',
          actor: 'Network',
          description: 'Reconfigure Submarine Line Terminal Equipment (SLTE) transponders.',
          systemInvolved: 'SubCom SLTE / Ciena Waveserver 5',
          action: 'Activate additional 100G optical channels.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-b2b-subsea-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Usage-Based On-Demand Billing Record',
          trigger: 'Channels active',
          actor: 'BSS',
          description: 'Emit hourly $120/hr usage billing event to AWS inter-carrier ledger.',
          systemInvolved: 'Amdocs Wholesale Billing / SAP S/4HANA',
          action: 'Commit usage ledger transaction.',
          tmfApi: 'TMF635 Usage Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-b2b-subsea-orchestrator', 'nocode-b2b-contract-reviewer'],
      businessImpactMetrics: {
        mttrReductionPercent: 80,
        opexSavingsUSD: 1500000,
        churnReductionPercent: 2.5,
        csatUpliftPoints: 16,
        mttrReduction: '-80%',
        opexSavings: '$1,500,000',
        churnReduction: '-2.5%',
        csatUplift: '+16 pts'
      },

      samplePayload: {
        sourceSystem: 'Ciena Waveserver & AWS DirectConnect Portal',
        format: 'json',
        content: JSON.stringify({
          client_name: "Amazon Web Services",
          subsea_cable_system: "FASTER-TRANS-PACIFIC",
          origin_pop: "Tokyo_POP_01",
          destination_pop: "Oregon_POP_04",
          previous_capacity_gbps: 10,
          scaled_capacity_gbps: 100,
          hourly_rate_usd: 120.00,
          status: "100G_CHANNEL_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-b2b-11',
      csvDataset: getJourneyCsvDataset('j-b2b-11'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SD-WAN & Managed Corporate Services',
      title: 'Enterprise SD-WAN Multi-Cloud Gateways Provisioning Journey',
      name: 'Enterprise SD-WAN Multi-Cloud Gateways Provisioning Journey',
      code: 'B2B-J11',
      description: 'Deploys virtual SD-WAN edge routers and configures IPSec tunnels to AWS, Azure, and GCP.',
      objective: 'Provision enterprise multi-cloud connectivity in under 15 minutes.',
      etomL2: 'Service Fulfilling',
      etomL3: 'SD-WAN Gateway Deployment',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (SD-WAN)',
      keyTaskAlignment: 'Enterprise SD-WAN & Managed Services Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise SD-WAN Multi-Cloud Gateways Provisioning Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise SD-WAN Multi-Cloud Gateways Provisioning Journey.",
                systemInvolved: "Cisco Viptela / Fortinet Manager",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies SD-WAN Gateway Deployment policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (SD-WAN) components.",
                systemInvolved: "Cisco Viptela / Fortinet Manager",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Cisco Viptela / Fortinet Manager',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-11","process_code":"B2B-J11","process_name":"Enterprise SD-WAN Multi-Cloud Gateways Provisioning Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"SD-WAN Gateway Deployment","oda_component":"ODA Production (SD-WAN)","target_system":"Cisco Viptela / Fortinet Manager","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-12',
      csvDataset: getJourneyCsvDataset('j-b2b-12'),
      directorateId: 'b2b',
      subOrganization: 'Private 5G, MEC & Industrial IoT Solutions',
      title: 'Industrial IoT Fleet Connectivity & SIM Lifecycle Journey',
      name: 'Industrial IoT Fleet Connectivity & SIM Lifecycle Journey',
      code: 'B2B-J12',
      description: 'Provisions 10,000+ M2M eSIMs for connected logistics trucks with automated geo-fencing rules.',
      objective: 'Provide global IoT connectivity with automated data roaming controls.',
      etomL2: 'Service Fulfilling',
      etomL3: 'M2M SIM Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (IoT Portal)',
      keyTaskAlignment: 'Industrial IoT & M2M Solutions Orchestration',
      steps: [
        {
                stepNumber: 1,
                name: "Industrial IoT Fleet Connectivity & SIM Lifecycle Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Industrial IoT Fleet Connectivity & SIM Lifecycle Journey.",
                systemInvolved: "Cisco Jasper / Vodafone IoT Platform",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies M2M SIM Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (IoT Portal) components.",
                systemInvolved: "Cisco Jasper / Vodafone IoT Platform",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Cisco Jasper / Vodafone IoT Platform',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-12","process_code":"B2B-J12","process_name":"Industrial IoT Fleet Connectivity & SIM Lifecycle Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"M2M SIM Management","oda_component":"ODA Core Commerce (IoT Portal)","target_system":"Cisco Jasper / Vodafone IoT Platform","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-13',
      csvDataset: getJourneyCsvDataset('j-b2b-13'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise Solution Architecture & CPQ Sales',
      title: 'Dedicated Dark Fiber Lease Circuit Activation Journey',
      name: 'Dedicated Dark Fiber Lease Circuit Activation Journey',
      code: 'B2B-J13',
      description: 'Validates optical OTDR fiber continuity and provisions dedicated 100Gbps point-to-point links.',
      objective: 'Deliver high-capacity dedicated bandwidth for financial data centers.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Dark Fiber Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Transport)',
      keyTaskAlignment: 'Enterprise SD-WAN & Managed Services Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Dedicated Dark Fiber Lease Circuit Activation Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dedicated Dark Fiber Lease Circuit Activation Journey.",
                systemInvolved: "Ciena BluePlanet / Nokia NCE",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Dark Fiber Provisioning policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Transport) components.",
                systemInvolved: "Ciena BluePlanet / Nokia NCE",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Ciena BluePlanet / Nokia NCE',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-13","process_code":"B2B-J13","process_name":"Dedicated Dark Fiber Lease Circuit Activation Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Dark Fiber Provisioning","oda_component":"ODA Production (Transport)","target_system":"Ciena BluePlanet / Nokia NCE","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-14',
      csvDataset: getJourneyCsvDataset('j-b2b-14'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SD-WAN & Managed Corporate Services',
      title: 'Managed Secure Access Service Edge (SASE) Rollout Journey',
      name: 'Managed Secure Access Service Edge (SASE) Rollout Journey',
      code: 'B2B-J14',
      description: 'Integrates cloud firewall, zero-trust network access (ZTNA), and CASB for corporate remote workers.',
      objective: 'Enforce enterprise security policies across distributed workforces.',
      etomL2: 'Service Fulfilling',
      etomL3: 'SASE Security Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Security Edge)',
      keyTaskAlignment: 'Enterprise SD-WAN & Managed Services Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Managed Secure Access Service Edge (SASE) Rollout Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Managed Secure Access Service Edge (SASE) Rollout Journey.",
                systemInvolved: "Zscaler Internet Access / Palo Alto Prisma",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies SASE Security Provisioning policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Security Edge) components.",
                systemInvolved: "Zscaler Internet Access / Palo Alto Prisma",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Zscaler Internet Access / Palo Alto Prisma',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-14","process_code":"B2B-J14","process_name":"Managed Secure Access Service Edge (SASE) Rollout Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"SASE Security Provisioning","oda_component":"ODA Production (Security Edge)","target_system":"Zscaler Internet Access / Palo Alto Prisma","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-15',
      csvDataset: getJourneyCsvDataset('j-b2b-15'),
      directorateId: 'b2b',
      subOrganization: 'Private 5G, MEC & Industrial IoT Solutions',
      title: 'B2B SLA Availability Violation Credit Auto-Calculation Journey',
      name: 'B2B SLA Availability Violation Credit Auto-Calculation Journey',
      code: 'B2B-J15',
      description: 'Monitors MPLS circuit uptime metrics and calculates contractual SLA credit payouts automatically.',
      objective: 'Maintain transparent B2B SLA compliance and automated billing adjustments.',
      etomL2: 'Customer QoS & SLA Management',
      etomL3: 'B2B SLA Credit Calculation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Enterprise SD-WAN & Managed Services Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "B2B SLA Availability Violation Credit Auto-Calculation Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for B2B SLA Availability Violation Credit Auto-Calculation Journey.",
                systemInvolved: "ServiceNow Telecommunications Service Management",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies B2B SLA Credit Calculation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "ServiceNow Telecommunications Service Management",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'ServiceNow Telecommunications Service Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-15","process_code":"B2B-J15","process_name":"B2B SLA Availability Violation Credit Auto-Calculation Journey","domain":"Assurance","etom_l2":"Customer QoS & SLA Management","etom_l3":"B2B SLA Credit Calculation","oda_component":"ODA Core Commerce","target_system":"ServiceNow Telecommunications Service Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-16',
      csvDataset: getJourneyCsvDataset('j-b2b-16'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SLA Engineering & VIP Operations',
      title: 'Corporate Fleet APN Provisioning & Data Cap Tuning Journey',
      name: 'Corporate Fleet APN Provisioning & Data Cap Tuning Journey',
      code: 'B2B-J16',
      description: 'Configures custom APN routing and dynamic QoS policies for enterprise mobile fleets.',
      objective: 'Secure enterprise mobile traffic with dedicated private APN tunnels.',
      etomL2: 'Service Fulfilling',
      etomL3: 'Private APN Configuration',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Packet Core)',
      keyTaskAlignment: 'Industrial IoT & M2M Solutions Orchestration',
      steps: [
        {
                stepNumber: 1,
                name: "Corporate Fleet APN Provisioning & Data Cap Tuning Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Corporate Fleet APN Provisioning & Data Cap Tuning Journey.",
                systemInvolved: "Ericsson Packet Core Controller",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Private APN Configuration policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Packet Core) components.",
                systemInvolved: "Ericsson Packet Core Controller",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Ericsson Packet Core Controller',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-16","process_code":"B2B-J16","process_name":"Corporate Fleet APN Provisioning & Data Cap Tuning Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"Private APN Configuration","oda_component":"ODA Production (Packet Core)","target_system":"Ericsson Packet Core Controller","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-17',
      csvDataset: getJourneyCsvDataset('j-b2b-17'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SD-WAN & Managed Corporate Services',
      title: 'Enterprise SIP Trunking Capacity Upgrade Journey',
      name: 'Enterprise SIP Trunking Capacity Upgrade Journey',
      code: 'B2B-J17',
      description: 'Dynamically scales concurrent voice channel capacity on enterprise SBCs during peak call volume.',
      objective: 'Prevent busy signals for corporate call centers during promotional events.',
      etomL2: 'Resource Performance Management',
      etomL3: 'SIP Trunking Scaling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Voice Edge)',
      keyTaskAlignment: 'Enterprise SD-WAN & Managed Services Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise SIP Trunking Capacity Upgrade Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise SIP Trunking Capacity Upgrade Journey.",
                systemInvolved: "Ribbon SBC / Audiocodes Session Director",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies SIP Trunking Scaling policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Voice Edge) components.",
                systemInvolved: "Ribbon SBC / Audiocodes Session Director",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Ribbon SBC / Audiocodes Session Director',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-17","process_code":"B2B-J17","process_name":"Enterprise SIP Trunking Capacity Upgrade Journey","domain":"Fulfillment","etom_l2":"Resource Performance Management","etom_l3":"SIP Trunking Scaling","oda_component":"ODA Production (Voice Edge)","target_system":"Ribbon SBC / Audiocodes Session Director","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-18',
      csvDataset: getJourneyCsvDataset('j-b2b-18'),
      directorateId: 'b2b',
      subOrganization: 'Private 5G, MEC & Industrial IoT Solutions',
      title: 'Smart City Edge Computing (MEC) Node Deployment Journey',
      name: 'Smart City Edge Computing (MEC) Node Deployment Journey',
      code: 'B2B-J18',
      description: 'Instantiates containerized traffic management AI workloads on local 5G MEC edge nodes.',
      objective: 'Enable sub-5ms processing for smart city camera streams.',
      etomL2: 'Service Fulfilling',
      etomL3: 'MEC Workload Orchestration',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Edge Cloud)',
      keyTaskAlignment: 'Private 5G & Edge Computing (MEC)',
      steps: [
        {
                stepNumber: 1,
                name: "Smart City Edge Computing (MEC) Node Deployment Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Smart City Edge Computing (MEC) Node Deployment Journey.",
                systemInvolved: "Google Cloud Distributed Cloud Edge / AWS Wavelength",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies MEC Workload Orchestration policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Edge Cloud) components.",
                systemInvolved: "Google Cloud Distributed Cloud Edge / AWS Wavelength",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Google Cloud Distributed Cloud Edge / AWS Wavelength',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-18","process_code":"B2B-J18","process_name":"Smart City Edge Computing (MEC) Node Deployment Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"MEC Workload Orchestration","oda_component":"ODA Production (Edge Cloud)","target_system":"Google Cloud Distributed Cloud Edge / AWS Wavelength","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-19',
      csvDataset: getJourneyCsvDataset('j-b2b-19'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise Solution Architecture & CPQ Sales',
      title: 'Private LTE/5G Spectrum Allocation & RF Audit Journey',
      name: 'Private LTE/5G Spectrum Allocation & RF Audit Journey',
      code: 'B2B-J19',
      description: 'Audits CBRS/n77 spectrum utilization inside enterprise manufacturing plants to avoid interference.',
      objective: 'Guarantee 99.999% wireless reliability for automated guided vehicles (AGVs).',
      etomL2: 'Resource Performance Management',
      etomL3: 'Private Spectrum Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Private RAN)',
      keyTaskAlignment: 'Private 5G & Edge Computing (MEC)',
      steps: [
        {
                stepNumber: 1,
                name: "Private LTE/5G Spectrum Allocation & RF Audit Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Private LTE/5G Spectrum Allocation & RF Audit Journey.",
                systemInvolved: "Celona Orchestrator / Nokia DAC",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Private Spectrum Audit policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Private RAN) components.",
                systemInvolved: "Celona Orchestrator / Nokia DAC",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'Celona Orchestrator / Nokia DAC',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-19","process_code":"B2B-J19","process_name":"Private LTE/5G Spectrum Allocation & RF Audit Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"Private Spectrum Audit","oda_component":"ODA Production (Private RAN)","target_system":"Celona Orchestrator / Nokia DAC","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-b2b-20',
      csvDataset: getJourneyCsvDataset('j-b2b-20'),
      directorateId: 'b2b',
      subOrganization: 'Enterprise SLA Engineering & VIP Operations',
      title: 'Enterprise Bulk SIM Activation & eUICC Profile Push Journey',
      name: 'Enterprise Bulk SIM Activation & eUICC Profile Push Journey',
      code: 'B2B-J20',
      description: 'Executes bulk over-the-air (OTA) provisioning of corporate phone profiles across 5,000 employees.',
      objective: 'Streamline enterprise smartphone deployments during corporate onboarding.',
      etomL2: 'Service Fulfilling',
      etomL3: 'Bulk eUICC Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Industrial IoT & M2M Solutions Orchestration',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise Bulk SIM Activation & eUICC Profile Push Event Ingestion",
                trigger: "Kafka Event Topic: b2b.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise Bulk SIM Activation & eUICC Profile Push Journey.",
                systemInvolved: "IDEMIA Smart Connect / G+D AirOn",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-b2b-sdwan-orchestrator"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Bulk eUICC Provisioning policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-b2b-sla-auditor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "IDEMIA Smart Connect / G+D AirOn",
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
      primaryAgents: ["adk-b2b-sdwan-orchestrator","nocode-b2b-sla-auditor"],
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
        sourceSystem: 'IDEMIA Smart Connect / G+D AirOn',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-b2b-20","process_code":"B2B-J20","process_name":"Enterprise Bulk SIM Activation & eUICC Profile Push Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"Bulk eUICC Provisioning","oda_component":"ODA Core Commerce","target_system":"IDEMIA Smart Connect / G+D AirOn","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-b2b-sdwan-orchestrator',
      name: 'Multi-Cloud SD-WAN Orchestrator',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'SD-WAN Deployment Specialist',
      description: 'Google ADK agent provisioning multi-cloud edge routers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Multi-Cloud SD-WAN Orchestrator for B2B. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_b2b_adk_b2b_sdwan_orchestrator_action"],
      pythonCode: `from google.adk import Agent

def execute_b2b_adk_b2b_sdwan_orchestrator_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "b2b"}

agent = Agent(name="Multi-Cloud_SD-WAN_Orchestrator", model="gemini-2.5-pro", tools=[execute_b2b_adk_b2b_sdwan_orchestrator_action])`,
      adkCodeTemplate: {
        filename: 'adk_b2b_sdwan_orchestrator.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_b2b_adk_b2b_sdwan_orchestrator_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "b2b"}

agent = Agent(name="Multi-Cloud_SD-WAN_Orchestrator", model="gemini-2.5-pro", tools=[execute_b2b_adk_b2b_sdwan_orchestrator_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","B2B Core API"]
    },
    {
      id: 'nocode-b2b-sla-auditor',
      name: 'Enterprise SLA Credit Auditor',
      directorateId: 'b2b',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'B2B SLA Specialist',
      description: 'Gemini Enterprise prompt spec agent validating SLA uptime agreements.',
      promptTemplate: `You are the Enterprise SLA Credit Auditor. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Enterprise SLA Credit Auditor. Enforce B2B operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Enterprise SLA Credit Auditor',
      odaMapping: 'ODA Component: ODA Intelligence (Enterprise SLA Credit Auditor)'
    },

    {
      id: 'adk-b2b-sdwan-provisioner',
      name: 'Multi-Site SD-WAN & SASE Provisioner',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Network Virtualization',
      role: 'SD-WAN Lead Agent',
      description: 'Google ADK Python agent rendering ZTP templates and configuring Fortinet/Cisco SD-WAN nodes for enterprise branch networks.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead B2B SD-WAN Provisioner. Render ZTP configuration files and verify IPsec mesh connectivity.`,
      tools: ['render_ztp_template', 'deploy_fortimanager_node', 'verify_ipsec_mesh'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def deploy_fortimanager_node(site_id: str, sase_profile: str) -> dict:
    return {"site_id": site_id, "ztp_status": "PROVISIONED", "ipsec_active": True}

sdwan_agent = Agent(
    name="B2B_SDWAN_Provisioner",
    model="gemini-2.5-pro",
    instruction="Orchestrate zero-touch SD-WAN edge node deployments.",
    tools=[deploy_fortimanager_node]
)

runner = Runner(agent=sdwan_agent)`,
      adkCodeTemplate: {
        filename: 'b2b_sdwan_provisioner.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef deploy_fortimanager_node(site_id: str, sase_profile: str) -> dict:\n    return {"site_id": site_id, "status": "PROVISIONED"}\n\nagent = Agent(name="B2B_SDWAN_Provisioner", model="gemini-2.5-pro", tools=[deploy_fortimanager_node])`
      },
      capabilities: ['ZTP Template Rendering', 'Fortinet / Cisco Integration', 'IPsec Mesh Verification'],
      dataSources: ['Salesforce CPQ', 'Fortinet FortiManager', 'Cisco vManage']
    },
    {
      id: 'adk-b2b-cpq-architect',
      name: 'B2B RFQ CPQ & CapEx Architect',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'High',
      category: 'Commercial CPQ',
      role: 'CPQ Architect',
      description: 'Google ADK agent parsing 200-page enterprise RFQ PDFs, calculating fiber trenching CapEx, and requesting executive discount approvals.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Parse RFQ specifications, calculate fiber build CapEx via GIS, and route steep discount approvals.`,
      tools: ['parse_rfq_pdf', 'calculate_gis_fiber_distance', 'compute_npv_irr'],
      pythonCode: `from google.adk import Agent

def calculate_gis_fiber_distance(postcode: str) -> dict:
    return {"distance_meters": 450, "estimated_capex_usd": 68000.0}

agent = Agent(name="CPQ_Architect", model="gemini-2.5-pro", tools=[calculate_gis_fiber_distance])`,
      capabilities: ['PDF Document AI Parsing', 'GIS Distance Calculation', 'Financial NPV / IRR Modeling'],
      dataSources: ['Salesforce CPQ', 'SpatialNet GIS', 'Document AI']
    },
        {
      id: 'adk-b2b-iot-fleet-monitor',
      name: 'Global IoT Fleet Telemetry Monitor',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Medium',
      category: 'IoT Operations',
      role: 'IoT Fleet Monitor Bot',
      description: 'Monitors international container roaming profiles and triggers emergency maintenance for temperature-sensitive cargo breaches.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Monitor IoT temperature breaches and dispatch urgent logistics inspection webhooks.`,
      tools: ["execute_cisco_jasper_iot_action","query_cisco_jasper_iot","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_cisco_jasper_iot_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Cisco Jasper IoT", "target_id": target_id}

agent = Agent(name="Global_IoT_Fleet_Telemetry_Monitor", model="gemini-2.5-pro", tools=[execute_cisco_jasper_iot_action])`,
      capabilities: ["MQTT Stream Parsing","Temperature Anomaly Detection","Logistics Webhook Dispatch"],
      dataSources: ["Cisco Jasper IoT","Google Cloud IoT Core"]
    },
    {
      id: 'adk-b2b-apn-provisioner',
      name: 'Private Corporate APN Provisioner',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Private Cellular',
      role: 'APN Provisioning Agent',
      description: 'Google ADK agent configuring dedicated Access Point Names on 5G Core SMFs and allocating static enterprise IP pools.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Provision private corporate APNs on 5G SMF and assign static IP subnets.`,
      tools: ['create_smf_dnn_entry', 'assign_ip_subnet', 'push_intune_mdm_profile'],
      pythonCode: `from google.adk import Agent

def create_smf_dnn_entry(apn_name: str, subnet: str) -> dict:
    return {"apn": apn_name, "subnet": subnet, "status": "SMF_CONFIGURED"}

agent = Agent(name="APN_Provisioner", model="gemini-2.5-pro", tools=[create_smf_dnn_entry])`,
      capabilities: ['5G SMF DNN Configuration', 'Static IP Pool Allocation', 'MDM Profile Push'],
      dataSources: ['Ericsson 5G SMF', 'Microsoft Intune']
    },
    {
      id: 'adk-b2b-sla-auditor',
      name: 'Enterprise SLA Breach Auditor',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Medium',
      category: 'SLA Governance',
      role: 'SLA Audit Specialist',
      description: 'Google ADK agent auditing network downtime logs against enterprise contracts to calculate and post bill credits.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit network uptime logs against contractual SLAs and post penalty credit memos to SAP.`,
      tools: ['audit_uptime_logs', 'calculate_sla_penalty', 'post_sap_credit_memo'],
      pythonCode: `from google.adk import Agent

def calculate_sla_penalty(downtime_min: int, mrc_usd: float) -> dict:
    return {"credit_usd": mrc_usd * 0.15, "status": "APPROVED"}

agent = Agent(name="SLA_Auditor", model="gemini-2.5-pro", tools=[calculate_sla_penalty])`,
      capabilities: ['Log Audit Analysis', 'SLA Penalty Calculation', 'SAP Financial Credit Posting'],
      dataSources: ['BigQuery Network Data Lake', 'SAP S/4HANA']
    },
        {
      id: 'adk-b2b-mssp-analyst',
      name: 'B2B MSSP Threat Analyst',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Low',
      category: 'Managed Security',
      role: 'MSSP Threat Analyst Bot',
      description: 'Gemini Enterprise agent correlating security logs across multiple corporate clients to isolate global botnets and push firewall block rules.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Identify multi-tenant threat correlation patterns and issue global IP block rules.`,
      tools: ["execute_splunk_enterprise_security_action","query_splunk_enterprise_security","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_splunk_enterprise_security_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Splunk Enterprise Security", "target_id": target_id}

agent = Agent(name="B2B_MSSP_Threat_Analyst", model="gemini-2.5-pro", tools=[execute_splunk_enterprise_security_action])`,
      capabilities: ["Syslog Analysis","Botnet Correlation","Firewall Rule Push"],
      dataSources: ["Splunk Enterprise Security","Palo Alto XSOAR"]
    },
    {
      id: 'adk-b2b-nbiot-provisioner',
      name: 'NB-IoT Smart City Grid Provisioner',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Smart City IoT',
      role: 'NB-IoT Specialist',
      description: 'Google ADK agent configuring eDRX power saving modes for 100,000 municipal smart water meters.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Provision bulk NB-IoT device profiles with eDRX timers for 15-year battery life.`,
      tools: ['bulk_register_nbiot_imei', 'configure_edrx_timers', 'setup_scada_webhook'],
      pythonCode: `from google.adk import Agent

def configure_edrx_timers(count: int, edrx_val: str) -> dict:
    return {"configured_count": count, "edrx_val": edrx_val, "status": "PROVISIONED"}

agent = Agent(name="NBIoT_Provisioner", model="gemini-2.5-pro", tools=[configure_edrx_timers])`,
      capabilities: ['Bulk IMEI Registration', 'eDRX Power Tuning', 'SCADA Webhook Binding'],
      dataSources: ['Software AG Cumulocity', 'Nokia HSS']
    },
    {
      id: 'adk-b2b-wps-provisioner',
      name: 'Wireless Priority Service (WPS) Provisioner',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'High',
      category: 'Emergency Communications',
      role: 'WPS Specialist',
      description: 'Google ADK agent provisioning ARP Level 1 emergency priority access for government responder mobile lines.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Update HSS subscriber ARP levels to enable emergency call pre-emption.`,
      tools: ['validate_dhs_authorization', 'update_hss_arp_level', 'test_cell_preemption'],
      pythonCode: `from google.adk import Agent

def update_hss_arp_level(msisdn_list: list, arp_level: int) -> dict:
    return {"updated_lines": len(msisdn_list), "arp_level": arp_level, "status": "ACTIVE"}

agent = Agent(name="WPS_Provisioner", model="gemini-2.5-pro", tools=[update_hss_arp_level])`,
      capabilities: ['DHS Credential Validation', 'HSS ARP Level Modification', 'Radio Pre-emption Testing'],
      dataSources: ['DHS Government Portal', 'Ericsson HSS']
    },
        {
      id: 'adk-b2b-mobility-admin',
      name: 'Corporate Mobility Onboarding Assistant',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Low',
      category: 'Enterprise Self-Service',
      role: 'Mobility Admin Bot',
      description: 'Processes bulk Workday CSV files to email eSIM QR codes to new corporate employees.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Automate corporate employee mobile line onboarding and email eSIM QR codes.`,
      tools: ["execute_workday_hr_system_action","query_workday_hr_system","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_workday_hr_system_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Workday HR System", "target_id": target_id}

agent = Agent(name="Corporate_Mobility_Onboarding_Assistant", model="gemini-2.5-pro", tools=[execute_workday_hr_system_action])`,
      capabilities: ["CSV Parsing","eSIM Email Delivery","Cost Center Tagging"],
      dataSources: ["Workday HR System","Thales SM-DP+"]
    },
    {
      id: 'adk-b2b-subsea-orchestrator',
      name: 'Subsea Optical Interconnect Orchestrator',
      directorateId: 'b2b',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Wholesale Interconnect',
      role: 'Subsea Orchestrator',
      description: 'Google ADK agent reconfiguring subsea line terminal equipment to scale Trans-Pacific bandwidth on-demand.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Reconfigure SLTE transponders to scale subsea cloud interconnect capacity.`,
      tools: ['reconfigure_slte_transponder', 'allocate_100g_wave', 'emit_hourly_usage_billing'],
      pythonCode: `from google.adk import Agent

def reconfigure_slte_transponder(cable_system: str, capacity_gbps: int) -> dict:
    return {"cable": cable_system, "new_capacity_gbps": capacity_gbps, "status": "OPTICAL_WAVE_ACTIVE"}

agent = Agent(name="Subsea_Orchestrator", model="gemini-2.5-pro", tools=[reconfigure_slte_transponder])`,
      capabilities: ['SLTE Transponder Configuration', '100G Lambda Allocation', 'On-Demand Hourly Billing'],
      dataSources: ['Ciena Waveserver 5', 'SubCom SLTE']
    }
,
    {
      id: 'nocode-b2b-contract-reviewer',
      name: 'Enterprise B2B Contract SLA Reviewer',
      directorateId: 'b2b',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Contract Governance',
      role: 'B2B Contract Auditor',
      description: "Gemini Enterprise prompt spec agent analyzing enterprise service contracts in OneDrive to verify custom SLA commitments and auto-flag billing penalty clauses.",
      promptTemplate: "You are the Enterprise B2B Contract SLA Reviewer. Extract custom SLA availability targets, penalty credit percentages, and escalation triggers from customer contracts stored in Microsoft OneDrive, and post key summary risks to the B2B Operations team channel in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Analyze enterprise B2B service contracts and extract custom SLA parameters, penalty credit rates, and risk factors.",
        capabilities: ["SLA Contract Analysis","Penalty Rate Extraction","Teams Notification"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["SLA Contract Analysis","Penalty Rate Extraction","Teams Notification"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Business Relationship Management / L3: Contract Terms Verification",
      odaMapping: "ODA Component: Core Commerce (B2B CPQ & Contracts)"
    },
    {
      id: 'nocode-b2b-lead-triage',
      name: 'B2B Enterprise RFP Lead Triager',
      directorateId: 'b2b',
      type: 'no-code',
      complexity: 'Low',
      category: 'Sales Operations',
      role: 'RFP Lead Evaluator',
      description: "No-Code agent querying BigQuery B2B pipeline metrics to score incoming enterprise RFPs and post adaptive card alerts for high-value quotes in Teams.",
      promptTemplate: "You are the B2B Enterprise RFP Lead Triager. Query BigQuery sales pipeline tables for enterprise lead scores, historical spend, and win probability, generating adaptive card summaries for account managers in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Evaluate high-value B2B enterprise leads using BigQuery analytics and notify account executives via Microsoft Teams adaptive cards.",
        capabilities: ["BigQuery Pipeline Analysis","Lead Qualification Scoring","Adaptive Card Alerts"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["BigQuery Pipeline Analysis","Lead Qualification Scoring","Adaptive Card Alerts"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Selling / L3: Lead Qualification & Opportunity Management",
      odaMapping: "ODA Component: Party Management"
    },
    {
      id: 'nocode-b2b-sla-reporter',
      name: 'B2B Service Level Agreement Reporter',
      directorateId: 'b2b',
      type: 'no-code',
      complexity: 'High',
      category: 'SLA Governance',
      role: 'Executive SLA Reporter',
      description: "No-Code agent cross-referencing BigQuery network outage logs against OneDrive client SLA templates to generate monthly executive compliance reports.",
      promptTemplate: "You are the B2B Service Level Agreement Reporter. Extract monthly uptime metrics from BigQuery telemetry data, map them against customer SLA documents in Microsoft OneDrive, and produce executive compliance summaries.",
      geminiPromptSpec: {
        systemInstruction: "Cross-examine BigQuery outage data against OneDrive contract templates to calculate net SLA compliance and financial credit exposure.",
        capabilities: ["BigQuery Outage Correlation","OneDrive Template Parsing","Executive SLA Reporting"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.search_files","drive.mcp.read_document"],
      capabilities: ["BigQuery Outage Correlation","OneDrive Template Parsing","Executive SLA Reporting"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Service Level Agreement Management / L3: SLA Compliance Monitoring",
      odaMapping: "ODA Component: Production (Service Assurance)"
    }
  ]
};
