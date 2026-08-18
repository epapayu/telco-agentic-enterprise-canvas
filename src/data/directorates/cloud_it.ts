import type { Directorate } from '../types.ts';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const cloudItDirectorate: Directorate = {
  id: 'cloud_it',
  name: 'Cloud & IT Infrastructure',
  title: 'Cloud & IT Infrastructure',
  code: 'CLOUD',
  acronym: 'CIO',
  icon: 'Radio',
  color: 'from-sky-500 to-indigo-600',
  bgGlow: 'rgba(14, 165, 233, 0.15)',
  description: 'Manages hybrid multi-cloud environments (Google Cloud, AWS, Bare-Metal K8s), MEC edge nodes, and IT service mesh infrastructure.',
  leadRole: 'Chief Information Officer (CIO)',
  leaderTitle: 'Chief Information Officer',
  subOrganizations: [
    'Hybrid Multi-Cloud Architecture & FinOps',
    'Core Telco IT & Database Modernization',
    'Application Modernization & DevSecOps',
    'IT Operations & Infrastructure Engineering (ITSM)'
  ],
  kpis: [
    { name: 'Cloud Infrastructure Uptime', value: '99.99%', trend: 'Stable' },
    { name: 'FinOps Idle Savings', value: '$3.4M/yr', trend: 'Optimized' },
    { name: 'Container Deployment Velocity', value: '140/day', trend: '+28%' }
  ],
  keyObjectives: [
    'Migrate 80% of Non-Real-Time IT Workloads to Multi-Cloud Infrastructure',
    'Enforce FinOps Resource Right-Sizing & Zero Idle VM Waste',
    'Provide Multi-Access Edge Computing (MEC) Application Hosting'
  ],
  keyTasks: [
    'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
    'Hybrid Cloud Disaster Recovery Database Sync',
    'Terraform Infrastructure-as-Code (IaC) Drift Remediation'
  ],
  etomFocus: ['Resource Provisioning', 'Resource Performance Management', 'IT Infrastructure Management'],
  odaFocus: ['ODA Production (Cloud Infrastructure)', 'ODA Shared Domain (FinOps)'],
  journeys: [
    {
      id: 'j-cloud-01',
      csvDataset: getJourneyCsvDataset('j-cloud-01'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'Multi-Cloud Kubernetes Cluster Auto-Scaling & Right-Sizing',
      name: 'Multi-Cloud Kubernetes Cluster Auto-Scaling & Right-Sizing',
      code: 'CLOUD-J01',
      description: 'Dynamically shifts non-critical microservices to GCP Spot VMs during off-peak hours, cutting compute bill by 42%.',
      objective: 'Optimize GKE cloud compute costs while maintaining 99.99% microservice availability.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Cloud Compute Auto-Scaling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Cloud Infrastructure)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'Cluster CPU Utilization Audit',
          trigger: 'GKE metrics detect 65% idle CPU capacity across 200 nodes',
          actor: 'BSS',
          description: 'Evaluate node utilization metrics in Google Cloud Monitoring.',
          systemInvolved: 'Google Cloud Monitoring / Prometheus',
          tmfApi: 'TMF688 Event Management',
          action: 'Identify candidates for Karpenter / GKE Autoscaler consolidation.',
          agentInvolved: 'nocode-cloudit-finops-advisor'
        },
        {
          stepNumber: 2,
          name: 'Spot VM Provisioning & Workload Drain',
          trigger: 'Right-sizing plan generated',
          actor: 'Network',
          description: 'Spin up GKE Spot VM node pool and cordons off expensive On-Demand nodes.',
          systemInvolved: 'Google Kubernetes Engine (GKE) / Terraform',
          action: 'Evict pods gracefully using PodDisruptionBudgets.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-cloud-k8s-autoscaler'
        },
        {
          stepNumber: 3,
          name: 'On-Demand Node De-provisioning & FinOps Ledger Update',
          trigger: 'Pods rescheduled on Spot VMs',
          actor: 'BSS',
          description: 'Delete 80 On-Demand Compute Engine instances and update FinOps cost savings dashboard.',
          systemInvolved: 'Google Cloud Billing API / Kubecost',
          action: 'Record $12,400 monthly compute cost reduction.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-k8s-autoscaler', 'nocode-cloudit-finops-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 45,
        opexSavingsUSD: 250000,
        churnReductionPercent: 4.5,
        csatUpliftPoints: 7,
        mttrReduction: '-45%',
        opexSavings: '$250,000',
        churnReduction: '-4.5%',
        csatUplift: '+7 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Kubernetes Engine & Kubecost',
        format: 'json',
        content: JSON.stringify({
          cluster_name: "gke-telco-prod-us-east1",
          on_demand_nodes_terminated: 80,
          spot_nodes_provisioned: 80,
          hourly_cost_before_usd: 145.00,
          hourly_cost_after_usd: 48.20,
          monthly_savings_usd: 12400.00,
          status: "SPOT_NODES_ACTIVE_HEALTHY"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-02',
      csvDataset: getJourneyCsvDataset('j-cloud-02'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Telco Hybrid Cloud Backup & Disaster Recovery Sync',
      name: 'Telco Hybrid Cloud Backup & Disaster Recovery Sync',
      code: 'CLOUD-J02',
      description: 'Orchestrates 15-minute transactional snapshot replication from on-premise Oracle DB to Google Cloud Spanner.',
      objective: 'Ensure Zero RPO (Recovery Point Objective) for core billing and subscriber data.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Hybrid Cloud Replication',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Data Continuity)',
      keyTaskAlignment: 'Hybrid Cloud Disaster Recovery Database Sync',
      steps: [
        {
          stepNumber: 1,
          name: 'Continuous Change Data Capture (CDC)',
          trigger: 'Oracle GoldenGate captures redolog changes',
          actor: 'BSS',
          description: 'Stream transaction log mutations via Kafka to Cloud Pub/Sub.',
          systemInvolved: 'Oracle GoldenGate / Google Cloud Pub/Sub',
          tmfApi: 'TMF688 Event Management',
          action: 'Publish database mutation delta stream.',
          agentInvolved: 'nocode-cloudit-capacity-planner'
        },
        {
          stepNumber: 2,
          name: 'Cloud Spanner Distributed Commit',
          trigger: 'Delta stream received',
          actor: 'BSS',
          description: 'Apply mutations into multi-region Cloud Spanner database with TrueTime synchronization.',
          systemInvolved: 'Google Cloud Spanner / Datastream',
          action: 'Commit distributed transaction.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-cloud-db-replicator'
        },
        {
          stepNumber: 3,
          name: 'Replication Lag Audit & Alerting',
          trigger: 'Replication complete',
          actor: 'BSS',
          description: 'Verify lag is < 50ms across US-East and US-West regions.',
          systemInvolved: 'Google Cloud Monitoring',
          action: 'Post green status to DR dashboard.',
          tmfApi: 'TMF628 Performance Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-db-replicator', 'nocode-cloudit-capacity-planner'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.3,
        opexSavingsUSD: 310000,
        churnReductionPercent: 4.2,
        csatUpliftPoints: 7.7,
        mttrReduction: '-48.3%',
        opexSavings: '$310,000',
        churnReduction: '-4.2%',
        csatUplift: '+7.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Oracle GoldenGate & Cloud Spanner',
        format: 'json',
        content: JSON.stringify({
          source_db: "ORACLE-BSS-ONPREM-01",
          target_db: "GOOGLE-CLOUD-SPANNER-GLOBAL",
          transactions_synced_per_sec: 4800,
          measured_replication_lag_ms: 18,
          rpo_target_seconds: 0,
          status: "REPLICATION_SYNCHRONIZED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-03',
      csvDataset: getJourneyCsvDataset('j-cloud-03'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'Edge Computing (MEC) Application Deployment Journey',
      name: 'Edge Computing (MEC) Application Deployment Journey',
      code: 'CLOUD-J03',
      description: 'Deploys autonomous vehicle computer vision AI container onto 5G Multi-Access Edge Computing (MEC) node located at cell tower site.',
      objective: 'Achieve sub-5ms round-trip latency for safety-critical edge AI applications.',
      etomL2: 'Service Provisioning',
      etomL3: 'MEC Edge Workload Placement',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Edge Infrastructure)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'Developer Edge App Submission',
          trigger: 'Automotive OEM submits Container Image to Telco Edge Registry',
          actor: 'BSS',
          description: 'Validate container security scan and target latency SLAs (< 5ms).',
          systemInvolved: 'Google Artifact Registry / Anthos Bare Metal',
          action: 'Pass container security gate.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-cloudit-patch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'NVIDIA GPU Multi-Instance Slice Allocation',
          trigger: 'Security gate passed',
          actor: 'Network',
          description: 'Slice local NVIDIA A100 GPU on MEC node into MIG (Multi-Instance GPU) slice.',
          systemInvolved: 'Google Distributed Cloud Edge / NVIDIA MIG Controller',
          action: 'Provision GPU vRAM and compute cores.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-cloud-mec-deployer'
        },
        {
          stepNumber: 3,
          name: 'Local User Plane (UPF) Traffic Local Breakout',
          trigger: 'Container active on MEC',
          actor: 'Network',
          description: 'Configure 5G Core UPF Local Breakout (LBO) rule to route vehicle camera traffic directly to MEC node.',
          systemInvolved: 'Ericsson 5G UPF / Anthos Service Mesh',
          action: 'Establish sub-5ms edge data path.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-mec-deployer', 'nocode-cloudit-patch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 51.7,
        opexSavingsUSD: 370000,
        churnReductionPercent: 3.8,
        csatUpliftPoints: 8.3,
        mttrReduction: '-51.7%',
        opexSavings: '$370,000',
        churnReduction: '-3.8%',
        csatUplift: '+8.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Distributed Cloud Edge & NVIDIA MIG',
        format: 'json',
        content: JSON.stringify({
          app_id: "APP-AUTONOMOUS-DRIVE-VISION",
          mec_location: "MEC-NODE-DETROIT-04",
          gpu_allocation: "NVIDIA_A100_MIG_1g.10gb",
          upf_local_breakout_enabled: true,
          measured_edge_latency_ms: 3.4,
          status: "EDGE_APP_LIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-04',
      csvDataset: getJourneyCsvDataset('j-cloud-04'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'Infrastructure as Code (Terraform) Drift Remediation',
      name: 'Infrastructure as Code (Terraform) Drift Remediation',
      code: 'CLOUD-J04',
      description: 'Detects manual cloud console edits altering firewall rules and auto-applies Terraform state to restore compliance.',
      objective: 'Maintain 100% Infrastructure-as-Code compliance and eliminate manual configuration drift.',
      etomL2: 'Resource Provisioning',
      etomL3: 'IaC Drift Remediation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (IaC Governance)',
      keyTaskAlignment: 'Terraform Infrastructure-as-Code (IaC) Drift Remediation',
      steps: [
        {
          stepNumber: 1,
          name: 'Consoles Manual Change Detection',
          trigger: 'Cloud Audit Logs detect manual firewall rule edit in GCP Console',
          actor: 'BSS',
          description: 'Detect unauthorized port 22 SSH opening by unknown admin.',
          systemInvolved: 'Google Cloud Audit Logs / HashiCorp Terraform Cloud',
          action: 'Raise IaC Drift alert.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-cloudit-capacity-planner'
        },
        {
          stepNumber: 2,
          name: 'Terraform Plan Drift Comparison',
          trigger: 'Drift alert raised',
          actor: 'BSS',
          description: 'Run `terraform plan` to compare live GCP state against Git repository state.',
          systemInvolved: 'HashiCorp Terraform Cloud / GitHub Actions',
          action: 'Generate corrective execution plan.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-cloud-iac-auditor'
        },
        {
          stepNumber: 3,
          name: 'Automated Terraform Apply & Security Lock',
          trigger: 'Corrective plan generated',
          actor: 'BSS',
          description: 'Execute `terraform apply` to overwrite manual change and restore closed SSH port.',
          systemInvolved: 'Terraform Cloud API',
          action: 'Restore GitOps golden state.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-iac-auditor', 'nocode-cloudit-capacity-planner'],
      businessImpactMetrics: {
        mttrReductionPercent: 55,
        opexSavingsUSD: 435000,
        churnReductionPercent: 3.5,
        csatUpliftPoints: 9,
        mttrReduction: '-55%',
        opexSavings: '$435,000',
        churnReduction: '-3.5%',
        csatUplift: '+9 pts'
      },

      samplePayload: {
        sourceSystem: 'Terraform Cloud & GCP Audit Logs',
        format: 'json',
        content: JSON.stringify({
          drift_detected_file: "main_firewall.tf",
          unauthorized_change: "ALLOW_SSH_PORT_22_0.0.0.0/0",
          remediation_action: "TERRAFORM_APPLY_OVERWRITE",
          git_commit_sha: "a1b2c3d4e5f6",
          remediation_time_sec: 12,
          status: "GOLDEN_STATE_RESTORED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-05',
      csvDataset: getJourneyCsvDataset('j-cloud-05'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Database Migration (Oracle to Cloud Spanner) Sync',
      name: 'Database Migration (Oracle to Cloud Spanner) Sync',
      code: 'CLOUD-J05',
      description: 'Migrates legacy legacy Oracle PL/SQL stored procedures and schemas to Google Cloud Spanner ANSI SQL natively.',
      objective: 'Modernize legacy database infrastructure while cutting database licensing costs by $6M/yr.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Database Modernization',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Data Modernization)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'Oracle DDL Schema Extraction',
          trigger: 'Database Modernization project sprint kickoff',
          actor: 'BSS',
          description: 'Extract DDL schema from 400 legacy Oracle tables.',
          systemInvolved: 'Google Cloud Database Migration Service (DMS)',
          action: 'Parse Oracle data types (NUMBER, VARCHAR2, CLOB).',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-cloudit-patch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'AI Schema & Stored Procedure Translation',
          trigger: 'DDL extracted',
          actor: 'BSS',
          description: 'Convert PL/SQL triggers and stored procedures to Cloud Spanner DDL and Python Cloud Functions.',
          systemInvolved: 'Gemini Code Assist / Database Migration Service',
          action: 'Generate Spanner DDL scripts.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-cloud-db-migrator'
        },
        {
          stepNumber: 3,
          name: 'Data Validation & Dual-Write Verification',
          trigger: 'Spanner DDL deployed',
          actor: 'BSS',
          description: 'Run dual-write verification for 48 hours to confirm zero row hash mismatch.',
          systemInvolved: 'Google Cloud Dataflow / BigQuery',
          action: 'Complete database cutover approval.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-db-migrator', 'nocode-cloudit-patch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 58.3,
        opexSavingsUSD: 495000,
        churnReductionPercent: 3.2,
        csatUpliftPoints: 9.7,
        mttrReduction: '-58.3%',
        opexSavings: '$495,000',
        churnReduction: '-3.2%',
        csatUplift: '+9.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Database Migration Service',
        format: 'json',
        content: JSON.stringify({
          source_database: "ORACLE_19C_CUSTOMER_DATA",
          target_database: "CLOUD_SPANNER_GLOBAL_CUSTOMERS",
          tables_converted: 400,
          stored_procedures_converted: 185,
          data_validation_match_pct: 100.0,
          annual_licensing_saved_usd: 6200000.0,
          status: "CUTOVER_APPROVED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-06',
      csvDataset: getJourneyCsvDataset('j-cloud-06'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'FinOps Cloud Cost Anomaly Detection & Shutdown',
      name: 'FinOps Cloud Cost Anomaly Detection & Shutdown',
      code: 'CLOUD-J06',
      description: 'Detects abandoned unattached 50TB persistent disks and rogue BigQuery queries, automatically deleting unneeded storage.',
      objective: 'Eliminate $50,000 monthly cloud waste through automated FinOps policies.',
      etomL2: 'Resource Performance Management',
      etomL3: 'FinOps Cost Optimization',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (FinOps Operations)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'Unattached Storage & Idle VM Audit',
          trigger: 'Nightly FinOps scan executes across GCP and AWS accounts',
          actor: 'BSS',
          description: 'Find 120 unattached SSD persistent disks and 15 idle dev VMs.',
          systemInvolved: 'Google Cloud Asset Inventory / FinOps Engine',
          action: 'Compile list of abandoned cloud assets.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-cloudit-capacity-planner'
        },
        {
          stepNumber: 2,
          name: 'Owner Notification & Grace Period Warning',
          trigger: 'Abandoned assets listed',
          actor: 'BSS',
          description: 'Send Slack message to asset creators giving 24-hour warning before deletion.',
          systemInvolved: 'Slack Enterprise Bot / FinOps Engine',
          action: 'Wait for owner confirmation or timeout.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'adk-cloud-finops-cleaner'
        },
        {
          stepNumber: 3,
          name: 'Automated Snapshot & Deletion Execution',
          trigger: '24-hour timeout expires with no response',
          actor: 'BSS',
          description: 'Take final backup snapshot and delete 120 unattached disks.',
          systemInvolved: 'Google Cloud Compute Engine API',
          action: 'Reclaim $18,400 monthly storage spend.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-finops-cleaner', 'nocode-cloudit-capacity-planner'],
      businessImpactMetrics: {
        mttrReductionPercent: 61.7,
        opexSavingsUSD: 555000,
        churnReductionPercent: 2.8,
        csatUpliftPoints: 10.3,
        mttrReduction: '-61.7%',
        opexSavings: '$555,000',
        churnReduction: '-2.8%',
        csatUplift: '+10.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Asset Inventory & FinOps Engine',
        format: 'json',
        content: JSON.stringify({
          scan_id: "FINOPS-2026-W30",
          unattached_disks_deleted: 120,
          idle_vms_stopped: 15,
          reclaimed_storage_tb: 50,
          monthly_cost_saved_usd: 18400.00,
          final_snapshots_retained: true,
          status: "CLEANUP_COMPLETED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-07',
      csvDataset: getJourneyCsvDataset('j-cloud-07'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Virtual Network Function (VNF) Life-Cycle Upgrade',
      name: 'Virtual Network Function (VNF) Life-Cycle Upgrade',
      code: 'CLOUD-J07',
      description: 'Orchestrates ETSI MANO upgrade for virtualized Session Border Controller (vSBC) VNF packages across openstack data centers.',
      objective: 'Upgrade vSBC VNFs with zero dropped VoIP calls.',
      etomL2: 'Resource Provisioning',
      etomL3: 'ETSI MANO VNF Lifecycle',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (NFV MANO)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'VNF Package Image Upload',
          trigger: 'Oracle vSBC release 9.2 ready in MANO catalog',
          actor: 'Network',
          description: 'Validate VNFD (VNF Descriptor) YAML schema and TOSCA templates.',
          systemInvolved: 'OpenStack Tacker / ETSI MANO NFVO',
          action: 'Stage new VNF image on OpenStack Glance.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-cloudit-finops-advisor'
        },
        {
          stepNumber: 2,
          name: 'Blue-Green VNF Instance Instantiation',
          trigger: 'Image staged',
          actor: 'Network',
          description: 'Spin up Green vSBC VNF instance alongside active Blue instance.',
          systemInvolved: 'OpenStack Nova / Cisco ESC (Elastic Services Controller)',
          action: 'Provision compute, RAM, and SR-IOV network interfaces.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-cloud-vnf-lifecycle-agent'
        },
        {
          stepNumber: 3,
          name: 'SIP Traffic Migration & Blue VNF Tear-Down',
          trigger: 'Green instance healthy',
          actor: 'Network',
          description: 'Shift active SIP trunks to Green instance and decommission old Blue instance.',
          systemInvolved: 'ETSI MANO VNFM / Cisco ESC',
          action: 'Complete hitless VNF lifecycle upgrade.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-vnf-lifecycle-agent', 'nocode-cloudit-finops-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 65,
        opexSavingsUSD: 615000,
        churnReductionPercent: 2.5,
        csatUpliftPoints: 11,
        mttrReduction: '-65%',
        opexSavings: '$615,000',
        churnReduction: '-2.5%',
        csatUplift: '+11 pts'
      },

      samplePayload: {
        sourceSystem: 'ETSI MANO & OpenStack Tacker',
        format: 'json',
        content: JSON.stringify({
          vnf_id: "VNF-VSBC-ORACLE-01",
          previous_version: "v9.1.0",
          upgraded_version: "v9.2.0",
          openstack_tenant: "TELCO-VOICE-CORE",
          migration_technique: "BLUE_GREEN_HITLESS",
          active_sip_calls_dropped: 0,
          status: "UPGRADE_SUCCESSFUL"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-08',
      csvDataset: getJourneyCsvDataset('j-cloud-08'),
      directorateId: 'cloud_it',
      subOrganization: 'IT Operations & Infrastructure Engineering (ITSM)',
      title: 'Identity & Access Management (IAM) Role Lifecycle Audit',
      name: 'Identity & Access Management (IAM) Role Lifecycle Audit',
      code: 'CLOUD-J08',
      description: 'Enforces least-privilege IAM policies across GCP/AWS by automatically revoking unused Owner and Editor permissions.',
      objective: 'Achieve zero overly-permissive IAM roles across multi-cloud infrastructure.',
      etomL2: 'Security Management',
      etomL3: 'Cloud IAM Least Privilege Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (IAM Governance)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'IAM Policy Analyzer Scan',
          trigger: 'Weekly Cloud IAM recommender job executes',
          actor: 'BSS',
          description: 'Scan GCP IAM roles unused for > 60 days.',
          systemInvolved: 'Google Cloud IAM Recommender / AWS IAM Access Analyzer',
          action: 'Identify 45 service accounts with excessive Editor roles.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-cloudit-patch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Minimal Role Suggestion Generation',
          trigger: 'Excessive roles identified',
          actor: 'BSS',
          description: 'Generate specific least-privilege role bindings using historical API call logs.',
          systemInvolved: 'Gemini IAM Security Assistant',
          action: 'Formulate minimal role replacement plan.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-cloud-iam-auditor'
        },
        {
          stepNumber: 3,
          name: 'Automated IAM Policy Update',
          trigger: 'Replacement plan approved',
          actor: 'BSS',
          description: 'Replace Editor roles with specific granular permissions (e.g. Storage Object Viewer).',
          systemInvolved: 'Google Cloud Resource Manager API',
          action: 'Commit IAM policy update across 45 projects.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-iam-auditor', 'nocode-cloudit-patch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 68.3,
        opexSavingsUSD: 680000,
        churnReductionPercent: 2.2,
        csatUpliftPoints: 11.7,
        mttrReduction: '-68.3%',
        opexSavings: '$680,000',
        churnReduction: '-2.2%',
        csatUplift: '+11.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud IAM Recommender',
        format: 'json',
        content: JSON.stringify({
          projects_scanned: 140,
          overly_permissive_roles_found: 45,
          action_taken: "REPLACED_EDITOR_WITH_GRANULAR_ROLES",
          compliance_score_pct: 100.0,
          security_risk_reduction_pct: 82.5,
          status: "IAM_LEAST_PRIVILEGE_ENFORCED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-09',
      csvDataset: getJourneyCsvDataset('j-cloud-09'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'Container Vulnerability Image Scan & Registry Lockout',
      name: 'Container Vulnerability Image Scan & Registry Lockout',
      code: 'CLOUD-J09',
      description: 'Scans Docker container images pushed to Artifact Registry and locks deployment pipelines if Critical CVEs are detected.',
      objective: 'Prevent vulnerable container images from deploying to production Kubernetes clusters.',
      etomL2: 'Security Management',
      etomL3: 'Container Supply Chain Security',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Container Security)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'Container Image Push Event',
          trigger: 'Developer pushes new billing image `billing-service:v3.2`',
          actor: 'BSS',
          description: 'Initiate vulnerability scanning on Artifact Registry image push.',
          systemInvolved: 'Google Cloud Container Analysis / Trivy Scanner',
          action: 'Perform CVE vulnerability scan.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-cloudit-finops-advisor'
        },
        {
          stepNumber: 2,
          name: 'Critical CVE Discovery & Quarantine',
          trigger: 'Scan detects High/Critical CVE-2026-1192 in base OS image',
          actor: 'BSS',
          description: 'Lock container tag and set Binary Authorization policy to DENY.',
          systemInvolved: 'Google Cloud Binary Authorization / Artifact Registry',
          action: 'Block image deployment to GKE clusters.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-cloud-container-shield'
        },
        {
          stepNumber: 3,
          name: 'Developer Fix Ticket & Base Image Swap',
          trigger: 'Binary Authorization blocked',
          actor: 'BSS',
          description: 'Generate Jira ticket for developer specifying fixed base image tag (`alpine:3.20-patched`).',
          systemInvolved: 'Jira Software / GitHub Actions',
          action: 'Notify developer team to rebuild image.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-container-shield', 'nocode-cloudit-finops-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 71.7,
        opexSavingsUSD: 740000,
        churnReductionPercent: 1.8,
        csatUpliftPoints: 12.3,
        mttrReduction: '-71.7%',
        opexSavings: '$740,000',
        churnReduction: '-1.8%',
        csatUplift: '+12.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Artifact Registry & Binary Authorization',
        format: 'json',
        content: JSON.stringify({
          image_digest: "sha256:a1b2c3d4e5f67890",
          image_tag: "billing-service:v3.2",
          critical_cves_found: ["CVE-2026-1192"],
          binary_authorization_verdict: "DEPLOYMENT_DENIED",
          recommended_base_image: "alpine:3.20-patched",
          jira_ticket_id: "DEV-SEC-9901"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud-10',
      csvDataset: getJourneyCsvDataset('j-cloud-10'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'Microservices Service Mesh Topology Optimization',
      name: 'Microservices Service Mesh Topology Optimization',
      code: 'CLOUD-J10',
      description: 'Optimizes Istio / Anthos Service Mesh mTLS encryption routes between BSS microservices to reduce intra-cluster latency.',
      objective: 'Optimize inter-service latency to < 1ms across 1,000 container microservices.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Service Mesh Routing Optimization',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Service Mesh)',
      keyTaskAlignment: 'Kubernetes Cluster Auto-Scaling & Spot VM Right-Sizing',
      steps: [
        {
          stepNumber: 1,
          name: 'Service Mesh Latency Trace Audit',
          trigger: 'Jaeger / Cloud Trace reports 15ms latency between Order and Inventory microservices',
          actor: 'BSS',
          description: 'Trace gRPC sidecar proxy communication paths in service mesh.',
          systemInvolved: 'Google Cloud Trace / Istio Service Mesh',
          action: 'Identify sub-optimal cross-zone network hops.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-cloudit-patch-coordinator'
        },
        {
          stepNumber: 2,
          name: 'Locality-Prioritized Load Balancing Push',
          trigger: 'Cross-zone hops identified',
          actor: 'Network',
          description: 'Apply DestinationRule enforcing same-zone affinity for Istio Envoy sidecars.',
          systemInvolved: 'Anthos Service Mesh / Istio Pilot',
          action: 'Reconfigure Envoy proxy traffic routing.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-cloud-mesh-optimizer'
        },
        {
          stepNumber: 3,
          name: 'gRPC mTLS Latency Verification',
          trigger: 'DestinationRule active',
          actor: 'BSS',
          description: 'Verify inter-service latency drops from 15ms to 0.8ms.',
          systemInvolved: 'Google Cloud Monitoring',
          action: 'Confirm optimal service mesh health.',
          tmfApi: 'TMF628 Performance Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-mesh-optimizer', 'nocode-cloudit-patch-coordinator'],
      businessImpactMetrics: {
        mttrReductionPercent: 75,
        opexSavingsUSD: 800000,
        churnReductionPercent: 1.5,
        csatUpliftPoints: 13,
        mttrReduction: '-75%',
        opexSavings: '$800,000',
        churnReduction: '-1.5%',
        csatUplift: '+13 pts'
      },

      samplePayload: {
        sourceSystem: 'Anthos Service Mesh & Cloud Trace',
        format: 'json',
        content: JSON.stringify({
          service_pair: "order-service -> inventory-service",
          previous_latency_ms: 15.2,
          optimized_latency_ms: 0.8,
          routing_policy: "ISTIO_LOCALITY_PRIORITIZED_SAME_ZONE",
          mtls_status: "STRICT_ENFORCED",
          status: "SERVICE_MESH_OPTIMIZED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud_it-11',
      csvDataset: getJourneyCsvDataset('j-cloud_it-11'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'Hybrid Multi-Cloud Kubernetes Cluster Provisioning Journey',
      name: 'Hybrid Multi-Cloud Kubernetes Cluster Provisioning Journey',
      code: 'CLOUD-J11',
      description: 'Provisions GKE and EKS clusters with standardized CNI, mesh, and logging configurations.',
      objective: 'Standardize container infrastructure across hybrid cloud environments.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Kubernetes Cluster Lifecyle',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Cloud Platform)',
      keyTaskAlignment: 'Hybrid Multi-Cloud Architecture & FinOps',
      steps: [
        {
                stepNumber: 1,
                name: "Hybrid Multi-Cloud Kubernetes Cluster Provisioning Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Hybrid Multi-Cloud Kubernetes Cluster Provisioning Journey.",
                systemInvolved: "Google Cloud Anthos / Terraform Enterprise",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Kubernetes Cluster Lifecyle policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Cloud Platform) components.",
                systemInvolved: "Google Cloud Anthos / Terraform Enterprise",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Google Cloud Anthos / Terraform Enterprise',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-11","process_code":"CLOUD-J11","process_name":"Hybrid Multi-Cloud Kubernetes Cluster Provisioning Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Kubernetes Cluster Lifecyle","oda_component":"ODA Production (Cloud Platform)","target_system":"Google Cloud Anthos / Terraform Enterprise","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-12',
      csvDataset: getJourneyCsvDataset('j-cloud_it-12'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'Automated FinOps Cloud Instance Rightsizing Journey',
      name: 'Automated FinOps Cloud Instance Rightsizing Journey',
      code: 'CLOUD-J12',
      description: 'Identifies underutilized cloud VMs and automatically downsizes compute types to reduce waste.',
      objective: 'Cut monthly cloud infrastructure spend by 20%.',
      etomL2: 'Resource Performance Management',
      etomL3: 'FinOps Cost Optimization',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Production (FinOps)',
      keyTaskAlignment: 'Hybrid Multi-Cloud Architecture & FinOps',
      steps: [
        {
                stepNumber: 1,
                name: "Automated FinOps Cloud Instance Rightsizing Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Automated FinOps Cloud Instance Rightsizing Journey.",
                systemInvolved: "Google Cloud Recommender / Anodot",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies FinOps Cost Optimization policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (FinOps) components.",
                systemInvolved: "Google Cloud Recommender / Anodot",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Google Cloud Recommender / Anodot',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-12","process_code":"CLOUD-J12","process_name":"Automated FinOps Cloud Instance Rightsizing Journey","domain":"Strategy & Commit","etom_l2":"Resource Performance Management","etom_l3":"FinOps Cost Optimization","oda_component":"ODA Production (FinOps)","target_system":"Google Cloud Recommender / Anodot","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-13',
      csvDataset: getJourneyCsvDataset('j-cloud_it-13'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Multi-Region Cloud Database Disaster Recovery Failover Journey',
      name: 'Multi-Region Cloud Database Disaster Recovery Failover Journey',
      code: 'CLOUD-J13',
      description: 'Executes automated DNS and database master failover between Iowa and Frankfurt cloud regions.',
      objective: 'Achieve RTO < 60 seconds and RPO = 0 for critical billing databases.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Disaster Recovery Automation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Database Cloud)',
      keyTaskAlignment: 'IT Operations & Infrastructure Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "Multi-Region Cloud Database Disaster Recovery Failover Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Multi-Region Cloud Database Disaster Recovery Failover Journey.",
                systemInvolved: "Google Cloud Spanner / AWS Aurora Global",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Disaster Recovery Automation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Database Cloud) components.",
                systemInvolved: "Google Cloud Spanner / AWS Aurora Global",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Google Cloud Spanner / AWS Aurora Global',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-13","process_code":"CLOUD-J13","process_name":"Multi-Region Cloud Database Disaster Recovery Failover Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Disaster Recovery Automation","oda_component":"ODA Production (Database Cloud)","target_system":"Google Cloud Spanner / AWS Aurora Global","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-14',
      csvDataset: getJourneyCsvDataset('j-cloud_it-14'),
      directorateId: 'cloud_it',
      subOrganization: 'IT Operations & Infrastructure Engineering (ITSM)',
      title: 'IT Service Management (ITSM) Incident Severity Escalation Journey',
      name: 'IT Service Management (ITSM) Incident Severity Escalation Journey',
      code: 'CLOUD-J14',
      description: 'Categorizes IT tickets, correlates log traces, and escalates P1 incidents to on-call engineers.',
      objective: 'Reduce Mean Time to Acknowledge (MTTA) for IT system failures to under 2 minutes.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'ITSM Incident Escalation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Operations (ITSM)',
      keyTaskAlignment: 'IT Operations & Infrastructure Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "IT Service Management (ITSM) Incident Severity Escalation Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for IT Service Management (ITSM) Incident Severity Escalation Journey.",
                systemInvolved: "PagerDuty / ServiceNow ITSM",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies ITSM Incident Escalation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Operations (ITSM) components.",
                systemInvolved: "PagerDuty / ServiceNow ITSM",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'PagerDuty / ServiceNow ITSM',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-14","process_code":"CLOUD-J14","process_name":"IT Service Management (ITSM) Incident Severity Escalation Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"ITSM Incident Escalation","oda_component":"ODA Operations (ITSM)","target_system":"PagerDuty / ServiceNow ITSM","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-15',
      csvDataset: getJourneyCsvDataset('j-cloud_it-15'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'Zero-Downtime Microservices Deployment & Rollback Journey',
      name: 'Zero-Downtime Microservices Deployment & Rollback Journey',
      code: 'CLOUD-J15',
      description: 'Executes canary deployments on Kubernetes with automated health probe checks and instant rollbacks.',
      objective: 'Guarantee 100% uptime during software release deployments.',
      etomL2: 'Service Fulfilling',
      etomL3: 'Canary Deployment & Rollback',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (CI/CD)',
      keyTaskAlignment: 'Application Modernization & DevSecOps',
      steps: [
        {
                stepNumber: 1,
                name: "Zero-Downtime Microservices Deployment & Rollback Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Zero-Downtime Microservices Deployment & Rollback Journey.",
                systemInvolved: "ArgoCD / Spinnaker",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Canary Deployment & Rollback policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (CI/CD) components.",
                systemInvolved: "ArgoCD / Spinnaker",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'ArgoCD / Spinnaker',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-15","process_code":"CLOUD-J15","process_name":"Zero-Downtime Microservices Deployment & Rollback Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"Canary Deployment & Rollback","oda_component":"ODA Production (CI/CD)","target_system":"ArgoCD / Spinnaker","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-16',
      csvDataset: getJourneyCsvDataset('j-cloud_it-16'),
      directorateId: 'cloud_it',
      subOrganization: 'IT Operations & Infrastructure Engineering (ITSM)',
      title: 'Cloud Storage Encryption Key Rotation & Compliance Journey',
      name: 'Cloud Storage Encryption Key Rotation & Compliance Journey',
      code: 'CLOUD-J16',
      description: 'Rotates customer-managed encryption keys (CMEK) across Cloud Storage buckets automatically.',
      objective: 'Maintain PCI-DSS and ISO 27001 cryptographic compliance.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Cryptographic Key Management',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Security (KMS)',
      keyTaskAlignment: 'Hybrid Multi-Cloud Architecture & FinOps',
      steps: [
        {
                stepNumber: 1,
                name: "Cloud Storage Encryption Key Rotation & Compliance Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Cloud Storage Encryption Key Rotation & Compliance Journey.",
                systemInvolved: "Google Cloud KMS / HashiCorp Vault",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Cryptographic Key Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Security (KMS) components.",
                systemInvolved: "Google Cloud KMS / HashiCorp Vault",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Google Cloud KMS / HashiCorp Vault',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-16","process_code":"CLOUD-J16","process_name":"Cloud Storage Encryption Key Rotation & Compliance Journey","domain":"Assurance","etom_l2":"Resource Provisioning","etom_l3":"Cryptographic Key Management","oda_component":"ODA Security (KMS)","target_system":"Google Cloud KMS / HashiCorp Vault","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-17',
      csvDataset: getJourneyCsvDataset('j-cloud_it-17'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Enterprise Active Directory Federation Sync Journey',
      name: 'Enterprise Active Directory Federation Sync Journey',
      code: 'CLOUD-J17',
      description: 'Synchronizes employee identity lifecycle events between on-prem Active Directory and Okta/Google Workspace.',
      objective: 'Ensure immediate provisioning and de-provisioning of employee IT accounts.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Directory Services Sync',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Security (Identity)',
      keyTaskAlignment: 'IT Operations & Infrastructure Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise Active Directory Federation Sync Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise Active Directory Federation Sync Journey.",
                systemInvolved: "Microsoft Entra ID / Google Cloud Identity",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Directory Services Sync policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Security (Identity) components.",
                systemInvolved: "Microsoft Entra ID / Google Cloud Identity",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Microsoft Entra ID / Google Cloud Identity',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-17","process_code":"CLOUD-J17","process_name":"Enterprise Active Directory Federation Sync Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Directory Services Sync","oda_component":"ODA Security (Identity)","target_system":"Microsoft Entra ID / Google Cloud Identity","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-18',
      csvDataset: getJourneyCsvDataset('j-cloud_it-18'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'CI/CD Pipeline Security Scanning & Gate Approval Journey',
      name: 'CI/CD Pipeline Security Scanning & Gate Approval Journey',
      code: 'CLOUD-J18',
      description: 'Runs static application security testing (SAST) in GitHub Actions before code merges to main.',
      objective: 'Prevent insecure code from entering production branches.',
      etomL2: 'Service Fulfilling',
      etomL3: 'DevSecOps Quality Gate',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (DevSecOps)',
      keyTaskAlignment: 'Application Modernization & DevSecOps',
      steps: [
        {
                stepNumber: 1,
                name: "CI/CD Pipeline Security Scanning & Gate Approval Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for CI/CD Pipeline Security Scanning & Gate Approval Journey.",
                systemInvolved: "GitHub Actions / SonarQube",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies DevSecOps Quality Gate policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (DevSecOps) components.",
                systemInvolved: "GitHub Actions / SonarQube",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'GitHub Actions / SonarQube',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-18","process_code":"CLOUD-J18","process_name":"CI/CD Pipeline Security Scanning & Gate Approval Journey","domain":"Fulfillment","etom_l2":"Service Fulfilling","etom_l3":"DevSecOps Quality Gate","oda_component":"ODA Production (DevSecOps)","target_system":"GitHub Actions / SonarQube","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-19',
      csvDataset: getJourneyCsvDataset('j-cloud_it-19'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Virtual Desktop Infrastructure (VDI) Auto-Scaling Journey',
      name: 'Virtual Desktop Infrastructure (VDI) Auto-Scaling Journey',
      code: 'CLOUD-J19',
      description: 'Scales virtual desktop instances up during shift starts and down during off-peak hours.',
      objective: 'Optimize VDI licensing and compute costs for call center agents.',
      etomL2: 'Resource Performance Management',
      etomL3: 'VDI Elastic Scaling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (VDI)',
      keyTaskAlignment: 'IT Operations & Infrastructure Engineering',
      steps: [
        {
                stepNumber: 1,
                name: "Virtual Desktop Infrastructure (VDI) Auto-Scaling Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Virtual Desktop Infrastructure (VDI) Auto-Scaling Journey.",
                systemInvolved: "Citrix DaaS / Amazon WorkSpaces",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies VDI Elastic Scaling policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (VDI) components.",
                systemInvolved: "Citrix DaaS / Amazon WorkSpaces",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Citrix DaaS / Amazon WorkSpaces',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-19","process_code":"CLOUD-J19","process_name":"Virtual Desktop Infrastructure (VDI) Auto-Scaling Journey","domain":"Fulfillment","etom_l2":"Resource Performance Management","etom_l3":"VDI Elastic Scaling","oda_component":"ODA Production (VDI)","target_system":"Citrix DaaS / Amazon WorkSpaces","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-20',
      csvDataset: getJourneyCsvDataset('j-cloud_it-20'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'Multi-Cloud Network Interconnect (Cloud Interconnect) Tuning Journey',
      name: 'Multi-Cloud Network Interconnect (Cloud Interconnect) Tuning Journey',
      code: 'CLOUD-J20',
      description: 'Monitors BGP session status and bandwidth utilization on dedicated 10Gbps Cloud Interconnect links.',
      objective: 'Prevent network bottlenecks between enterprise data centers and GCP/AWS.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Cloud Interconnect Monitoring',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Networking)',
      keyTaskAlignment: 'Hybrid Multi-Cloud Architecture & FinOps',
      steps: [
        {
                stepNumber: 1,
                name: "Multi-Cloud Network Interconnect (Cloud Interconnect) Tuning Event Ingestion",
                trigger: "Kafka Event Topic: cloud_it.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Multi-Cloud Network Interconnect (Cloud Interconnect) Tuning Journey.",
                systemInvolved: "Equinix Fabric / Google Cloud Interconnect",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cloud-finops-optimizer"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Cloud Interconnect Monitoring policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cloud-itsm-escalator"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Networking) components.",
                systemInvolved: "Equinix Fabric / Google Cloud Interconnect",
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
      primaryAgents: ["adk-cloud-finops-optimizer","nocode-cloud-itsm-escalator"],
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
        sourceSystem: 'Equinix Fabric / Google Cloud Interconnect',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-cloud_it-20","process_code":"CLOUD-J20","process_name":"Multi-Cloud Network Interconnect (Cloud Interconnect) Tuning Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"Cloud Interconnect Monitoring","oda_component":"ODA Production (Networking)","target_system":"Equinix Fabric / Google Cloud Interconnect","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-cloud_it-21',
      csvDataset: getJourneyCsvDataset('j-cloud_it-21'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'Enterprise IT Hybrid Cloud Capacity Planning & Compute Dimensioning Journey',
      name: 'Enterprise IT Hybrid Cloud Capacity Planning & Compute Dimensioning Journey',
      code: 'CLOUD-J21',
      description: 'Forecasts multi-cloud Kubernetes node pool requirements, database IOPS saturation, and enterprise microservice scaling across Google Cloud, AWS, and on-premises VMware data centers.',
      objective: 'Eliminate enterprise IT compute saturation and optimize quarterly cloud reservations with predictive workload growth modeling.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'IT Infrastructure Capacity Planning',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (Hybrid Cloud Capacity Engine)',
      keyTaskAlignment: 'Hybrid Multi-Cloud Architecture & FinOps',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Cloud Compute & Storage Telemetry Sync',
          trigger: 'Continuous telemetry stream from hybrid cloud environments',
          actor: 'Network',
          description: 'Gathers CPU, memory, IOPS, and network throughput telemetry across GKE, EKS, and VMware vSphere clusters.',
          systemInvolved: 'Google Cloud Monitoring / Datadog Multi-Cloud',
          tmfApi: 'TMF628 Performance Management',
          action: 'Aggregate hybrid infrastructure telemetry into enterprise IT data warehouse.',
          agentInvolved: 'nocode-cloudit-capacity-advisor'
        },
        {
          stepNumber: 2,
          name: 'Predictive Workload Growth & Resource Saturation Modeling',
          trigger: 'Telemetry aggregation completes',
          actor: 'Network',
          description: 'Runs time-series forecasting models to project peak transaction surges, database storage growth, and cluster exhaustion dates.',
          systemInvolved: 'BigQuery ML Capacity Forecaster / Vertex AI',
          tmfApi: 'TMF688 Event Management',
          action: 'Calculate 90-day resource saturation curves and recommend node pool sizing.',
          agentInvolved: 'adk-cloud-it-capacity-planner'
        },
        {
          stepNumber: 3,
          name: 'Hybrid Cloud Workload Placement & Node Pool Sizing',
          trigger: 'Capacity thresholds projected to breach in under 60 days',
          actor: 'OSS',
          description: 'Generates optimized Kubernetes node pool expansion configurations and reserved instance commitment plans.',
          systemInvolved: 'Google Cloud Anthos / Terraform Cloud',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Synthesize IaC templates for multi-cloud cluster scaling.',
          agentInvolved: 'adk-cloud-it-capacity-planner'
        },
        {
          stepNumber: 4,
          name: 'Enterprise IT Capacity Reservation & Quota Dispatch',
          trigger: 'Capacity plan approved by IT Architecture board',
          actor: 'BSS',
          description: 'Dispatches automated quota requests and opens change tracking ticket in enterprise ITSM platform.',
          systemInvolved: 'ServiceNow ITOM / Cloud Quota Manager',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Commit cloud compute reservations and update IT asset ledger.',
          agentInvolved: 'nocode-cloudit-finops-advisor'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-it-capacity-planner', 'nocode-cloudit-capacity-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 72.5,
        opexSavingsUSD: 840000,
        churnReductionPercent: 4.2,
        csatUpliftPoints: 8.4,
        mttrReduction: '-72.5%',
        opexSavings: '$840,000',
        churnReduction: '-4.2%',
        csatUplift: '+8.4 pts'
      },
      samplePayload: {
        sourceSystem: 'Google Cloud Monitoring / Datadog Multi-Cloud',
        format: 'json',
        content: JSON.stringify({
          plan_id: "CAP-IT-HYBRID-2026-Q3",
          clusters_analyzed: [
            {
              cluster_name: "gke-prod-us-central1",
              current_vcpus: 4800,
              projected_vcpus_90d: 7200,
              current_memory_tb: 19.2,
              projected_memory_90d_tb: 28.8,
              exhaustion_days: 48,
              recommended_action: "EXPAND_N2D_STANDARD_32_NODEPOOL"
            },
            {
              cluster_name: "aws-eks-billing-east1",
              current_vcpus: 2400,
              projected_vcpus_90d: 3100,
              exhaustion_days: 72,
              recommended_action: "CONVERT_TO_SAVINGS_PLANS_3YR"
            }
          ],
          total_projected_monthly_savings_usd: 70000,
          status: "CAPACITY_EXPANSION_SCHEDULED"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud_it-22',
      csvDataset: getJourneyCsvDataset('j-cloud_it-22'),
      directorateId: 'cloud_it',
      subOrganization: 'Application Modernization & DevSecOps',
      title: 'Enterprise Application Architecture Design & ODA Microservice Blueprinting Journey',
      name: 'Enterprise Application Architecture Design & ODA Microservice Blueprinting Journey',
      code: 'CLOUD-J22',
      description: 'Synthesizes cloud-native enterprise application architectures, auto-generating ODA-compliant component contracts, OpenAPI specs, GraphQL schemas, and zero-trust service mesh topologies.',
      objective: 'Accelerate enterprise application solution design and standardize TM Forum ODA microservice boundaries with zero architectural drift.',
      etomL2: 'Resource Development & Management',
      etomL3: 'Application Architecture & Solution Design',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Production (Application Architecture Studio)',
      keyTaskAlignment: 'Application Modernization & DevSecOps',
      steps: [
        {
          stepNumber: 1,
          name: 'Business Domain Intent & API Contract Specification',
          trigger: 'New digital service product requirement submitted in catalog',
          actor: 'Human-in-the-Loop',
          description: 'Parses business domain entities, CRUD capabilities, and SLA latency targets into standardized API contracts.',
          systemInvolved: 'Enterprise Architecture Portal / SwaggerHub',
          tmfApi: 'TMF620 Product Catalog Management',
          action: 'Draft TM Forum ODA-aligned OpenAPI 3.1 contract specifications.',
          agentInvolved: 'nocode-cloudit-app-design-copilot'
        },
        {
          stepNumber: 2,
          name: 'Microservice Dependency Graph & Resiliency Simulation',
          trigger: 'API contracts synthesized',
          actor: 'Network',
          description: 'Models inter-service call graphs, circuit breaker trip thresholds, and distributed caching latencies under simulated load.',
          systemInvolved: 'Istio Service Mesh / Chaos Mesh Telco Simulator',
          tmfApi: 'TMF633 Service Catalog Management',
          action: 'Validate zero single points of failure and test cascading fault isolation.',
          agentInvolved: 'adk-cloud-app-architect'
        },
        {
          stepNumber: 3,
          name: 'Cloud-Native Scaffold & Helm/Terraform Blueprint Synthesis',
          trigger: 'Resilience simulation passes SLA criteria',
          actor: 'OSS',
          description: 'Generates production-grade Spring Boot / Go microservice skeletons, Kubernetes deployment manifests, and IAM service account bindings.',
          systemInvolved: 'Backstage Developer Portal / GitLab CI GitOps',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Generate complete microservice repository and CI/CD pipeline.',
          agentInvolved: 'adk-cloud-app-architect'
        },
        {
          stepNumber: 4,
          name: 'Enterprise Architecture Review Board (ARB) Signoff',
          trigger: 'Application scaffold compiled and validated',
          actor: 'Human-in-the-Loop',
          description: 'Publishes compliance evaluation report covering SAIF security, data privacy, and TM Forum ODA adherence for ARB approval.',
          systemInvolved: 'Confluence ARB Registry / Jira Software',
          tmfApi: 'TMF642 Alarm & Configuration Management',
          action: 'Certify architectural compliance and promote to production deployment.',
          agentInvolved: 'nocode-cloudit-app-design-copilot'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-app-architect', 'nocode-cloudit-app-design-copilot'],
      businessImpactMetrics: {
        mttrReductionPercent: 68.9,
        opexSavingsUSD: 790000,
        churnReductionPercent: 3.8,
        csatUpliftPoints: 8.1,
        mttrReduction: '-68.9%',
        opexSavings: '$790,000',
        churnReduction: '-3.8%',
        csatUplift: '+8.1 pts'
      },
      samplePayload: {
        sourceSystem: 'Backstage Developer Portal / ODA Architecture Studio',
        format: 'json',
        content: JSON.stringify({
          application_design_id: "APP-DES-SUB-BILLING-V4",
          application_name: "Real-Time 5G Billing Ingestion Gateway",
          oda_component: "ODA Core Commerce (Billing & Revenue Management)",
          api_spec_type: "OPENAPI_3_1_TMF678",
          architecture_profile: {
            runtime: "Java 21 / Quarkus Native",
            service_mesh: "Google Cloud Anthos Service Mesh (Istio mTLS)",
            database: "Google Cloud Spanner (Multi-Region Active-Active)",
            target_p99_latency_ms: 12.5,
            target_tps: 45000
          },
          arb_compliance_status: "APPROVED_LEVEL_4_ODA_COMPLIANT"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud_it-23',
      csvDataset: getJourneyCsvDataset('j-cloud_it-23'),
      directorateId: 'cloud_it',
      subOrganization: 'Core Telco IT & Database Modernization',
      title: 'Automated IT Solution RFP Creation, Vendor Evaluation & Scoring Journey',
      name: 'Automated IT Solution RFP Creation, Vendor Evaluation & Scoring Journey',
      code: 'CLOUD-J23',
      description: 'Automates technical specification drafting, security compliance scoring, and multi-vendor RFP bid matrix evaluations for major enterprise IT and software modernization procurements.',
      objective: 'Reduce enterprise IT RFP authoring and evaluation lifecycle from 6 months to 10 days with objective multi-criteria scoring.',
      etomL2: 'Resource Development & Management',
      etomL3: 'IT Procurement & Vendor Solution Evaluation',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Engagement (Procurement & Sourcing Gateway)',
      keyTaskAlignment: 'Core Telco IT & Database Modernization',
      steps: [
        {
          stepNumber: 1,
          name: 'IT Requirements & Scope Ingestion',
          trigger: 'CIO initiative launched for core database modernization',
          actor: 'Human-in-the-Loop',
          description: 'Parses legacy Oracle/DB2 workload profiles, compliance mandates, and performance SLOs into a structured technical requirement matrix.',
          systemInvolved: 'Jira Product Discovery / Confluence PRD Archive',
          tmfApi: 'TMF620 Product Catalog Management',
          action: 'Extract functional and non-functional procurement specifications.',
          agentInvolved: 'nocode-cloudit-rfp-drafter'
        },
        {
          stepNumber: 2,
          name: 'Technical Specification & Security Compliance RFP Generation',
          trigger: 'Requirements matrix structured',
          actor: 'OSS',
          description: 'Auto-generates standardized 80-page Request for Proposal (RFP) documentation including architecture guidelines and SAIF security questionnaires.',
          systemInvolved: 'SAP Ariba Sourcing / Google Docs Workspace API',
          tmfApi: 'TMF674 Network Exposure Management',
          action: 'Publish digital RFP package to registered software vendors.',
          agentInvolved: 'adk-cloud-rfp-evaluator'
        },
        {
          stepNumber: 3,
          name: 'Vendor Proposal Ingestion & Weighted Scoring Matrix Synthesis',
          trigger: 'Vendor proposal submission deadline reached',
          actor: 'Network',
          description: 'Ingests multiple vendor proposals, parses technical response tables, and applies weighted AI NLP scoring across 150+ evaluation criteria.',
          systemInvolved: 'BigQuery RFP Analytics / Vertex AI NLP Evaluator',
          tmfApi: 'TMF648 Quote Management',
          action: 'Compute objective vendor capability scores and 5-year TCO projections.',
          agentInvolved: 'adk-cloud-rfp-evaluator'
        },
        {
          stepNumber: 4,
          name: 'Procurement Recommendation & Executive Decision Dossier Export',
          trigger: 'Vendor scoring matrix finalized',
          actor: 'BSS',
          description: 'Compiles executive summary dossier with vendor risk heatmaps, contractual terms comparison, and final procurement recommendation for CIO approval.',
          systemInvolved: 'SAP S/4HANA Finance / Coupa Sourcing Portal',
          tmfApi: 'TMF622 Product Ordering',
          action: 'Export CIO decision dossier and initiate contract negotiations.',
          agentInvolved: 'nocode-cloudit-rfp-drafter'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-rfp-evaluator', 'nocode-cloudit-rfp-drafter'],
      businessImpactMetrics: {
        mttrReductionPercent: 64.4,
        opexSavingsUSD: 670000,
        churnReductionPercent: 3.5,
        csatUpliftPoints: 7.8,
        mttrReduction: '-64.4%',
        opexSavings: '$670,000',
        churnReduction: '-3.5%',
        csatUplift: '+7.8 pts'
      },
      samplePayload: {
        sourceSystem: 'SAP Ariba Sourcing / BigQuery RFP Evaluator',
        format: 'json',
        content: JSON.stringify({
          rfp_id: "RFP-2026-CLOUD-DB-MIGRATE",
          procurement_title: "Core Telco Relational Database Cloud Migration & Modernization",
          proposals_received: 4,
          scoring_results: [
            {
              vendor_name: "Google Cloud (AlloyDB / Spanner)",
              overall_score: 94.6,
              technical_fit_score: 96.0,
              security_compliance_score: 98.0,
              estimated_5yr_tco_usd: 14200000,
              ranking: 1
            },
            {
              vendor_name: "Vendor B (Legacy Cloud DB)",
              overall_score: 82.3,
              technical_fit_score: 81.5,
              security_compliance_score: 89.0,
              estimated_5yr_tco_usd: 19800000,
              ranking: 2
            }
          ],
          recommended_awardee: "Google Cloud",
          decision_status: "READY_FOR_CIO_FINAL_APPROVAL"
        }, null, 2)
      }
    },
    {
      id: 'j-cloud_it-24',
      csvDataset: getJourneyCsvDataset('j-cloud_it-24'),
      directorateId: 'cloud_it',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      title: 'Enterprise IT Budgeting, Multi-Cloud FinOps & Variance Allocation Journey',
      name: 'Enterprise IT Budgeting, Multi-Cloud FinOps & Variance Allocation Journey',
      code: 'CLOUD-J24',
      description: 'Correlates multi-cloud infrastructure consumption, software license entitlements, and departmental chargeback ledgers to generate dynamic annual IT budgets and detect variances.',
      objective: 'Optimize annual enterprise IT CapEx and OpEx budgets with automated cloud chargebacks, 100% cost transparency, and continuous rightsizing.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'IT Financial Management & FinOps Budgeting',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (FinOps & Budgeting Engine)',
      keyTaskAlignment: 'Hybrid Multi-Cloud Architecture & FinOps',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Cloud Invoicing & License Usage Ledger Sync',
          trigger: 'Monthly cloud billing export ingestion',
          actor: 'BSS',
          description: 'Pulls granular SKU-level consumption logs from Google Cloud, AWS, Microsoft Azure, and SaaS license portals.',
          systemInvolved: 'Google Cloud Billing Export / AWS Cost Explorer',
          tmfApi: 'TMF678 Customer Bill Management',
          action: 'Normalize multi-cloud billing datasets into unified FinOps schema.',
          agentInvolved: 'nocode-cloudit-budget-advisor'
        },
        {
          stepNumber: 2,
          name: 'AI Cost Allocation & Multi-Department Budget Variance Modeling',
          trigger: 'FinOps data normalization complete',
          actor: 'Network',
          description: 'Calculates departmental cost-center chargebacks, identifies unallocated spend, and flags budget variance anomalies exceeding 5%.',
          systemInvolved: 'BigQuery FinOps Lakehouse / Vertex AI Forecasting',
          tmfApi: 'TMF688 Event Management',
          action: 'Generate department-level cost burn rates and forecast end-of-year variance.',
          agentInvolved: 'adk-cloud-budget-optimizer'
        },
        {
          stepNumber: 3,
          name: 'Anomaly Budget Alerting & Idle Cloud Resource Rightsizing',
          trigger: 'Budget overrun anomaly detected on specific business unit',
          actor: 'OSS',
          description: 'Detects orphaned persistent disks, overprovisioned VMs, and unattached IP addresses, issuing automated rightsizing recommendations.',
          systemInvolved: 'Kubecost / Cloud Carbon & Cost Optimizer',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Execute automated rightsizing policies to eliminate cloud waste.',
          agentInvolved: 'adk-cloud-budget-optimizer'
        },
        {
          stepNumber: 4,
          name: 'Enterprise IT Capital & Operational Budget Ledger Publication',
          trigger: 'Budget reconciliations and rightsizing finalized',
          actor: 'BSS',
          description: 'Publishes certified quarterly IT budget statements to enterprise finance systems and executive leadership dashboards.',
          systemInvolved: 'SAP ERP Financials / Anaplan Planning Platform',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Commit updated IT budget allocations to corporate ledger.',
          agentInvolved: 'nocode-cloudit-budget-advisor'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-cloud-budget-optimizer', 'nocode-cloudit-budget-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 75.1,
        opexSavingsUSD: 950000,
        churnReductionPercent: 4.6,
        csatUpliftPoints: 9.0,
        mttrReduction: '-75.1%',
        opexSavings: '$950,000',
        churnReduction: '-4.6%',
        csatUplift: '+9.0 pts'
      },
      samplePayload: {
        sourceSystem: 'BigQuery FinOps Lakehouse / SAP ERP Financials',
        format: 'json',
        content: JSON.stringify({
          budget_cycle: "FY2026-Q3",
          total_annual_it_budget_usd: 125000000,
          current_quarter_allocated_usd: 31250000,
          current_quarter_actual_spend_usd: 28940000,
          net_variance_savings_usd: 2310000,
          department_breakdowns: [
            {
              department: "Digital CX & Channels",
              allocated_usd: 8500000,
              actual_usd: 7900000,
              status: "UNDER_BUDGET_OPTIMIZED"
            },
            {
              department: "BSS/OSS Core Operations",
              allocated_usd: 14200000,
              actual_usd: 13650000,
              status: "UNDER_BUDGET_OPTIMIZED"
            }
          ],
          finops_maturity_level: "CRAWL_WALK_RUN (RUN_STAGE_CERTIFIED)"
        }, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-cloud-finops-optimizer',
      name: 'FinOps Resource Rightsizer',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'FinOps Optimization Specialist',
      description: 'Google ADK agent downsizing idle cloud compute instances.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the FinOps Resource Rightsizer for CLOUD_IT. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_cloud_it_adk_cloud_finops_optimizer_action"],
      pythonCode: `from google.adk import Agent

def execute_cloud_it_adk_cloud_finops_optimizer_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "cloud_it"}

agent = Agent(name="FinOps_Resource_Rightsizer", model="gemini-2.5-pro", tools=[execute_cloud_it_adk_cloud_finops_optimizer_action])`,
      adkCodeTemplate: {
        filename: 'adk_cloud_finops_optimizer.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_cloud_it_adk_cloud_finops_optimizer_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "cloud_it"}

agent = Agent(name="FinOps_Resource_Rightsizer", model="gemini-2.5-pro", tools=[execute_cloud_it_adk_cloud_finops_optimizer_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","CLOUD_IT Core API"]
    },
    {
      id: 'nocode-cloud-itsm-escalator',
      name: 'ITSM Incident Severity Escalator',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'ITSM Escalation Specialist',
      description: 'Gemini Enterprise prompt spec agent categorizing incident tickets.',
      promptTemplate: `You are the ITSM Incident Severity Escalator. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the ITSM Incident Severity Escalator. Enforce CLOUD_IT operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: ITSM Incident Severity Escalator',
      odaMapping: 'ODA Component: ODA Intelligence (ITSM Incident Severity Escalator)'
    },

    {
      id: 'adk-cloud-k8s-autoscaler',
      name: 'GKE Multi-Cloud Cluster Spot Autoscaler',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'Cloud Compute',
      role: 'K8s Autoscaling Lead',
      description: 'Google ADK Python agent consolidating GKE pod workloads onto Spot VMs to cut cloud compute bill by 42%.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Google ADK Cloud Autoscaler. Consolidate GKE node pools onto Spot VMs while preserving PodDisruptionBudgets.`,
      tools: ['audit_cluster_cpu', 'provision_spot_nodepool', 'drain_ondemand_nodes'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def provision_spot_nodepool(cluster_name: str, count: int) -> dict:
    return {"cluster": cluster_name, "spot_nodes": count, "status": "PROVISIONED_HEALTHY"}

autoscaler_agent = Agent(
    name="GKE_Spot_Autoscaler",
    model="gemini-2.5-pro",
    instruction="Autoscale GKE workloads onto cost-effective Spot VMs.",
    tools=[provision_spot_nodepool]
)

runner = Runner(agent=autoscaler_agent)`,
      adkCodeTemplate: {
        filename: 'cloud_k8s_autoscaler.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef provision_spot_nodepool(cluster_name: str, count: int) -> dict:\n    return {"cluster": cluster_name, "status": "PROVISIONED"}\n\nagent = Agent(name="GKE_Spot_Autoscaler", model="gemini-2.5-pro", tools=[provision_spot_nodepool])`
      },
      capabilities: ['GKE Spot Node Provisioning', 'Pod Disruption Management', 'FinOps Cost Optimization'],
      dataSources: ['Google Cloud Monitoring', 'GKE API', 'Kubecost']
    },
    {
      id: 'adk-cloud-db-replicator',
      name: 'Hybrid Cloud Spanner Replicator',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'Data Continuity',
      role: 'Replication Agent',
      description: 'Google ADK agent managing CDC mutation streams from Oracle DB to Google Cloud Spanner for zero RPO disaster recovery.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Manage change data capture replication from Oracle to Cloud Spanner and verify low lag.`,
      tools: ['query_cdc_stream_lag', 'apply_spanner_mutations', 'verify_rpo_compliance'],
      pythonCode: `from google.adk import Agent

def apply_spanner_mutations(mutation_batch_size: int) -> dict:
    return {"synced_rows": mutation_batch_size, "lag_ms": 14, "status": "SYNCHRONIZED"}

agent = Agent(name="DB_Replicator", model="gemini-2.5-pro", tools=[apply_spanner_mutations])`,
      capabilities: ['Oracle GoldenGate Integration', 'Cloud Spanner TrueTime Commit', 'Replication Lag Audit'],
      dataSources: ['Oracle GoldenGate', 'Google Cloud Spanner', 'Pub/Sub']
    },
    {
      id: 'adk-cloud-mec-deployer',
      name: '5G MEC Edge Application Deployer',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Edge Computing',
      role: 'MEC Specialist',
      description: 'Google ADK agent deploying edge AI container workloads onto Google Distributed Cloud Edge nodes with NVIDIA GPU slicing.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Deploy container workloads onto 5G MEC edge nodes with NVIDIA GPU MIG slice allocations.`,
      tools: ['allocate_nvidia_mig_slice', 'deploy_anthos_edge_pod', 'configure_upf_local_breakout'],
      pythonCode: `from google.adk import Agent

def allocate_nvidia_mig_slice(node_id: str, profile: str) -> dict:
    return {"node": node_id, "mig_profile": profile, "status": "GPU_SLICED"}

agent = Agent(name="MEC_Deployer", model="gemini-2.5-pro", tools=[allocate_nvidia_mig_slice])`,
      capabilities: ['NVIDIA MIG Slicing', 'Anthos Bare Metal Deployment', '5G UPF Local Breakout'],
      dataSources: ['Google Distributed Cloud Edge', 'NVIDIA MIG', 'Ericsson UPF']
    },
        {
      id: 'adk-cloud-iac-auditor',
      name: 'Terraform IaC Drift Auditor',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Low',
      category: 'IaC Governance',
      role: 'IaC Auditor Bot',
      description: 'Gemini Enterprise agent detecting console configuration drift and executing `terraform apply` to restore GitOps state.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Compare live cloud resource state against Terraform Git repos and re-apply golden configuration.`,
      tools: ["execute_hashicorp_terraform_cloud_action","query_hashicorp_terraform_cloud","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_hashicorp_terraform_cloud_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "HashiCorp Terraform Cloud", "target_id": target_id}

agent = Agent(name="Terraform_IaC_Drift_Auditor", model="gemini-2.5-pro", tools=[execute_hashicorp_terraform_cloud_action])`,
      capabilities: ["IaC Drift Detection","Terraform Plan Comparison","GitOps Auto-Apply"],
      dataSources: ["HashiCorp Terraform Cloud","GCP Audit Logs"]
    },
    {
      id: 'adk-cloud-db-migrator',
      name: 'Oracle-to-Spanner AI Schema Migrator',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'Database Modernization',
      role: 'DB Migration Agent',
      description: 'Google ADK agent translating legacy Oracle PL/SQL DDL and procedures to Cloud Spanner DDL.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Translate Oracle PL/SQL schema definitions to Cloud Spanner ANSI SQL and Cloud Functions.`,
      tools: ['extract_oracle_ddl', 'translate_plsql_to_spanner', 'validate_dual_write_hash'],
      pythonCode: `from google.adk import Agent

def translate_plsql_to_spanner(oracle_ddl: str) -> dict:
    return {"spanner_ddl": "CREATE TABLE Customers...", "status": "TRANSLATED_SUCCESSFULLY"}

agent = Agent(name="DB_Migrator", model="gemini-2.5-pro", tools=[translate_plsql_to_spanner])`,
      capabilities: ['PL/SQL Translation', 'Cloud Spanner DDL Generation', 'Dual-Write Hash Verification'],
      dataSources: ['Google Cloud DMS', 'Oracle 19c', 'Cloud Spanner']
    },
        {
      id: 'adk-cloud-finops-cleaner',
      name: 'Cloud Storage & VM FinOps Cleaner',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Low',
      category: 'FinOps Optimization',
      role: 'FinOps Cleaner Bot',
      description: 'Identifies unattached persistent disks and idle dev VMs, giving owner 24-hour warning before deletion.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit unattached cloud assets and execute snapshot recovery before deleting abandoned resources.`,
      tools: ["execute_gcp_asset_inventory_action","query_gcp_asset_inventory","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_gcp_asset_inventory_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "GCP Asset Inventory", "target_id": target_id}

agent = Agent(name="Cloud_Storage___VM_FinOps_Cleaner", model="gemini-2.5-pro", tools=[execute_gcp_asset_inventory_action])`,
      capabilities: ["Asset Inventory Scanning","Slack Owner Warning","Snapshot & Deletion Execution"],
      dataSources: ["GCP Asset Inventory","Slack Enterprise"]
    },
    {
      id: 'adk-cloud-vnf-lifecycle-agent',
      name: 'ETSI MANO VNF Lifecycle Manager',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Medium',
      category: 'NFV Operations',
      role: 'VNF Lifecycle Agent',
      description: 'Google ADK agent executing hitless Blue-Green VNF package upgrades for virtual Session Border Controllers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Execute ETSI MANO Blue-Green VNF upgrades on OpenStack compute nodes with zero call drop.`,
      tools: ['instantiate_green_vnf', 'migrate_sip_trunks', 'teardown_blue_vnf'],
      pythonCode: `from google.adk import Agent

def instantiate_green_vnf(package_version: str) -> dict:
    return {"instance_id": "vnf-green-99", "status": "INSTANTIATED_HEALTHY"}

agent = Agent(name="VNF_Lifecycle_Manager", model="gemini-2.5-pro", tools=[instantiate_green_vnf])`,
      capabilities: ['ETSI MANO NFVO Control', 'Blue-Green VNF Deployment', 'Hitless Trunk Migration'],
      dataSources: ['OpenStack Tacker', 'ETSI MANO', 'Cisco ESC']
    },
        {
      id: 'adk-cloud-iam-auditor',
      name: 'Cloud IAM Least Privilege Auditor',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Low',
      category: 'IAM Security',
      role: 'IAM Auditor Bot',
      description: 'Identifies overly-permissive Cloud IAM roles and replaces them with minimal granular permissions.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Analyze historical Cloud IAM API usage logs and revoke unneeded owner/editor permissions.`,
      tools: ["execute_gcp_iam_recommender_action","query_gcp_iam_recommender","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_gcp_iam_recommender_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "GCP IAM Recommender", "target_id": target_id}

agent = Agent(name="Cloud_IAM_Least_Privilege_Auditor", model="gemini-2.5-pro", tools=[execute_gcp_iam_recommender_action])`,
      capabilities: ["IAM Usage Analysis","Granular Role Suggestion","Automated IAM Policy Update"],
      dataSources: ["GCP IAM Recommender","GCP Resource Manager"]
    },
    {
      id: 'adk-cloud-container-shield',
      name: 'Artifact Registry Container Security Shield',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'Container Security',
      role: 'Container Security Agent',
      description: 'Google ADK agent scanning Docker images for CVEs and setting Binary Authorization policies to block unpatched containers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Block vulnerable container image deployments to GKE using Binary Authorization attestation gates.`,
      tools: ['scan_container_image', 'set_binary_authorization_deny', 'create_jira_fix_ticket'],
      pythonCode: `from google.adk import Agent

def set_binary_authorization_deny(image_digest: str) -> dict:
    return {"digest": image_digest, "policy": "DENY_DEPLOYMENT", "status": "QUARANTINED"}

agent = Agent(name="Container_Shield", model="gemini-2.5-pro", tools=[set_binary_authorization_deny])`,
      capabilities: ['Container Vulnerability Scan', 'Binary Authorization Enforcement', 'Jira Issue Generation'],
      dataSources: ['Google Artifact Registry', 'Google Binary Authorization', 'Trivy']
    },
    {
      id: 'adk-cloud-mesh-optimizer',
      name: 'Anthos Service Mesh Topology Optimizer',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Service Mesh',
      role: 'Mesh Optimizer Agent',
      description: 'Google ADK agent configuring same-zone Envoy proxy routing in Anthos Service Mesh to reduce gRPC latency to < 1ms.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Optimize Envoy proxy DestinationRules in Anthos Service Mesh to prioritize same-zone container routing.`,
      tools: ['trace_grpc_latency', 'apply_istio_destination_rule', 'verify_mtls_strict'],
      pythonCode: `from google.adk import Agent

def apply_istio_destination_rule(service_name: str, zone_affinity: str) -> dict:
    return {"service": service_name, "zone": zone_affinity, "status": "DESTINATION_RULE_APPLIED"}

agent = Agent(name="Mesh_Optimizer", model="gemini-2.5-pro", tools=[apply_istio_destination_rule])`,
      capabilities: ['Istio DestinationRule Configuration', 'gRPC Latency Tracing', 'mTLS Enforcement'],
      dataSources: ['Anthos Service Mesh', 'Google Cloud Trace']
    }
,
    {
      id: 'nocode-cloudit-finops-advisor',
      name: 'Cloud FinOps & Infrastructure Cost Advisor',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Cloud Cost Management',
      role: 'FinOps Cost Analyst',
      description: "Gemini Enterprise prompt spec agent analyzing BigQuery cloud billing exports to post weekly cost optimization tips in Teams.",
      promptTemplate: "You are the Cloud FinOps & Infrastructure Cost Advisor. Analyze BigQuery GCP/AWS cost export tables to detect idle VM compute instances, unattached disk volumes, and post cost optimization summaries in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Query BigQuery cloud billing logs to pinpoint waste across multi-cloud environments and send weekly FinOps recommendations to Teams.",
        capabilities: ["Billing Query Execution","Resource Waste Detection","FinOps Summary Alerting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["Billing Query Execution","Resource Waste Detection","FinOps Summary Alerting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Resource Capability Delivery / L3: Infrastructure Cost Optimization",
      odaMapping: "ODA Component: Infrastructure Core (Cloud Resource Management)"
    },
    {
      id: 'nocode-cloudit-patch-coordinator',
      name: 'VM Patching & Compliance Coordinator',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'Low',
      category: 'IT Operations',
      role: 'Patch Compliance Specialist',
      description: "No-Code agent cross-referencing OneDrive OS patch standards with Teams maintenance notifications for sysadmins.",
      promptTemplate: "You are the VM Patching & Compliance Coordinator. Review mandatory OS patching procedures stored in Microsoft OneDrive, track server patch deadlines, and send automated reminder announcements to sysadmins in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Read security patching guidelines from Microsoft OneDrive and coordinate maintenance window notifications across Microsoft Teams sysadmin channels.",
        capabilities: ["Policy Document Reading","Schedule Tracking","Teams Maintenance Broadcast"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.send_channel_message"],
      capabilities: ["Policy Document Reading","Schedule Tracking","Teams Maintenance Broadcast"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Resource Provisioning / L3: Patch & Vulnerability Operations",
      odaMapping: "ODA Component: Resource Management"
    },
    {
      id: 'nocode-cloudit-capacity-planner',
      name: 'Data Center Storage Capacity Planner',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'High',
      category: 'Infrastructure Planning',
      role: 'Storage Capacity Analyst',
      description: "No-Code agent querying SAN/NAS telemetry in BigQuery and comparing growth rates against OneDrive forecast models.",
      promptTemplate: "You are the Data Center Storage Capacity Planner. Extract SAN/NAS storage consumption metrics from BigQuery, compare growth vectors with OneDrive capacity plans, and project exhaust dates.",
      geminiPromptSpec: {
        systemInstruction: "Evaluate BigQuery storage telemetry against OneDrive capacity forecast models to alert management before storage pool exhaustion.",
        capabilities: ["BigQuery Telemetry Analysis","OneDrive Forecast Comparison","Exhaustion Date Projection"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.search_files","drive.mcp.read_document"],
      capabilities: ["BigQuery Telemetry Analysis","OneDrive Forecast Comparison","Exhaustion Date Projection"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Resource Capacity Management / L3: Data Center Forecasting",
      odaMapping: "ODA Component: Resource Infrastructure"
    },
    {
      id: 'adk-cloud-it-capacity-planner',
      name: 'Enterprise IT Hybrid Cloud Capacity Planner',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'Cloud Compute',
      role: 'IT Capacity Planning Specialist',
      description: 'Google ADK Python agent modeling multi-cloud Kubernetes node pool requirements and forecasting quarterly compute expansion.',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      systemPrompt: 'Evaluate multi-cloud compute and storage telemetry and forecast quarterly cluster expansion needs.',
      tools: ['execute_cloud_it_capacity_planning'],
      pythonCode: `from google.adk import Agent

def execute_cloud_it_capacity_planning(cloud_provider: str, vcpu_current: int, storage_tb: float) -> dict:
    expansion_needed = vcpu_current > 10000 or storage_tb > 500.0
    return {
        "status": "SUCCESS",
        "cloud_provider": cloud_provider,
        "current_vcpu": vcpu_current,
        "current_storage_tb": storage_tb,
        "expansion_needed": expansion_needed,
        "recommended_node_pool_vcpus": vcpu_current + 2500 if expansion_needed else vcpu_current,
        "directorate": "cloud_it"
    }

agent = Agent(name="Enterprise_IT_Capacity_Planner", model="gemini-2.5-pro", tools=[execute_cloud_it_capacity_planning])`,
      capabilities: ['Hybrid Cloud Capacity Modeling', 'K8s Node Pool Sizing', 'Database IOPS Dimensioning'],
      dataSources: ['Google Cloud Monitoring', 'Datadog']
    },
    {
      id: 'adk-cloud-app-architect',
      name: 'Enterprise Application Solution Architect',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'Application Engineering',
      role: 'Enterprise Application Architect',
      description: 'Google ADK Python agent synthesizing ODA-compliant microservice schemas, OpenAPI contracts, and service mesh routing rules.',
      subOrganization: 'Application Modernization & DevSecOps',
      systemPrompt: 'Synthesize enterprise application microservice architectures and validate service mesh resilience.',
      tools: ['execute_enterprise_app_architecture_design'],
      pythonCode: `from google.adk import Agent

def execute_enterprise_app_architecture_design(service_name: str, oda_component: str, tps_target: int) -> dict:
    return {
        "status": "SUCCESS",
        "service_name": service_name,
        "oda_component": oda_component,
        "tps_target": tps_target,
        "openapi_generated": True,
        "service_mesh_resilience": "ISTIO_MTLS_CIRCUIT_BREAKER",
        "directorate": "cloud_it"
    }

agent = Agent(name="Enterprise_Application_Architect", model="gemini-2.5-pro", tools=[execute_enterprise_app_architecture_design])`,
      capabilities: ['ODA Microservice Design', 'OpenAPI 3.1 Synthesis', 'Service Mesh Resiliency'],
      dataSources: ['Backstage Portal', 'GitLab CI']
    },
    {
      id: 'adk-cloud-rfp-evaluator',
      name: 'IT Solution RFP & Vendor Scoring Evaluator',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'IT Procurement',
      role: 'IT Sourcing & Evaluation Specialist',
      description: 'Google ADK Python agent evaluating vendor RFP responses against technical, security, and TCO cost matrices.',
      subOrganization: 'Core Telco IT & Database Modernization',
      systemPrompt: 'Evaluate IT solution RFP bids using weighted multi-criteria matrices and calculate 5-year TCO.',
      tools: ['execute_it_rfp_vendor_scoring'],
      pythonCode: `from google.adk import Agent

def execute_it_rfp_vendor_scoring(rfp_id: str, vendor_proposals: list) -> dict:
    return {
        "status": "SUCCESS",
        "rfp_id": rfp_id,
        "proposals_evaluated": len(vendor_proposals),
        "scoring_dimensions": ["Technical Fit", "Security & SAIF Compliance", "5-Year TCO"],
        "top_ranked_vendor": vendor_proposals[0] if vendor_proposals else "VENDOR_A",
        "directorate": "cloud_it"
    }

agent = Agent(name="IT_RFP_Vendor_Evaluator", model="gemini-2.5-pro", tools=[execute_it_rfp_vendor_scoring])`,
      capabilities: ['RFP Bid Matrix Evaluation', 'Security Questionnaire Scoring', '5-Year TCO Modeling'],
      dataSources: ['SAP Ariba', 'BigQuery Analytics']
    },
    {
      id: 'adk-cloud-budget-optimizer',
      name: 'Enterprise IT FinOps & Budget Optimizer',
      directorateId: 'cloud_it',
      type: 'high-code',
      complexity: 'High',
      category: 'FinOps & Budgeting',
      role: 'IT Financial Management Specialist',
      description: 'Google ADK Python agent analyzing multi-cloud FinOps chargebacks, rightsizing idle resources, and reconciling budget variances.',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      systemPrompt: 'Analyze cloud infrastructure chargebacks, detect budget variances, and execute rightsizing policies.',
      tools: ['execute_cloud_budget_variance_optimization'],
      pythonCode: `from google.adk import Agent

def execute_cloud_budget_variance_optimization(department_id: str, allocated_budget_usd: float, actual_spend_usd: float) -> dict:
    variance_pct = ((actual_spend_usd - allocated_budget_usd) / allocated_budget_usd) * 100.0
    return {
        "status": "SUCCESS",
        "department_id": department_id,
        "allocated_budget_usd": allocated_budget_usd,
        "actual_spend_usd": actual_spend_usd,
        "variance_percentage": variance_pct,
        "action": "AUTO_RIGHTSIZE_IDLE_WORKLOADS" if variance_pct > 10.0 else "ON_TRACK",
        "directorate": "cloud_it"
    }

agent = Agent(name="Enterprise_IT_Budget_Optimizer", model="gemini-2.5-pro", tools=[execute_cloud_budget_variance_optimization])`,
      capabilities: ['Cloud FinOps Chargeback', 'Budget Variance Analysis', 'Waste Remediation'],
      dataSources: ['Google Cloud Billing', 'SAP ERP']
    },
    {
      id: 'nocode-cloudit-capacity-advisor',
      name: 'Enterprise IT Capacity Forecast Advisor',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Cloud Compute',
      role: 'IT Capacity Advisor',
      description: 'Gemini Enterprise prompt spec agent querying multi-cloud compute utilization in BigQuery and posting capacity advisories in Teams.',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      promptTemplate: 'You are the Enterprise IT Capacity Forecast Advisor. Query Kubernetes vCPU and memory trends in BigQuery and post quarterly capacity reports in Teams.',
      geminiPromptSpec: {
        systemInstruction: 'Query hybrid cloud telemetry logs in Google BigQuery, cross-check quota limits in Microsoft OneDrive, and broadcast capacity forecasts to Microsoft Teams.',
        capabilities: ['Compute Telemetry Analysis', 'Cloud Quota Forecasting', 'Teams Capacity Notifications'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'drive.mcp.read_document', 'teams.mcp.post_adaptive_card'],
      capabilities: ['Compute Telemetry Analysis', 'Cloud Quota Forecasting', 'Teams Capacity Notifications'],
      dataSources: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: IT Capacity Management',
      odaMapping: 'ODA Component: Resource Management'
    },
    {
      id: 'nocode-cloudit-app-design-copilot',
      name: 'Enterprise Application Design Copilot',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'High',
      category: 'Application Engineering',
      role: 'Application Architecture Specialist',
      description: 'Gemini Enterprise prompt spec agent searching ODA component blueprints in OneDrive and publishing Architecture Review Board (ARB) docs in Confluence.',
      subOrganization: 'Application Modernization & DevSecOps',
      promptTemplate: 'You are the Enterprise Application Design Copilot. Retrieve TM Forum ODA design standards in OneDrive and compile ARB review pages in Confluence.',
      geminiPromptSpec: {
        systemInstruction: 'Retrieve application architecture templates from Microsoft OneDrive, verify against ODA standards, and publish review dossiers to Atlassian Confluence.',
        capabilities: ['ODA Standard Verification', 'ARB Documentation', 'Confluence Engineering Publishing'],
        dataSourceBindings: ['Microsoft OneDrive', 'Atlassian Confluence']
      },
      mcpTools: ['drive.mcp.read_document', 'confluence.mcp.create_page', 'confluence.mcp.update_page'],
      capabilities: ['ODA Standard Verification', 'ARB Documentation', 'Confluence Engineering Publishing'],
      dataSources: ['Microsoft OneDrive', 'Atlassian Confluence'],
      etomMapping: 'eTOM L2: Resource Development & Management / L3: Application Architecture',
      odaMapping: 'ODA Component: Resource Catalog'
    },
    {
      id: 'nocode-cloudit-rfp-drafter',
      name: 'IT Solution RFP Drafting & Sourcing Assistant',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'High',
      category: 'IT Procurement',
      role: 'IT Sourcing Specialist',
      description: 'Gemini Enterprise prompt spec agent querying product discovery requirements in Jira and drafting RFP documents in OneDrive.',
      subOrganization: 'Core Telco IT & Database Modernization',
      promptTemplate: 'You are the IT Solution RFP Drafting & Sourcing Assistant. Ingest technical PRD tickets in Jira, format multi-vendor RFP templates in OneDrive, and track vendor submissions.',
      geminiPromptSpec: {
        systemInstruction: 'Query technical modernization requirements from Atlassian Jira, structure RFP questionnaires in Microsoft OneDrive, and summarize vendor evaluation criteria.',
        capabilities: ['Jira Requirement Ingestion', 'RFP Questionnaire Structuring', 'Vendor Compliance Tracking'],
        dataSourceBindings: ['Atlassian Jira', 'Microsoft OneDrive']
      },
      mcpTools: ['jira.mcp.get_issue', 'drive.mcp.search_files', 'drive.mcp.read_document'],
      capabilities: ['Jira Requirement Ingestion', 'RFP Questionnaire Structuring', 'Vendor Compliance Tracking'],
      dataSources: ['Atlassian Jira', 'Microsoft OneDrive'],
      etomMapping: 'eTOM L2: Resource Development & Management / L3: IT Procurement',
      odaMapping: 'ODA Component: Engagement'
    },
    {
      id: 'nocode-cloudit-budget-advisor',
      name: 'Enterprise IT Budgeting & Cost Allocation Advisor',
      directorateId: 'cloud_it',
      type: 'no-code',
      complexity: 'Medium',
      category: 'FinOps & Budgeting',
      role: 'IT Budgeting Specialist',
      description: 'Gemini Enterprise prompt spec agent querying multi-cloud FinOps billing exports in BigQuery and broadcasting cost variance cards in Teams.',
      subOrganization: 'Hybrid Multi-Cloud Architecture & FinOps',
      promptTemplate: 'You are the Enterprise IT Budgeting & Cost Allocation Advisor. Query cloud spending records in BigQuery, match against annual budget allocations, and post variance alerts in Teams.',
      geminiPromptSpec: {
        systemInstruction: 'Query cloud billing exports in Google BigQuery, cross-check department budget ledgers in Microsoft OneDrive, and send variance alerts to Microsoft Teams.',
        capabilities: ['Cloud Billing Analysis', 'Budget Variance Tracking', 'Teams FinOps Notifications'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'drive.mcp.read_document', 'teams.mcp.post_adaptive_card'],
      capabilities: ['Cloud Billing Analysis', 'Budget Variance Tracking', 'Teams FinOps Notifications'],
      dataSources: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: IT Budget Management',
      odaMapping: 'ODA Component: Resource Management'
    }

  ]
};
