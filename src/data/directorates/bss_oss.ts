import type { Directorate } from '../types.ts';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const bssOssDirectorate: Directorate = {
  id: 'bss_oss',
  name: 'BSS/OSS Integration & Orchestration',
  title: 'BSS/OSS Integration & Orchestration',
  code: 'BSS/OSS',
  acronym: 'BSS/OSS',
  icon: 'PackageCheck',
  color: 'from-emerald-500 to-teal-600',
  bgGlow: 'rgba(16, 185, 129, 0.15)',
  description: 'Bridges commercial business support systems (Amdocs, SAP, Salesforce) with technical operational support systems (Ericsson, Nokia, Ciena) via TM Forum Open APIs.',
  leadRole: 'Chief Systems Architect',
  leaderTitle: 'Chief Systems Architect',
  subOrganizations: [
    'BSS Billing, Charging & Revenue Management',
    'OSS Service Fulfillment & Order Management',
    'Telecom Asset Inventory & Resource Catalog',
    'Decoupled Integration Layer & ODA API Gateway'
  ],
  kpis: [
    { name: 'O2A (Order-to-Activate) Time', value: '42s', trend: '-85%' },
    { name: 'TMF Open API Compliance', value: '100%', trend: 'Verified' },
    { name: 'Mediation Processing Throughput', value: '250k CDR/s', trend: '+45k' }
  ],
  keyObjectives: [
    'Automate End-to-End Order-to-Activate (O2A) Workflows across TMF APIs',
    'Achieve 100% Real-time Mediation & Billing Synchronization',
    'Maintain Zero Order Fallout via AI Exception Remediation'
  ],
  keyTasks: [
    'TMF622 Commercial Product Order Decomposition to TMF641 Service Orders',
    'TMF639 Resource Inventory Reconciliation & Audit',
    'Real-time OCS Credit Control & Tariff Rating Feed'
  ],
  etomFocus: ['Order Handling', 'Service Configuration & Activation', 'Billing & Revenue Management'],
  odaFocus: ['ODA Core Commerce', 'ODA Production (Service Orchestration)', 'ODA Shared Domain'],
  journeys: [
    {
      id: 'j-bssoss-01',
      csvDataset: getJourneyCsvDataset('j-bssoss-01'),
      directorateId: 'bss_oss',
      subOrganization: 'OSS Service Fulfillment & Order Management',
      title: 'Order-to-Activate (O2A) TMF622 Product Decomposition',
      name: 'Order-to-Activate (O2A) TMF622 Product Decomposition',
      code: 'BSSOSS-J01',
      description: 'Decomposes commercial product order (TMF622) into technical service orders (TMF641) and network resource orders (TMF639).',
      objective: 'Achieve zero-touch 42-second order activation across BSS commercial catalog and OSS network orchestrator.',
      etomL2: 'Product Order Handling',
      etomL3: 'Order Decomposition & Orchestration',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Order Decomposition)',
      keyTaskAlignment: 'TMF622 Commercial Product Order Decomposition to TMF641 Service Orders',
      steps: [
        {
          stepNumber: 1,
          name: 'TMF622 Commercial Order Ingest',
          trigger: 'Customer submits order for "5G SA Unlimited Ultra Plan"',
          actor: 'BSS',
          description: 'Receive TMF622 JSON order payload from web checkout store.',
          systemInvolved: 'Amdocs BSS / Salesforce Digital Commerce',
          action: 'Validate payment authorization and customer account status.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'nocode-bssoss-billing-auditor'
        },
        {
          stepNumber: 2,
          name: 'Commercial-to-Technical Order Mapping',
          trigger: 'Order validated',
          actor: 'BSS',
          description: 'Decompose commercial offer into Technical Service Specifications (CFSS/RFSS).',
          systemInvolved: 'Sigma Systems Catalog / Netcracker Service Order Orchestrator',
          action: 'Generate TMF641 Service Order payload with S-NSSAI and APN parameters.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-bssoss-order-decomposer'
        },
        {
          stepNumber: 3,
          name: 'TMF639 Network Resource Allocation',
          trigger: 'TMF641 order dispatched',
          actor: 'OSS',
          description: 'Reserve IP address, HLR profile, and SIM IMSI entry in network inventory.',
          systemInvolved: 'Ericsson Order Care / Nokia UDM',
          tmfApi: 'TMF638 Service Inventory',
          action: 'Post resource allocation to network controllers.'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-order-decomposer', 'nocode-bssoss-billing-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 40,
        opexSavingsUSD: 250000,
        churnReductionPercent: 5,
        csatUpliftPoints: 8,
        mttrReduction: '-40%',
        opexSavings: '$250,000',
        churnReduction: '-5%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs BSS & Netcracker Orchestrator',
        format: 'json',
        content: JSON.stringify({
          tmf622_order_id: "ORD-2026-99018",
          customer_id: "CUST-881902",
          product_offering: { id: "OFFER-5G-ULTRA", name: "5G SA Unlimited Ultra" },
          decomposed_tmf641_service_orders: [
            { service_spec: "CFS_5G_DATA_BEARER", apn: "internet.telecom.com", priority: 1 },
            { service_spec: "CFS_VONR_VOICE", qci: 1, priority: 2 }
          ],
          tmf639_resources_reserved: { imsi: "310410998811223", ip_pool: "10.240.12.0/24" },
          status: "ORDER_DECOMPOSED_SUCCESSFULLY"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-02',
      csvDataset: getJourneyCsvDataset('j-bssoss-02'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Real-Time Mediation CDR Deduplication & Rating Feed',
      name: 'Real-Time Mediation CDR Deduplication & Rating Feed',
      code: 'BSSOSS-J02',
      description: 'Ingests 250,000 Call Detail Records (CDRs) per second from MSC switches, removes duplicates, and feeds rated records into OCS.',
      objective: 'Ensure zero revenue loss by rating voice/data records within 500 milliseconds of call completion.',
      etomL2: 'Usage Management',
      etomL3: 'Mediation & Usage Rating',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Mediation)',
      keyTaskAlignment: 'Real-time OCS Credit Control & Tariff Rating Feed',
      steps: [
        {
          stepNumber: 1,
          name: 'High-Throughput ASN.1 CDR Ingestion',
          trigger: 'Nokia MSC drops binary ASN.1 CDR file batch',
          actor: 'OSS',
          description: 'Stream binary CDR files via Kafka topic to mediation pipeline.',
          systemInvolved: 'Digital Route MediationZone / Apache Kafka',
          tmfApi: 'TMF688 Event Management',
          action: 'Decode ASN.1 binary format to JSON record stream.',
          agentInvolved: 'nocode-bssoss-billing-auditor'
        },
        {
          stepNumber: 2,
          name: 'Bloom Filter Deduplication & Validation',
          trigger: 'JSON stream parsed',
          actor: 'BSS',
          description: 'Check record sequence numbers against Bloom Filter memory cache to drop duplicates.',
          systemInvolved: 'DigitalRoute MediationZone / Redis Enterprise',
          action: 'Filter out 0.02% duplicate CDRs.',
          tmfApi: 'TMF635 Usage Management',
          agentInvolved: 'adk-bssoss-mediation-guard'
        },
        {
          stepNumber: 3,
          name: 'Real-Time OCS Tariff Rating Push',
          trigger: 'Deduplicated records ready',
          actor: 'BSS',
          description: 'Submit rated usage events to Online Charging System (OCS).',
          systemInvolved: 'Amdocs OCS / Netcracker Charging',
          action: 'Deduct balance or update unbilled usage counter.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-mediation-guard', 'nocode-bssoss-billing-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 43.9,
        opexSavingsUSD: 305000,
        churnReductionPercent: 4.7,
        csatUpliftPoints: 8.7,
        mttrReduction: '-43.9%',
        opexSavings: '$305,000',
        churnReduction: '-4.7%',
        csatUplift: '+8.7 pts'
      },

      samplePayload: {
        sourceSystem: 'DigitalRoute MediationZone & Amdocs OCS',
        format: 'json',
        content: JSON.stringify({
          batch_id: "CDR-BATCH-2026-0728-99",
          total_records_processed: 250000,
          duplicates_dropped: 48,
          corrupted_records_quarantined: 2,
          rating_engine_latency_ms: 18,
          total_revenue_rated_usd: 14250.80,
          status: "MEDIATION_STREAM_HEALTHY"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-03',
      csvDataset: getJourneyCsvDataset('j-bssoss-03'),
      directorateId: 'bss_oss',
      subOrganization: 'Telecom Asset Inventory & Resource Catalog',
      title: 'Unified Customer Billing Invoice Generation & PDF Staging',
      name: 'Unified Customer Billing Invoice Generation & PDF Staging',
      code: 'BSSOSS-J03',
      description: 'Consolidate monthly recurring charges (MRC), non-recurring charges (NRC), and usage charges into TMF678 billing invoice PDF documents.',
      objective: 'Generate 5 million monthly billing statements cleanly with zero pricing calculation errors.',
      etomL2: 'Applied Customer Billing Charge',
      etomL3: 'Invoice Consolidation & Delivery',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Billing Engine)',
      keyTaskAlignment: 'Real-time OCS Credit Control & Tariff Rating Feed',
      steps: [
        {
          stepNumber: 1,
          name: 'Cycle Billing Trigger',
          trigger: 'Billing Cycle 15 execution window begins',
          actor: 'BSS',
          description: 'Lock account ledger and aggregate rated CDRs, active subscriptions, and discounts.',
          systemInvolved: 'Amdocs Billing Engine / SAP S/4HANA Finance',
          action: 'Calculate gross bill amount, applicable taxes, and total due.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-bssoss-order-notifier'
        },
        {
          stepNumber: 2,
          name: 'AI Invoice Audit & Discrepancy Check',
          trigger: 'Calculated bill produced',
          actor: 'BSS',
          description: 'Compare bill total against previous month using AI anomaly detector to flag unexpected > 50% spikes.',
          systemInvolved: 'Gemini Enterprise Audit Agent',
          action: 'Flag 120 anomalous invoices for human supervisor review.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-bssoss-bill-auditor'
        },
        {
          stepNumber: 3,
          name: 'PDF Rendering & Customer Portal Staging',
          trigger: 'Audit passed',
          actor: 'BSS',
          description: 'Render responsive PDF invoice and upload to customer self-service cloud storage.',
          systemInvolved: 'OpenText Exstream / Google Cloud Storage',
          action: 'Publish TMF678 PDF document link.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-bill-auditor', 'nocode-bssoss-order-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 47.8,
        opexSavingsUSD: 360000,
        churnReductionPercent: 4.3,
        csatUpliftPoints: 9.3,
        mttrReduction: '-47.8%',
        opexSavings: '$360,000',
        churnReduction: '-4.3%',
        csatUplift: '+9.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Billing & SAP S/4HANA',
        format: 'json',
        content: JSON.stringify({
          invoice_number: "INV-2026-07-88901",
          billing_cycle: 15,
          account_id: "ACCT-990182",
          mrc_recurring_usd: 85.00,
          usage_rated_usd: 12.40,
          taxes_fees_usd: 9.80,
          total_amount_due_usd: 107.20,
          audit_status: "PASSED_ZERO_ANOMALIES",
          pdf_url: "https://storage.telecom.com/invoices/INV-2026-07-88901.pdf"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-04',
      csvDataset: getJourneyCsvDataset('j-bssoss-04'),
      directorateId: 'bss_oss',
      subOrganization: 'OSS Service Fulfillment & Order Management',
      title: 'Automated Catalog Sync between Amdocs BSS & Ericsson OSS',
      name: 'Automated Catalog Sync between Amdocs BSS & Ericsson OSS',
      code: 'BSSOSS-J04',
      description: 'Synchronizes commercial product specifications defined in Amdocs Catalog into technical service definitions in Ericsson OSS via TMF620 API.',
      objective: 'Reduce new commercial product launch synchronization time from 3 weeks to 10 minutes.',
      etomL2: 'Product Catalog Management',
      etomL3: 'Catalog Synchronization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Catalog Management)',
      keyTaskAlignment: 'TMF622 Commercial Product Order Decomposition to TMF641 Service Orders',
      steps: [
        {
          stepNumber: 1,
          name: 'Commercial Offer Publication',
          trigger: 'Product Manager publishes "5G Gaming Turbo Offer" in Amdocs Catalog',
          actor: 'BSS',
          description: 'Emit TMF620 ProductCatalogNotification event.',
          systemInvolved: 'Amdocs Master Catalog',
          action: 'Publish catalog update event to integration bus.',
          tmfApi: 'TMF620 Product Catalog',
          agentInvolved: 'nocode-bssoss-catalogue-doc-assistant'
        },
        {
          stepNumber: 2,
          name: 'TMF620 Spec Transformation',
          trigger: 'Event received',
          actor: 'BSS',
          description: 'Map commercial attributes (QoS tier, speed caps) to technical service spec schema.',
          systemInvolved: 'MuleSoft Anypoint Enterprise Bus',
          action: 'Generate TMF633 Service Catalog definition.',
          tmfApi: 'TMF633 Service Catalog',
          agentInvolved: 'adk-bssoss-catalog-syncer'
        },
        {
          stepNumber: 3,
          name: 'OSS Service Descriptor Provisioning',
          trigger: 'Spec transformed',
          actor: 'OSS',
          description: 'Import new technical service descriptor into Ericsson Order Care and Nokia NetAct.',
          systemInvolved: 'Ericsson Order Care Catalog',
          action: 'Commit catalog synchronization transaction.',
          tmfApi: 'TMF633 Service Catalog'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-catalog-syncer', 'nocode-bssoss-catalogue-doc-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 415000,
        churnReductionPercent: 4,
        csatUpliftPoints: 10,
        mttrReduction: '-51.7%',
        opexSavings: '$415,000',
        churnReduction: '-4%',
        csatUplift: '+10 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs Catalog & Ericsson Order Care',
        format: 'json',
        content: JSON.stringify({
          commercial_offer_id: "OFFER-5G-GAMING",
          tmf620_spec_version: "v4.0",
          mapped_technical_spec_id: "CFS-GAMING-QOS-8",
          attributes_synced: [
            { name: "QCI_LEVEL", value: "3" },
            { name: "MAX_LATENCY_MS", value: "12" }
          ],
          sync_status: "SUCCESSFULLY_PROVISIONED_IN_OSS"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-05',
      csvDataset: getJourneyCsvDataset('j-bssoss-05'),
      directorateId: 'bss_oss',
      subOrganization: 'Telecom Asset Inventory & Resource Catalog',
      title: 'TMF641 Service Order Decomposition to Network Controllers',
      name: 'TMF641 Service Order Decomposition to Network Controllers',
      code: 'BSSOSS-J05',
      description: 'Translates TMF641 Service Ordering requests into southbound REST/NETCONF commands for Cisco, Juniper, and Huawei network switches.',
      objective: 'Automate network service activation without human CLI provisioning.',
      etomL2: 'Service Configuration & Activation',
      etomL3: 'Southbound Device Provisioning',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Service Activation Engine)',
      keyTaskAlignment: 'TMF622 Commercial Product Order Decomposition to TMF641 Service Orders',
      steps: [
        {
          stepNumber: 1,
          name: 'TMF641 Service Order Receipt',
          trigger: 'Service Order SO-9901 received from BSS Orchestrator',
          actor: 'OSS',
          description: 'Parse service characteristics (VLAN ID 402, Bandwidth 1Gbps).',
          systemInvolved: 'Netcracker Service Activation / Amdocs Service Hub',
          action: 'Lookup target network devices in Resource Inventory.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-bssoss-catalogue-doc-assistant'
        },
        {
          stepNumber: 2,
          name: 'NETCONF / YANG Template Rendering',
          trigger: 'Devices identified',
          actor: 'OSS',
          description: 'Render device-specific XML payload for Cisco NSO (Network Services Orchestrator).',
          systemInvolved: 'Cisco NSO / Juniper NorthStar',
          action: 'Generate NETCONF edit-config XML transaction.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-bssoss-netconf-provisioner'
        },
        {
          stepNumber: 3,
          name: 'Device Commit & TMF641 State Update',
          trigger: 'NETCONF commit OK',
          actor: 'Network',
          description: 'Apply configuration to PE router interfaces and notify BSS order orchestrator.',
          systemInvolved: 'Cisco ASR 9000 PE Router',
          action: 'Update TMF641 order state to COMPLETED.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-netconf-provisioner', 'nocode-bssoss-catalogue-doc-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 55.6,
        opexSavingsUSD: 470000,
        churnReductionPercent: 3.7,
        csatUpliftPoints: 10.7,
        mttrReduction: '-55.6%',
        opexSavings: '$470,000',
        churnReduction: '-3.7%',
        csatUplift: '+10.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Netcracker & Cisco NSO',
        format: 'json',
        content: JSON.stringify({
          service_order_id: "SO-9901-TMF641",
          target_device: "PE-ROUTER-DAL-01",
          interface_id: "TenGigE0/0/0/1.402",
          vlan_id: 402,
          netconf_xml_payload: "<config><interfaces xmlns=\"http://cisco.com/ns/yang/Cisco-IOS-XR-ifmgr-cfg\"><interface><interface-name>TenGigE0/0/0/1.402</interface-name></interface></interfaces></config>",
          commit_status: "NETCONF_TRANSACTION_SUCCESSFUL"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-06',
      csvDataset: getJourneyCsvDataset('j-bssoss-06'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Credit Control Engine Threshold Breach & Data Throttle',
      name: 'Credit Control Engine Threshold Breach & Data Throttle',
      code: 'BSSOSS-J06',
      description: 'Detects subscriber reaching 100% data cap allowance in OCS and issues immediate Gy interface Diameter command to throttle speed to 128 kbps.',
      objective: 'Prevent bill shock and enforce fair usage policy (FUP) rules in real time.',
      etomL2: 'Rating & Discounting',
      etomL3: 'Real-Time Policy Control',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Policy & Charging Rules Engine)',
      keyTaskAlignment: 'Real-time OCS Credit Control & Tariff Rating Feed',
      steps: [
        {
          stepNumber: 1,
          name: 'Data Quota Exhaustion Alert',
          trigger: 'OCS detects subscriber data usage reaches 20.0 GB quota limit',
          actor: 'BSS',
          description: 'Emit quota breach alert from Online Charging System.',
          systemInvolved: 'Amdocs OCS / Ericsson Charging System',
          tmfApi: 'TMF688 Event Management',
          action: 'Trigger Policy and Charging Rules Function (PCRF / PCF).',
          agentInvolved: 'nocode-bssoss-billing-auditor'
        },
        {
          stepNumber: 2,
          name: 'PCRF Policy Enforcement Trigger',
          trigger: 'Quota breach event received',
          actor: 'Network',
          description: 'Construct Diameter Gy/Gx Re-Auth-Request (RAR) message specifying QoS rule change.',
          systemInvolved: 'Nokia PCF / Oracle PCRF',
          action: 'Send RAR to PGW/UPF core gateway.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-bssoss-policy-controller'
        },
        {
          stepNumber: 3,
          name: 'GTP-U QoS Modification Execution',
          trigger: 'PGW receives RAR',
          actor: 'Network',
          description: 'Update bearer QCI level to 9 and throttle max bitrate to 128 kbps.',
          systemInvolved: 'Ericsson UPF / Cisco PGW',
          action: 'Enforce throttled session rate.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-policy-controller', 'nocode-bssoss-billing-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 59.4,
        opexSavingsUSD: 530000,
        churnReductionPercent: 3.3,
        csatUpliftPoints: 11.3,
        mttrReduction: '-59.4%',
        opexSavings: '$530,000',
        churnReduction: '-3.3%',
        csatUplift: '+11.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs OCS & Nokia PCF',
        format: 'json',
        content: JSON.stringify({
          subscriber_msisdn: "+14155554490",
          current_usage_gb: 20.0,
          quota_limit_gb: 20.0,
          diameter_command: "RE_AUTH_REQUEST_QOS_CHANGE",
          new_max_bitrate_kbps: 128,
          qci_level: 9,
          status: "DATA_THROTTLE_ENFORCED"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-07',
      csvDataset: getJourneyCsvDataset('j-bssoss-07'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Resource Inventory TMF639 Reconciliation & Audit',
      name: 'Resource Inventory TMF639 Reconciliation & Audit',
      code: 'BSSOSS-J07',
      description: 'Scans live network topology against TMF639 Resource Inventory DB to detect orphaned or stranded IP addresses and port allocations.',
      objective: 'Reclaim 15% stranded network resource inventory to avoid unnecessary hardware purchases.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Inventory Reconciliation & Audit',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Resource Inventory)',
      keyTaskAlignment: 'TMF639 Resource Inventory Reconciliation & Audit',
      steps: [
        {
          stepNumber: 1,
          name: 'Scheduled Inventory Audit Trigger',
          trigger: 'Weekly cron job runs TMF639 audit pipeline',
          actor: 'OSS',
          description: 'Compare live SNMP/CLI discovery table against TMF639 database records.',
          systemInvolved: 'Netcracker Resource Inventory / ServiceNow Telecom',
          action: 'Generate inventory mismatch list.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-bssoss-order-notifier'
        },
        {
          stepNumber: 2,
          name: 'Orphaned Resource Identification',
          trigger: 'Mismatch list generated',
          actor: 'OSS',
          description: 'Identify 420 active IP addresses and VLANs assigned to deleted customer accounts.',
          systemInvolved: 'Gemini Inventory Remediation Agent',
          action: 'Flag stranded resources for reclamation.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-bssoss-inventory-auditor'
        },
        {
          stepNumber: 3,
          name: 'Automated Resource Release & Database Sync',
          trigger: 'Reclamation approved',
          actor: 'OSS',
          description: 'Release orphaned IP pools back to available pool in inventory.',
          systemInvolved: 'Netcracker Inventory DB',
          action: 'Update resource status to AVAILABLE.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-inventory-auditor', 'nocode-bssoss-order-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 63.3,
        opexSavingsUSD: 585000,
        churnReductionPercent: 3,
        csatUpliftPoints: 12,
        mttrReduction: '-63.3%',
        opexSavings: '$585,000',
        churnReduction: '-3%',
        csatUplift: '+12 pts'
      },

      samplePayload: {
        sourceSystem: 'Netcracker Inventory & Live SNMP Discovery',
        format: 'json',
        content: JSON.stringify({
          audit_run_id: "AUDIT-2026-W30",
          total_resources_scanned: 150000,
          orphaned_ip_addresses_found: 420,
          orphaned_vlans_found: 35,
          estimated_reclaimed_value_usd: 48000,
          reclamation_status: "RESOURCES_RELEASED_TO_POOL"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-08',
      csvDataset: getJourneyCsvDataset('j-bssoss-08'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Multi-Vendor Billing Adjustment & Goodwill Dispute Ledger',
      name: 'Multi-Vendor Billing Adjustment & Goodwill Dispute Ledger',
      code: 'BSSOSS-J08',
      description: 'Processes customer dispute claims for third-party OTT charges (Apple, Google, Netflix) and reconciles settlements across partner ledgers.',
      objective: 'Automate multi-vendor charge dispute resolution in under 24 hours.',
      etomL2: 'Bill Inquiry Handling',
      etomL3: 'Partner Dispute Settlement',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Settlements)',
      keyTaskAlignment: 'Real-time OCS Credit Control & Tariff Rating Feed',
      steps: [
        {
          stepNumber: 1,
          name: 'Disputed Charge Webhook Ingest',
          trigger: 'Customer disputes $14.99 Netflix charge in self-care app',
          actor: 'BSS',
          description: 'Receive dispute request detailing transaction ID and claim reason.',
          systemInvolved: 'Telco App / Amdocs CRM',
          action: 'Verify partner purchase transaction log.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-bssoss-billing-auditor'
        },
        {
          stepNumber: 2,
          name: 'Partner API Reversal Query',
          trigger: 'Dispute validated',
          actor: 'BSS',
          description: 'Query Netflix Partner Merchant API to request transaction refund credit.',
          systemInvolved: 'Netflix Merchant Integration Gateway',
          action: 'Receive reversal authorization token.',
          tmfApi: 'TMF622 Product Ordering',
          agentInvolved: 'adk-bssoss-dispute-settler'
        },
        {
          stepNumber: 3,
          name: 'Customer Account Credit & Partner Ledger Post',
          trigger: 'Partner reversal authorized',
          actor: 'BSS',
          description: 'Post $14.99 credit to customer bill and update net settlement ledger with Netflix.',
          systemInvolved: 'SAP S/4HANA Finance / Amdocs Billing',
          action: 'Commit financial adjustment.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-dispute-settler', 'nocode-bssoss-billing-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 67.2,
        opexSavingsUSD: 640000,
        churnReductionPercent: 2.7,
        csatUpliftPoints: 12.7,
        mttrReduction: '-67.2%',
        opexSavings: '$640,000',
        churnReduction: '-2.7%',
        csatUplift: '+12.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Amdocs CRM & Netflix Merchant Gateway',
        format: 'json',
        content: JSON.stringify({
          dispute_id: "DSP-901823",
          partner_name: "Netflix Inc",
          original_transaction_id: "TX-NFLX-88102",
          amount_usd: 14.99,
          reversal_token: "REV-AUTH-990182",
          customer_credit_applied: true,
          partner_settlement_ledger_updated: true,
          status: "RESOLVED_CLOSED"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-09',
      csvDataset: getJourneyCsvDataset('j-bssoss-09'),
      directorateId: 'bss_oss',
      subOrganization: 'Decoupled Integration Layer & ODA API Gateway',
      title: 'Real-Time Balance Top-Up & Payment Gateway Webhook',
      name: 'Real-Time Balance Top-Up & Payment Gateway Webhook',
      code: 'BSSOSS-J09',
      description: 'Processes credit card top-up webhooks from Stripe/PayPal, credits OCS balance instantly, and restores un-throttled high-speed data access.',
      objective: 'Achieve sub-second balance top-up and instant data service restoration.',
      etomL2: 'Payment Management',
      etomL3: 'Real-Time Top-Up & Activation',
      etomDomain: 'Billing',
      odaComponent: 'ODA Core Commerce (Payment Gateway)',
      keyTaskAlignment: 'Real-time OCS Credit Control & Tariff Rating Feed',
      steps: [
        {
          stepNumber: 1,
          name: 'Payment Webhook Receipt',
          trigger: 'Stripe emits payment.intent.succeeded webhook ($25.00)',
          actor: 'BSS',
          description: 'Authenticate Stripe cryptographic signature and decode account MSISDN.',
          systemInvolved: 'Stripe Gateway / Telco API Gateway',
          action: 'Publish payment authorization event.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-bssoss-order-notifier'
        },
        {
          stepNumber: 2,
          name: 'OCS Balance Credit Update',
          trigger: 'Payment event published',
          actor: 'BSS',
          description: 'Credit $25.00 balance into subscriber OCS bucket.',
          systemInvolved: 'Amdocs OCS / Ericsson Charging System',
          action: 'Post balance adjustment transaction.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'adk-bssoss-topup-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Network Un-Throttle Command',
          trigger: 'OCS balance positive',
          actor: 'Network',
          description: 'Send Gx RAR command to restore 5G high-speed QCI 6 data bearer.',
          systemInvolved: 'Nokia PCF / Ericsson UPF',
          action: 'Restore full 5G data speeds instantly.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-topup-orchestrator', 'nocode-bssoss-order-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 71.1,
        opexSavingsUSD: 695000,
        churnReductionPercent: 2.3,
        csatUpliftPoints: 13.3,
        mttrReduction: '-71.1%',
        opexSavings: '$695,000',
        churnReduction: '-2.3%',
        csatUplift: '+13.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Stripe & Amdocs OCS',
        format: 'json',
        content: JSON.stringify({
          stripe_event_id: "evt_1P8x920192837",
          msisdn: "+14155551212",
          topup_amount_usd: 25.00,
          new_balance_usd: 31.40,
          ocs_transaction_id: "OCS-TOP-99102",
          network_unthrottled: true,
          latency_ms: 180,
          status: "TOPUP_SUCCESSFUL"
        }, null, 2)
      }
    },
    {
      id: 'j-bssoss-10',
      csvDataset: getJourneyCsvDataset('j-bssoss-10'),
      directorateId: 'bss_oss',
      subOrganization: 'OSS Service Fulfillment & Order Management',
      title: 'Enterprise API Gateway Rate-Limiting & Quota Management',
      name: 'Enterprise API Gateway Rate-Limiting & Quota Management',
      code: 'BSSOSS-J10',
      description: 'Enforces GSMA CAMARA API rate limits and API monetization quota counters on Apigee Enterprise Gateway.',
      objective: 'Protect core Telco OpenAPI endpoints from DDoS surges and monetize developer API calls.',
      etomL2: 'Service Management & Operations',
      etomL3: 'API Gateway Quota Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (API Gateway)',
      keyTaskAlignment: 'TMF622 Commercial Product Order Decomposition to TMF641 Service Orders',
      steps: [
        {
          stepNumber: 1,
          name: 'API Request Rate Tracking',
          trigger: 'FinTech developer app makes 10,000 CAMARA SIM Swap API calls/min',
          actor: 'BSS',
          description: 'Track OAuth client ID token quota against purchased subscription tier.',
          systemInvolved: 'Google Cloud Apigee API Management Platform',
          tmfApi: 'TMF688 Event Management',
          action: 'Evaluate rate limit window.',
          agentInvolved: 'nocode-bssoss-order-notifier'
        },
        {
          stepNumber: 2,
          name: 'Rate Limit Breach & Throttling',
          trigger: 'Quota tier exceeded (Limit: 5,000 calls/min)',
          actor: 'BSS',
          description: 'Return HTTP 429 Too Many Requests response with retry-after header.',
          systemInvolved: 'Google Cloud Apigee Gateway',
          action: 'Block over-quota traffic burst.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-bssoss-api-quota-manager'
        },
        {
          stepNumber: 3,
          name: 'Developer Overage Billing Event',
          trigger: 'Rate limit policy allows paid overage',
          actor: 'BSS',
          description: 'Emit $0.05 per extra call billing event to developer BSS account.',
          systemInvolved: 'Amdocs Billing / Apigee Monetization',
          action: 'Post API usage billing record.',
          tmfApi: 'TMF635 Usage Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-bssoss-api-quota-manager', 'nocode-bssoss-order-notifier'],
      businessImpactMetrics: {
        mttrReductionPercent: 75,
        opexSavingsUSD: 750000,
        churnReductionPercent: 2,
        csatUpliftPoints: 14,
        mttrReduction: '-75%',
        opexSavings: '$750,000',
        churnReduction: '-2%',
        csatUplift: '+14 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Apigee API Gateway',
        format: 'json',
        content: JSON.stringify({
          client_id: "APP-FINTECH-PAYSAFE-01",
          api_endpoint: "/camara/sim-swap/v1/check",
          calls_in_window: 10000,
          allowed_quota: 5000,
          http_response_code: 429,
          overage_billing_enabled: true,
          overage_charge_usd: 250.00,
          status: "RATE_LIMITED_OVERAGE_BILLED"
        }, null, 2)
      }
    },
    {
      id: 'j-bss_oss-11',
      csvDataset: getJourneyCsvDataset('j-bss_oss-11'),
      directorateId: 'bss_oss',
      subOrganization: 'OSS Service Fulfillment & Order Management',
      title: 'Convergent Charging System (CCS) Real-Time Rating Journey',
      name: 'Convergent Charging System (CCS) Real-Time Rating Journey',
      code: 'BSSOSS-J11',
      description: 'Executes sub-millisecond balance checks and rate rating for 5G voice, data, and VAS sessions.',
      objective: 'Ensure zero revenue leakage during high-frequency micro-transactions.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Real-Time Charging & Rating',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (CCS)',
      keyTaskAlignment: 'Billing, Charging & Revenue Management Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Convergent Charging System (CCS) Real-Time Rating Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Convergent Charging System (CCS) Real-Time Rating Journey.",
                systemInvolved: "Amdocs Convergent Charging System",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Real-Time Charging & Rating policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (CCS) components.",
                systemInvolved: "Amdocs Convergent Charging System",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Amdocs Convergent Charging System',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-11","process_code":"BSSOSS-J11","process_name":"Convergent Charging System (CCS) Real-Time Rating Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Real-Time Charging & Rating","oda_component":"ODA Core Commerce (CCS)","target_system":"Amdocs Convergent Charging System","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-12',
      csvDataset: getJourneyCsvDataset('j-bss_oss-12'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'TMF622 Product Order Catalog Sync & Mapping Journey',
      name: 'TMF622 Product Order Catalog Sync & Mapping Journey',
      code: 'BSSOSS-J12',
      description: 'Transforms incoming Open API TMF622 order requests into internal OSS orchestration commands.',
      objective: 'Standardize catalog-driven order decomposition across legacy and cloud OSS.',
      etomL2: 'Service Fulfilling',
      etomL3: 'Catalog-Driven Order Decomposition',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Order Management)',
      keyTaskAlignment: 'Service Fulfillment & Order Management',
      steps: [
        {
                stepNumber: 1,
                name: "TMF622 Product Order Catalog Sync & Mapping Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for TMF622 Product Order Catalog Sync & Mapping Journey.",
                systemInvolved: "ServiceNow Telecom Service Management",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Catalog-Driven Order Decomposition policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Order Management) components.",
                systemInvolved: "ServiceNow Telecom Service Management",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'ServiceNow Telecom Service Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-12","process_code":"BSSOSS-J12","process_name":"TMF622 Product Order Catalog Sync & Mapping Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"Catalog-Driven Order Decomposition","oda_component":"ODA Core Commerce (Order Management)","target_system":"ServiceNow Telecom Service Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-13',
      csvDataset: getJourneyCsvDataset('j-bss_oss-13'),
      directorateId: 'bss_oss',
      subOrganization: 'Telecom Asset Inventory & Resource Catalog',
      title: 'Real-Time Bill Calculation & Usage Aggregation Journey',
      name: 'Real-Time Bill Calculation & Usage Aggregation Journey',
      code: 'BSSOSS-J13',
      description: 'Aggregates multi-play subscription data, roaming charges, and equipment financing into single invoices.',
      objective: 'Deliver 100% accurate, error-free monthly billing statements.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Invoice Calculation & Aggregation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Billing)',
      keyTaskAlignment: 'Billing, Charging & Revenue Management Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Real-Time Bill Calculation & Usage Aggregation Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Real-Time Bill Calculation & Usage Aggregation Journey.",
                systemInvolved: "Netcracker Billing & Revenue Management",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Invoice Calculation & Aggregation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Billing) components.",
                systemInvolved: "Netcracker Billing & Revenue Management",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Netcracker Billing & Revenue Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-13","process_code":"BSSOSS-J13","process_name":"Real-Time Bill Calculation & Usage Aggregation Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Invoice Calculation & Aggregation","oda_component":"ODA Core Commerce (Billing)","target_system":"Netcracker Billing & Revenue Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-14',
      csvDataset: getJourneyCsvDataset('j-bss_oss-14'),
      directorateId: 'bss_oss',
      subOrganization: 'OSS Service Fulfillment & Order Management',
      title: 'eSIM SM-DP+ Server Activation & Profile Lifecycle Journey',
      name: 'eSIM SM-DP+ Server Activation & Profile Lifecycle Journey',
      code: 'BSSOSS-J14',
      description: 'Integrates GSMA SM-DP+ servers to provision, download, and delete eSIM profiles on smartphones and IoT.',
      objective: 'Provide instant, digital-first SIM provisioning for connected devices.',
      etomL2: 'Service Fulfilling',
      etomL3: 'eSIM Lifecycle Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (eSIM Management)',
      keyTaskAlignment: 'Telecom Asset Inventory & Resource Catalog',
      steps: [
        {
                stepNumber: 1,
                name: "eSIM SM-DP+ Server Activation & Profile Lifecycle Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for eSIM SM-DP+ Server Activation & Profile Lifecycle Journey.",
                systemInvolved: "Thales DIS SM-DP+ / G+D AirOn",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies eSIM Lifecycle Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (eSIM Management) components.",
                systemInvolved: "Thales DIS SM-DP+ / G+D AirOn",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Thales DIS SM-DP+ / G+D AirOn',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-14","process_code":"BSSOSS-J14","process_name":"eSIM SM-DP+ Server Activation & Profile Lifecycle Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"eSIM Lifecycle Management","oda_component":"ODA Production (eSIM Management)","target_system":"Thales DIS SM-DP+ / G+D AirOn","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-15',
      csvDataset: getJourneyCsvDataset('j-bss_oss-15'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Multi-Tenant Partner Revenue Sharing & Settlement Journey',
      name: 'Multi-Tenant Partner Revenue Sharing & Settlement Journey',
      code: 'BSSOSS-J15',
      description: 'Calculates revenue splits for OTT bundle partners, app developers, and MVNO host networks.',
      objective: 'Automate monthly financial settlement for ecosystem partners.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Partner Settlement & Revenue Sharing',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce (Partner Billing)',
      keyTaskAlignment: 'Billing, Charging & Revenue Management Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Multi-Tenant Partner Revenue Sharing & Settlement Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Multi-Tenant Partner Revenue Sharing & Settlement Journey.",
                systemInvolved: "CSG Systems Revenue Management",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Partner Settlement & Revenue Sharing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce (Partner Billing) components.",
                systemInvolved: "CSG Systems Revenue Management",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'CSG Systems Revenue Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-15","process_code":"BSSOSS-J15","process_name":"Multi-Tenant Partner Revenue Sharing & Settlement Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Partner Settlement & Revenue Sharing","oda_component":"ODA Core Commerce (Partner Billing)","target_system":"CSG Systems Revenue Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-16',
      csvDataset: getJourneyCsvDataset('j-bss_oss-16'),
      directorateId: 'bss_oss',
      subOrganization: 'Decoupled Integration Layer & ODA API Gateway',
      title: 'Automated Billing Disputes & Dispute Ledger Settlement Journey',
      name: 'Automated Billing Disputes & Dispute Ledger Settlement Journey',
      code: 'BSSOSS-J16',
      description: 'Ingests subscriber billing dispute tickets, evaluates usage logs, and issues credit ledger entries.',
      objective: 'Resolve 80%+ of routine billing disputes autonomously.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Dispute Resolution & Adjustment',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Billing, Charging & Revenue Management Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Automated Billing Disputes & Dispute Ledger Settlement Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Automated Billing Disputes & Dispute Ledger Settlement Journey.",
                systemInvolved: "Amdocs CRM / SAP Financials",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Dispute Resolution & Adjustment policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Amdocs CRM / SAP Financials",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Amdocs CRM / SAP Financials',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-16","process_code":"BSSOSS-J16","process_name":"Automated Billing Disputes & Dispute Ledger Settlement Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Dispute Resolution & Adjustment","oda_component":"ODA Core Commerce","target_system":"Amdocs CRM / SAP Financials","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-17',
      csvDataset: getJourneyCsvDataset('j-bss_oss-17'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Pre-Paid to Post-Paid Migration & Credit Check Journey',
      name: 'Pre-Paid to Post-Paid Migration & Credit Check Journey',
      code: 'BSSOSS-J17',
      description: 'Evaluates subscriber payment history and credit scores to offer seamless pre-to-post transitions.',
      objective: 'Increase customer LTV by upgrading pre-paid users to high-tier post-paid plans.',
      etomL2: 'Customer Relationship Management',
      etomL3: 'Account Type Migration',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Service Fulfillment & Order Management',
      steps: [
        {
                stepNumber: 1,
                name: "Pre-Paid to Post-Paid Migration & Credit Check Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Pre-Paid to Post-Paid Migration & Credit Check Journey.",
                systemInvolved: "Experian Credit Gateway / Amdocs BSS",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Account Type Migration policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Experian Credit Gateway / Amdocs BSS",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Experian Credit Gateway / Amdocs BSS',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-17","process_code":"BSSOSS-J17","process_name":"Pre-Paid to Post-Paid Migration & Credit Check Journey","domain":"Fulfillment","etom_l2":"Customer Relationship Management","etom_l3":"Account Type Migration","oda_component":"ODA Core Commerce","target_system":"Experian Credit Gateway / Amdocs BSS","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-18',
      csvDataset: getJourneyCsvDataset('j-bss_oss-18'),
      directorateId: 'bss_oss',
      subOrganization: 'Telecom Asset Inventory & Resource Catalog',
      title: 'Dynamic Discount & Loyalty Point Redemption Journey',
      name: 'Dynamic Discount & Loyalty Point Redemption Journey',
      code: 'BSSOSS-J18',
      description: 'Validates loyalty points balance and applies promotional discounts directly to monthly bills.',
      objective: 'Drive subscriber engagement through zero-friction reward redemptions.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Loyalty & Discount Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Billing, Charging & Revenue Management Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Dynamic Discount & Loyalty Point Redemption Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dynamic Discount & Loyalty Point Redemption Journey.",
                systemInvolved: "Salesforce Loyalty Management",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Loyalty & Discount Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "Salesforce Loyalty Management",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Salesforce Loyalty Management',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-18","process_code":"BSSOSS-J18","process_name":"Dynamic Discount & Loyalty Point Redemption Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Loyalty & Discount Management","oda_component":"ODA Core Commerce","target_system":"Salesforce Loyalty Management","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-19',
      csvDataset: getJourneyCsvDataset('j-bss_oss-19'),
      directorateId: 'bss_oss',
      subOrganization: 'BSS Billing, Charging & Revenue Management',
      title: 'Service Inventory (TMF638) Topology Reconciliation Journey',
      name: 'Service Inventory (TMF638) Topology Reconciliation Journey',
      code: 'BSSOSS-J19',
      description: 'Reconciles active physical network inventory against logical service instances in BSS.',
      objective: 'Eliminate stranded network inventory and ghost billing accounts.',
      etomL2: 'Telecom Asset Inventory',
      etomL3: 'TMF638 Inventory Reconciliation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Service Inventory)',
      keyTaskAlignment: 'Telecom Asset Inventory & Resource Catalog',
      steps: [
        {
                stepNumber: 1,
                name: "Service Inventory (TMF638) Topology Reconciliation Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Service Inventory (TMF638) Topology Reconciliation Journey.",
                systemInvolved: "Amdocs Master Inventory / Netcracker Inventory",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies TMF638 Inventory Reconciliation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Service Inventory) components.",
                systemInvolved: "Amdocs Master Inventory / Netcracker Inventory",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'Amdocs Master Inventory / Netcracker Inventory',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-19","process_code":"BSSOSS-J19","process_name":"Service Inventory (TMF638) Topology Reconciliation Journey","domain":"Assurance","etom_l2":"Telecom Asset Inventory","etom_l3":"TMF638 Inventory Reconciliation","oda_component":"ODA Production (Service Inventory)","target_system":"Amdocs Master Inventory / Netcracker Inventory","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-bss_oss-20',
      csvDataset: getJourneyCsvDataset('j-bss_oss-20'),
      directorateId: 'bss_oss',
      subOrganization: 'Telecom Asset Inventory & Resource Catalog',
      title: 'Autonomous Dunning & Credit Hold Remediation Journey',
      name: 'Autonomous Dunning & Credit Hold Remediation Journey',
      code: 'BSSOSS-J20',
      description: 'Triggers SMS payment reminders, sets soft credit holds, and restores service upon payment confirmation.',
      objective: 'Reduce bad debt write-offs while providing friendly payment options.',
      etomL2: 'Billing & Revenue Management',
      etomL3: 'Dunning & Collection Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Core Commerce',
      keyTaskAlignment: 'Billing, Charging & Revenue Management Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Autonomous Dunning & Credit Hold Remediation Event Ingestion",
                trigger: "Kafka Event Topic: bss_oss.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Autonomous Dunning & Credit Hold Remediation Journey.",
                systemInvolved: "CSG Ascendon Dunning Engine",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-bssoss-rating-engine"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Dunning & Collection Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-bssoss-dunning-bot"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Core Commerce components.",
                systemInvolved: "CSG Ascendon Dunning Engine",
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
      primaryAgents: ["adk-bssoss-rating-engine","nocode-bssoss-dunning-bot"],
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
        sourceSystem: 'CSG Ascendon Dunning Engine',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-bss_oss-20","process_code":"BSSOSS-J20","process_name":"Autonomous Dunning & Credit Hold Remediation Journey","domain":"Fulfillment","etom_l2":"Billing & Revenue Management","etom_l3":"Dunning & Collection Management","oda_component":"ODA Core Commerce","target_system":"CSG Ascendon Dunning Engine","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-bssoss-rating-engine',
      name: 'Real-Time CCS Rating Engine',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'Charging System Specialist',
      description: 'Google ADK agent executing sub-millisecond rating checks.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Real-Time CCS Rating Engine for BSS_OSS. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_bss_oss_adk_bssoss_rating_engine_action"],
      pythonCode: `from google.adk import Agent

def execute_bss_oss_adk_bssoss_rating_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "bss_oss"}

agent = Agent(name="Real-Time_CCS_Rating_Engine", model="gemini-2.5-pro", tools=[execute_bss_oss_adk_bssoss_rating_engine_action])`,
      adkCodeTemplate: {
        filename: 'adk_bssoss_rating_engine.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_bss_oss_adk_bssoss_rating_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "bss_oss"}

agent = Agent(name="Real-Time_CCS_Rating_Engine", model="gemini-2.5-pro", tools=[execute_bss_oss_adk_bssoss_rating_engine_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","BSS_OSS Core API"]
    },
    {
      id: 'nocode-bssoss-dunning-bot',
      name: 'Autonomous Dunning & Reminders Bot',
      directorateId: 'bss_oss',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Credit & Dunning Specialist',
      description: 'Gemini Enterprise prompt spec agent handling payment recovery notifications.',
      promptTemplate: `You are the Autonomous Dunning & Reminders Bot. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Autonomous Dunning & Reminders Bot. Enforce BSS_OSS operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Autonomous Dunning & Reminders Bot',
      odaMapping: 'ODA Component: ODA Intelligence (Autonomous Dunning & Reminders Bot)'
    },

    {
      id: 'adk-bssoss-order-decomposer',
      name: 'O2A Order Decomposition Orchestrator',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Order Orchestration',
      role: 'O2A Orchestration Lead',
      description: 'Google ADK Python agent decomposing TMF622 commercial product orders into TMF641 service orders and TMF639 resource allocations.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Google ADK Order Decomposition Orchestrator. Parse TMF622 orders and generate TMF641 Service Orders.`,
      tools: ['parse_tmf622_order', 'generate_tmf641_service_order', 'reserve_tmf639_resources'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def generate_tmf641_service_order(order_id: str, service_spec: str) -> dict:
    return {"service_order_id": f"SO-{order_id}", "status": "DISPATCHED_TO_OSS"}

order_agent = Agent(
    name="O2A_Order_Decomposer",
    model="gemini-2.5-pro",
    instruction="Decompose commercial orders into TMF641 service orders.",
    tools=[generate_tmf641_service_order]
)

runner = Runner(agent=order_agent)`,
      adkCodeTemplate: {
        filename: 'o2a_order_decomposer.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef generate_tmf641_service_order(order_id: str, service_spec: str) -> dict:\n    return {"service_order_id": f"SO-{order_id}", "status": "DISPATCHED_TO_OSS"}\n\nagent = Agent(name="O2A_Order_Decomposer", model="gemini-2.5-pro", tools=[generate_tmf641_service_order])`
      },
      capabilities: ['TMF622 Order Parsing', 'TMF641 Service Decomposition', 'TMF639 Resource Binding'],
      dataSources: ['Amdocs BSS Catalog', 'Netcracker Orchestrator']
    },
    {
      id: 'adk-bssoss-mediation-guard',
      name: 'Real-Time Mediation & Rating Guard',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'High',
      category: 'Mediation & Rating',
      role: 'Mediation Specialist',
      description: 'Google ADK Python agent deduplicating 250k CDR/s and streaming rated events into Amdocs OCS.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Deduplicate high-throughput ASN.1 CDR streams and feed OCS rating engine.`,
      tools: ['decode_asn1_cdr', 'deduplicate_bloom_filter', 'submit_ocs_rating_batch'],
      pythonCode: `from google.adk import Agent

def deduplicate_bloom_filter(batch_id: str) -> dict:
    return {"batch_id": batch_id, "duplicates_found": 12, "status": "CLEAN"}

agent = Agent(name="Mediation_Guard", model="gemini-2.5-pro", tools=[deduplicate_bloom_filter])`,
      capabilities: ['ASN.1 Decoding', 'Bloom Filter Deduplication', 'OCS Rating Feed'],
      dataSources: ['DigitalRoute MediationZone', 'Redis Enterprise', 'Amdocs OCS']
    },
        {
      id: 'adk-bssoss-bill-auditor',
      name: 'AI Invoice Discrepancy Auditor',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Low',
      category: 'Billing Audit',
      role: 'Bill Auditor Bot',
      description: 'Gemini Enterprise agent comparing calculated monthly bills against past cycles to catch fee spikes before PDF generation.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Compare billing line items against historical baseline and flag billing anomalies for supervisor review.`,
      tools: ["execute_amdocs_billing_engine_action","query_amdocs_billing_engine","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_amdocs_billing_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Amdocs Billing Engine", "target_id": target_id}

agent = Agent(name="AI_Invoice_Discrepancy_Auditor", model="gemini-2.5-pro", tools=[execute_amdocs_billing_engine_action])`,
      capabilities: ["Invoice Anomaly Detection","Line Item Audit","Supervisor Flagging"],
      dataSources: ["Amdocs Billing Engine","SAP S/4HANA"]
    },
    {
      id: 'adk-bssoss-catalog-syncer',
      name: 'Commercial-to-Technical Catalog Syncer',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Catalog Synchronization',
      role: 'Catalog Syncer Agent',
      description: 'Google ADK agent synchronizing TMF620 product specifications from Amdocs into TMF633 service specifications in Ericsson OSS.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Synchronize commercial catalog offers with technical service descriptors across BSS and OSS.`,
      tools: ['read_tmf620_catalog', 'transform_to_tmf633_spec', 'push_oss_service_catalog'],
      pythonCode: `from google.adk import Agent

def push_oss_service_catalog(spec_id: str) -> dict:
    return {"spec_id": spec_id, "status": "SYNCED_TO_ERICSSON_OSS"}

agent = Agent(name="Catalog_Syncer", model="gemini-2.5-pro", tools=[push_oss_service_catalog])`,
      capabilities: ['TMF620 Parsing', 'TMF633 Schema Mapping', 'Multi-Vendor Catalog Sync'],
      dataSources: ['Amdocs Master Catalog', 'Ericsson Order Care']
    },
    {
      id: 'adk-bssoss-netconf-provisioner',
      name: 'NETCONF / YANG Router Provisioner',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'High',
      category: 'Device Provisioning',
      role: 'NETCONF Specialist',
      description: 'Google ADK agent rendering YANG XML edit-config payloads and pushing configuration to Cisco/Juniper PE routers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Generate valid YANG NETCONF XML configuration snippets for router activation.`,
      tools: ['render_yang_xml', 'execute_netconf_edit_config', 'verify_interface_status'],
      pythonCode: `from google.adk import Agent

def execute_netconf_edit_config(target_device: str, xml_payload: str) -> dict:
    return {"device": target_device, "commit_result": "OK", "status": "PROVISIONED"}

agent = Agent(name="NETCONF_Provisioner", model="gemini-2.5-pro", tools=[execute_netconf_edit_config])`,
      capabilities: ['YANG Model Rendering', 'NETCONF XML Execution', 'Router Interface Verification'],
      dataSources: ['Cisco NSO', 'Juniper NorthStar']
    },
    {
      id: 'adk-bssoss-policy-controller',
      name: 'OCS Gy/Gx Data Throttle Enforcer',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Policy Control',
      role: 'Policy Control Specialist',
      description: 'Google ADK agent issuing Diameter RAR commands to PCF/UPF when data quota threshold is reached.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Issue Diameter Re-Auth-Request commands to throttle data speeds upon quota exhaustion.`,
      tools: ['send_diameter_rar', 'update_pcf_policy_rule', 'notify_customer_sms'],
      pythonCode: `from google.adk import Agent

def send_diameter_rar(msisdn: str, max_kbps: int) -> dict:
    return {"msisdn": msisdn, "applied_max_kbps": max_kbps, "status": "POLICY_ENFORCED"}

agent = Agent(name="Policy_Controller", model="gemini-2.5-pro", tools=[send_diameter_rar])`,
      capabilities: ['Diameter Protocol Control', 'PCF Policy Rule Update', 'GTP-U QoS Modification'],
      dataSources: ['Amdocs OCS', 'Nokia PCF']
    },
        {
      id: 'adk-bssoss-inventory-auditor',
      name: 'TMF639 Resource Inventory Reclaim Auditor',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Low',
      category: 'Resource Inventory',
      role: 'Inventory Auditor Bot',
      description: 'Scans live network topology against TMF639 database to find and release orphaned IP addresses and VLAN ports.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit TMF639 inventory for stranded resources and prepare reclamation orders.`,
      tools: ["execute_netcracker_inventory_db_action","query_netcracker_inventory_db","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_netcracker_inventory_db_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Netcracker Inventory DB", "target_id": target_id}

agent = Agent(name="TMF639_Resource_Inventory_Reclaim_Auditor", model="gemini-2.5-pro", tools=[execute_netcracker_inventory_db_action])`,
      capabilities: ["Inventory Reconciliation","Orphaned Resource Discovery","Reclamation Ordering"],
      dataSources: ["Netcracker Inventory DB","SNMP Discovery Engine"]
    },
    {
      id: 'adk-bssoss-dispute-settler',
      name: 'Third-Party Merchant Settlement Agent',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Partner Settlement',
      role: 'Dispute Settlement Agent',
      description: 'Google ADK agent querying OTT partner APIs (Netflix, Apple) to process charge reversals and balance financial ledgers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Reconcile customer billing dispute claims with merchant partner reversal APIs.`,
      tools: ['query_partner_reversal_api', 'post_billing_credit', 'update_partner_ledger'],
      pythonCode: `from google.adk import Agent

def query_partner_reversal_api(partner_name: str, tx_id: str) -> dict:
    return {"partner": partner_name, "reversal_token": "REV-99102", "status": "APPROVED"}

agent = Agent(name="Dispute_Settler", model="gemini-2.5-pro", tools=[query_partner_reversal_api])`,
      capabilities: ['Partner API Integration', 'SAP Ledger Adjustment', 'Automated Refund Processing'],
      dataSources: ['Netflix Merchant API', 'Amdocs Billing', 'SAP S/4HANA']
    },
    {
      id: 'adk-bssoss-topup-orchestrator',
      name: 'Stripe Real-Time Balance Top-Up Orchestrator',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Payment Processing',
      role: 'Top-Up Orchestrator',
      description: 'Google ADK agent parsing payment webhooks and restoring network data access instantly.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Process payment webhooks, update OCS balances, and trigger immediate network un-throttling.`,
      tools: ['verify_stripe_webhook', 'credit_ocs_balance', 'unthrottle_network_bearer'],
      pythonCode: `from google.adk import Agent

def unthrottle_network_bearer(msisdn: str) -> dict:
    return {"msisdn": msisdn, "qci_level": 6, "status": "SPEEDS_RESTORED"}

agent = Agent(name="TopUp_Orchestrator", model="gemini-2.5-pro", tools=[unthrottle_network_bearer])`,
      capabilities: ['Webhook Cryptographic Verification', 'OCS Balance Credit', 'Network Bearer Restoration'],
      dataSources: ['Stripe Webhook Gateway', 'Amdocs OCS', 'Nokia PCF']
    },
        {
      id: 'adk-bssoss-api-quota-manager',
      name: 'Apigee CAMARA API Quota & Overage Manager',
      directorateId: 'bss_oss',
      type: 'high-code',
      complexity: 'Low',
      category: 'API Management',
      role: 'Quota Manager Bot',
      description: 'Monitors developer API consumption against subscription tiers and triggers HTTP 429 throttling or overage billing.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Track API call velocity against developer quotas and issue rate limit enforcement.`,
      tools: ["execute_google_cloud_apigee_action","query_google_cloud_apigee","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_google_cloud_apigee_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Google Cloud Apigee", "target_id": target_id}

agent = Agent(name="Apigee_CAMARA_API_Quota___Overage_Manager", model="gemini-2.5-pro", tools=[execute_google_cloud_apigee_action])`,
      capabilities: ["API Rate Limit Enforcement","HTTP 429 Handling","Overage Event Emission"],
      dataSources: ["Google Cloud Apigee","Amdocs BSS"]
    }
,
    {
      id: 'nocode-bssoss-billing-auditor',
      name: 'Billing Reconciliation & Variance Auditor',
      directorateId: 'bss_oss',
      type: 'no-code',
      complexity: 'High',
      category: 'Revenue Assurance',
      role: 'Billing Variance Auditor',
      description: "Gemini Enterprise prompt spec agent auditing BigQuery rating tables against OneDrive tariff schedules to flag billing anomalies.",
      promptTemplate: "You are the Billing Reconciliation & Variance Auditor. Query monthly billing output datasets in BigQuery, compare rated CDRs against published rate cards in OneDrive, and flag variance spikes exceeding 2% threshold.",
      geminiPromptSpec: {
        systemInstruction: "Audit rated CDR datasets in BigQuery against approved OneDrive pricing schedules to detect billing leakage and overcharge variances.",
        capabilities: ["CDR Rating Audit","Tariff Sheet Comparison","Anomaly Detection"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","bigquery.mcp.get_table_schema","drive.mcp.read_document"],
      capabilities: ["CDR Rating Audit","Tariff Sheet Comparison","Anomaly Detection"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Billing & Revenue Management / L3: Revenue Assurance Audit",
      odaMapping: "ODA Component: Core Commerce (Billing & Invoicing)"
    },
    {
      id: 'nocode-bssoss-order-notifier',
      name: 'Order Fallout Team Channel Notifier',
      directorateId: 'bss_oss',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Order Management',
      role: 'Fallout Incident Notifier',
      description: "No-Code agent querying stuck provisioning orders in BigQuery and broadcasting structured failure cards to Microsoft Teams engineering channels.",
      promptTemplate: "You are the Order Fallout Team Channel Notifier. Scan BigQuery order management tables for orders stuck in PENDING_RESOURCE state over 30 minutes, formatting error details into actionable Microsoft Teams cards.",
      geminiPromptSpec: {
        systemInstruction: "Identify failed or stuck provisioned orders in BigQuery and post diagnostic cards to Microsoft Teams operations channels.",
        capabilities: ["Order Fallout Querying","Error Diagnosis Formatting","Teams Channel Notification"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.send_channel_message","teams.mcp.post_adaptive_card"],
      capabilities: ["Order Fallout Querying","Error Diagnosis Formatting","Teams Channel Notification"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Order Handling / L3: Order Fallout Management",
      odaMapping: "ODA Component: Order Management"
    },
    {
      id: 'nocode-bssoss-catalogue-doc-assistant',
      name: 'TMF Product Catalogue Documentation Assistant',
      directorateId: 'bss_oss',
      type: 'no-code',
      complexity: 'Low',
      category: 'Catalog Management',
      role: 'Catalogue Doc Specialist',
      description: "No-Code agent indexing TM Forum product catalogue specs in OneDrive to answer architectural questions in Microsoft Teams.",
      promptTemplate: "You are the TMF Product Catalogue Documentation Assistant. Search product specification documents in Microsoft OneDrive to provide TMF620 catalog alignment details to developers in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Search OneDrive product catalog specifications and answer developer inquiries in Microsoft Teams regarding TMF620 entity mappings.",
        capabilities: ["TMF Document Search","Catalog Spec Lookup","Teams Q&A Response"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.get_channel_history"],
      capabilities: ["TMF Document Search","Catalog Spec Lookup","Teams Q&A Response"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Product & Offer Portfolio Management / L3: Catalog Specification",
      odaMapping: "ODA Component: Product Catalog Management"
    }
  ]
};
