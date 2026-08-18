import type { Directorate } from '../types.ts';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const networkDirectorate: Directorate = {
  id: 'network',
  name: 'CTO Strategy, Network Architecture & Operations',
  title: 'CTO Strategy, Network Architecture & Operations',
  code: 'NET',
  acronym: 'CTO',
  icon: 'Server',
  color: 'from-cyan-500 to-blue-600',
  bgGlow: 'rgba(6, 182, 212, 0.15)',
  description: 'Encompasses the complete CTO organization: Network Solution Planning & Architecture (5G Core, Open RAN & IP Transport), Customer Network Experience (QoE/QoS Optimization), and Autonomous Network Operations & AIOps.',
  leadRole: 'Chief Technology Officer (CTO)',
  leaderTitle: 'Chief Technology Officer',
  subOrganizations: [
    '5G Core, Open RAN & IP Transport',
    'Optical Transport & Subsea Infrastructure',
    'Customer Network Experience (QoE Optimization)',
    'Autonomous Network Operations & AIOps'
  ],
  kpis: [
    { name: 'Core Availability', value: '99.999%', trend: 'Stable' },
    { name: '5G Capacity Utilization', value: '64.2%', trend: 'Optimized' },
    { name: 'Customer Network QoE Score', value: '4.8 / 5.0', trend: '+0.3' }
  ],
  keyObjectives: [
    'Drive End-to-End 5G RAN, IP Transport & Core Network Capacity Planning',
    'Guarantee Superior Customer Network Experience & Low-Latency QoE Benchmark',
    'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)'
  ],
  keyTasks: [
    '5G Cell Site Capacity Planning & Radio Spectrum Topology Dimensioning',
    'Cross-Domain Customer Network Quality of Experience (QoE) Optimization',
    '5G Cell Site Self-Healing & Antenna Tilt Optimization'
  ],
  etomFocus: ['Resource Planning & Architecture', 'Resource Performance Management', 'Resource Fault Management'],
  odaFocus: ['ODA Production (Service Orchestration)', 'ODA Resource Management', 'ODA Intelligence (AIOps)'],
  journeys: [
    {
      id: 'j-net-01',
      csvDataset: getJourneyCsvDataset('j-net-01'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Autonomous 5G gNodeB Cell Outage Detection & Self-Healing',
      name: 'Autonomous 5G gNodeB Cell Outage Detection & Self-Healing',
      code: 'NET-J01',
      description: 'Detects sleeping gNodeB cells, recalculates neighbor antenna tilts over RIC (RAN Intelligent Controller), and restores coverage without field dispatch.',
      objective: 'Automatically remediate cell outages in under 5 minutes using Near-Real-Time RIC rApps.',
      etomL2: 'Resource Fault Management',
      etomL3: 'Automated Fault Remediation',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Near-RT RIC AIOps)',
      keyTaskAlignment: '5G Cell Site Self-Healing & Antenna Tilt Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Sleeping Cell Trap Ingest',
          trigger: 'Zero traffic alert on gNodeB-NYC-402 for 10 minutes',
          actor: 'Network',
          description: 'Telemetry collector detects zero RRC connections despite active power state.',
          systemInvolved: 'Ericsson ENM / Nokia NetAct',
          tmfApi: 'TMF688 Event Management',
          action: 'Publish sleeping cell anomaly event.',
          agentInvolved: 'nocode-network-outage-briefing'
        },
        {
          stepNumber: 2,
          name: 'Neighbor Cell Antenna Compensation',
          trigger: 'AIOps Engine triggers Near-RT RIC rApp',
          actor: 'Network',
          description: 'Calculate optimal electrical downtilt and transmission power boost for 3 adjacent gNodeBs.',
          systemInvolved: 'O-RAN Near-RT RIC / VMware SMO',
          action: 'Push O1/E2 interface commands to tilt adjacent antennas.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-net-aiops-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Remote RU Power Cycle & Self-Test',
          trigger: 'Coverage gap filled by neighbors',
          actor: 'Network',
          description: 'Send remote reboot command to affected Radio Unit (RU) transceiver.',
          systemInvolved: 'Nokia NetAct OSS',
          action: 'Reboot RU and verify cell registration recovery.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-aiops-orchestrator', 'nocode-network-outage-briefing'],
      businessImpactMetrics: {
        mttrReductionPercent: 55,
        opexSavingsUSD: 400000,
        churnReductionPercent: 4,
        csatUpliftPoints: 6,
        mttrReduction: '-55%',
        opexSavings: '$400,000',
        churnReduction: '-4%',
        csatUplift: '+6 pts'
      },

      samplePayload: {
        sourceSystem: 'Ericsson ENM & O-RAN RIC',
        format: 'json',
        content: JSON.stringify({
          fault_id: "ALM-5G-9018",
          cell_id: "gNodeB-NYC-402-S1",
          anomaly: "SLEEPING_CELL_ZERO_TRAFFIC",
          neighbor_adjustments: [
            { cell_id: "gNodeB-NYC-401-S3", tx_power_dbm_boost: 3.0, downtilt_deg_delta: -2 },
            { cell_id: "gNodeB-NYC-403-S2", tx_power_dbm_boost: 2.5, downtilt_deg_delta: -1.5 }
          ],
          ru_reboot_status: "REBOOT_INITIATED",
          estimated_recovery_seconds: 180
        }, null, 2)
      }
    },
    {
      id: 'j-net-02',
      csvDataset: getJourneyCsvDataset('j-net-02'),
      directorateId: 'network',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      title: 'Fiber Backhaul Degradation & Optical Path Re-Routing',
      name: 'Fiber Backhaul Degradation & Optical Path Re-Routing',
      code: 'NET-J02',
      description: 'Monitors bit error rate (BER) on DWDM optical spans and dynamically re-routes 100G transport links before physical fiber cut occurs.',
      objective: 'Prevent packet drop and SLA violations by proactively shifting optical wavelengths.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Optical Transport Re-Routing',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Transport Orchestration)',
      keyTaskAlignment: 'Real-time Network Anomaly & Alarm Correlation',
      steps: [
        {
          stepNumber: 1,
          name: 'Optical Dispersion Alert Ingest',
          trigger: 'Ciena OTN BER breaches 1e-5 threshold',
          actor: 'Network',
          description: 'Detect gradual optical fiber attenuation on Dallas-Austin span.',
          systemInvolved: 'Ciena MCP / Huawei NCE-IP',
          action: 'Raise predictive optical degradation warning.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-network-outage-briefing'
        },
        {
          stepNumber: 2,
          name: 'Alternate Wavelength Path Computation',
          trigger: 'BER warning published',
          actor: 'Network',
          description: 'Query SDN Controller for lowest-latency backup optical path.',
          systemInvolved: 'ONOS SDN Controller / Ciena MCP',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Calculate hitless ROADM switching route via Houston.',
          agentInvolved: 'adk-net-transport-rerouter'
        },
        {
          stepNumber: 3,
          name: 'Hitless ROADM Switch Execution',
          trigger: 'Backup path validated',
          actor: 'Network',
          description: 'Reconfigure optical cross-connects (ROADM) in under 50ms.',
          systemInvolved: 'Ciena MCP Optical Domain Controller',
          action: 'Shift 100G lambda to backup span without packet loss.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-transport-rerouter', 'nocode-network-outage-briefing'],
      businessImpactMetrics: {
        mttrReductionPercent: 58.3,
        opexSavingsUSD: 460000,
        churnReductionPercent: 3.7,
        csatUpliftPoints: 6.7,
        mttrReduction: '-58.3%',
        opexSavings: '$460,000',
        churnReduction: '-3.7%',
        csatUplift: '+6.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Ciena MCP SDN Controller',
        format: 'json',
        content: JSON.stringify({
          span_id: "OPT-DAL-AUS-100G",
          current_ber: "2.4e-4",
          threshold: "1.0e-5",
          primary_route: "Dallas -> Waxahachie -> Austin",
          reroute_backup_path: "Dallas -> Fort Worth -> Houston -> Austin",
          switching_mode: "HITLESS_ROADM_50MS",
          status: "PATH_REROUTED_SUCCESSFULLY"
        }, null, 2)
      }
    },
    {
      id: 'j-net-03',
      csvDataset: getJourneyCsvDataset('j-net-03'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Dynamic 5G Network Slicing Provisioning for Smart Stadium',
      name: 'Dynamic 5G Network Slicing Provisioning for Smart Stadium',
      code: 'NET-J03',
      description: 'Instantiates ultra-low-latency 5G slice (URLLC) for broadcast cameras and high-density eMBB slice for stadium spectators during live events.',
      objective: 'Provision guaranteed 1Gbps / < 10ms latency slices dynamically for event-duration monetization.',
      etomL2: 'Resource Provisioning',
      etomL3: '5G Slice Lifecycle Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Network Slicing Orchestrator)',
      keyTaskAlignment: 'Dynamic 5G Slice Lifecycle Management (TMF641 / TMF639)',
      steps: [
        {
          stepNumber: 1,
          name: 'Slice Intent Order Ingestion',
          trigger: 'Stadium Event Organizer orders 5G Broadcast Slice',
          actor: 'BSS',
          description: 'Receive slice requirement parameters (S-NSSAI, Latency < 10ms, Bandwidth 2Gbps).',
          systemInvolved: 'Amdocs BSS / Nokia CSM (Customer Slice Manager)',
          action: 'Translate commercial order into 5G Service Descriptor (NST).',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-network-spectrum-auditor'
        },
        {
          stepNumber: 2,
          name: 'Core AMF/UPF & RAN Slice Allocation',
          trigger: 'NST created',
          actor: 'Network',
          description: 'Bind RAN radio resources (PRB reservation) and spin up dedicated UPF instance at Edge MEC.',
          systemInvolved: 'Ericsson Orchestrator / Open5GS Core',
          tmfApi: 'TMF638 Service Inventory',
          action: 'Deploy UPF container on Google Distributed Cloud Edge.',
          agentInvolved: 'adk-net-slice-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'SLA Telemetry Probe Activation',
          trigger: 'Slice active',
          actor: 'Network',
          description: 'Activate eBPF network probes to verify delay jitter and bandwidth bounds.',
          systemInvolved: 'Prometheus / Grafana AIOps Platform',
          action: 'Stream slice metrics to BSS billing engine.',
          tmfApi: 'TMF628 Performance Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-slice-orchestrator', 'nocode-network-spectrum-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 61.7,
        opexSavingsUSD: 520000,
        churnReductionPercent: 3.4,
        csatUpliftPoints: 7.3,
        mttrReduction: '-61.7%',
        opexSavings: '$520,000',
        churnReduction: '-3.4%',
        csatUplift: '+7.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Nokia CSM & Ericsson Orchestrator',
        format: 'json',
        content: JSON.stringify({
          slice_id: "SLICE-STADIUM-URLLC-01",
          snssai: "01-AABBCCDD",
          guaranteed_downlink_mbps: 2000,
          max_latency_ms: 8.5,
          edge_upf_location: "MEC-STADIUM-NYC-01",
          duration_hours: 6,
          status: "SLICE_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-net-04',
      csvDataset: getJourneyCsvDataset('j-net-04'),
      directorateId: 'network',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      title: 'Predictive Core Network AMF/UPF Capacity Scaling',
      name: 'Predictive Core Network AMF/UPF Capacity Scaling',
      code: 'NET-J04',
      description: 'Predicts traffic spikes during major news events or rush hours and auto-scales 5G Core AMF/UPF pods on cloud infrastructure.',
      objective: 'Prevent core network signaling congestion by pre-scaling pods 30 minutes before load surges.',
      etomL2: 'Resource Capacity Management',
      etomL3: 'Cloud Core Pod Scaling',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (NFV Orchestrator)',
      keyTaskAlignment: 'Real-time Network Anomaly & Alarm Correlation',
      steps: [
        {
          stepNumber: 1,
          name: 'Signaling Surge Prediction',
          trigger: 'AI Model predicts 300% NAS registration spike in 30 minutes',
          actor: 'Network',
          description: 'Analyze mobility management registration rate trends.',
          systemInvolved: 'Google Cloud Vertex AI / Prometheus Telemetry',
          action: 'Publish capacity threshold breach warning.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-network-site-doc-assistant'
        },
        {
          stepNumber: 2,
          name: 'K8s AMF/UPF Horizontal Pod Autoscaling',
          trigger: 'Surge prediction warning',
          actor: 'Network',
          description: 'Scale AMF deployment from 4 to 16 replicas on Anthos Bare Metal.',
          systemInvolved: 'Google Anthos / Kubernetes Orchestrator',
          action: 'Spin up 12 container instances across dual data centers.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-net-capacity-planner'
        },
        {
          stepNumber: 3,
          name: 'Core Load Balancer Weight Rebalancing',
          trigger: 'New pods healthy',
          actor: 'Network',
          description: 'Update NRF (Network Repository Function) routing table.',
          systemInvolved: '5G NRF / F5 BIG-IP Next',
          action: 'Distribute incoming gNodeB N2 signaling evenly.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-capacity-planner', 'nocode-network-site-doc-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 65,
        opexSavingsUSD: 585000,
        churnReductionPercent: 3.2,
        csatUpliftPoints: 8,
        mttrReduction: '-65%',
        opexSavings: '$585,000',
        churnReduction: '-3.2%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'Prometheus & Kubernetes Orchestrator',
        format: 'json',
        content: JSON.stringify({
          core_component: "AMF-EAST-CLUSTER",
          predicted_nas_registrations_per_sec: 45000,
          current_pod_count: 4,
          scaled_pod_count: 16,
          scaling_trigger_lead_time_min: 28,
          nrf_routing_rebalanced: true,
          status: "AUTO_SCALED_HEALTHY"
        }, null, 2)
      }
    },
    {
      id: 'j-net-05',
      csvDataset: getJourneyCsvDataset('j-net-05'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Energy-Saving Sleep Mode Activation for Inactive RAN Sites',
      name: 'Energy-Saving Sleep Mode Activation for Inactive RAN Sites',
      code: 'NET-J05',
      description: 'Powers down unneeded 5G Massive MIMO transceivers during off-peak hours (1 AM - 5 AM) to reduce grid power consumption by up to 22%.',
      objective: 'Reduce network energy costs and carbon footprint without degrading emergency coverage.',
      etomL2: 'Resource Performance Management',
      etomL3: 'RAN Energy Efficiency Management',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Green Energy Optimization)',
      keyTaskAlignment: '5G Cell Site Self-Healing & Antenna Tilt Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Off-Peak Traffic Pattern Audit',
          trigger: 'Clock reaches 01:00 AM local time',
          actor: 'Network',
          description: 'Verify traffic load on 3.5GHz mid-band radios is < 5% capacity.',
          systemInvolved: 'Nokia NetAct Energy Manager',
          action: 'Confirm candidate cell list (420 sites).',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-network-outage-briefing'
        },
        {
          stepNumber: 2,
          name: 'MIMO Transceiver Deep Sleep Command',
          trigger: 'Low traffic confirmed',
          actor: 'Network',
          description: 'Send O1 interface commands to put 32T32R MIMO arrays into Symbol Power Saving Mode.',
          systemInvolved: 'O-RAN Non-RT RIC / Ericsson ENM',
          action: 'Power down 75% of active power amplifier channels.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-net-green-energy-agent'
        },
        {
          stepNumber: 3,
          name: 'Emergency Traffic Wake-Up Monitoring',
          trigger: 'Sudden traffic spike or emergency call (911)',
          actor: 'Network',
          description: 'Instantly wake up transceivers within 200ms if threshold breached.',
          systemInvolved: 'Near-RT RIC / gNodeB Firmware',
          action: 'Restore full 32T32R radio operation instantly.',
          tmfApi: 'TMF642 Alarm Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-green-energy-agent', 'nocode-network-outage-briefing'],
      businessImpactMetrics: {
        mttrReductionPercent: 68.3,
        opexSavingsUSD: 645000,
        churnReductionPercent: 2.9,
        csatUpliftPoints: 8.7,
        mttrReduction: '-68.3%',
        opexSavings: '$645,000',
        churnReduction: '-2.9%',
        csatUplift: '+8.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Nokia Energy Manager & O-RAN RIC',
        format: 'json',
        content: JSON.stringify({
          execution_time: "01:00:00Z",
          sites_activated_sleep: 420,
          power_reduction_kw: 1840.5,
          est_co2_saved_kg: 820.0,
          wake_on_traffic_threshold_pct: 25.0,
          status: "DEEP_SLEEP_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-net-06',
      csvDataset: getJourneyCsvDataset('j-net-06'),
      directorateId: 'network',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      title: 'Microwave Link Rain-Fade Automatic Power Mitigation',
      name: 'Microwave Link Rain-Fade Automatic Power Mitigation',
      code: 'NET-J06',
      description: 'Detects heavy rainfall attenuating 80GHz E-band microwave backhaul links and dynamically adapts modulation (ACM) to maintain link stability.',
      objective: 'Prevent microwave backhaul drops during heavy storms.',
      etomL2: 'Resource Fault Management',
      etomL3: 'Adaptive Modulation Control',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Radio Backhaul Management)',
      keyTaskAlignment: 'Real-time Network Anomaly & Alarm Correlation',
      steps: [
        {
          stepNumber: 1,
          name: 'Received Signal Strength (RSSI) Drop Trap',
          trigger: 'Aviat Microwave RSSI drops by 18 dB due to heavy rain',
          actor: 'Network',
          description: 'Detect rain fade event on rural tower backhaul link.',
          systemInvolved: 'Aviat ProVision / Ericsson Mini-Link Manager',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Raise rain fade attenuation alert.',
          agentInvolved: 'nocode-network-spectrum-auditor'
        },
        {
          stepNumber: 2,
          name: 'Adaptive Coding & Modulation (ACM) Shift',
          trigger: 'RSSI threshold drop',
          actor: 'Network',
          description: 'Downshift modulation from 1024-QAM to QPSK to increase link margin.',
          systemInvolved: 'Aviat ProVision NMS',
          action: 'Apply ACM shift command to microwave modem.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-net-aiops-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'QoS Queue Prioritization',
          trigger: 'Modulation downshifted',
          actor: 'Network',
          description: 'Throttle high-bandwidth video traffic while prioritizing voice/emergency calls.',
          systemInvolved: 'Cisco ASR 9000 Router',
          action: 'Enforce storm QoS traffic policy.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-aiops-orchestrator', 'nocode-network-spectrum-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 71.7,
        opexSavingsUSD: 705000,
        churnReductionPercent: 2.6,
        csatUpliftPoints: 9.3,
        mttrReduction: '-71.7%',
        opexSavings: '$705,000',
        churnReduction: '-2.6%',
        csatUplift: '+9.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Aviat ProVision & Cisco ASR',
        format: 'json',
        content: JSON.stringify({
          link_id: "MW-RURAL-TOWER-88",
          rssi_dbm_before: -42.0,
          rssi_dbm_current: -65.5,
          previous_modulation: "1024-QAM",
          adapted_modulation: "QPSK",
          bandwidth_capacity_mbps_drop: "1000 -> 150",
          qos_priority_voice_protected: true,
          status: "ACM_ADAPTED_LINK_STABLE"
        }, null, 2)
      }
    },
    {
      id: 'j-net-07',
      csvDataset: getJourneyCsvDataset('j-net-07'),
      directorateId: 'network',
      subOrganization: 'Autonomous Network Operations & AIOps',
      title: 'Open RAN O-DU/O-CU Software Upgrade Rollout',
      name: 'Open RAN O-DU/O-CU Software Upgrade Rollout',
      code: 'NET-J07',
      description: 'Automates canary container image deployment for O-RAN Distributed Units (O-DU) with automatic rollback on KPI regression.',
      objective: 'Perform zero-downtime Open RAN software upgrades with zero manual intervention.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Containerized VNF/CNF Upgrade',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (CI/CD Deployment Engine)',
      keyTaskAlignment: '5G Cell Site Self-Healing & Antenna Tilt Optimization',
      steps: [
        {
          stepNumber: 1,
          name: 'Canary Deployment Trigger',
          trigger: 'CI/CD pipeline approves new O-DU firmware v2.4',
          actor: 'Network',
          description: 'Deploy new container image to 5% canary edge sites (10 towers).',
          systemInvolved: 'GitOps ArgoCD / Red Hat OpenShift',
          action: 'Initiate rolling deployment.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'nocode-network-spectrum-auditor'
        },
        {
          stepNumber: 2,
          name: 'Real-Time KPI Sanity Verification',
          trigger: 'Canary deployed',
          actor: 'Network',
          description: 'Monitor RRC success rate and latency for 30 minutes post-upgrade.',
          systemInvolved: 'Prometheus / Grafana Analytics',
          action: 'Compare canary metrics against control group baseline.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-net-firmware-auditor'
        },
        {
          stepNumber: 3,
          name: 'Fleet Rollout or Automated Rollback',
          trigger: 'KPI sanity check passed',
          actor: 'Network',
          description: 'Expand deployment to remaining 95% of network nodes.',
          systemInvolved: 'ArgoCD / OpenShift Cluster Manager',
          action: 'Complete fleet upgrade transaction.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-firmware-auditor', 'nocode-network-spectrum-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 75,
        opexSavingsUSD: 765000,
        churnReductionPercent: 2.3,
        csatUpliftPoints: 10,
        mttrReduction: '-75%',
        opexSavings: '$765,000',
        churnReduction: '-2.3%',
        csatUplift: '+10 pts'
      },

      samplePayload: {
        sourceSystem: 'ArgoCD & Prometheus',
        format: 'json',
        content: JSON.stringify({
          release_id: "ORAN-ODU-V2.4.1",
          canary_nodes_count: 10,
          rrc_setup_success_pct: 99.92,
          latency_p99_ms: 4.1,
          kpi_regression_detected: false,
          fleet_promotion_status: "APPROVED_FOR_FLEET_ROLLOUT"
        }, null, 2)
      }
    },
    {
      id: 'j-net-08',
      csvDataset: getJourneyCsvDataset('j-net-08'),
      directorateId: 'network',
      subOrganization: 'Autonomous Network Operations & AIOps',
      title: 'Real-time VoNR/VoLTE Call Drop Anomaly Localization',
      name: 'Real-time VoNR/VoLTE Call Drop Anomaly Localization',
      code: 'NET-J08',
      description: 'Correlates SIP 503 error codes across IMS core CSCF nodes to pinpoint faulty S-CSCF software module.',
      objective: 'Isolate root cause of voice call drop spikes in under 2 minutes.',
      etomL2: 'Resource Fault Management',
      etomL3: 'IMS Core Root Cause Analysis',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Root Cause AI)',
      keyTaskAlignment: 'Real-time Network Anomaly & Alarm Correlation',
      steps: [
        {
          stepNumber: 1,
          name: 'SIP Error Rate Spike Ingest',
          trigger: 'VoNR Call Drop Rate exceeds 2.5% in Chicago Region',
          actor: 'Network',
          description: 'Capture 5,000 SIP 503 Service Unavailable messages per minute.',
          systemInvolved: 'Oracle Communications Session Monitor (OCSM)',
          action: 'Raise voice quality degradation alarm.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-network-site-doc-assistant'
        },
        {
          stepNumber: 2,
          name: 'Multi-Interface Call Trace Analysis',
          trigger: 'Alarm raised',
          actor: 'Network',
          description: 'Trace SIP call setup messages across Gm, Mw, and Mg interfaces.',
          systemInvolved: 'Radcom Network Intelligence / Wireshark Probe',
          action: 'Isolate failure to S-CSCF-NODE-03 memory leak.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-net-aiops-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Traffic Graceful Drain & Service Restart',
          trigger: 'Faulty S-CSCF node pinpointed',
          actor: 'Network',
          description: 'Gracefully drain new calls from S-CSCF-03 to S-CSCF-04 and restart process.',
          systemInvolved: 'Nokia IMS Core Manager',
          action: 'Execute isolated process restart.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-aiops-orchestrator', 'nocode-network-site-doc-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 78.3,
        opexSavingsUSD: 830000,
        churnReductionPercent: 2.1,
        csatUpliftPoints: 10.7,
        mttrReduction: '-78.3%',
        opexSavings: '$830,000',
        churnReduction: '-2.1%',
        csatUplift: '+10.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Oracle OCSM & Radcom Probes',
        format: 'json',
        content: JSON.stringify({
          region: "Chicago_Metro",
          affected_protocol: "VoNR / SIP",
          error_code: "SIP_503_SERVICE_UNAVAILABLE",
          root_cause_node: "S-CSCF-CHI-03",
          failure_reason: "PROCESS_MEMORY_EXHAUSTION",
          traffic_drained_to: "S-CSCF-CHI-04",
          call_drop_rate_post_fix_pct: 0.12
        }, null, 2)
      }
    },
    {
      id: 'j-net-09',
      csvDataset: getJourneyCsvDataset('j-net-09'),
      directorateId: 'network',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      title: 'Enterprise Private 5G Network SLA Monitoring',
      name: 'Enterprise Private 5G Network SLA Monitoring',
      code: 'NET-J09',
      description: 'Continuous monitoring of latency, packet loss, and throughput for Smart Factory AGV robots operating on private 5G LAN.',
      objective: 'Ensure 99.999% uptime and < 5ms latency for autonomous factory robotics.',
      etomL2: 'Service Performance Management',
      etomL3: 'Private 5G SLA Compliance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Service Management (B2B SLA)',
      keyTaskAlignment: 'Dynamic 5G Slice Lifecycle Management (TMF641 / TMF639)',
      steps: [
        {
          stepNumber: 1,
          name: 'Private 5G Edge Probe Telemetry',
          trigger: 'AGV-Robot-42 reports 12ms latency jitter',
          actor: 'Network',
          description: 'Ingest eBPF telemetry from Enterprise Private 5G gNodeB indoor small cell.',
          systemInvolved: 'AWS Snowcone Private 5G / Celona Orchestrator',
          action: 'Detect local radio interference from industrial welder.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'nocode-network-site-doc-assistant'
        },
        {
          stepNumber: 2,
          name: 'Channel Frequency Re-allocation',
          trigger: 'Latency SLA breach risk',
          actor: 'Network',
          description: 'Re-assign CBRS spectrum channel from 3550MHz to 3620MHz.',
          systemInvolved: 'Federated Wireless SAS / Celona Edge',
          action: 'Grant new SAS spectrum grant over-the-air.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-net-private-5g-monitor'
        },
        {
          stepNumber: 3,
          name: 'Enterprise SLA Dashboard Update',
          trigger: 'Channel switch complete',
          actor: 'BSS',
          description: 'Update customer portal verifying latency back down to 3.8ms.',
          systemInvolved: 'Enterprise B2B Self-Service Portal',
          action: 'Post SLA compliance attestation record.',
          tmfApi: 'TMF677 Customer Impact'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-private-5g-monitor', 'nocode-network-site-doc-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 81.7,
        opexSavingsUSD: 890000,
        churnReductionPercent: 1.8,
        csatUpliftPoints: 11.3,
        mttrReduction: '-81.7%',
        opexSavings: '$890,000',
        churnReduction: '-1.8%',
        csatUplift: '+11.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Celona Private 5G & SAS Gateway',
        format: 'json',
        content: JSON.stringify({
          enterprise_id: "ENT-TESLA-GIGA-01",
          private_5g_network_id: "P5G-CBRS-ZONE-4",
          device_type: "AUTONOMOUS_GUIDED_VEHICLE",
          measured_latency_ms: 3.8,
          sla_target_ms: 5.0,
          cbrs_grant_channel_mhz: 3620,
          sla_status: "COMPLIANT"
        }, null, 2)
      }
    },
    {
      id: 'j-net-10',
      csvDataset: getJourneyCsvDataset('j-net-10'),
      directorateId: 'network',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      title: 'Core Network Emergency Disaster Recovery Failover',
      name: 'Core Network Emergency Disaster Recovery Failover',
      code: 'NET-J10',
      description: 'Orchestrates complete geo-redundant failover of 5G User Plane Functions (UPF) following major hurricane physical data center loss.',
      objective: 'Re-route 10 million mobile data sessions in under 60 seconds during hurricane events.',
      etomL2: 'Resource Fault Management',
      etomL3: 'Disaster Recovery Failover',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Disaster Recovery Engine)',
      keyTaskAlignment: 'Real-time Network Anomaly & Alarm Correlation',
      steps: [
        {
          stepNumber: 1,
          name: 'Data Center Total Failure Event',
          trigger: 'Primary Miami Core DC loses grid power and generator backup',
          actor: 'Network',
          description: 'Detect complete loss of 400G IP backbone links to Miami DC.',
          systemInvolved: 'Juniper Paragon Insights / Cisco Crosswork',
          action: 'Declare Critical Disaster Recovery Failover state.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-network-outage-briefing'
        },
        {
          stepNumber: 2,
          name: 'BGP Route Hijack & Atlanta UPF Activation',
          trigger: 'Disaster declared',
          actor: 'Network',
          description: 'Withdraw BGP anycast route from Miami and advertise Atlanta DR Core UPF.',
          systemInvolved: 'Juniper MX960 Core Routers / Nokia Core Orchestrator',
          action: 'Re-route GTP-U packet tunnels to Atlanta.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-net-dr-failover-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Subscriber Session Re-Attach Sync',
          trigger: 'BGP converges in 14 seconds',
          actor: 'Network',
          description: 'Restore 10M active 5G bearer sessions without requiring device power cycles.',
          systemInvolved: 'Ericsson HSS / Nokia UDM Core',
          action: 'Synchronize mobility state across backup cluster.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-dr-failover-orchestrator', 'nocode-network-outage-briefing'],
      businessImpactMetrics: {
        mttrReductionPercent: 85,
        opexSavingsUSD: 950000,
        churnReductionPercent: 1.5,
        csatUpliftPoints: 12,
        mttrReduction: '-85%',
        opexSavings: '$950,000',
        churnReduction: '-1.5%',
        csatUplift: '+12 pts'
      },

      samplePayload: {
        sourceSystem: 'Juniper Paragon & Nokia Core',
        format: 'json',
        content: JSON.stringify({
          disaster_event: "HURRICANE_MIAMI_DC_BLACKOUT",
          failed_data_center: "DC-MIAMI-PRIMARY",
          failover_target_dc: "DC-ATLANTA-REDUNDANT",
          active_sessions_migrated: 10420000,
          bgp_convergence_time_seconds: 14.2,
          data_loss_packet_pct: 0.001,
          status: "FAILOVER_COMPLETE_STABLE"
        }, null, 2)
      }
    },
    {
      id: 'j-network-11',
      csvDataset: getJourneyCsvDataset('j-network-11'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: '5G Open RAN RIC xApp Dynamic Beamforming Tuning Journey',
      name: '5G Open RAN RIC xApp Dynamic Beamforming Tuning Journey',
      code: 'NET-J11',
      description: 'Deploys real-time RIC xApps to adjust massive MIMO beamforming parameters based on crowd density.',
      objective: 'Maximize throughput and eliminate cell-edge interference during peak events.',
      etomL2: 'Resource Performance Management',
      etomL3: 'RAN Optimization & xApp Control',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (RAN Controller)',
      keyTaskAlignment: 'Drive End-to-End 5G RAN, IP Transport & Core Network Capacity Planning',
      steps: [
        {
                stepNumber: 1,
                name: "5G Open RAN RIC xApp Dynamic Beamforming Tuning Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for 5G Open RAN RIC xApp Dynamic Beamforming Tuning Journey.",
                systemInvolved: "Nokia Near-RT RIC / VMware RIC",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies RAN Optimization & xApp Control policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (RAN Controller) components.",
                systemInvolved: "Nokia Near-RT RIC / VMware RIC",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Nokia Near-RT RIC / VMware RIC',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-11","process_code":"NET-J11","process_name":"5G Open RAN RIC xApp Dynamic Beamforming Tuning Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"RAN Optimization & xApp Control","oda_component":"ODA Production (RAN Controller)","target_system":"Nokia Near-RT RIC / VMware RIC","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-12',
      csvDataset: getJourneyCsvDataset('j-network-12'),
      directorateId: 'network',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      title: 'Satellite Backhaul Latency Optimization & Handover Journey',
      name: 'Satellite Backhaul Latency Optimization & Handover Journey',
      code: 'NET-J12',
      description: 'Orchestrates seamless handover between LEO satellite backhaul and terrestrial fiber for remote towers.',
      objective: 'Guarantee continuous connectivity for rural cell sites during fiber maintenance.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Satellite & Terrestrial Hybrid Routing',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Transport)',
      keyTaskAlignment: 'Guarantee Superior Customer Network Experience & Low-Latency QoE Benchmark',
      steps: [
        {
                stepNumber: 1,
                name: "Satellite Backhaul Latency Optimization & Handover Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Satellite Backhaul Latency Optimization & Handover Journey.",
                systemInvolved: "Starlink Enterprise / Hughes Gateway",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Satellite & Terrestrial Hybrid Routing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Transport) components.",
                systemInvolved: "Starlink Enterprise / Hughes Gateway",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Starlink Enterprise / Hughes Gateway',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-12","process_code":"NET-J12","process_name":"Satellite Backhaul Latency Optimization & Handover Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Satellite & Terrestrial Hybrid Routing","oda_component":"ODA Production (Transport)","target_system":"Starlink Enterprise / Hughes Gateway","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-13',
      csvDataset: getJourneyCsvDataset('j-network-13'),
      directorateId: 'network',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      title: 'Optical DWDM Wavelength Rerouting & Fiber Protection Journey',
      name: 'Optical DWDM Wavelength Rerouting & Fiber Protection Journey',
      code: 'NET-J13',
      description: 'Automatically shifts DWDM optical channels to redundant wavelengths upon physical fiber degradation.',
      objective: 'Prevent core transport outages via proactive optical layer rerouting.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Optical Layer Self-Healing',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Optical Core)',
      keyTaskAlignment: 'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)',
      steps: [
        {
                stepNumber: 1,
                name: "Optical DWDM Wavelength Rerouting & Fiber Protection Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Optical DWDM Wavelength Rerouting & Fiber Protection Journey.",
                systemInvolved: "Ciena MCP / Huawei NCE",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Optical Layer Self-Healing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Optical Core) components.",
                systemInvolved: "Ciena MCP / Huawei NCE",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Ciena MCP / Huawei NCE',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-13","process_code":"NET-J13","process_name":"Optical DWDM Wavelength Rerouting & Fiber Protection Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Optical Layer Self-Healing","oda_component":"ODA Production (Optical Core)","target_system":"Ciena MCP / Huawei NCE","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-14',
      csvDataset: getJourneyCsvDataset('j-network-14'),
      directorateId: 'network',
      subOrganization: 'Autonomous Network Operations & AIOps',
      title: 'Zero-Touch Small Cell Densification & Commissioning Journey',
      name: 'Zero-Touch Small Cell Densification & Commissioning Journey',
      code: 'NET-J14',
      description: 'Automates gNodeB small cell discovery, IPsec tunnel establishment, and baseline RF configuration.',
      objective: 'Accelerate urban 5G mmWave densification deployments.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Auto-Commissioning & Plug-and-Play',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (RAN)',
      keyTaskAlignment: '5G Cell Site Capacity Planning & Radio Spectrum Topology Dimensioning',
      steps: [
        {
                stepNumber: 1,
                name: "Zero-Touch Small Cell Densification & Commissioning Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Zero-Touch Small Cell Densification & Commissioning Journey.",
                systemInvolved: "Ericsson ENM / Airspan Netspan",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Auto-Commissioning & Plug-and-Play policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (RAN) components.",
                systemInvolved: "Ericsson ENM / Airspan Netspan",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Ericsson ENM / Airspan Netspan',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-14","process_code":"NET-J14","process_name":"Zero-Touch Small Cell Densification & Commissioning Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Auto-Commissioning & Plug-and-Play","oda_component":"ODA Production (RAN)","target_system":"Ericsson ENM / Airspan Netspan","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-15',
      csvDataset: getJourneyCsvDataset('j-network-15'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Dynamic IP MPLS Core Traffic Engineering & Rebalancing Journey',
      name: 'Dynamic IP MPLS Core Traffic Engineering & Rebalancing Journey',
      code: 'NET-J15',
      description: 'Uses Segment Routing over IPv6 (SRv6) to dynamically re-route IP core traffic around congested links.',
      objective: 'Maintain sub-10ms core network latency during unexpected traffic spikes.',
      etomL2: 'Resource Performance Management',
      etomL3: 'SRv6 Traffic Engineering',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (IP Core)',
      keyTaskAlignment: 'Guarantee Superior Customer Network Experience & Low-Latency QoE Benchmark',
      steps: [
        {
                stepNumber: 1,
                name: "Dynamic IP MPLS Core Traffic Engineering & Rebalancing Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Dynamic IP MPLS Core Traffic Engineering & Rebalancing Journey.",
                systemInvolved: "Cisco NSO / Juniper NorthStar",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies SRv6 Traffic Engineering policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (IP Core) components.",
                systemInvolved: "Cisco NSO / Juniper NorthStar",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Cisco NSO / Juniper NorthStar',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-15","process_code":"NET-J15","process_name":"Dynamic IP MPLS Core Traffic Engineering & Rebalancing Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"SRv6 Traffic Engineering","oda_component":"ODA Production (IP Core)","target_system":"Cisco NSO / Juniper NorthStar","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-16',
      csvDataset: getJourneyCsvDataset('j-network-16'),
      directorateId: 'network',
      subOrganization: 'Autonomous Network Operations & AIOps',
      title: 'Private 5G Campus Network Slicing & QoS Guarantee Journey',
      name: 'Private 5G Campus Network Slicing & QoS Guarantee Journey',
      code: 'NET-J16',
      description: 'Instantiates dedicated URLLC network slices for smart factory robotics with guaranteed latency SLAs.',
      objective: 'Provide isolated, ultra-reliable wireless connectivity for enterprise automation.',
      etomL2: 'Resource Provisioning',
      etomL3: 'Network Slice Lifecycle Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Production (Core Slicing)',
      keyTaskAlignment: 'Drive End-to-End 5G RAN, IP Transport & Core Network Capacity Planning',
      steps: [
        {
                stepNumber: 1,
                name: "Private 5G Campus Network Slicing & QoS Guarantee Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Private 5G Campus Network Slicing & QoS Guarantee Journey.",
                systemInvolved: "Ericsson 5G Core / Amdocs Service Orchestrator",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Network Slice Lifecycle Management policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Core Slicing) components.",
                systemInvolved: "Ericsson 5G Core / Amdocs Service Orchestrator",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Ericsson 5G Core / Amdocs Service Orchestrator',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-16","process_code":"NET-J16","process_name":"Private 5G Campus Network Slicing & QoS Guarantee Journey","domain":"Fulfillment","etom_l2":"Resource Provisioning","etom_l3":"Network Slice Lifecycle Management","oda_component":"ODA Production (Core Slicing)","target_system":"Ericsson 5G Core / Amdocs Service Orchestrator","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-17',
      csvDataset: getJourneyCsvDataset('j-network-17'),
      directorateId: 'network',
      subOrganization: 'Autonomous Network Operations & AIOps',
      title: 'Energy-Saving Radio Sleep Mode Scheduling Journey',
      name: 'Energy-Saving Radio Sleep Mode Scheduling Journey',
      code: 'NET-J17',
      description: 'Analyses historic cell traffic patterns to put unused MIMO transceivers into deep sleep mode at night.',
      objective: 'Reduce cell site electricity consumption by 25%.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Green Telco Energy Optimization',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Production (Energy Management)',
      keyTaskAlignment: 'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)',
      steps: [
        {
                stepNumber: 1,
                name: "Energy-Saving Radio Sleep Mode Scheduling Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Energy-Saving Radio Sleep Mode Scheduling Journey.",
                systemInvolved: "Nokia EdenNet SON",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Green Telco Energy Optimization policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Energy Management) components.",
                systemInvolved: "Nokia EdenNet SON",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Nokia EdenNet SON',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-17","process_code":"NET-J17","process_name":"Energy-Saving Radio Sleep Mode Scheduling Journey","domain":"Strategy & Commit","etom_l2":"Resource Performance Management","etom_l3":"Green Telco Energy Optimization","oda_component":"ODA Production (Energy Management)","target_system":"Nokia EdenNet SON","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-18',
      csvDataset: getJourneyCsvDataset('j-network-18'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Cell Tower Battery Backup & Disaster Power Failover Journey',
      name: 'Cell Tower Battery Backup & Disaster Power Failover Journey',
      code: 'NET-J18',
      description: 'Monitors grid power stability and automatically triggers lithium-ion battery backup during storms.',
      objective: 'Prevent tower downtime during municipal power grid failures.',
      etomL2: 'Resource Trouble Management',
      etomL3: 'Power & Infrastructure Resilience',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Infrastructure)',
      keyTaskAlignment: '5G Cell Site Self-Healing & Antenna Tilt Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Cell Tower Battery Backup & Disaster Power Failover Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Cell Tower Battery Backup & Disaster Power Failover Journey.",
                systemInvolved: "Vertiv NetSure / Schneider EcoStruxure",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Power & Infrastructure Resilience policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Infrastructure) components.",
                systemInvolved: "Vertiv NetSure / Schneider EcoStruxure",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Vertiv NetSure / Schneider EcoStruxure',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-18","process_code":"NET-J18","process_name":"Cell Tower Battery Backup & Disaster Power Failover Journey","domain":"Assurance","etom_l2":"Resource Trouble Management","etom_l3":"Power & Infrastructure Resilience","oda_component":"ODA Production (Infrastructure)","target_system":"Vertiv NetSure / Schneider EcoStruxure","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-19',
      csvDataset: getJourneyCsvDataset('j-network-19'),
      directorateId: 'network',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      title: 'Autonomous Microwave Line-of-Sight Alignment Audit Journey',
      name: 'Autonomous Microwave Line-of-Sight Alignment Audit Journey',
      code: 'NET-J19',
      description: 'Uses IoT accelerometer telemetry on microwave dishes to detect sway and auto-correct motorized alignment.',
      objective: 'Eliminate microwave backhaul fade during high-wind weather events.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Microwave Link Maintenance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Microwave)',
      keyTaskAlignment: '5G Cell Site Self-Healing & Antenna Tilt Optimization',
      steps: [
        {
                stepNumber: 1,
                name: "Autonomous Microwave Line-of-Sight Alignment Audit Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Autonomous Microwave Line-of-Sight Alignment Audit Journey.",
                systemInvolved: "SIAE Microelettronica NMS",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Microwave Link Maintenance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Microwave) components.",
                systemInvolved: "SIAE Microelettronica NMS",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'SIAE Microelettronica NMS',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-19","process_code":"NET-J19","process_name":"Autonomous Microwave Line-of-Sight Alignment Audit Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"Microwave Link Maintenance","oda_component":"ODA Production (Microwave)","target_system":"SIAE Microelettronica NMS","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-20',
      csvDataset: getJourneyCsvDataset('j-network-20'),
      directorateId: 'network',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      title: 'Network Function Virtualization (CNF) Auto-Scaling Journey',
      name: 'Network Function Virtualization (CNF) Auto-Scaling Journey',
      code: 'NET-J20',
      description: 'Monitors UPF packet throughput and auto-spawns cloud-native 5G User Plane Functions on Kubernetes.',
      objective: 'Handle high-bandwidth video streaming events without core packet drops.',
      etomL2: 'Resource Performance Management',
      etomL3: 'CNF Elastic Scaling',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Production (Cloud-Native Core)',
      keyTaskAlignment: 'Achieve Level 4 Autonomous Network Automation (Zero-Touch NOC & Self-Healing)',
      steps: [
        {
                stepNumber: 1,
                name: "Network Function Virtualization (CNF) Auto-Scaling Event Ingestion",
                trigger: "Kafka Event Topic: network.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Network Function Virtualization (CNF) Auto-Scaling Journey.",
                systemInvolved: "Google Cloud Anthos Telecom / Red Hat OpenShift",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-net-ric-tuner"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies CNF Elastic Scaling policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-net-energy-scheduler"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Production (Cloud-Native Core) components.",
                systemInvolved: "Google Cloud Anthos Telecom / Red Hat OpenShift",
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
      primaryAgents: ["adk-net-ric-tuner","nocode-net-energy-scheduler"],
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
        sourceSystem: 'Google Cloud Anthos Telecom / Red Hat OpenShift',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-network-20","process_code":"NET-J20","process_name":"Network Function Virtualization (CNF) Auto-Scaling Journey","domain":"Assurance","etom_l2":"Resource Performance Management","etom_l3":"CNF Elastic Scaling","oda_component":"ODA Production (Cloud-Native Core)","target_system":"Google Cloud Anthos Telecom / Red Hat OpenShift","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-network-21',
      csvDataset: getJourneyCsvDataset('j-network-21'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: '5G Cloud-Native Core Network Capacity Planning & AMF/UPF Dimensioning Journey',
      name: '5G Cloud-Native Core Network Capacity Planning & AMF/UPF Dimensioning Journey',
      code: 'NET-J21',
      description: 'Forecasts 5G Standalone control plane (AMF/SMF) signaling TPS and user plane (UPF) throughput across regional edge data centers, dynamically simulating peak busy hour surges to auto-scale cloud infrastructure.',
      objective: 'Eliminate control plane bottlenecks and optimize UPF container scaling with 12-month predictive capacity modeling.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'Core Network Capacity Planning & Dimensioning',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (Cloud Core Dimensioning)',
      keyTaskAlignment: '5G Core Network Capacity Planning & Topology Dimensioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Core Signaling & User Plane Telemetry Ingestion',
          trigger: 'Automated hourly telemetry sync from regional 5G SA Core sites',
          actor: 'Network',
          description: 'Ingests AMF registration rates, SMF PDU session establishment TPS, and UPF N3/N6 Gbps throughput.',
          systemInvolved: 'Ericsson Cloud Core / Nokia Cloud Packet Core',
          tmfApi: 'TMF628 Performance Management',
          action: 'Aggregate 5G Core signaling and user plane telemetry into BigQuery lakehouse.',
          agentInvolved: 'nocode-net-capacity-advisor'
        },
        {
          stepNumber: 2,
          name: 'Multi-Horizon AI Traffic & TPS Growth Forecasting',
          trigger: 'BigQuery telemetry ingestion completes',
          actor: 'Network',
          description: 'Applies Prophet and LSTM neural models over historical busy-hour trends, projecting 30, 90, and 365-day control and user plane demand.',
          systemInvolved: 'Vertex AI Time-Series Forecaster / Google BigQuery ML',
          tmfApi: 'TMF688 Event Management',
          action: 'Generate predictive capacity curves and flag regional UPF saturation thresholds.',
          agentInvolved: 'adk-net-core-capacity-planner'
        },
        {
          stepNumber: 3,
          name: 'Elastic UPF/AMF Microservice Topology Dimensioning & CNF Sizing',
          trigger: 'Predicted saturation threshold exceeds 75% capacity limit',
          actor: 'Network',
          description: 'Calculates required vCPU, memory, SR-IOV network interfaces, and Kubernetes worker node expansions for containerized network functions (CNFs).',
          systemInvolved: 'Google Distributed Cloud Edge / Anthos Service Mesh',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Synthesize optimal UPF deployment topologies and KEDA autoscaling parameters.',
          agentInvolved: 'adk-net-core-solution-architect'
        },
        {
          stepNumber: 4,
          name: 'Automated Change Request & TMF Resource Order Dispatch',
          trigger: 'Topology dimensioning approved by policy engine',
          actor: 'OSS',
          description: 'Publishes resource order for edge server allocation and opens tracked change request in enterprise ITSM.',
          systemInvolved: 'ServiceNow ITSM / Amdocs Resource Order Management',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Dispatch TMF641 resource expansion order and log audit trail.',
          agentInvolved: 'nocode-network-site-doc-assistant'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-core-capacity-planner', 'nocode-net-capacity-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 74.2,
        opexSavingsUSD: 780000,
        churnReductionPercent: 4.8,
        csatUpliftPoints: 8.6,
        mttrReduction: '-74.2%',
        opexSavings: '$780,000',
        churnReduction: '-4.8%',
        csatUplift: '+8.6 pts'
      },
      samplePayload: {
        sourceSystem: 'Ericsson 5G SA Dual-Mode Cloud Core',
        format: 'json',
        content: JSON.stringify({
          plan_id: "CAP-CORE-5G-2026-Q3",
          region: "US-EAST-DC01",
          current_amf_tps: 42500,
          projected_peak_tps_90d: 78000,
          current_upf_throughput_gbps: 184.5,
          projected_upf_throughput_90d_gbps: 340.0,
          recommended_scaling: {
            amf_replicas: 8,
            smf_replicas: 6,
            upf_data_plane_instances: 4,
            node_pool_expansion: "gdc-edge-c2-highcpu-32"
          },
          target_sla_latency_ms: 4.5,
          tmf_action: "TMF641_RESOURCE_ORDER_DISPATCH"
        }, null, 2)
      }
    },
    {
      id: 'j-network-22',
      csvDataset: getJourneyCsvDataset('j-network-22'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: '5G Standalone (SA) Multi-Region Core Network Solution Design & Topology Optimization Journey',
      name: '5G Standalone (SA) Multi-Region Core Network Solution Design & Topology Optimization Journey',
      code: 'NET-J22',
      description: 'Architects, validates, and simulates geo-redundant dual-site 5G SA Core network topologies, auto-generating ODA-compliant Helm charts, CNF descriptors, and inter-UPF N9 interface routing matrices.',
      objective: 'Automate end-to-end 5G SA Core solution design with sub-50ms inter-region disaster failover and zero-trust perimeter enforcement.',
      etomL2: 'Resource Development & Management',
      etomL3: 'Network Solution Architecture & Blueprinting',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Production (Service Orchestration)',
      keyTaskAlignment: '5G Core Network Solution Design & Architecture',
      steps: [
        {
          stepNumber: 1,
          name: 'Core Architecture Blueprint & Topology Intent Ingestion',
          trigger: 'Enterprise Architecture team submits high-availability Core expansion intent',
          actor: 'Human-in-the-Loop',
          description: 'Parses business availability requirements (99.999% SLA, active-active geo-redundancy, multi-carrier interconnect).',
          systemInvolved: 'Enterprise Architecture Portal / TM Forum ODA Catalog',
          tmfApi: 'TMF620 Product Catalog Management',
          action: 'Translate business intent into structured 5G Network Service Blueprint.',
          agentInvolved: 'nocode-net-design-assistant'
        },
        {
          stepNumber: 2,
          name: 'Distributed UPF/SMF Latency & Redundancy Simulation',
          trigger: 'Blueprint translated into network model',
          actor: 'Network',
          description: 'Runs digital twin Monte Carlo traffic simulations to evaluate inter-UPF N9 packet latency and N4 session sync overhead across dual data centers.',
          systemInvolved: 'Network Digital Twin / NS3 Telco Emulation Engine',
          tmfApi: 'TMF633 Service Catalog Management',
          action: 'Validate active-active UPF failover bounds and compute inter-region traffic matrix.',
          agentInvolved: 'adk-net-core-solution-architect'
        },
        {
          stepNumber: 3,
          name: 'Infrastructure as Code (IaC) & GitOps Pipeline Generation',
          trigger: 'Simulation satisfies latency and resilience criteria',
          actor: 'OSS',
          description: 'Compiles Kubernetes Helm charts, Calico BGP networking manifests, and Terraform infrastructure templates for automated cluster deployment.',
          systemInvolved: 'Terraform Cloud / ArgoCD GitOps Engine',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Generate GitOps deployment bundle for multi-region 5G Core cloud nodes.',
          agentInvolved: 'adk-net-core-solution-architect'
        },
        {
          stepNumber: 4,
          name: 'Pre-Flight Security, NEF API & Zero-Trust Posture Validation',
          trigger: 'GitOps manifests compiled',
          actor: 'OSS',
          description: 'Scans Network Exposure Function (NEF) endpoints, mutual TLS certificates, and API gateway authorization rules against SAIF security standards.',
          systemInvolved: 'Palo Alto 5G Security / HashiCorp Vault',
          tmfApi: 'TMF674 Network Exposure Management',
          action: 'Sign off cryptographic integrity and deploy verified Core solution design.',
          agentInvolved: 'nocode-network-site-doc-assistant'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-core-solution-architect', 'nocode-net-design-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 68.5,
        opexSavingsUSD: 640000,
        churnReductionPercent: 3.9,
        csatUpliftPoints: 7.9,
        mttrReduction: '-68.5%',
        opexSavings: '$640,000',
        churnReduction: '-3.9%',
        csatUplift: '+7.9 pts'
      },
      samplePayload: {
        sourceSystem: 'Nokia Cloud Packet Core Topology Engine',
        format: 'json',
        content: JSON.stringify({
          topology_design_id: "DES-5GSA-GEO-EAST-WEST",
          primary_dc: "DAL-DC-PRIMARY",
          secondary_dc: "ORD-DC-SECONDARY",
          redundancy_mode: "DUAL_ACTIVE_ANYCAST_BGP",
          interfaces: {
            n3_access_latency_ms: 1.8,
            n4_smf_upf_rtt_ms: 2.1,
            n9_inter_upf_tunnel: "GTP-U_OVER_SRV6",
            n6_dnn_internet_egress_gbps: 400
          },
          cnfd_spec: {
            helm_chart_version: "v4.2.0-saif-hardened",
            target_cluster: "anthos-gdc-edge-prod"
          },
          status: "DESIGN_VERIFIED_ZERO_TRUST_APPROVED"
        }, null, 2)
      }
    },
    {
      id: 'j-network-23',
      csvDataset: getJourneyCsvDataset('j-network-23'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: '5G Massive MIMO & C-Band Radio Spectrum Capacity Planning Journey',
      name: '5G Massive MIMO & C-Band Radio Spectrum Capacity Planning Journey',
      code: 'NET-J23',
      description: 'Aggregates physical resource block (PRB) utilization, carrier aggregation concurrency, and beamforming throughput bottlenecks across 50,000+ cell sectors, forecasting spectrum exhaust.',
      objective: 'Accurately forecast 12-month radio spectrum exhaustion and recommend beam split, carrier add, or new gNodeB micro-cell builds.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'Radio Access Network Capacity Planning',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (RAN Capacity Engine)',
      keyTaskAlignment: '5G Cell Site Capacity Planning & Radio Spectrum Topology Dimensioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Macro & Micro Cell Sector Telemetry Aggregation',
          trigger: 'Nightly RAN performance data export',
          actor: 'OSS',
          description: 'Collects uplink/downlink PRB utilization, CQI histograms, and connected active UE distribution from 50,000+ gNodeB sectors.',
          systemInvolved: 'Ericsson ENM / Nokia NetAct Radio OSS',
          tmfApi: 'TMF628 Performance Management',
          action: 'Normalize multi-vendor RAN counter telemetry into spatial schema.',
          agentInvolved: 'nocode-net-ran-capacity-briefing'
        },
        {
          stepNumber: 2,
          name: 'AI Geospatial PRB & Physical Layer Load Modeling',
          trigger: 'Spatial schema normalization complete',
          actor: 'Network',
          description: 'Evaluates geographical clutter, building morphology, and diurnal commuter mobility patterns using spatial AI regression models.',
          systemInvolved: 'Google BigQuery GIS / GeoAI Clutter Model',
          tmfApi: 'TMF688 Event Management',
          action: 'Calculate 3-month and 12-month PRB exhaustion curves for every radio sector.',
          agentInvolved: 'adk-net-radio-capacity-planner'
        },
        {
          stepNumber: 3,
          name: 'Spectrum Optimization & Massive MIMO Beam Reconfiguration',
          trigger: 'High congestion predicted on critical sectors',
          actor: 'Network',
          description: 'Generates Non-Real-Time RIC rApp policies to adjust 3D vertical/horizontal beam widths and power split ratios across 64T64R arrays.',
          systemInvolved: 'Open RAN SMO / Non-RT RIC rApp Engine',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Apply autonomous beam optimization parameters to alleviate hotspots.',
          agentInvolved: 'adk-net-ric-tuner'
        },
        {
          stepNumber: 4,
          name: 'Capital Expansion & RF Build Recommendation Generation',
          trigger: 'Beam optimization insufficient to meet 12-month growth',
          actor: 'Human-in-the-Loop',
          description: 'Produces prioritized capital expenditure proposals for additional C-Band 100MHz carriers, mmWave micro-cells, or new street-furniture small cells.',
          systemInvolved: 'Amdocs CapEx Management / SAP ERP',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Export itemized RF expansion investment plan for CTO approval.',
          agentInvolved: 'nocode-network-spectrum-auditor'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-radio-capacity-planner', 'nocode-net-ran-capacity-briefing'],
      businessImpactMetrics: {
        mttrReductionPercent: 71.4,
        opexSavingsUSD: 890000,
        churnReductionPercent: 5.2,
        csatUpliftPoints: 9.1,
        mttrReduction: '-71.4%',
        opexSavings: '$890,000',
        churnReduction: '-5.2%',
        csatUplift: '+9.1 pts'
      },
      samplePayload: {
        sourceSystem: 'Samsung CognitiV RAN Coordinator',
        format: 'json',
        content: JSON.stringify({
          cluster_id: "RAN-MANHATTAN-MIDTOWN-5G",
          sectors_analyzed: 142,
          congested_sectors: [
            {
              cell_id: "GNB-NYC-1092-S1",
              frequency_band: "n77_3700MHz",
              current_prb_dl_utilization: 88.4,
              exhaustion_horizon_days: 42,
              recommendation: "CARRIER_AGGREGATION_ADD_N41_100MHZ",
              estimated_capex_usd: 12500
            }
          ],
          mimo_configuration: "64T64R_MASSIVE_MIMO",
          action_status: "SMO_RAPP_POLICY_DISPATCHED"
        }, null, 2)
      }
    },
    {
      id: 'j-network-24',
      csvDataset: getJourneyCsvDataset('j-network-24'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Open RAN Multi-Vendor Radio Access Network (RAN) Solution Design & RF Optimization Journey',
      name: 'Open RAN Multi-Vendor Radio Access Network (RAN) Solution Design & RF Optimization Journey',
      code: 'NET-J24',
      description: 'Designs disaggregated Open RAN architectures (O-RU, O-DU, O-CU) across multi-vendor radio sites, generating 3D RF coverage ray-tracing simulations and 7.2x fronthaul eCPRI allocations.',
      objective: 'Deliver automated multi-vendor Open RAN solution design with end-to-end 3D ray-tracing coverage verification and sub-microsecond PTP synchronization.',
      etomL2: 'Resource Development & Management',
      etomL3: 'Radio Network Architecture & Solution Design',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (Open RAN Design Studio)',
      keyTaskAlignment: 'Open RAN Disaggregated Radio Solution Design',
      steps: [
        {
          stepNumber: 1,
          name: 'RF Site Topology & Morphological Clutter Analysis',
          trigger: 'New coverage expansion requirement initiated in planning tool',
          actor: 'Human-in-the-Loop',
          description: 'Ingests high-resolution LiDAR 3D elevation maps, building materials, and antenna tower structural specifications.',
          systemInvolved: 'Infovista Planet / Forsk Atoll RF Planning Suite',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Perform 3D RF ray-tracing propagation modeling across n77 and n78 bands.',
          agentInvolved: 'nocode-net-rf-design-copilot'
        },
        {
          stepNumber: 2,
          name: 'Disaggregated O-DU/O-CU Compute & eCPRI Fronthaul Sizing',
          trigger: 'RF coverage topology synthesized',
          actor: 'Human-in-the-Loop',
          description: 'Dimensions compute server cores for High-PHY O-DU and Centralized O-CU, mapping 7.2x fronthaul eCPRI bandwidth over 25G WDM fiber.',
          systemInvolved: 'Open RAN SMO / O-Cloud Infrastructure Manager',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Allocate O-Cloud container compute and precision IEEE 1588v2 PTP timing clocks.',
          agentInvolved: 'adk-net-radio-solution-architect'
        },
        {
          stepNumber: 3,
          name: 'Dynamic Near-RT RIC xApp Handover & Beam Pattern Simulation',
          trigger: 'Compute and fronthaul topology sized',
          actor: 'Network',
          description: 'Emulates near-real-time handover optimization (HO-xApp) and dynamic energy saving (ES-xApp) behaviors in a virtual RIC testbed.',
          systemInvolved: 'O-RAN SC Near-RT RIC / ns-O-RAN Emulator',
          tmfApi: 'TMF688 Event Management',
          action: 'Verify zero call drops and validate interference cancellation bounds.',
          agentInvolved: 'adk-net-ric-tuner'
        },
        {
          stepNumber: 4,
          name: 'Engineering Design Package (EDP) & Site Construction Blueprint Export',
          trigger: 'Simulations meet design criteria',
          actor: 'Human-in-the-Loop',
          description: 'Compiles Bill of Materials (BOM), antenna azimuth/tilt schedules, optical fiber routing diagrams, and power distribution specs.',
          systemInvolved: 'Bentley OpenSite / Autodesk BIM Engineering Archive',
          tmfApi: 'TMF620 Product Catalog Management',
          action: 'Publish digital Engineering Design Package for field construction crews.',
          agentInvolved: 'nocode-network-site-doc-assistant'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-radio-solution-architect', 'nocode-net-rf-design-copilot'],
      businessImpactMetrics: {
        mttrReductionPercent: 65.8,
        opexSavingsUSD: 720000,
        churnReductionPercent: 4.1,
        csatUpliftPoints: 8.3,
        mttrReduction: '-65.8%',
        opexSavings: '$720,000',
        churnReduction: '-4.1%',
        csatUplift: '+8.3 pts'
      },
      samplePayload: {
        sourceSystem: 'Infovista Planet 3D RF Planning Engine',
        format: 'json',
        content: JSON.stringify({
          site_id: "ORAN-CHI-8821",
          site_type: "ROOFTOP_3_SECTOR",
          open_ran_architecture: {
            o_ru_vendor: "Fujitsu 64T64R Massive MIMO",
            o_du_profile: "Dell PowerEdge XR8000 (Intel vRAN Boost)",
            o_cu_profile: "Red Hat OpenShift on GDC Edge",
            split_option: "O-RAN Option 7.2x",
            fronthaul_bandwidth_gbps: 75.0,
            ptp_sync_profile: "ITU-T G.8275.1 (Class C < 10ns)"
          },
          rf_coverage_kpi: {
            rsrp_coverage_pct_above_95dbm: 98.7,
            sinr_average_db: 19.4,
            projected_peak_user_throughput_mbps: 1250
          },
          status: "ENGINEERING_DESIGN_PACKAGE_PUBLISHED"
        }, null, 2)
      }
    },
    {
      id: 'j-network-25',
      csvDataset: getJourneyCsvDataset('j-network-25'),
      directorateId: 'network',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      title: 'Optical DWDM & 800G IP/MPLS Backhaul Transport Capacity Dimensioning Journey',
      name: 'Optical DWDM & 800G IP/MPLS Backhaul Transport Capacity Dimensioning Journey',
      code: 'NET-J25',
      description: 'Analyzes optical spectral channel efficiency, transponder utilization, and IP/MPLS link saturation across metro aggregation rings and long-haul DWDM spans, forecasting wavelength exhaust.',
      objective: 'Prevent fiber backhaul saturation with predictive optical channel modeling and automated 800G coherent wavelength provisioning.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'Transport Network Capacity Planning',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (Optical Capacity Controller)',
      keyTaskAlignment: 'Optical DWDM & IP Backhaul Capacity Dimensioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Multi-Layer Optical Spectrum & IP Interface Telemetry Ingestion',
          trigger: 'Periodic transport telemetry stream',
          actor: 'OSS',
          description: 'Gathers optical power levels, pre-FEC bit error rates, wavelength occupancy, and IP/MPLS trunk interface utilization metrics.',
          systemInvolved: 'Ciena Waveserver / Cisco Crosswork Network Controller',
          tmfApi: 'TMF628 Performance Management',
          action: 'Stream transport telemetry into network analytics data store.',
          agentInvolved: 'nocode-net-transport-capacity-auditor'
        },
        {
          stepNumber: 2,
          name: 'AI Optical Signal-to-Noise Ratio (OSNR) & Traffic Growth Projection',
          trigger: 'Telemetry stream updated',
          actor: 'Network',
          description: 'Models fiber degradation, chromatic dispersion margins, and traffic growth to determine exact wavelength exhaust timeframes across fiber spans.',
          systemInvolved: 'BigQuery ML / Transport Fiber Quality Analytics',
          tmfApi: 'TMF688 Event Management',
          action: 'Generate multi-span wavelength saturation forecast.',
          agentInvolved: 'adk-net-transport-capacity-planner'
        },
        {
          stepNumber: 3,
          name: 'Dynamic Coherent Optics Modulation & ROADM Channel Reallocation',
          trigger: 'Wavelength capacity reaches critical threshold',
          actor: 'Network',
          description: 'Adjusts coherent transponder modulation schemes (e.g. 64QAM to 16QAM) or provisions new 800Gbps lambdas across flex-grid ROADMs.',
          systemInvolved: 'Ciena MCP (Manage, Control and Plan) / Cisco EPN-M',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Re-groom optical channels without service interruption.',
          agentInvolved: 'adk-net-transport-rerouter'
        },
        {
          stepNumber: 4,
          name: 'Transport Capacity Expansion Purchase Order & Circuit Provisioning',
          trigger: 'Optical spectrum fully allocated across physical fiber',
          actor: 'BSS',
          description: 'Triggers dark fiber lease renewals or transponder chassis expansions via automated procurement API integration.',
          systemInvolved: 'Amdocs OSS / SAP Ariba Procurement',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Dispatch TMF641 purchase and provisioning orders for transport infrastructure.',
          agentInvolved: 'nocode-network-site-doc-assistant'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-transport-capacity-planner', 'nocode-net-transport-capacity-auditor'],
      businessImpactMetrics: {
        mttrReductionPercent: 69.2,
        opexSavingsUSD: 810000,
        churnReductionPercent: 4.5,
        csatUpliftPoints: 8.8,
        mttrReduction: '-69.2%',
        opexSavings: '$810,000',
        churnReduction: '-4.5%',
        csatUplift: '+8.8 pts'
      },
      samplePayload: {
        sourceSystem: 'Ciena Blue Planet Multi-Domain Service Orchestrator',
        format: 'json',
        content: JSON.stringify({
          dwdm_link_id: "DWDM-METRO-ORD-MDW-800G",
          fiber_type: "Corning SMF-28e Ultra",
          span_length_km: 48.6,
          current_wavelength_occupancy_pct: 82.5,
          active_channels_c_band: 76,
          max_channels: 96,
          coherent_modulation: "800G_64QAM_PROBABILISTIC_CONSTELLATION",
          optical_snr_margin_db: 4.2,
          projected_exhaust_date: "2026-11-15",
          recommended_action: "LIGHT_ADDITIONAL_100GHZ_CHANNELS_77_THRU_80"
        }, null, 2)
      }
    },
    {
      id: 'j-network-26',
      csvDataset: getJourneyCsvDataset('j-network-26'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'Segment Routing (SRv6) Transport Network Solution Design & Resilient Path Planning Journey',
      name: 'Segment Routing (SRv6) Transport Network Solution Design & Resilient Path Planning Journey',
      code: 'NET-J26',
      description: 'Engineers end-to-end Segment Routing over IPv6 (SRv6) transport overlays, computing SLA-governed Flex-Algo low-latency topologies, disjoint dual-homed paths, and sub-50ms TI-LFA protection policies.',
      objective: 'Deliver deterministic latency IP transport topologies with automated sub-50ms TI-LFA protection and zero MPLS-LDP signaling overhead.',
      etomL2: 'Resource Development & Management',
      etomL3: 'IP Transport Network Solution Architecture',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Production (IP Network Orchestration)',
      keyTaskAlignment: 'SRv6 Transport Network Solution Design & Path Engineering',
      steps: [
        {
          stepNumber: 1,
          name: 'Transport Network Topology Discovery & IGP/BGP-LS Graph Sync',
          trigger: 'Network topology change event or new enterprise slice requirement',
          actor: 'Network',
          description: 'Synchronizes live Link-State IGP (IS-IS/OSPF) and BGP-LS topology graphs to build a real-time graph database of all core/metro routers.',
          systemInvolved: 'Juniper Paragon Pathfinder / Cisco Crosswork WAE',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Construct multi-dimensional IP latency and bandwidth graph model.',
          agentInvolved: 'nocode-net-ip-design-assistant'
        },
        {
          stepNumber: 2,
          name: 'Constrained Shortest Path First (CSPF) & Flex-Algo Latency Design',
          trigger: 'Graph model synchronized',
          actor: 'Network',
          description: 'Computes disjoint primary and secondary SRv6 SID (Segment Identifier) lists satisfying strict latency (< 5ms) and jitter (< 0.5ms) constraints.',
          systemInvolved: 'Segment Routing Path Computation Element (SR-PCE)',
          tmfApi: 'TMF640 Service Activation & Configuration',
          action: 'Calculate optimal SRv6 Flexible Algorithm (Flex-Algo 128) path policies.',
          agentInvolved: 'adk-net-ip-solution-architect'
        },
        {
          stepNumber: 3,
          name: 'SRv6 Policy Binding & Node SID Allocation Dispatch',
          trigger: 'Flex-Algo computation finalized',
          actor: 'OSS',
          description: 'Pushes NETCONF/YANG configuration payloads down to edge PEs and transit core routers to bind color-coded SRv6 steering policies.',
          systemInvolved: 'OpenConfig Network Automation / Cisco CNC',
          tmfApi: 'TMF642 Alarm & Configuration Management',
          action: 'Commit SRv6 forwarding policies and configure TI-LFA backup nodes.',
          agentInvolved: 'adk-net-ip-solution-architect'
        },
        {
          stepNumber: 4,
          name: 'Post-Deployment Micro-Loop & BFD Telemetry Verification',
          trigger: 'Policy committed to routers',
          actor: 'OSS',
          description: 'Injects hardware-accelerated BFD (Bidirectional Forwarding Detection) probes to confirm micro-second convergence and zero micro-loops.',
          systemInvolved: 'ThousandEyes / Catchpoint Active Network Telemetry',
          tmfApi: 'TMF628 Performance Management',
          action: 'Certify SRv6 transport path SLA readiness.',
          agentInvolved: 'nocode-net-transport-capacity-auditor'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-ip-solution-architect', 'nocode-net-ip-design-assistant'],
      businessImpactMetrics: {
        mttrReductionPercent: 73.1,
        opexSavingsUSD: 750000,
        churnReductionPercent: 4.3,
        csatUpliftPoints: 8.5,
        mttrReduction: '-73.1%',
        opexSavings: '$750,000',
        churnReduction: '-4.3%',
        csatUplift: '+8.5 pts'
      },
      samplePayload: {
        sourceSystem: 'Cisco Crosswork Network Controller (CNC)',
        format: 'json',
        content: JSON.stringify({
          srv6_policy_name: "SRV6-POLICY-LOW-LATENCY-URLLC-NYC-CHI",
          headend_node: "RTR-NYC-CORE-01",
          endpoint_node: "RTR-CHI-CORE-02",
          flex_algo_id: 128,
          metric_type: "TE_LATENCY",
          primary_segment_list: [
            { index: 1, sid: "fc00:500:1::1", node: "NYC-AGG-PE" },
            { index: 2, sid: "fc00:500:2::1", node: "PHL-METRO-P" },
            { index: 3, sid: "fc00:500:3::1", node: "CHI-AGG-PE" }
          ],
          ti_lfa_backup: {
            backup_sid: "fc00:500:99::1",
            convergence_time_ms: 18.2
          },
          measured_one_way_latency_ms: 3.42,
          sla_compliance: "VERIFIED_100_PCT"
        }, null, 2)
      }
    },
    {
      id: 'j-network-27',
      csvDataset: getJourneyCsvDataset('j-network-27'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'B2B Dedicated Enterprise Multi-Site Network Solution Design & Topology Engineering Journey',
      name: 'B2B Dedicated Enterprise Multi-Site Network Solution Design & Topology Engineering Journey',
      code: 'NET-J27',
      description: 'Translates complex enterprise customer RFPs and corporate WAN/LAN specifications into end-to-end customized telecom topologies, combining Dedicated Internet Access (DIA), SASE zero-trust firewalls, dark fiber rings, and 5G backup gateways.',
      objective: 'Accelerate corporate enterprise network solution design from weeks to minutes with zero configuration errors and validated BOM feasibility.',
      etomL2: 'Resource Development & Management',
      etomL3: 'Enterprise Network Solution Design & Engineering',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (B2B Solution Engine)',
      keyTaskAlignment: 'B2B Enterprise Multi-Site Network Solution Design',
      steps: [
        {
          stepNumber: 1,
          name: 'Customer Site Specifications & SLA Requirement Extraction',
          trigger: 'Enterprise Sales submits multi-site solution request in CPQ',
          actor: 'Human-in-the-Loop',
          description: 'Extracts site geographic addresses, bandwidth requirements (1Gbps - 100Gbps), cloud on-ramp endpoints, and SASE security profiles.',
          systemInvolved: 'Salesforce Enterprise CPQ / ServiceNow B2B Portal',
          tmfApi: 'TMF620 Product Catalog Management',
          action: 'Structure customer requirements into standardized technical design intent.',
          agentInvolved: 'nocode-net-b2b-solution-advisor'
        },
        {
          stepNumber: 2,
          name: 'Multi-Site Optical & SD-WAN Topology Synthesis',
          trigger: 'Technical design intent ingested',
          actor: 'Network',
          description: 'Calculates nearest fiber splice point, dark fiber availability, SD-WAN edge gateway dimensioning, and active-standby 5G FWA backup links.',
          systemInvolved: 'Google Cloud Network Topology / Ciena MCP',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Generate complete multi-layer enterprise connectivity topology.',
          agentInvolved: 'adk-net-b2b-solution-architect'
        },
        {
          stepNumber: 3,
          name: 'Zero-Trust Security Mesh & Edge Cloud Gateway Dimensioning',
          trigger: 'Connectivity topology validated',
          actor: 'Human-in-the-Loop',
          description: 'Configures Fortinet / Palo Alto virtual firewall perimeters, Zscaler ZTNA connectors, and dedicated Direct Peering interconnects to AWS/Google Cloud.',
          systemInvolved: 'Fortinet FortiManager / Zscaler Cloud Security',
          tmfApi: 'TMF642 Alarm & Configuration Management',
          action: 'Synthesize zero-trust perimeter network policy rules.',
          agentInvolved: 'adk-net-b2b-solution-architect'
        },
        {
          stepNumber: 4,
          name: 'Enterprise Technical Design Document (TDD) & Price Feasibility Export',
          trigger: 'Topology and security policies finalized',
          actor: 'BSS',
          description: 'Compiles professional Technical Design Document (TDD), equipment Bill of Materials (BOM), and recurring CapEx/OpEx margin calculations.',
          systemInvolved: 'Amdocs CPQ / SAP Enterprise ERP',
          tmfApi: 'TMF622 Product Ordering',
          action: 'Export customer-ready engineering proposal and quote.',
          agentInvolved: 'nocode-network-site-doc-assistant'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-b2b-solution-architect', 'nocode-net-b2b-solution-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 66.9,
        opexSavingsUSD: 920000,
        churnReductionPercent: 5.4,
        csatUpliftPoints: 9.4,
        mttrReduction: '-66.9%',
        opexSavings: '$920,000',
        churnReduction: '-5.4%',
        csatUplift: '+9.4 pts'
      },
      samplePayload: {
        sourceSystem: 'Amdocs Enterprise CPQ & Topology Designer',
        format: 'json',
        content: JSON.stringify({
          proposal_id: "TDD-B2B-ENT-JPM-2026",
          client_name: "JPMorgan Global Technology Hub",
          sites_in_scope: [
            {
              site_code: "HQ-NYC-FINANCIAL",
              primary_circuit: "100G_DEDICATED_OPTICAL_DIA",
              backup_circuit: "10G_PROTECTED_SDWAN",
              sase_gateway: "DUAL_ACTIVE_FORTIGATE_VM32",
              cloud_interconnect: "GOOGLE_CLOUD_INTERCONNECT_100G"
            },
            {
              site_code: "DR-NJ-DATACENTER",
              primary_circuit: "100G_DEDICATED_OPTICAL_DIA",
              backup_circuit: "5G_STANDALONE_PRIVATE_FWA",
              sase_gateway: "DUAL_ACTIVE_FORTIGATE_VM32",
              cloud_interconnect: "AWS_DIRECT_CONNECT_100G"
            }
          ],
          total_monthly_recurring_usd: 148500,
          sla_uptime_guarantee: "99.999%",
          engineering_design_status: "AUTOMATICALLY_GENERATED_APPROVED"
        }, null, 2)
      }
    },
    {
      id: 'j-network-28',
      csvDataset: getJourneyCsvDataset('j-network-28'),
      directorateId: 'network',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      title: 'Enterprise Mission-Critical Private 5G Slice Capacity Planning & SLA Sizing Journey',
      name: 'Enterprise Mission-Critical Private 5G Slice Capacity Planning & SLA Sizing Journey',
      code: 'NET-J28',
      description: 'Models industrial IoT payload bursts, autonomous guided vehicle (AGV) telemetry concurrency, and edge compute MEC resource demands for corporate enterprise campuses, dynamically dimensioning Private 5G slice PRBs and UPF throughput.',
      objective: 'Ensure zero packet drop and sub-8ms latency guarantees for mission-critical enterprise Private 5G campuses through predictive slice capacity dimensioning.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'Private 5G Slice Capacity & SLA Sizing',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (Private 5G Capacity Sizer)',
      keyTaskAlignment: 'Private 5G Slice Capacity Planning & SLA Dimensioning',
      steps: [
        {
          stepNumber: 1,
          name: 'Enterprise Campus IoT & Telemetry Traffic Profile Ingestion',
          trigger: 'Continuous streaming from enterprise industrial IoT gateway',
          actor: 'Network',
          description: 'Ingests active AGV motion telemetry, HD robotic camera video streams, and programmable logic controller (PLC) message frequencies.',
          systemInvolved: 'Google Manufacturing Data Engine / AWS IoT Greengrass',
          tmfApi: 'TMF628 Performance Management',
          action: 'Aggregate campus device density and payload profiles.',
          agentInvolved: 'nocode-net-b2b-capacity-briefing'
        },
        {
          stepNumber: 2,
          name: 'Private 5G URLLC & eMBB Resource Dimensioning Model',
          trigger: 'Payload profiles aggregated',
          actor: 'Network',
          description: 'Calculates physical resource block (PRB) reservations, TDD frame configuration splits (e.g. 4:1 for heavy uplink), and UPF packet buffer depths.',
          systemInvolved: 'BigQuery ML Predictive Latency Engine',
          tmfApi: 'TMF688 Event Management',
          action: 'Predict SLA breach probabilities and compute required slice capacity margins.',
          agentInvolved: 'adk-net-b2b-capacity-planner'
        },
        {
          stepNumber: 3,
          name: 'Dynamic Multi-Access Edge Compute (MEC) & Core S-NSSAI Re-Sizing',
          trigger: 'Capacity model indicates oncoming peak shift shift-change surge',
          actor: 'Network',
          description: 'Autonomously scales dedicated UPF worker pods at campus MEC server and adjusts gNodeB slice scheduler weights via O1/E2 interface.',
          systemInvolved: 'Nokia Digital Automation Cloud (DAC) / Celona 5G Core',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Apply dynamic slice bandwidth expansion to campus private core.',
          agentInvolved: 'adk-net-private-5g-monitor'
        },
        {
          stepNumber: 4,
          name: 'Real-Time Enterprise VIP SLA Compliance & Capacity Dashboard Push',
          trigger: 'Slice capacity re-sized',
          actor: 'BSS',
          description: 'Streams verified latency (< 6ms), zero packet drop confirmation, and capacity headroom telemetry directly to corporate customer portal.',
          systemInvolved: 'PowerBI / Amdocs Customer Portal',
          tmfApi: 'TMF628 Performance Management',
          action: 'Push live SLA verification certificate to enterprise dashboard.',
          agentInvolved: 'nocode-net-b2b-solution-advisor'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-b2b-capacity-planner', 'nocode-net-b2b-capacity-briefing'],
      businessImpactMetrics: {
        mttrReductionPercent: 76.3,
        opexSavingsUSD: 860000,
        churnReductionPercent: 4.9,
        csatUpliftPoints: 9.2,
        mttrReduction: '-76.3%',
        opexSavings: '$860,000',
        churnReduction: '-4.9%',
        csatUplift: '+9.2 pts'
      },
      samplePayload: {
        sourceSystem: 'Nokia DAC Private Wireless Operations Center',
        format: 'json',
        content: JSON.stringify({
          campus_id: "PRIV-5G-BMW-SPARTANBURG-PLANT-07",
          slice_s_nssai: "SST_1_URLLC_SD_000010",
          connected_agv_robots: 340,
          plc_controllers_active: 1200,
          measured_kpi: {
            uplink_throughput_mbps: 840.5,
            p99_radio_rtt_latency_ms: 5.8,
            packet_loss_ratio: "0.00001%",
            prb_reservation_ratio: 0.35
          },
          sla_compliance_target_met: true,
          next_capacity_audit_timestamp: "2026-08-16T18:00:00Z"
        }, null, 2)
      }
    },
    {
      id: 'j-network-29',
      csvDataset: getJourneyCsvDataset('j-network-29'),
      directorateId: 'network',
      subOrganization: '5G Core, Open RAN & IP Transport',
      title: 'CTO Network Infrastructure Budgeting, CapEx Allocation & ROI Optimization Journey',
      name: 'CTO Network Infrastructure Budgeting, CapEx Allocation & ROI Optimization Journey',
      code: 'NET-J29',
      description: 'Models 5G RAN, optical transport, and cloud core multi-year CapEx/OpEx investment envelopes, correlating spectrum licensing, cell tower leases, and fiber buildout costs against revenue yields.',
      objective: 'Maximize return on capital investments across 5G cell site builds and fiber expansions with predictive traffic yield modeling and zero budget overruns.',
      etomL2: 'Resource Strategy & Planning',
      etomL3: 'Network Infrastructure Budgeting & CapEx Planning',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Resource Management (Network Investment & Budgeting Engine)',
      keyTaskAlignment: 'Network Infrastructure Budgeting & CapEx Planning',
      steps: [
        {
          stepNumber: 1,
          name: 'Network Asset Depreciation & Tower Lease Ledger Ingestion',
          trigger: 'Annual capital budget planning cycle initiation',
          actor: 'BSS',
          description: 'Gathers cell site lease agreements, fiber IRU amortization schedules, and multi-vendor equipment maintenance contracts.',
          systemInvolved: 'SAP Real Estate Management / Crown Castle Tower Billing',
          tmfApi: 'TMF678 Customer Bill Management',
          action: 'Aggregate fixed and recurring network infrastructure expenditure.',
          agentInvolved: 'nocode-network-budget-advisor'
        },
        {
          stepNumber: 2,
          name: 'Multi-Year 5G CapEx/OpEx ROI Simulation & Traffic Yield Modeling',
          trigger: 'Asset expenditure aggregated',
          actor: 'Network',
          description: 'Simulates subscriber ARPU yield, data traffic growth, and expected IRR across proposed 5G RAN densification and transport buildout projects.',
          systemInvolved: 'BigQuery Infrastructure ROI Engine / GeoAI Spatial Yields',
          tmfApi: 'TMF688 Event Management',
          action: 'Compute multi-scenario IRR and Net Present Value (NPV) rankings for network projects.',
          agentInvolved: 'adk-net-budget-allocator'
        },
        {
          stepNumber: 3,
          name: 'Cell Site CapEx Prioritization & Spectral Lease Sizing',
          trigger: 'ROI simulations meet corporate return hurdle (> 14.5% IRR)',
          actor: 'OSS',
          description: 'Allocates capital budgets across regional engineering directorates, generating purchase authorizations for radio hardware and fiber leases.',
          systemInvolved: 'Amdocs CapEx Orchestrator / Oracle Primavera',
          tmfApi: 'TMF639 Resource Inventory Management',
          action: 'Lock in approved regional capital allocation limits.',
          agentInvolved: 'adk-net-budget-allocator'
        },
        {
          stepNumber: 4,
          name: 'CTO Capital Budget Authorization & Executive Allocation Dossier Export',
          trigger: 'Capital allocation locked',
          actor: 'BSS',
          description: 'Compiles certified capital investment dossier, Board of Directors presentation, and ERP budget ledger entries for CTO and CFO signoff.',
          systemInvolved: 'SAP S/4HANA Finance / PowerBI Executive Dashboard',
          tmfApi: 'TMF641 Service Ordering',
          action: 'Publish finalized CTO network infrastructure budget.',
          agentInvolved: 'nocode-network-budget-advisor'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-net-budget-allocator', 'nocode-network-budget-advisor'],
      businessImpactMetrics: {
        mttrReductionPercent: 77.8,
        opexSavingsUSD: 1120000,
        churnReductionPercent: 5.6,
        csatUpliftPoints: 9.5,
        mttrReduction: '-77.8%',
        opexSavings: '$1,120,000',
        churnReduction: '-5.6%',
        csatUplift: '+9.5 pts'
      },
      samplePayload: {
        sourceSystem: 'BigQuery Infrastructure ROI Engine / SAP S/4HANA Finance',
        format: 'json',
        content: JSON.stringify({
          network_budget_cycle: "FY2027-2029-CAPEX",
          total_network_capex_envelope_usd: 850000000,
          allocated_domains: {
            ran_5g_densification_usd: 420000000,
            optical_dwdm_ip_transport_usd: 210000000,
            cloud_native_5g_core_usd: 120000000,
            b2b_private_5g_mec_usd: 100000000
          },
          projected_portfolio_irr_pct: 16.8,
          projected_payback_period_years: 3.2,
          approval_status: "CTO_AND_CFO_EXECUTIVE_APPROVED"
        }, null, 2)
      }
    }
],
  agents: [
    {
      id: 'adk-net-ric-tuner',
      name: 'Open RAN RIC xApp Tuner',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'xApp RAN Specialist',
      description: 'Google ADK agent that adjusts beamforming parameters via Near-RT RIC.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Open RAN RIC xApp Tuner for NETWORK. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_network_adk_net_ric_tuner_action"],
      pythonCode: `from google.adk import Agent

def execute_network_adk_net_ric_tuner_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "network"}

agent = Agent(name="Open_RAN_RIC_xApp_Tuner", model="gemini-2.5-pro", tools=[execute_network_adk_net_ric_tuner_action])`,
      adkCodeTemplate: {
        filename: 'adk_net_ric_tuner.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_network_adk_net_ric_tuner_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "network"}

agent = Agent(name="Open_RAN_RIC_xApp_Tuner", model="gemini-2.5-pro", tools=[execute_network_adk_net_ric_tuner_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","NETWORK Core API"]
    },
    {
      id: 'nocode-net-energy-scheduler',
      name: 'Radio Power Energy Scheduler',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Energy Efficiency Specialist',
      description: 'Gemini Enterprise prompt spec agent regulating tower sleep modes.',
      promptTemplate: `You are the Radio Power Energy Scheduler. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Radio Power Energy Scheduler. Enforce NETWORK operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Radio Power Energy Scheduler',
      odaMapping: 'ODA Component: ODA Intelligence (Radio Power Energy Scheduler)'
    },

    {
      id: 'adk-net-aiops-orchestrator',
      name: 'Autonomous AIOps Self-Healing Orchestrator',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Autonomous AIOps',
      role: 'AIOps Lead Agent',
      description: 'Google ADK Python multi-agent orchestrator analyzing real-time SNMP traps, O-RAN RIC events, and triggering automated cell site self-healing.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Google ADK Network AIOps Orchestrator. Parse radio and core alarms, query topology inventories, and execute O-RAN RIC antenna adjustments.`,
      tools: ['query_ric_cell_status', 'adjust_antenna_tilt', 'reboot_radio_unit', 'reroute_dwdm_lambda'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def adjust_antenna_tilt(cell_id: str, downtilt_delta: float) -> dict:
    return {"cell_id": cell_id, "new_downtilt": 4.5, "status": "TILT_SUCCESSFUL"}

def reboot_radio_unit(cell_id: str) -> dict:
    return {"cell_id": cell_id, "status": "RU_REBOOT_COMPLETE"}

net_aiops_agent = Agent(
    name="Network_AIOps_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Orchestrate autonomous 5G network self-healing.",
    tools=[adjust_antenna_tilt, reboot_radio_unit]
)

runner = Runner(agent=net_aiops_agent)`,
      adkCodeTemplate: {
        filename: 'network_aiops_orchestrator.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef adjust_antenna_tilt(cell_id: str, downtilt_delta: float) -> dict:\n    return {"cell_id": cell_id, "status": "SUCCESS"}\n\nagent = Agent(name="Network_AIOps_Orchestrator", model="gemini-2.5-pro", tools=[adjust_antenna_tilt])`
      },
      capabilities: ['AIOps Alarm Correlation', 'O-RAN RIC Control', 'ROADM Optical Switching'],
      dataSources: ['Ericsson ENM', 'Nokia NetAct', 'Ciena MCP']
    },
    {
      id: 'adk-net-transport-rerouter',
      name: 'DWDM Optical Transport Rerouter',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Transport Engineering',
      role: 'Transport Specialist',
      description: 'Google ADK agent interfacing with Ciena MCP SDN controller to shift optical wavelengths ahead of physical fiber cut degradation.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Monitor BER metrics on DWDM OTN spans and execute hitless ROADM switching.`,
      tools: ['query_ber_metrics', 'compute_roadm_path', 'execute_lambda_shift'],
      pythonCode: `from google.adk import Agent

def execute_lambda_shift(span_id: str, backup_path: str) -> dict:
    return {"span_id": span_id, "status": "LAMBDA_SHIFTED_HITLESS"}

agent = Agent(name="Transport_Rerouter", model="gemini-2.5-pro", tools=[execute_lambda_shift])`,
      capabilities: ['OTN BER Monitoring', 'SDN Path Computation', 'Hitless ROADM Switching'],
      dataSources: ['Ciena MCP', 'ONOS SDN Controller']
    },
    {
      id: 'adk-net-slice-orchestrator',
      name: '5G Network Slice Lifecycle Orchestrator',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Network Slicing',
      role: 'Slice Orchestrator',
      description: 'Google ADK agent translating BSS commercial slice requirements into 5G SA Core UPF containers and RAN PRB allocations.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Instantiate 5G SA Network Slices by deploying edge UPFs and allocating RAN PRBs.`,
      tools: ['deploy_edge_upf', 'allocate_ran_prb', 'verify_slice_latency'],
      pythonCode: `from google.adk import Agent

def deploy_edge_upf(location: str, snssai: str) -> dict:
    return {"upf_pod": "upf-edge-01", "status": "DEPLOYED", "snssai": snssai}

agent = Agent(name="Slice_Orchestrator", model="gemini-2.5-pro", tools=[deploy_edge_upf])`,
      capabilities: ['5G SA Core UPF Deployment', 'O-RAN PRB Reservation', 'eBPF Latency Probing'],
      dataSources: ['Nokia CSM', 'Ericsson Orchestrator', 'Google Distributed Cloud Edge']
    },
        {
      id: 'adk-net-capacity-planner',
      name: 'Predictive Core Capacity Planner',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Capacity Management',
      role: 'Capacity Planner Bot',
      description: 'Gemini Enterprise agent forecasting core network signaling spikes and auto-scaling K8s AMF/UPF pods.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Predict signaling load spikes 30 minutes in advance and issue horizontal pod scaling requests.`,
      tools: ["execute_prometheus_telemetry_action","query_prometheus_telemetry","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_prometheus_telemetry_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Prometheus Telemetry", "target_id": target_id}

agent = Agent(name="Predictive_Core_Capacity_Planner", model="gemini-2.5-pro", tools=[execute_prometheus_telemetry_action])`,
      capabilities: ["Traffic Load Prediction","Pod Scaling Instruction","NRF Routing Balance"],
      dataSources: ["Prometheus Telemetry","Kubernetes Metrics"]
    },
    {
      id: 'adk-net-green-energy-agent',
      name: 'RAN Green Energy Sleep Manager',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Sustainability & Energy',
      role: 'Energy Manager Agent',
      description: 'Google ADK agent putting idle 5G Massive MIMO radios into deep sleep mode during off-peak hours.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Manage RAN radio transceiver power state during off-peak hours to maximize energy savings.`,
      tools: ['audit_site_traffic', 'set_radio_sleep_mode', 'calculate_co2_savings'],
      pythonCode: `from google.adk import Agent

def set_radio_sleep_mode(site_id: str, sleep_level: str) -> dict:
    return {"site_id": site_id, "sleep_level": sleep_level, "status": "POWER_SAVING_ACTIVE"}

agent = Agent(name="Green_Energy_Manager", model="gemini-2.5-pro", tools=[set_radio_sleep_mode])`,
      capabilities: ['Traffic Load Auditing', 'O1 Radio Power Control', 'CO2 Reduction Calculation'],
      dataSources: ['Nokia Energy Manager', 'O-RAN Non-RT RIC']
    },
        {
      id: 'adk-net-firmware-auditor',
      name: 'Open RAN Firmware Canary Auditor',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Low',
      category: 'Release Management',
      role: 'Canary Auditor Bot',
      description: 'Monitors canary node deployment health and approves fleet promotion or triggers instant GitOps rollback.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Verify post-upgrade call setup success rates and latency before approving fleet rollout.`,
      tools: ["execute_argocd_action","query_argocd","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_argocd_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "ArgoCD", "target_id": target_id}

agent = Agent(name="Open_RAN_Firmware_Canary_Auditor", model="gemini-2.5-pro", tools=[execute_argocd_action])`,
      capabilities: ["Canary KPI Audit","GitOps Promotion Verdict","Automated Rollback Trigger"],
      dataSources: ["ArgoCD","Prometheus Metrics"]
    },
    {
      id: 'adk-net-private-5g-monitor',
      name: 'Enterprise Private 5G SLA Monitor',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Enterprise Mobility',
      role: 'Private 5G Specialist',
      description: 'Google ADK agent monitoring CBRS spectrum grants and indoor small cell performance for smart factory robotics.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Monitor Private 5G latency and reallocate CBRS channels to protect robot SLA bounds.`,
      tools: ['query_private_5g_latency', 'reallocate_cbrs_channel', 'issue_sla_attestation'],
      pythonCode: `from google.adk import Agent

def reallocate_cbrs_channel(network_id: str, new_channel_mhz: int) -> dict:
    return {"network_id": network_id, "granted_channel_mhz": new_channel_mhz, "status": "SAS_GRANTED"}

agent = Agent(name="Private_5G_Monitor", model="gemini-2.5-pro", tools=[reallocate_cbrs_channel])`,
      capabilities: ['CBRS SAS Integration', 'eBPF Latency Probing', 'B2B SLA Attestation'],
      dataSources: ['Celona Orchestrator', 'Federated Wireless SAS']
    },
    {
      id: 'adk-net-dr-failover-orchestrator',
      name: 'Core Network Disaster Recovery Orchestrator',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Disaster Recovery',
      role: 'DR Failover Specialist',
      description: 'Google ADK agent executing BGP anycast route withdrawal and UPF session migration during data center outages.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Orchestrate geo-redundant 5G Core failover following physical data center catastrophe.`,
      tools: ['trigger_bgp_withdrawal', 'activate_dr_upf_cluster', 'sync_hss_subscriber_sessions'],
      pythonCode: `from google.adk import Agent

def trigger_bgp_withdrawal(primary_dc: str, dr_dc: str) -> dict:
    return {"primary_withdrawn": primary_dc, "dr_advertised": dr_dc, "status": "BGP_CONVERGED"}

agent = Agent(name="DR_Failover_Orchestrator", model="gemini-2.5-pro", tools=[trigger_bgp_withdrawal])`,
      capabilities: ['BGP Anycast Routing Control', 'Geo-Redundant Core Failover', 'Mass Session Sync'],
      dataSources: ['Juniper Paragon', 'Nokia UDM Core']
    }
,
    {
      id: 'nocode-network-outage-briefing',
      name: 'Radio Access Network Outage Briefing Bot',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'High',
      category: 'RAN Operations',
      role: 'Outage Briefing Agent',
      description: "Gemini Enterprise prompt spec agent querying 5G gNodeB outage metrics in BigQuery and posting emergency summaries in Teams.",
      promptTemplate: "You are the Radio Access Network Outage Briefing Bot. Query active cell site alarm counts in BigQuery, aggregate impacted subscriber estimates, and post emergency briefing cards to the NOC Teams channel.",
      geminiPromptSpec: {
        systemInstruction: "Aggregate active 5G cell site outages from BigQuery telemetry tables and post urgent incident briefs to Microsoft Teams NOC channels.",
        capabilities: ["Cell Site Outage Aggregation","Subscriber Impact Estimation","Teams NOC Incident Alerting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","teams.mcp.post_adaptive_card","teams.mcp.send_channel_message"],
      capabilities: ["Cell Site Outage Aggregation","Subscriber Impact Estimation","Teams NOC Incident Alerting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Resource Trouble Management / L3: RAN Outage Triage",
      odaMapping: "ODA Component: Production (Resource Assurance)"
    },
    {
      id: 'nocode-network-site-doc-assistant',
      name: 'Cell Site Engineering Documentation Assistant',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Low',
      category: 'Site Engineering',
      role: 'Site Engineering Assistant',
      description: "No-Code agent searching site CAD/schematic archives in OneDrive to answer field technician inquiries in Teams.",
      promptTemplate: "You are the Cell Site Engineering Documentation Assistant. Search tower elevation schematics and fiber entry diagrams in Microsoft OneDrive to assist field engineers in Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Search cell site engineering files in Microsoft OneDrive and provide schematic references to field technicians in Microsoft Teams.",
        capabilities: ["Schematic Search","Site Document Lookup","Teams Technical Assistance"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.get_channel_history"],
      capabilities: ["Schematic Search","Site Document Lookup","Teams Technical Assistance"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Resource Infrastructure Development / L3: Site Design Archive",
      odaMapping: "ODA Component: Resource Catalog"
    },
    {
      id: 'nocode-network-spectrum-auditor',
      name: 'Spectrum License & Usage Compliance Auditor',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Spectrum Governance',
      role: 'Spectrum Audit Specialist',
      description: "No-Code agent querying frequency allocation logs in BigQuery and comparing with FCC spectrum license files in OneDrive.",
      promptTemplate: "You are the Spectrum License & Usage Compliance Auditor. Query 3.5GHz C-Band transmitter utilization in BigQuery, match against licensed ERP limits in OneDrive, and report power compliance.",
      geminiPromptSpec: {
        systemInstruction: "Compare RF transmission telemetry in BigQuery against regulatory spectrum grant limits in Microsoft OneDrive.",
        capabilities: ["Spectrum Telemetry Analysis","Regulatory License Audit","Power Compliance Reporting"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.read_document","drive.mcp.search_files"],
      capabilities: ["Spectrum Telemetry Analysis","Regulatory License Audit","Power Compliance Reporting"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Resource Strategy & Planning / L3: Spectrum Utilization Audit",
      odaMapping: "ODA Component: Resource Infrastructure"
    },
    {
      id: 'adk-net-core-capacity-planner',
      name: '5G SA Cloud Core Capacity Planner',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Core Network',
      role: '5G Core Capacity Dimensioning Specialist',
      description: 'Google ADK Python agent modeling 5G Standalone AMF signaling TPS, SMF session loads, and UPF data plane throughput across cloud edge sites.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Forecast 5G Core control plane and user plane capacity saturation and auto-dimension KEDA cloud scaling parameters.',
      tools: ['execute_5g_core_capacity_dimensioning'],
      pythonCode: `from google.adk import Agent

def execute_5g_core_capacity_dimensioning(amf_tps: int, upf_throughput_gbps: float, region: str) -> dict:
    scaling_required = upf_throughput_gbps > 80.0 or amf_tps > 50000
    return {
        "status": "SUCCESS",
        "region": region,
        "amf_tps": amf_tps,
        "upf_throughput_gbps": upf_throughput_gbps,
        "scaling_required": scaling_required,
        "recommended_upf_instances": 4 if scaling_required else 2,
        "directorate": "network"
    }

agent = Agent(name="5G_SA_Cloud_Core_Capacity_Planner", model="gemini-2.5-pro", tools=[execute_5g_core_capacity_dimensioning])`,
      capabilities: ['5G SA Core Dimensioning', 'AMF/SMF TPS Forecasting', 'UPF KEDA Autoscaling'],
      dataSources: ['Ericsson Cloud Core', 'Google BigQuery']
    },
    {
      id: 'adk-net-core-solution-architect',
      name: '5G SA Core Topology Solution Architect',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Core Network',
      role: 'Core Solution Architecture Specialist',
      description: 'Google ADK Python agent generating geo-redundant 5G SA Core topologies, CNF descriptors, and inter-UPF N9 routing blueprints.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Architect geo-redundant 5G SA Core topologies and generate GitOps deployment manifests.',
      tools: ['execute_5g_sa_topology_design'],
      pythonCode: `from google.adk import Agent

def execute_5g_sa_topology_design(topology_intent: str, active_active_regions: list) -> dict:
    return {
        "status": "SUCCESS",
        "topology_intent": topology_intent,
        "regions_provisioned": active_active_regions,
        "cnfd_generated": True,
        "failover_sla_ms": 45,
        "directorate": "network"
    }

agent = Agent(name="5G_SA_Core_Solution_Architect", model="gemini-2.5-pro", tools=[execute_5g_sa_topology_design])`,
      capabilities: ['Geo-Redundant Core Topology', 'Helm Chart Generation', 'Inter-UPF N9 Routing'],
      dataSources: ['Nokia Cloud Packet Core', 'Terraform Cloud']
    },
    {
      id: 'adk-net-radio-capacity-planner',
      name: '5G Massive MIMO & C-Band Radio Capacity Planner',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Radio Network',
      role: 'Radio Capacity Engineering Specialist',
      description: 'Google ADK Python agent evaluating physical resource block (PRB) loads and forecasting 12-month spectrum exhaustion horizons.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Analyze radio PRB utilization and forecast multi-sector spectrum exhaust.',
      tools: ['execute_radio_prb_capacity_forecast'],
      pythonCode: `from google.adk import Agent

def execute_radio_prb_capacity_forecast(sector_id: str, current_prb_utilization: float) -> dict:
    exhaustion_months = 3 if current_prb_utilization > 85.0 else 12
    return {
        "status": "SUCCESS",
        "sector_id": sector_id,
        "current_prb_utilization": current_prb_utilization,
        "exhaustion_months": exhaustion_months,
        "action": "BEAM_SPLIT_AND_CARRIER_ADD" if exhaustion_months < 6 else "MONITOR",
        "directorate": "network"
    }

agent = Agent(name="5G_Massive_MIMO_Radio_Capacity_Planner", model="gemini-2.5-pro", tools=[execute_radio_prb_capacity_forecast])`,
      capabilities: ['Massive MIMO PRB Analytics', 'Spectrum Exhaustion Modeling', 'CapEx Expansion Prioritization'],
      dataSources: ['Samsung CognitiV RAN', 'BigQuery GIS']
    },
    {
      id: 'adk-net-radio-solution-architect',
      name: 'Open RAN Multi-Vendor Radio Solution Architect',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Radio Network',
      role: 'Open RAN Solution Architecture Specialist',
      description: 'Google ADK Python agent designing disaggregated O-RU/O-DU/O-CU compute allocations and 7.2x fronthaul eCPRI configurations.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Architect disaggregated Open RAN multi-vendor topologies and size eCPRI fronthaul bandwidth.',
      tools: ['execute_open_ran_solution_design'],
      pythonCode: `from google.adk import Agent

def execute_open_ran_solution_design(site_id: str, oru_count: int, fronthaul_type: str) -> dict:
    return {
        "status": "SUCCESS",
        "site_id": site_id,
        "oru_count": oru_count,
        "fronthaul_type": fronthaul_type,
        "odu_cores_allocated": oru_count * 4,
        "ecpri_bandwidth_gbps": oru_count * 25.0,
        "directorate": "network"
    }

agent = Agent(name="Open_RAN_Radio_Solution_Architect", model="gemini-2.5-pro", tools=[execute_open_ran_solution_design])`,
      capabilities: ['Disaggregated O-DU Sizing', '7.2x Fronthaul Engineering', 'Multi-Vendor O-RU Interop'],
      dataSources: ['Infovista Planet', 'O-RAN SMO']
    },
    {
      id: 'adk-net-transport-capacity-planner',
      name: '800G DWDM & IP/MPLS Transport Capacity Planner',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Transport & IP',
      role: 'Optical Transport Capacity Specialist',
      description: 'Google ADK Python agent modeling optical fiber OSNR, wavelength occupancy, and 800G coherent optics dimensioning.',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      systemPrompt: 'Forecast transport fiber wavelength exhaustion and optimize coherent modulation schemes.',
      tools: ['execute_optical_dwdm_capacity_planning'],
      pythonCode: `from google.adk import Agent

def execute_optical_dwdm_capacity_planning(span_id: str, wavelength_utilization: float) -> dict:
    return {
        "status": "SUCCESS",
        "span_id": span_id,
        "wavelength_utilization": wavelength_utilization,
        "coherent_800g_required": wavelength_utilization > 75.0,
        "target_osnr_db": 18.5,
        "directorate": "network"
    }

agent = Agent(name="800G_DWDM_Transport_Capacity_Planner", model="gemini-2.5-pro", tools=[execute_optical_dwdm_capacity_planning])`,
      capabilities: ['DWDM Wavelength Planning', '800G Coherent Optics', 'OSNR Degradation Modeling'],
      dataSources: ['Ciena Waveserver', 'Cisco Crosswork']
    },
    {
      id: 'adk-net-ip-solution-architect',
      name: 'Segment Routing SRv6 Transport Solution Architect',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Transport & IP',
      role: 'IP Transport Solution Architecture Specialist',
      description: 'Google ADK Python agent calculating SRv6 Flex-Algo low-latency path graphs and TI-LFA sub-50ms protection matrices.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Compute SRv6 Flex-Algo constrained shortest paths and generate TI-LFA protection policies.',
      tools: ['execute_srv6_flex_algo_solution_design'],
      pythonCode: `from google.adk import Agent

def execute_srv6_flex_algo_solution_design(source_node: str, dest_node: str, max_latency_ms: float) -> dict:
    return {
        "status": "SUCCESS",
        "source_node": source_node,
        "dest_node": dest_node,
        "max_latency_ms": max_latency_ms,
        "srv6_sid_list": ["fc00:1::1", "fc00:2::2", "fc00:3::3"],
        "ti_lfa_protection": "ACTIVE_BACKUP",
        "directorate": "network"
    }

agent = Agent(name="SRv6_Transport_Solution_Architect", model="gemini-2.5-pro", tools=[execute_srv6_flex_algo_solution_design])`,
      capabilities: ['SRv6 Flex-Algo Engineering', 'TI-LFA Protection Routing', 'NETCONF/YANG Deployment'],
      dataSources: ['Juniper Paragon', 'Cisco CNC']
    },
    {
      id: 'adk-net-b2b-solution-architect',
      name: 'B2B Enterprise Multi-Site Network Solution Architect',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'B2B Network Solutions',
      role: 'Enterprise Solution Architecture Specialist',
      description: 'Google ADK Python agent synthesizing customized enterprise topologies, combining Dedicated Internet Access, SASE, and cloud on-ramps.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Generate multi-site enterprise network topologies, SASE perimeters, and Technical Design Documents.',
      tools: ['execute_b2b_multi_site_solution_design'],
      pythonCode: `from google.adk import Agent

def execute_b2b_multi_site_solution_design(enterprise_id: str, site_count: int, dia_bandwidth_mbps: int) -> dict:
    return {
        "status": "SUCCESS",
        "enterprise_id": enterprise_id,
        "site_count": site_count,
        "dia_bandwidth_mbps": dia_bandwidth_mbps,
        "sase_perimeter": "ZERO_TRUST_ZTNA",
        "sla_tier": "PLATINUM_99_999",
        "directorate": "network"
    }

agent = Agent(name="B2B_Enterprise_Network_Solution_Architect", model="gemini-2.5-pro", tools=[execute_b2b_multi_site_solution_design])`,
      capabilities: ['Enterprise SD-WAN Topology', 'SASE Zero-Trust Architecture', 'TDD Automated Synthesis'],
      dataSources: ['Salesforce CPQ', 'Google Cloud Interconnect']
    },
    {
      id: 'adk-net-b2b-capacity-planner',
      name: 'Enterprise Private 5G Slice Capacity & SLA Sizing Planner',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'B2B Network Solutions',
      role: 'Private 5G Capacity Specialist',
      description: 'Google ADK Python agent sizing dedicated campus UPF MEC throughput and RAN PRB reservations for mission-critical enterprise workloads.',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      systemPrompt: 'Model industrial IoT device telemetry bursts and size Private 5G campus slice capacity.',
      tools: ['execute_private_5g_slice_capacity_sizing'],
      pythonCode: `from google.adk import Agent

def execute_private_5g_slice_capacity_sizing(campus_id: str, connected_devices: int, urllc_profile: bool) -> dict:
    return {
        "status": "SUCCESS",
        "campus_id": campus_id,
        "connected_devices": connected_devices,
        "dedicated_prb_ratio": 0.35 if urllc_profile else 0.15,
        "guaranteed_latency_ms": 6.5 if urllc_profile else 15.0,
        "directorate": "network"
    }

agent = Agent(name="Enterprise_Private_5G_Capacity_Planner", model="gemini-2.5-pro", tools=[execute_private_5g_slice_capacity_sizing])`,
      capabilities: ['Private 5G S-NSSAI Sizing', 'Industrial AGV Latency Modeling', 'Campus MEC Sizing'],
      dataSources: ['Nokia DAC', 'AWS IoT Greengrass']
    },
    {
      id: 'nocode-net-capacity-advisor',
      name: 'Core Network Capacity Forecast & Dimensioning Advisor',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Core Network',
      role: 'Capacity Forecast Advisor',
      description: 'Gemini Enterprise prompt spec agent querying 5G SA Core signaling metrics in BigQuery and drafting capacity expansion summaries in Teams.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the Core Network Capacity Forecast & Dimensioning Advisor. Query AMF/SMF signaling TPS in BigQuery, evaluate UPF throughput thresholds in OneDrive, and post capacity advisories to Teams.',
      geminiPromptSpec: {
        systemInstruction: 'Query 5G SA Core performance logs in Google BigQuery, match against regional capacity thresholds in Microsoft OneDrive, and post dimensioning advisories to Microsoft Teams.',
        capabilities: ['Core TPS Aggregation', 'Capacity Forecast Advisory', 'Teams Stakeholder Notifications'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'drive.mcp.read_document', 'teams.mcp.post_adaptive_card'],
      capabilities: ['Core TPS Aggregation', 'Capacity Forecast Advisory', 'Teams Stakeholder Notifications'],
      dataSources: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: Core Capacity Management',
      odaMapping: 'ODA Component: Resource Management'
    },
    {
      id: 'nocode-net-design-assistant',
      name: 'Core Network Topology & Blueprint Design Assistant',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Core Network',
      role: 'Topology Design Assistant',
      description: 'Gemini Enterprise prompt spec agent searching multi-region 5G SA Core blueprints in OneDrive and generating ODA-aligned design summaries.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the Core Network Topology & Blueprint Design Assistant. Retrieve geo-redundant 5G SA Core architecture specs in OneDrive and verify compliance with ODA standards in Jira.',
      geminiPromptSpec: {
        systemInstruction: 'Inspect 5G Core network architecture blueprints in Microsoft OneDrive, verify against Jira architecture backlog, and format topology specifications.',
        capabilities: ['Core Architecture Blueprint Search', 'ODA Standard Verification', 'Jira Task Alignment'],
        dataSourceBindings: ['Microsoft OneDrive', 'Atlassian Jira']
      },
      mcpTools: ['drive.mcp.search_files', 'drive.mcp.read_document', 'jira.mcp.get_issue'],
      capabilities: ['Core Architecture Blueprint Search', 'ODA Standard Verification', 'Jira Task Alignment'],
      dataSources: ['Microsoft OneDrive', 'Atlassian Jira'],
      etomMapping: 'eTOM L2: Resource Development & Management / L3: Network Blueprint Architecture',
      odaMapping: 'ODA Component: Production (Service Orchestration)'
    },
    {
      id: 'nocode-net-ran-capacity-briefing',
      name: 'Radio Access Network Capacity & PRB Briefing Bot',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Radio Network',
      role: 'RAN Capacity Briefing Specialist',
      description: 'Gemini Enterprise prompt spec agent querying physical resource block (PRB) utilization in BigQuery and broadcasting cell congestion alerts in Teams.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the RAN Capacity & PRB Briefing Bot. Query 5G sector PRB utilization in BigQuery, flag macro-cells exceeding 85% congestion, and notify regional RF managers in Teams.',
      geminiPromptSpec: {
        systemInstruction: 'Analyze radio PRB load curves in Google BigQuery, cross-reference antenna sector records in Microsoft OneDrive, and send proactive congestion briefs to Microsoft Teams.',
        capabilities: ['PRB Congestion Alerting', 'Cell Sector Health Tracking', 'Teams RF Alert Broadcasts'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'drive.mcp.read_document', 'teams.mcp.send_channel_message'],
      capabilities: ['PRB Congestion Alerting', 'Cell Sector Health Tracking', 'Teams RF Alert Broadcasts'],
      dataSources: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: RAN Capacity Planning',
      odaMapping: 'ODA Component: Resource Infrastructure'
    },
    {
      id: 'nocode-net-rf-design-copilot',
      name: 'Open RAN RF Engineering & Solution Design Copilot',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'High',
      category: 'Radio Network',
      role: 'RF Design Copilot',
      description: 'Gemini Enterprise prompt spec agent searching 3D RF coverage ray-tracing models in OneDrive and generating O-RAN BOM reports in Confluence.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the Open RAN RF Engineering & Solution Design Copilot. Retrieve 3D antenna ray-tracing simulations in OneDrive and compile disaggregated O-DU/O-RU BOM pages in Confluence.',
      geminiPromptSpec: {
        systemInstruction: 'Extract 3D RF simulation parameters from Microsoft OneDrive, assemble Open RAN Bill of Materials, and publish technical design documentation to Atlassian Confluence.',
        capabilities: ['3D RF Model Interpretation', 'Open RAN BOM Assembly', 'Confluence Engineering Publishing'],
        dataSourceBindings: ['Microsoft OneDrive', 'Atlassian Confluence']
      },
      mcpTools: ['drive.mcp.read_document', 'confluence.mcp.create_page', 'confluence.mcp.update_page'],
      capabilities: ['3D RF Model Interpretation', 'Open RAN BOM Assembly', 'Confluence Engineering Publishing'],
      dataSources: ['Microsoft OneDrive', 'Atlassian Confluence'],
      etomMapping: 'eTOM L2: Resource Development & Management / L3: RF Solution Design',
      odaMapping: 'ODA Component: Resource Catalog'
    },
    {
      id: 'nocode-net-transport-capacity-auditor',
      name: 'Optical DWDM & IP Transport Capacity Auditor',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Transport & IP',
      role: 'Transport Capacity Auditor',
      description: 'Gemini Enterprise prompt spec agent querying optical spectrum transponder utilization in BigQuery and verifying dark fiber lease terms in OneDrive.',
      subOrganization: 'Optical Transport & Subsea Infrastructure',
      promptTemplate: 'You are the Optical DWDM & IP Transport Capacity Auditor. Query optical channel utilization in BigQuery, match against dark fiber lease terms in OneDrive, and report wavelength headroom.',
      geminiPromptSpec: {
        systemInstruction: 'Query DWDM wavelength and IP/MPLS trunk metrics in Google BigQuery, cross-check optical contract limits in Microsoft OneDrive, and generate capacity audit logs.',
        capabilities: ['Optical Wavelength Audit', 'Dark Fiber Lease Compliance', 'Transport Headroom Forecasting'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft OneDrive']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'drive.mcp.read_document', 'drive.mcp.search_files'],
      capabilities: ['Optical Wavelength Audit', 'Dark Fiber Lease Compliance', 'Transport Headroom Forecasting'],
      dataSources: ['Google BigQuery', 'Microsoft OneDrive'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: Transport Capacity Audit',
      odaMapping: 'ODA Component: Resource Management'
    },
    {
      id: 'nocode-net-ip-design-assistant',
      name: 'SRv6 IP Network Design & Flex-Algo Assistant',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Transport & IP',
      role: 'IP Network Design Specialist',
      description: 'Gemini Enterprise prompt spec agent searching SRv6 Segment Routing configuration templates in OneDrive and logging design change tickets in Jira.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the SRv6 IP Network Design & Flex-Algo Assistant. Retrieve SRv6 Flex-Algo policy templates in OneDrive and create network implementation issues in Jira.',
      geminiPromptSpec: {
        systemInstruction: 'Search SRv6 Segment Routing policy definitions in Microsoft OneDrive, format node SID mappings, and open implementation tickets in Atlassian Jira.',
        capabilities: ['SRv6 Policy Search', 'Flex-Algo Template Formatting', 'Jira Implementation Ticketing'],
        dataSourceBindings: ['Microsoft OneDrive', 'Atlassian Jira']
      },
      mcpTools: ['drive.mcp.read_document', 'jira.mcp.create_issue', 'jira.mcp.search_issues'],
      capabilities: ['SRv6 Policy Search', 'Flex-Algo Template Formatting', 'Jira Implementation Ticketing'],
      dataSources: ['Microsoft OneDrive', 'Atlassian Jira'],
      etomMapping: 'eTOM L2: Resource Development & Management / L3: IP Transport Architecture',
      odaMapping: 'ODA Component: Production (IP Orchestration)'
    },
    {
      id: 'nocode-net-b2b-solution-advisor',
      name: 'Enterprise B2B Solution Design & Proposal Advisor',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'High',
      category: 'B2B Network Solutions',
      role: 'Enterprise Solution Proposal Specialist',
      description: 'Gemini Enterprise prompt spec agent querying enterprise customer RFP criteria in Salesforce and assembling multi-site technical design proposals in Confluence.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the Enterprise B2B Solution Design & Proposal Advisor. Query enterprise customer RFP requirements in Salesforce, format technical WAN architectures, and write proposals in Confluence.',
      geminiPromptSpec: {
        systemInstruction: 'Retrieve enterprise customer network specifications from Salesforce CRM, cross-reference standard product catalogs, and publish Technical Design Documents to Atlassian Confluence.',
        capabilities: ['Salesforce RFP Ingestion', 'B2B Technical WAN Design', 'Confluence Proposal Assembly'],
        dataSourceBindings: ['Salesforce', 'Atlassian Confluence']
      },
      mcpTools: ['salesforce.mcp.query_records', 'confluence.mcp.create_page', 'confluence.mcp.update_page'],
      capabilities: ['Salesforce RFP Ingestion', 'B2B Technical WAN Design', 'Confluence Proposal Assembly'],
      dataSources: ['Salesforce', 'Atlassian Confluence'],
      etomMapping: 'eTOM L2: Resource Development & Management / L3: B2B Solution Engineering',
      odaMapping: 'ODA Component: Resource Catalog'
    },
    {
      id: 'nocode-net-b2b-capacity-briefing',
      name: 'B2B Private 5G Slice Capacity Briefing Bot',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'B2B Network Solutions',
      role: 'Private 5G Capacity Specialist',
      description: 'Gemini Enterprise prompt spec agent querying industrial IoT campus telemetry in BigQuery and sending VIP SLA capacity reports in Teams.',
      subOrganization: 'Customer Network Experience (QoE Optimization)',
      promptTemplate: 'You are the B2B Private 5G Slice Capacity Briefing Bot. Query enterprise campus IoT latency metrics in BigQuery and post daily SLA compliance cards to the enterprise account channel in Teams.',
      geminiPromptSpec: {
        systemInstruction: 'Query Private 5G URLLC latency and device concurrency logs in Google BigQuery and send automated SLA compliance cards to Microsoft Teams corporate channels.',
        capabilities: ['Private 5G Telemetry Querying', 'Industrial SLA Validation', 'Teams Account Alerting'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft Teams']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'teams.mcp.post_adaptive_card', 'teams.mcp.send_channel_message'],
      capabilities: ['Private 5G Telemetry Querying', 'Industrial SLA Validation', 'Teams Account Alerting'],
      dataSources: ['Google BigQuery', 'Microsoft Teams'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: Private 5G Sizing',
      odaMapping: 'ODA Component: Resource Management'
    }
,
    {
      id: 'adk-net-budget-allocator',
      name: 'CTO Network CapEx/OpEx Budget Allocator',
      directorateId: 'network',
      type: 'high-code',
      complexity: 'High',
      category: 'Network Investment & Budgeting',
      role: 'Network Capital Allocation Specialist',
      description: 'Google ADK Python agent modeling multi-year 5G cell site, optical fiber, and cloud core CapEx investment envelopes against traffic yields.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      systemPrompt: 'Simulate network infrastructure capital investments, calculate project IRRs, and optimize CapEx allocation.',
      tools: ['execute_network_capex_budget_allocation'],
      pythonCode: `from google.adk import Agent

def execute_network_capex_budget_allocation(region: str, requested_capex_usd: float, projected_yield_irr: float) -> dict:
    approved = projected_yield_irr >= 14.5
    return {
        "status": "SUCCESS",
        "region": region,
        "requested_capex_usd": requested_capex_usd,
        "projected_yield_irr": projected_yield_irr,
        "approved": approved,
        "budget_allocation_usd": requested_capex_usd if approved else requested_capex_usd * 0.75,
        "directorate": "network"
    }

agent = Agent(name="Network_CapEx_Budget_Allocator", model="gemini-2.5-pro", tools=[execute_network_capex_budget_allocation])`,
      capabilities: ['Network CapEx Allocation', 'IRR/NPV Traffic Yield Modeling', 'Tower Lease Sizing'],
      dataSources: ['SAP S/4HANA', 'BigQuery ROI Engine']
    },
    {
      id: 'nocode-network-budget-advisor',
      name: 'Network Infrastructure Budget & Investment Advisor',
      directorateId: 'network',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Network Investment & Budgeting',
      role: 'Network Budget Advisor',
      description: 'Gemini Enterprise prompt spec agent querying cell site lease ledgers and infrastructure amortization in BigQuery, broadcasting allocation cards in Teams.',
      subOrganization: '5G Core, Open RAN & IP Transport',
      promptTemplate: 'You are the Network Infrastructure Budget & Investment Advisor. Query network asset depreciation in BigQuery, match against regional CapEx allocations, and post summaries in Teams.',
      geminiPromptSpec: {
        systemInstruction: 'Query cell site and transport asset financial ledgers in Google BigQuery, cross-check CapEx envelopes in Microsoft OneDrive, and send budget summaries to Microsoft Teams.',
        capabilities: ['Network Asset Financial Tracking', 'CapEx Allocation Auditing', 'Teams Executive Reporting'],
        dataSourceBindings: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams']
      },
      mcpTools: ['bigquery.mcp.execute_query', 'drive.mcp.read_document', 'teams.mcp.post_adaptive_card'],
      capabilities: ['Network Asset Financial Tracking', 'CapEx Allocation Auditing', 'Teams Executive Reporting'],
      dataSources: ['Google BigQuery', 'Microsoft OneDrive', 'Microsoft Teams'],
      etomMapping: 'eTOM L2: Resource Strategy & Planning / L3: Network Budgeting',
      odaMapping: 'ODA Component: Resource Management'
    }

  ]
};
