import type { Directorate } from '../types.js';
import { getJourneyCsvDataset } from '../generators/csvGenerators.ts';

export const dataAiDirectorate: Directorate = {
  id: 'data_ai',
  name: 'Data, AI & Analytics Platforms',
  title: 'Data, AI & Analytics Platforms',
  code: 'DATA',
  acronym: 'CDO',
  icon: 'BrainCircuit',
  color: 'from-purple-500 to-indigo-600',
  bgGlow: 'rgba(168, 85, 247, 0.15)',
  description: 'Manages enterprise Data Lakehouse (BigQuery, Databricks), LLM model quality & hallucination monitoring, Feature Store, and Vector DB knowledge bases.',
  leadRole: 'Chief Data Officer (CDO)',
  leaderTitle: 'Chief Data Officer',
  subOrganizations: [
    'Enterprise Data Governance, Mesh & Lineage',
    'Lakehouse Streaming Pipelines & Spatial Analytics',
    'AI/ML Model Lifecycle & Feature Store Infrastructure',
    'GenAI Agent Platform, Speech NLP & LLM Evaluation'
  ],
  kpis: [
    { name: 'Data Pipeline Throughput', value: '1.2 PB/day', trend: '+150 TB' },
    { name: 'LLM Hallucination Rate', value: '< 0.02%', trend: 'Audited' },
    { name: 'BigQuery Slot Cost Efficiency', value: '+34%', trend: 'Optimized' }
  ],
  keyObjectives: [
    'Maintain Enterprise-Wide Telco Data Governance & Lineage (BigQuery)',
    'Audit LLM Agent Accuracy & Hallucinations across Customer Touchpoints',
    'Operate Real-Time Feature Store for Churn & Network AI Models'
  ],
  keyTasks: [
    'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
    'LLM Agent Hallucination Audit & Guardrail Verification Pipeline',
    'Vector Database Index Refresh for Customer Support RAG Knowledge Base'
  ],
  etomFocus: ['Resource Performance Management', 'Data & Analytics Governance', 'Service Analytics'],
  odaFocus: ['ODA Intelligence (AIOps Platform)', 'ODA Shared Domain (Data Governance)'],
  journeys: [
    {
      id: 'j-data-01',
      csvDataset: getJourneyCsvDataset('j-data-01'),
      directorateId: 'data_ai',
      subOrganization: 'Lakehouse Streaming Pipelines & Spatial Analytics',
      title: 'Real-Time Telecom Data Lakehouse ETL & Lineage Tracker',
      name: 'Real-Time Telecom Data Lakehouse ETL & Lineage Tracker',
      code: 'DATA-J01',
      description: 'Ingests 1.2 Petabytes per day of network telemetry, billing transactions, and customer events into BigQuery with automated schema lineage tracking.',
      objective: 'Provide sub-second analytical query access across 100% of Telco enterprise data sources.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'Streaming Data Pipeline & Lineage',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Data Lakehouse)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Streaming Data Ingest Stream',
          trigger: 'Kafka ingests 1.2 PB daily stream of network telemetry and CDR events',
          actor: 'BSS',
          description: 'Stream events via Cloud Dataflow to BigQuery Storage Write API.',
          systemInvolved: 'Google Cloud Dataflow / Apache Kafka / BigQuery',
          tmfApi: 'TMF688 Event Management',
          action: 'Perform real-time JSON streaming insert.',
          agentInvolved: 'nocode-dataai-pipeline-monitor'
        },
        {
          stepNumber: 2,
          name: 'dbt Transformation & Lineage Mapping',
          trigger: 'Streaming records written',
          actor: 'BSS',
          description: 'Transform raw CDR JSON into normalized dimensional star schema and generate Data Catalog lineage DAG.',
          systemInvolved: 'dbt Cloud / Google Cloud Data Catalog',
          action: 'Map data lineage from source to executive dashboard.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-data-lakehouse-orchestrator'
        },
        {
          stepNumber: 3,
          name: 'Data Quality Anomaly Alerting',
          trigger: 'dbt test assertion fails (NULL values > 0.01%)',
          actor: 'BSS',
          description: 'Detect upstream OSS schema corruption and quarantine corrupt data batch.',
          systemInvolved: 'Monte Carlo Data Quality / Datadog',
          action: 'Quarantine corrupted batch and alert data engineers.',
          tmfApi: 'TMF642 Alarm Management'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-lakehouse-orchestrator', 'nocode-dataai-pipeline-monitor'],
      businessImpactMetrics: {
        mttrReductionPercent: 45,
        opexSavingsUSD: 300000,
        churnReductionPercent: 5,
        csatUpliftPoints: 8,
        mttrReduction: '-45%',
        opexSavings: '$300,000',
        churnReduction: '-5%',
        csatUplift: '+8 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Dataflow & BigQuery',
        format: 'json',
        content: JSON.stringify({
          pipeline_id: "PIPE-BIGQUERY-STREAM-01",
          daily_throughput_pb: 1.2,
          tables_updated: 1400,
          dbt_lineage_status: "LINEAGE_DAG_SYNCHRONIZED",
          data_quality_score_pct: 99.98,
          status: "LAKEHOUSE_PIPELINE_HEALTHY"
        }, null, 2)
      }
    },
    {
      id: 'j-data-02',
      csvDataset: getJourneyCsvDataset('j-data-02'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'LLM Model Quality & Hallucination Audit Pipeline',
      name: 'LLM Model Quality & Hallucination Audit Pipeline',
      code: 'DATA-J02',
      description: 'Audits 10,000 customer service LLM agent responses against official tariff documentation to detect hallucinations and policy violations.',
      objective: 'Ensure zero LLM hallucinations or unauthorized promotional promises in customer interactions.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'LLM Safety & Hallucination Audit',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (LLM Guardrails)',
      keyTaskAlignment: 'LLM Agent Hallucination Audit & Guardrail Verification Pipeline',
      steps: [
        {
          stepNumber: 1,
          name: 'LLM Response Log Ingestion',
          trigger: 'Customer service agent interaction logs saved to BigQuery',
          actor: 'BSS',
          description: 'Extract 10,000 prompt-response pairs for daily QA evaluation.',
          systemInvolved: 'Google Cloud BigQuery / Vertex AI Evaluation Engine',
          action: 'Prepare evaluation dataset.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'nocode-dataai-governance-checker'
        },
        {
          stepNumber: 2,
          name: 'RAG Groundedness & Hallucination Scoring',
          trigger: 'Evaluation dataset ready',
          actor: 'BSS',
          description: 'Compare agent outputs against ground-truth TMF620 catalog specs using Vertex AI Auto-Evaluator.',
          systemInvolved: 'Vertex AI Evaluation Service / Ragas Framework',
          action: 'Calculate Hallucination Rate (Result: 0.01% - Compliant).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-data-llm-evaluator'
        },
        {
          stepNumber: 3,
          name: 'Prompt Guardrail Auto-Correction',
          trigger: 'Hallucination score > 0.05% on specific plan query',
          actor: 'BSS',
          description: 'Update agent system prompt instructions in Gemini Enterprise Prompt Registry.',
          systemInvolved: 'Gemini Enterprise Prompt Registry',
          action: 'Deploy updated prompt guardrails.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-llm-evaluator', 'nocode-dataai-governance-checker'],
      businessImpactMetrics: {
        mttrReductionPercent: 48.9,
        opexSavingsUSD: 360000,
        churnReductionPercent: 4.7,
        csatUpliftPoints: 8.8,
        mttrReduction: '-48.9%',
        opexSavings: '$360,000',
        churnReduction: '-4.7%',
        csatUplift: '+8.8 pts'
      },

      samplePayload: {
        sourceSystem: 'Vertex AI Evaluation Engine & BigQuery',
        format: 'json',
        content: JSON.stringify({
          eval_run_id: "EVAL-LLM-2026-9018",
          responses_audited_count: 10000,
          groundedness_score: 0.992,
          hallucination_rate_pct: 0.01,
          safety_policy_violations: 0,
          status: "LLM_QUALITY_AUDIT_PASSED"
        }, null, 2)
      }
    },
    {
      id: 'j-data-03',
      csvDataset: getJourneyCsvDataset('j-data-03'),
      directorateId: 'data_ai',
      subOrganization: 'AI/ML Model Lifecycle & Feature Store Infrastructure',
      title: 'Feature Store Feature Engineering for Churn Models',
      name: 'Feature Store Feature Engineering for Churn Models',
      code: 'DATA-J03',
      description: 'Computes real-time behavioral features (dropped call rate in 7 days, data usage drop) and stores them in Vertex AI Feature Store.',
      objective: 'Serve sub-10ms feature vectors for real-time customer churn prediction models.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'ML Feature Engineering & Store Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (ML Feature Store)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Streaming Telemetry Feature Computation',
          trigger: 'Streaming network dropped call event received',
          actor: 'BSS',
          description: 'Calculate 7-day moving average dropped call count and 30-day ARPU delta.',
          systemInvolved: 'Google Cloud Dataflow / Vertex AI Feature Store',
          tmfApi: 'TMF688 Event Management',
          action: 'Compute real-time feature values.',
          agentInvolved: 'nocode-dataai-model-cataloguer'
        },
        {
          stepNumber: 2,
          name: 'Vertex AI Feature Store Online Sync',
          trigger: 'Features computed',
          actor: 'BSS',
          description: 'Write feature vector `[dropped_calls_7d: 14, arpu_drop_pct: 0.25]` to online Bigtable feature store.',
          systemInvolved: 'Vertex AI Feature Store / Cloud Bigtable',
          action: 'Update online feature store entry.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'adk-data-feature-store-agent'
        },
        {
          stepNumber: 3,
          name: 'Real-Time ML Churn Scoring Query',
          trigger: 'Customer calls contact center',
          actor: 'BSS',
          description: 'Retrieve feature vector in 4ms to serve real-time churn risk score to customer service agent.',
          systemInvolved: 'Vertex AI Model Serving API',
          action: 'Deliver real-time churn risk score.',
          tmfApi: 'TMF680 Recommendation'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-feature-store-agent', 'nocode-dataai-model-cataloguer'],
      businessImpactMetrics: {
        mttrReductionPercent: 52.8,
        opexSavingsUSD: 420000,
        churnReductionPercent: 4.3,
        csatUpliftPoints: 9.6,
        mttrReduction: '-52.8%',
        opexSavings: '$420,000',
        churnReduction: '-4.3%',
        csatUplift: '+9.6 pts'
      },

      samplePayload: {
        sourceSystem: 'Vertex AI Feature Store & Cloud Bigtable',
        format: 'json',
        content: JSON.stringify({
          entity_id: "CUST-VIP-88102",
          feature_view: "churn_prediction_v2",
          features: {
            dropped_calls_7d: 14,
            data_usage_drop_pct_30d: 35.2,
            support_tickets_opened_14d: 3
          },
          read_latency_ms: 3.8,
          status: "FEATURES_SERVED_ONLINE"
        }, null, 2)
      }
    },
    {
      id: 'j-data-04',
      csvDataset: getJourneyCsvDataset('j-data-04'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'Vector Database Index Refresh for Customer Knowledge Base',
      name: 'Vector Database Index Refresh for Customer Knowledge Base',
      code: 'DATA-J04',
      description: 'Generates text embeddings for 50,000 internal technical documentation articles and refreshes Vertex AI Vector Search index.',
      objective: 'Ensure RAG-enabled customer support bots have 100% up-to-date technical product knowledge.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'Vector Database Index Management',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (Vector Search Engine)',
      keyTaskAlignment: 'Vector Database Index Refresh for Customer Support RAG Knowledge Base',
      steps: [
        {
          stepNumber: 1,
          name: 'Knowledge Base Document Modification',
          trigger: 'Technical Writer updates "eSIM Troubleshooting Guide v4.2"',
          actor: 'BSS',
          description: 'Extract updated Markdown text chunks from Confluence / G3Doc.',
          systemInvolved: 'Confluence Enterprise / Google Cloud Storage',
          action: 'Parse Markdown document chunks.',
          tmfApi: 'TMF681 Communication',
          agentInvolved: 'nocode-dataai-model-cataloguer'
        },
        {
          stepNumber: 2,
          name: 'Gecko Text Embedding Generation',
          trigger: 'Chunks parsed',
          actor: 'BSS',
          description: 'Generate 768-dimensional vector embeddings using Vertex AI `text-embedding-004` model.',
          systemInvolved: 'Vertex AI Embeddings API',
          action: 'Produce vector embedding JSON batch.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-data-vector-indexer'
        },
        {
          stepNumber: 3,
          name: 'Vertex AI Vector Search Index Rebuild',
          trigger: 'Embeddings generated',
          actor: 'BSS',
          description: 'Update ScaNN vector index on Vertex AI Vector Search for sub-10ms similarity queries.',
          systemInvolved: 'Vertex AI Vector Search Engine',
          action: 'Commit updated vector index live.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-vector-indexer', 'nocode-dataai-model-cataloguer'],
      businessImpactMetrics: {
        mttrReductionPercent: 56.7,
        opexSavingsUSD: 485000,
        churnReductionPercent: 4,
        csatUpliftPoints: 10.3,
        mttrReduction: '-56.7%',
        opexSavings: '$485,000',
        churnReduction: '-4%',
        csatUplift: '+10.3 pts'
      },

      samplePayload: {
        sourceSystem: 'Vertex AI Vector Search & Text Embeddings',
        format: 'json',
        content: JSON.stringify({
          document_id: "DOC-ESIM-TROUBLESHOOT-V4.2",
          chunks_embedded: 45,
          embedding_model: "text-embedding-004",
          dimensions: 768,
          vector_index_name: "customer_support_rag_index",
          index_build_duration_sec: 14.5,
          status: "INDEX_REWORKED_LIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-data-05',
      csvDataset: getJourneyCsvDataset('j-data-05'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'Real-Time Network Streaming Telemetry Processing',
      name: 'Real-Time Network Streaming Telemetry Processing',
      code: 'DATA-J05',
      description: 'Processes gNMI telemetry streams from 10,000 cell towers in Apache Beam to calculate real-time network health metrics.',
      objective: 'Process 1 million streaming telemetry metrics per second with sub-second end-to-end latency.',
      etomL2: 'Resource Performance Management',
      etomL3: 'Streaming Telemetry Analytics',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Network Analytics)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'gNMI Streaming Telemetry Subscription',
          trigger: 'Cell towers stream gNMI protocol buffer metrics',
          actor: 'Network',
          description: 'Ingest gNMI telemetry (CPU, PRB usage, RSSI) via Google Cloud Pub/Sub.',
          systemInvolved: 'Google Cloud Pub/Sub / gNMI Collector',
          tmfApi: 'TMF688 Event Management',
          action: 'Stream telemetry protobuf messages.',
          agentInvolved: 'nocode-dataai-pipeline-monitor'
        },
        {
          stepNumber: 2,
          name: 'Apache Beam Windowed Aggregation',
          trigger: 'Protobuf messages received',
          actor: 'BSS',
          description: 'Run 1-minute sliding window aggregations in Apache Beam pipeline to compute regional average PRB utilization.',
          systemInvolved: 'Google Cloud Dataflow / Apache Beam',
          action: 'Output aggregated metrics stream.',
          tmfApi: 'TMF628 Performance Management',
          agentInvolved: 'adk-data-telemetry-streamer'
        },
        {
          stepNumber: 3,
          name: 'Grafana NOC Dashboard Live Render',
          trigger: 'Aggregated metrics ready',
          actor: 'BSS',
          description: 'Write aggregated metrics to InfluxDB time-series database for live NOC dashboard rendering.',
          systemInvolved: 'InfluxDB / Grafana NOC Portal',
          action: 'Render live network telemetry heatmaps.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-telemetry-streamer', 'nocode-dataai-pipeline-monitor'],
      businessImpactMetrics: {
        mttrReductionPercent: 60.6,
        opexSavingsUSD: 545000,
        churnReductionPercent: 3.7,
        csatUpliftPoints: 11.1,
        mttrReduction: '-60.6%',
        opexSavings: '$545,000',
        churnReduction: '-3.7%',
        csatUplift: '+11.1 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Dataflow & InfluxDB',
        format: 'json',
        content: JSON.stringify({
          dataflow_job_id: "JOB-BEAM-GNMI-9018",
          events_processed_per_sec: 1042000,
          sliding_window_seconds: 60,
          avg_processing_latency_ms: 450,
          influxdb_points_written: 10000,
          status: "STREAMING_PIPELINE_ACTIVE"
        }, null, 2)
      }
    },
    {
      id: 'j-data-06',
      csvDataset: getJourneyCsvDataset('j-data-06'),
      directorateId: 'data_ai',
      subOrganization: 'GenAI Agent Platform, Speech NLP & LLM Evaluation',
      title: 'Data Mesh Governance & Access Policy Provisioning',
      name: 'Data Mesh Governance & Access Policy Provisioning',
      code: 'DATA-J06',
      description: 'Enforces Data Mesh domain ownership policies, allowing Marketing Data Domain to access Customer PII only after column-level masking.',
      objective: 'Enable decentralized Data Mesh architecture while strictly enforcing central security governance.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'Data Mesh Security Governance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (Data Mesh Governance)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Data Domain Access Request Ingest',
          trigger: 'Marketing Data Scientist requests access to `customer_billing` dataset',
          actor: 'BSS',
          description: 'Check requester group permissions in Data Mesh Catalog.',
          systemInvolved: 'Google Cloud Dataplex / BigQuery Security',
          action: 'Evaluate Data Mesh access policy rules.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-dataai-governance-checker'
        },
        {
          stepNumber: 2,
          name: 'Column-Level PII Masking Policy Application',
          trigger: 'Policy rules evaluated',
          actor: 'BSS',
          description: 'Apply BigQuery Policy Tags to automatically mask Credit Card numbers and SSN columns.',
          systemInvolved: 'Google Cloud Dataplex / BigQuery Policy Tags',
          tmfApi: 'TMF674 Geographic Site Management',
          action: 'Configure dynamic data masking views.',
          agentInvolved: 'adk-data-mesh-governor'
        },
        {
          stepNumber: 3,
          name: 'Masked Dataset Access Grant',
          trigger: 'Masking policy active',
          actor: 'BSS',
          description: 'Grant read access to masked BigQuery dataset view for Marketing team.',
          systemInvolved: 'BigQuery IAM / Google Cloud Dataplex',
          action: 'Publish access approval notification.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-mesh-governor', 'nocode-dataai-governance-checker'],
      businessImpactMetrics: {
        mttrReductionPercent: 64.4,
        opexSavingsUSD: 605000,
        churnReductionPercent: 3.3,
        csatUpliftPoints: 11.9,
        mttrReduction: '-64.4%',
        opexSavings: '$605,000',
        churnReduction: '-3.3%',
        csatUplift: '+11.9 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Dataplex & BigQuery IAM',
        format: 'json',
        content: JSON.stringify({
          data_product_name: "Customer Billing Domain",
          requester_group: "mkt_data_scientists@telecom.com",
          columns_masked: ["credit_card_number", "ssn", "passport_num"],
          masking_technique: "SHA256_HASH_AND_REDACTION",
          dataplex_policy_status: "MASKED_ACCESS_GRANTED"
        }, null, 2)
      }
    },
    {
      id: 'j-data-07',
      csvDataset: getJourneyCsvDataset('j-data-07'),
      directorateId: 'data_ai',
      subOrganization: 'Lakehouse Streaming Pipelines & Spatial Analytics',
      title: 'Synthetic Data Generation for Test Environment Privacy',
      name: 'Synthetic Data Generation for Test Environment Privacy',
      code: 'DATA-J07',
      description: 'Generates 10 million realistic synthetic subscriber profiles using Generative AI to populate staging/test environments without using real PII.',
      objective: 'Eliminate production subscriber PII from non-production staging environments.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'Synthetic Data Generation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Synthetic Data)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Production Schema & Statistical Distribution Scan',
          trigger: 'QA Team requests 10M test accounts for BSS load test',
          actor: 'BSS',
          description: 'Analyze statistical distributions of real customer dataset (age, plan types, location weights).',
          systemInvolved: 'GrepMatrix Synthetic Generator / BigQuery',
          action: 'Extract statistical metadata without copying PII.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-dataai-governance-checker'
        },
        {
          stepNumber: 2,
          name: 'GAN / Diffusion Synthetic Generation',
          trigger: 'Metadata extracted',
          actor: 'BSS',
          description: 'Generate 10M synthetic subscriber rows matching real statistical correlations perfectly.',
          systemInvolved: 'Vertex AI Synthetic Data Engine / Gretel.ai API',
          action: 'Produce synthetic dataset batch.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-data-synthetic-generator'
        },
        {
          stepNumber: 3,
          name: 'Staging Database Load',
          trigger: 'Synthetic batch ready',
          actor: 'BSS',
          description: 'Load 10M synthetic accounts into staging PostgreSQL/Amdocs BSS test database.',
          systemInvolved: 'Staging BSS Database / Cloud SQL',
          action: 'Confirm staging test dataset ready.',
          tmfApi: 'TMF641 Service Ordering'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-synthetic-generator', 'nocode-dataai-governance-checker'],
      businessImpactMetrics: {
        mttrReductionPercent: 68.3,
        opexSavingsUSD: 665000,
        churnReductionPercent: 3,
        csatUpliftPoints: 12.7,
        mttrReduction: '-68.3%',
        opexSavings: '$665,000',
        churnReduction: '-3%',
        csatUplift: '+12.7 pts'
      },

      samplePayload: {
        sourceSystem: 'Vertex AI Synthetic Engine & Gretel.ai',
        format: 'json',
        content: JSON.stringify({
          target_environment: "STAGING_BSS_LOAD_TEST",
          synthetic_records_generated: 10000000,
          statistical_fidelity_score: 0.985,
          real_pii_leakage_risk: 0.00,
          database_load_duration_min: 18,
          status: "STAGING_DATASET_LOADED"
        }, null, 2)
      }
    },
    {
      id: 'j-data-08',
      csvDataset: getJourneyCsvDataset('j-data-08'),
      directorateId: 'data_ai',
      subOrganization: 'GenAI Agent Platform, Speech NLP & LLM Evaluation',
      title: 'Automated ML Model Re-Training on Concept Drift',
      name: 'Automated ML Model Re-Training on Concept Drift',
      code: 'DATA-J08',
      description: 'Detects performance decay in 5G radio traffic forecasting model due to seasonal shift and triggers automated MLOps retraining pipeline.',
      objective: 'Maintain > 95% ML model prediction accuracy via automated MLOps retraining.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'MLOps Drift Monitoring & Retraining',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (MLOps Governance)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Model Accuracy Drift Detection',
          trigger: 'Vertex AI Model Monitoring detects prediction accuracy drop from 96% to 88%',
          actor: 'BSS',
          description: 'Detect concept drift caused by summer holiday traffic pattern shift.',
          systemInvolved: 'Google Cloud Vertex AI Model Monitoring',
          action: 'Raise MLOps Model Retrain alert.',
          tmfApi: 'TMF642 Alarm Management',
          agentInvolved: 'nocode-dataai-model-cataloguer'
        },
        {
          stepNumber: 2,
          name: 'Vertex AI Pipelines Retraining Execution',
          trigger: 'Retrain alert raised',
          actor: 'BSS',
          description: 'Fetch last 90 days of fresh training data from BigQuery and execute XGBoost model retraining.',
          systemInvolved: 'Vertex AI Pipelines / Kubeflow Pipelines',
          action: 'Train and evaluate updated model candidate.',
          tmfApi: 'TMF641 Service Ordering',
          agentInvolved: 'adk-data-mlops-retrainer'
        },
        {
          stepNumber: 3,
          name: 'Champion-Challenger Endpoint Promotion',
          trigger: 'New model accuracy reaches 97.2%',
          actor: 'BSS',
          description: 'Promote new model candidate to live serving endpoint without downtime.',
          systemInvolved: 'Vertex AI Model Registry & Endpoints',
          action: 'Update live inference endpoint.',
          tmfApi: 'TMF639 Resource Inventory'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-mlops-retrainer', 'nocode-dataai-model-cataloguer'],
      businessImpactMetrics: {
        mttrReductionPercent: 72.2,
        opexSavingsUSD: 730000,
        churnReductionPercent: 2.7,
        csatUpliftPoints: 13.4,
        mttrReduction: '-72.2%',
        opexSavings: '$730,000',
        churnReduction: '-2.7%',
        csatUplift: '+13.4 pts'
      },

      samplePayload: {
        sourceSystem: 'Vertex AI Model Monitoring & Kubeflow',
        format: 'json',
        content: JSON.stringify({
          model_name: "ran_traffic_forecaster_v3",
          drift_detected: "CONCEPT_DRIFT_SEASONAL_SHIFT",
          training_dataset_size_rows: 50000000,
          previous_accuracy_pct: 88.4,
          retrained_accuracy_pct: 97.2,
          endpoint_promotion_status: "PROMOTED_TO_PRODUCTION"
        }, null, 2)
      }
    },
    {
      id: 'j-data-09',
      csvDataset: getJourneyCsvDataset('j-data-09'),
      directorateId: 'data_ai',
      subOrganization: 'Lakehouse Streaming Pipelines & Spatial Analytics',
      title: 'BigQuery Query Cost Optimization & Slot Management',
      name: 'BigQuery Query Cost Optimization & Slot Management',
      code: 'DATA-J09',
      description: 'Identifies unoptimized full-table-scan queries burning BigQuery slots and enforces query partition pruning rules.',
      objective: 'Reduce monthly BigQuery slot compute costs by 34%.',
      etomL2: 'Resource Performance Management',
      etomL3: 'BigQuery Slot Optimization',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Shared Domain (FinOps Data Analytics)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Expensive Query Identification',
          trigger: 'INFORMATION_SCHEMA scan identifies query scanning 45TB without partition filter',
          actor: 'BSS',
          description: 'Identify user query spending 400 BigQuery slot-hours.',
          systemInvolved: 'Google Cloud BigQuery INFORMATION_SCHEMA',
          action: 'Flag inefficient SQL query.',
          tmfApi: 'TMF678 Applied Billing Charge',
          agentInvolved: 'nocode-dataai-pipeline-monitor'
        },
        {
          stepNumber: 2,
          name: 'SQL Partition Pruning & Clustering Rewrite',
          trigger: 'Inefficient query flagged',
          actor: 'BSS',
          description: 'Rewrite SQL query to filter by `_PARTITIONTIME` and cluster by `msisdn`.',
          systemInvolved: 'Gemini SQL Optimization Assistant',
          action: 'Generate optimized SQL query (Data scanned drops from 45TB to 120GB).',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-data-sql-optimizer'
        },
        {
          stepNumber: 3,
          name: 'Scheduled dbt Model Update',
          trigger: 'Optimized SQL generated',
          actor: 'BSS',
          description: 'Commit optimized dbt model file to Git repository.',
          systemInvolved: 'dbt Cloud / GitHub Actions',
          action: 'Reduce daily BigQuery query cost by 98%.',
          tmfApi: 'TMF678 Applied Billing Charge'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-sql-optimizer', 'nocode-dataai-pipeline-monitor'],
      businessImpactMetrics: {
        mttrReductionPercent: 76.1,
        opexSavingsUSD: 790000,
        churnReductionPercent: 2.3,
        csatUpliftPoints: 14.2,
        mttrReduction: '-76.1%',
        opexSavings: '$790,000',
        churnReduction: '-2.3%',
        csatUplift: '+14.2 pts'
      },

      samplePayload: {
        sourceSystem: 'BigQuery INFORMATION_SCHEMA & dbt Cloud',
        format: 'json',
        content: JSON.stringify({
          query_hash: "sql_9901823_abc",
          bytes_scanned_before_tb: 45.2,
          bytes_scanned_after_gb: 120.0,
          cost_savings_per_run_usd: 225.00,
          applied_optimization: "ADDED_DATE_PARTITION_AND_CLUSTER_KEY",
          status: "DBT_MODEL_UPDATED"
        }, null, 2)
      }
    },
    {
      id: 'j-data-10',
      csvDataset: getJourneyCsvDataset('j-data-10'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'Enterprise Data Catalog Search & Schema Discovery',
      name: 'Enterprise Data Catalog Search & Schema Discovery',
      code: 'DATA-J10',
      description: 'Enables data engineers and analysts to discover 10,000 telecom data assets using natural language semantic search in Dataplex.',
      objective: 'Reduce data analyst schema discovery time from 4 hours to 30 seconds.',
      etomL2: 'Data & Analytics Governance',
      etomL3: 'Data Discovery & Semantic Catalog',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Shared Domain (Data Catalog)',
      keyTaskAlignment: 'Real-Time BigQuery Streaming Data Lakehouse Pipeline & Lineage Tracking',
      steps: [
        {
          stepNumber: 1,
          name: 'Natural Language Data Search Query',
          trigger: 'Data Analyst types "Where is 5G cell tower churn telemetry stored?"',
          actor: 'BSS',
          description: 'Receive semantic natural language query in Data Portal.',
          systemInvolved: 'Google Cloud Dataplex / Datastream',
          action: 'Execute vector semantic search against Data Catalog.',
          tmfApi: 'TMF639 Resource Inventory',
          agentInvolved: 'nocode-dataai-model-cataloguer'
        },
        {
          stepNumber: 2,
          name: 'Semantic Schema & Lineage Retrieval',
          trigger: 'Search query processed',
          actor: 'BSS',
          description: 'Retrieve matching table `bigquery.telecom_analytics.cell_tower_churn_v2` with full column descriptions and lineage map.',
          systemInvolved: 'Gemini Data Catalog Assistant',
          action: 'Formulate interactive schema discovery response.',
          tmfApi: 'TMF680 Recommendation',
          agentInvolved: 'adk-data-catalog-search-agent'
        },
        {
          stepNumber: 3,
          name: 'Sample Query Snippet Generation',
          trigger: 'Table retrieved',
          actor: 'BSS',
          description: 'Provide pre-formatted BigQuery SQL query snippet with correct partition filters ready for analyst execution.',
          systemInvolved: 'Dataplex Workbench',
          action: 'Display SQL code snippet to analyst.',
          tmfApi: 'TMF681 Communication'
        }
      ],
      assignedAgents: [],
      primaryAgents: ['adk-data-catalog-search-agent', 'nocode-dataai-model-cataloguer'],
      businessImpactMetrics: {
        mttrReductionPercent: 80,
        opexSavingsUSD: 850000,
        churnReductionPercent: 2,
        csatUpliftPoints: 15,
        mttrReduction: '-80%',
        opexSavings: '$850,000',
        churnReduction: '-2%',
        csatUplift: '+15 pts'
      },

      samplePayload: {
        sourceSystem: 'Google Cloud Dataplex & Gemini Data Assistant',
        format: 'json',
        content: JSON.stringify({
          user_query: "Where is 5G cell tower churn telemetry stored?",
          found_table: "bigquery-public-data.telecom_analytics.cell_tower_churn_v2",
          confidence_score: 0.96,
          schema_columns_count: 38,
          sample_sql_snippet: "SELECT cell_id, churn_score FROM `telecom_analytics.cell_tower_churn_v2` WHERE _PARTITIONDATE = CURRENT_DATE()",
          status: "SCHEMA_DISCOVERED"
        }, null, 2)
      }
    },
    {
      id: 'j-data_ai-11',
      csvDataset: getJourneyCsvDataset('j-data_ai-11'),
      directorateId: 'data_ai',
      subOrganization: 'Lakehouse Streaming Pipelines & Spatial Analytics',
      title: 'Feature Store Pipeline for Predictive Network Anomaly Models Journey',
      name: 'Feature Store Pipeline for Predictive Network Anomaly Models Journey',
      code: 'CDO-J11',
      description: 'Ingests sub-second RAN performance metrics into Vertex AI Feature Store for ML model training.',
      objective: 'Provide real-time feature engineering for predictive NOC AI models.',
      etomL2: 'Data Management',
      etomL3: 'Feature Store Engineering',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (Data Mesh)',
      keyTaskAlignment: 'Enterprise Data Governance & Data Mesh',
      steps: [
        {
                stepNumber: 1,
                name: "Feature Store Pipeline for Predictive Network Anomaly Models Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j11",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Feature Store Pipeline for Predictive Network Anomaly Models Journey.",
                systemInvolved: "Google Cloud Vertex AI Feature Store / Feast",
                tmfApi: "TMF631 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Feature Store Engineering policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF641 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Data Mesh) components.",
                systemInvolved: "Google Cloud Vertex AI Feature Store / Feast",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Google Cloud Vertex AI Feature Store / Feast',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-11","process_code":"CDO-J11","process_name":"Feature Store Pipeline for Predictive Network Anomaly Models Journey","domain":"Fulfillment","etom_l2":"Data Management","etom_l3":"Feature Store Engineering","oda_component":"ODA Intelligence (Data Mesh)","target_system":"Google Cloud Vertex AI Feature Store / Feast","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":145,"records_processed":1000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-12',
      csvDataset: getJourneyCsvDataset('j-data_ai-12'),
      directorateId: 'data_ai',
      subOrganization: 'AI/ML Model Lifecycle & Feature Store Infrastructure',
      title: 'Enterprise Data Mesh Domain Governance & Lineage Journey',
      name: 'Enterprise Data Mesh Domain Governance & Lineage Journey',
      code: 'CDO-J12',
      description: 'Catalogues data products across BSS, OSS, and ERP domains with automated lineage tracing.',
      objective: 'Ensure 100% data governance and traceability across decentralized teams.',
      etomL2: 'Data Management',
      etomL3: 'Data Lineage & Governance',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Intelligence (Data Catalog)',
      keyTaskAlignment: 'Enterprise Data Governance & Data Mesh',
      steps: [
        {
                stepNumber: 1,
                name: "Enterprise Data Mesh Domain Governance & Lineage Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j12",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Enterprise Data Mesh Domain Governance & Lineage Journey.",
                systemInvolved: "Collibra Data Intelligence / Dataplex",
                tmfApi: "TMF632 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Data Lineage & Governance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF642 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Data Catalog) components.",
                systemInvolved: "Collibra Data Intelligence / Dataplex",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Collibra Data Intelligence / Dataplex',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-12","process_code":"CDO-J12","process_name":"Enterprise Data Mesh Domain Governance & Lineage Journey","domain":"Strategy & Commit","etom_l2":"Data Management","etom_l3":"Data Lineage & Governance","oda_component":"ODA Intelligence (Data Catalog)","target_system":"Collibra Data Intelligence / Dataplex","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":157,"records_processed":1250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-13',
      csvDataset: getJourneyCsvDataset('j-data_ai-13'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'Real-Time Streaming CDR Lakehouse Ingestion & Partitioning Journey',
      name: 'Real-Time Streaming CDR Lakehouse Ingestion & Partitioning Journey',
      code: 'CDO-J13',
      description: 'Streams 50,000 CDR events/sec via Apache Kafka into BigLake Iceberg tables with dynamic partitioning.',
      objective: 'Enable real-time analytics on petabyte-scale telecom usage data.',
      etomL2: 'Data Management',
      etomL3: 'Streaming CDR Lakehouse',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (Big Data)',
      keyTaskAlignment: 'Big Data Analytics & Streaming Intelligence',
      steps: [
        {
                stepNumber: 1,
                name: "Real-Time Streaming CDR Lakehouse Ingestion & Partitioning Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j13",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Real-Time Streaming CDR Lakehouse Ingestion & Partitioning Journey.",
                systemInvolved: "Google Cloud Dataflow / Apache Iceberg",
                tmfApi: "TMF633 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Streaming CDR Lakehouse policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF643 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Big Data) components.",
                systemInvolved: "Google Cloud Dataflow / Apache Iceberg",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Google Cloud Dataflow / Apache Iceberg',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-13","process_code":"CDO-J13","process_name":"Real-Time Streaming CDR Lakehouse Ingestion & Partitioning Journey","domain":"Fulfillment","etom_l2":"Data Management","etom_l3":"Streaming CDR Lakehouse","oda_component":"ODA Intelligence (Big Data)","target_system":"Google Cloud Dataflow / Apache Iceberg","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":169,"records_processed":1500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-14',
      csvDataset: getJourneyCsvDataset('j-data_ai-14'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'AI Model Drift Detection & Auto-Retraining Trigger Journey',
      name: 'AI Model Drift Detection & Auto-Retraining Trigger Journey',
      code: 'CDO-J14',
      description: 'Monitors accuracy metrics of churn prediction models and triggers retraining upon detecting drift.',
      objective: 'Maintain 95%+ predictive model precision over time.',
      etomL2: 'Data Management',
      etomL3: 'MLOps Drift Monitoring',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (MLOps)',
      keyTaskAlignment: 'AI/ML Model Lifecycle & MLOps Infrastructure',
      steps: [
        {
                stepNumber: 1,
                name: "AI Model Drift Detection & Auto-Retraining Trigger Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j14",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for AI Model Drift Detection & Auto-Retraining Trigger Journey.",
                systemInvolved: "Evidently AI / Vertex AI Pipelines",
                tmfApi: "TMF634 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies MLOps Drift Monitoring policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF644 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (MLOps) components.",
                systemInvolved: "Evidently AI / Vertex AI Pipelines",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Evidently AI / Vertex AI Pipelines',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-14","process_code":"CDO-J14","process_name":"AI Model Drift Detection & Auto-Retraining Trigger Journey","domain":"Assurance","etom_l2":"Data Management","etom_l3":"MLOps Drift Monitoring","oda_component":"ODA Intelligence (MLOps)","target_system":"Evidently AI / Vertex AI Pipelines","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":181,"records_processed":1750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-15',
      csvDataset: getJourneyCsvDataset('j-data_ai-15'),
      directorateId: 'data_ai',
      subOrganization: 'AI/ML Model Lifecycle & Feature Store Infrastructure',
      title: 'Customer Data Platform (CDP) Identity Resolution Journey',
      name: 'Customer Data Platform (CDP) Identity Resolution Journey',
      code: 'CDO-J15',
      description: 'Unifies cookie IDs, MSISDNs, and email addresses into single golden customer profiles.',
      objective: 'Eliminate duplicate customer records across marketing systems.',
      etomL2: 'Data Management',
      etomL3: 'CDP Identity Resolution',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (CDP)',
      keyTaskAlignment: 'Big Data Analytics & Streaming Intelligence',
      steps: [
        {
                stepNumber: 1,
                name: "Customer Data Platform (CDP) Identity Resolution Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j15",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Customer Data Platform (CDP) Identity Resolution Journey.",
                systemInvolved: "Segment / ActionIQ / BigQuery",
                tmfApi: "TMF635 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies CDP Identity Resolution policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF645 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (CDP) components.",
                systemInvolved: "Segment / ActionIQ / BigQuery",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Segment / ActionIQ / BigQuery',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-15","process_code":"CDO-J15","process_name":"Customer Data Platform (CDP) Identity Resolution Journey","domain":"Fulfillment","etom_l2":"Data Management","etom_l3":"CDP Identity Resolution","oda_component":"ODA Intelligence (CDP)","target_system":"Segment / ActionIQ / BigQuery","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":193,"records_processed":2000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-16',
      csvDataset: getJourneyCsvDataset('j-data_ai-16'),
      directorateId: 'data_ai',
      subOrganization: 'Lakehouse Streaming Pipelines & Spatial Analytics',
      title: 'Synthetic Data Generation for Telecom Sandboxes Journey',
      name: 'Synthetic Data Generation for Telecom Sandboxes Journey',
      code: 'CDO-J16',
      description: 'Generates privacy-compliant synthetic subscriber datasets for developer sandbox environments.',
      objective: 'Enable safe developer testing without exposing real customer PII.',
      etomL2: 'Data Management',
      etomL3: 'Synthetic Data Generation',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (Data Privacy)',
      keyTaskAlignment: 'Enterprise Data Governance & Data Mesh',
      steps: [
        {
                stepNumber: 1,
                name: "Synthetic Data Generation for Telecom Sandboxes Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j16",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Synthetic Data Generation for Telecom Sandboxes Journey.",
                systemInvolved: "Gretel.ai / Mostly AI",
                tmfApi: "TMF636 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Synthetic Data Generation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF646 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Data Privacy) components.",
                systemInvolved: "Gretel.ai / Mostly AI",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Gretel.ai / Mostly AI',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-16","process_code":"CDO-J16","process_name":"Synthetic Data Generation for Telecom Sandboxes Journey","domain":"Fulfillment","etom_l2":"Data Management","etom_l3":"Synthetic Data Generation","oda_component":"ODA Intelligence (Data Privacy)","target_system":"Gretel.ai / Mostly AI","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":205,"records_processed":2250,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-17',
      csvDataset: getJourneyCsvDataset('j-data_ai-17'),
      directorateId: 'data_ai',
      subOrganization: 'Lakehouse Streaming Pipelines & Spatial Analytics',
      title: 'Responsible AI Safety & Hallucination Audit Pipeline Journey',
      name: 'Responsible AI Safety & Hallucination Audit Pipeline Journey',
      code: 'CDO-J17',
      description: 'Evaluates customer-facing LLM bot responses against safety, grounding, and bias metrics.',
      objective: 'Ensure 100% adherence to enterprise Responsible AI principles.',
      etomL2: 'Data Management',
      etomL3: 'Responsible AI Governance',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (AI Safety)',
      keyTaskAlignment: 'AI/ML Model Lifecycle & MLOps Infrastructure',
      steps: [
        {
                stepNumber: 1,
                name: "Responsible AI Safety & Hallucination Audit Pipeline Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j17",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Responsible AI Safety & Hallucination Audit Pipeline Journey.",
                systemInvolved: "Google Cloud Vertex AI Evaluation",
                tmfApi: "TMF637 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Responsible AI Governance policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF647 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (AI Safety) components.",
                systemInvolved: "Google Cloud Vertex AI Evaluation",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Google Cloud Vertex AI Evaluation',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-17","process_code":"CDO-J17","process_name":"Responsible AI Safety & Hallucination Audit Pipeline Journey","domain":"Assurance","etom_l2":"Data Management","etom_l3":"Responsible AI Governance","oda_component":"ODA Intelligence (AI Safety)","target_system":"Google Cloud Vertex AI Evaluation","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":217,"records_processed":2500,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-18',
      csvDataset: getJourneyCsvDataset('j-data_ai-18'),
      directorateId: 'data_ai',
      subOrganization: 'GenAI Agent Platform, Speech NLP & LLM Evaluation',
      title: 'Vector Indexing & RAG Pipeline for Customer Care Knowledgebase Journey',
      name: 'Vector Indexing & RAG Pipeline for Customer Care Knowledgebase Journey',
      code: 'CDO-J18',
      description: 'Embeds 50,000 technical manuals into Vertex AI Vector Search for agentic retrieval.',
      objective: 'Enable sub-second knowledge retrieval for customer support agents.',
      etomL2: 'Data Management',
      etomL3: 'Vector Search & RAG Indexing',
      etomDomain: 'Fulfillment',
      odaComponent: 'ODA Intelligence (RAG Engine)',
      keyTaskAlignment: 'Big Data Analytics & Streaming Intelligence',
      steps: [
        {
                stepNumber: 1,
                name: "Vector Indexing & RAG Pipeline for Customer Care Knowledgebase Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j18",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Vector Indexing & RAG Pipeline for Customer Care Knowledgebase Journey.",
                systemInvolved: "Vertex AI Vector Search / LangChain",
                tmfApi: "TMF638 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Vector Search & RAG Indexing policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF648 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (RAG Engine) components.",
                systemInvolved: "Vertex AI Vector Search / LangChain",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Vertex AI Vector Search / LangChain',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-18","process_code":"CDO-J18","process_name":"Vector Indexing & RAG Pipeline for Customer Care Knowledgebase Journey","domain":"Fulfillment","etom_l2":"Data Management","etom_l3":"Vector Search & RAG Indexing","oda_component":"ODA Intelligence (RAG Engine)","target_system":"Vertex AI Vector Search / LangChain","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":229,"records_processed":2750,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-19',
      csvDataset: getJourneyCsvDataset('j-data_ai-19'),
      directorateId: 'data_ai',
      subOrganization: 'GenAI Agent Platform, Speech NLP & LLM Evaluation',
      title: 'Data Privacy Anonymization & PII Masking Pipeline Journey',
      name: 'Data Privacy Anonymization & PII Masking Pipeline Journey',
      code: 'CDO-J19',
      description: 'Applies differential privacy and k-anonymity masking to analytics data before export.',
      objective: 'Comply with stringent telecom data protection laws during external sharing.',
      etomL2: 'Data Management',
      etomL3: 'PII Anonymization Pipeline',
      etomDomain: 'Assurance',
      odaComponent: 'ODA Intelligence (Data Privacy)',
      keyTaskAlignment: 'Enterprise Data Governance & Data Mesh',
      steps: [
        {
                stepNumber: 1,
                name: "Data Privacy Anonymization & PII Masking Pipeline Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j19",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Data Privacy Anonymization & PII Masking Pipeline Journey.",
                systemInvolved: "Google Cloud Sensitive Data Protection (DLP)",
                tmfApi: "TMF639 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies PII Anonymization Pipeline policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF649 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (Data Privacy) components.",
                systemInvolved: "Google Cloud Sensitive Data Protection (DLP)",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Google Cloud Sensitive Data Protection (DLP)',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-19","process_code":"CDO-J19","process_name":"Data Privacy Anonymization & PII Masking Pipeline Journey","domain":"Assurance","etom_l2":"Data Management","etom_l3":"PII Anonymization Pipeline","oda_component":"ODA Intelligence (Data Privacy)","target_system":"Google Cloud Sensitive Data Protection (DLP)","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":241,"records_processed":3000,"error_rate_pct":0}}, null, 2)
      }
    },
    {
      id: 'j-data_ai-20',
      csvDataset: getJourneyCsvDataset('j-data_ai-20'),
      directorateId: 'data_ai',
      subOrganization: 'Enterprise Data Governance, Mesh & Lineage',
      title: 'Network Performance KPI Aggregation & Executive Dashboarding Journey',
      name: 'Network Performance KPI Aggregation & Executive Dashboarding Journey',
      code: 'CDO-J20',
      description: 'Aggregates national throughput, dropped call rates, and ARPU into executive dashboards.',
      objective: 'Provide real-time business performance visibility for C-suite leadership.',
      etomL2: 'Data Management',
      etomL3: 'Executive KPI Aggregation',
      etomDomain: 'Strategy & Commit',
      odaComponent: 'ODA Intelligence (BI)',
      keyTaskAlignment: 'Big Data Analytics & Streaming Intelligence',
      steps: [
        {
                stepNumber: 1,
                name: "Network Performance KPI Aggregation & Executive Dashboarding Event Ingestion",
                trigger: "Kafka Event Topic: data_ai.events.j20",
                actor: "OSS",
                description: "Ingests operational telemetry and triggers process orchestration for Network Performance KPI Aggregation & Executive Dashboarding Journey.",
                systemInvolved: "Looker / BigQuery / Tableau",
                tmfApi: "TMF640 Event Management",
                action: "Ingest payload and validate event parameters.",
                agentInvolved: "adk-cdo-feature-store-mgr"
        },
        {
                stepNumber: 2,
                name: "Contextual Analytics & Policy Resolution",
                trigger: "Event validated & parsed",
                actor: "BSS",
                description: "Queries BigQuery customer data lakehouse and applies Executive KPI Aggregation policy rules.",
                systemInvolved: "BigQuery Data Lakehouse / Telco Core API",
                tmfApi: "TMF650 Resource Inventory",
                action: "Evaluate policy conditions and determine execution plan.",
                agentInvolved: "nocode-cdo-data-governor"
        },
        {
                stepNumber: 3,
                name: "Autonomous Orchestration Execution",
                trigger: "Policy conditions satisfied",
                actor: "Human-in-the-Loop",
                description: "Executes core automation workflow across ODA Intelligence (BI) components.",
                systemInvolved: "Looker / BigQuery / Tableau",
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
      primaryAgents: ["adk-cdo-feature-store-mgr","nocode-cdo-data-governor"],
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
        sourceSystem: 'Looker / BigQuery / Tableau',
        format: 'json',
        content: JSON.stringify({"journey_id":"j-data_ai-20","process_code":"CDO-J20","process_name":"Network Performance KPI Aggregation & Executive Dashboarding Journey","domain":"Strategy & Commit","etom_l2":"Data Management","etom_l3":"Executive KPI Aggregation","oda_component":"ODA Intelligence (BI)","target_system":"Looker / BigQuery / Tableau","status":"SUCCESSFULLY_ORCHESTRATED","telemetry_metrics":{"execution_time_ms":253,"records_processed":3250,"error_rate_pct":0}}, null, 2)
      }
    }
  ],
  agents: [
    {
      id: 'adk-cdo-feature-store-mgr',
      name: 'Vertex AI Feature Store Manager',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Automation & Orchestration',
      role: 'MLOps Feature Engineer',
      description: 'Google ADK agent managing real-time feature store ingestion.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Vertex AI Feature Store Manager for DATA_AI. Orchestrate complex workflows accurately using Google ADK tools.`,
      tools: ["execute_data_ai_adk_cdo_feature_store_mgr_action"],
      pythonCode: `from google.adk import Agent

def execute_data_ai_adk_cdo_feature_store_mgr_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "data_ai"}

agent = Agent(name="Vertex_AI_Feature_Store_Manager", model="gemini-2.5-pro", tools=[execute_data_ai_adk_cdo_feature_store_mgr_action])`,
      adkCodeTemplate: {
        filename: 'adk_cdo_feature_store_mgr.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent

def execute_data_ai_adk_cdo_feature_store_mgr_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "target_id": target_id, "directorate": "data_ai"}

agent = Agent(name="Vertex_AI_Feature_Store_Manager", model="gemini-2.5-pro", tools=[execute_data_ai_adk_cdo_feature_store_mgr_action])`
      },
      capabilities: ["Process Orchestration","Multi-System Synchronization","Real-Time Telemetry Audit"],
      dataSources: ["BigQuery Telco Data Lakehouse","DATA_AI Core API"]
    },
    {
      id: 'nocode-cdo-data-governor',
      name: 'Enterprise Data Mesh Governor',
      directorateId: 'data_ai',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Prompt Engineering & Policy',
      role: 'Data Governance Specialist',
      description: 'Gemini Enterprise prompt spec agent cataloging data assets.',
      promptTemplate: `You are the Enterprise Data Mesh Governor. Evaluate policy parameters, process incoming tickets, and generate structured recommendations.`,
      geminiPromptSpec: {
        systemInstruction: `You are the Enterprise Data Mesh Governor. Enforce DATA_AI operational policy rules cleanly.`,
        capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
        dataSourceBindings: ["Salesforce CRM","BigQuery CDP"]
      },
      mcpTools: ["bigquery.mcp.execute_query","salesforce.mcp.query_records"],
      capabilities: ["Policy Evaluation","Automated Recommendations","Compliance Auditing"],
      dataSources: ["Salesforce CRM","BigQuery CDP"],
      etomMapping: 'eTOM L2: Process Governance / L3: Enterprise Data Mesh Governor',
      odaMapping: 'ODA Component: ODA Intelligence (Enterprise Data Mesh Governor)'
    },

    {
      id: 'adk-data-lakehouse-orchestrator',
      name: 'BigQuery Data Lakehouse Pipeline Orchestrator',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Critical',
      category: 'Data Engineering',
      role: 'Data Engineering Lead',
      description: 'Google ADK Python agent orchestrating 1.2 PB daily streaming data ingestion into BigQuery with dbt Cloud lineage mapping.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `You are the Lead Google ADK Data Lakehouse Orchestrator. Manage Dataflow streaming pipelines and dbt lineage transformations.`,
      tools: ['trigger_dataflow_pipeline', 'run_dbt_transformations', 'quarantine_corrupt_batch'],
      pythonCode: `from google.adk import Agent, Tool, Runner

def run_dbt_transformations(job_id: str) -> dict:
    return {"job": job_id, "models_built": 450, "status": "DBT_SUCCESS"}

lakehouse_agent = Agent(
    name="Data_Lakehouse_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Orchestrate real-time streaming data ingestion into BigQuery.",
    tools=[run_dbt_transformations]
)

runner = Runner(agent=lakehouse_agent)`,
      adkCodeTemplate: {
        filename: 'data_lakehouse_orchestrator.py',
        language: 'python',
        framework: 'google-adk',
        code: `from google.adk import Agent\n\ndef run_dbt_transformations(job_id: str) -> dict:\n    return {"job": job_id, "status": "SUCCESS"}\n\nagent = Agent(name="Data_Lakehouse_Orchestrator", model="gemini-2.5-pro", tools=[run_dbt_transformations])`
      },
      capabilities: ['Dataflow Streaming Ingestion', 'dbt Cloud Lineage Build', 'Monte Carlo Data Quality Check'],
      dataSources: ['Google Cloud Dataflow', 'BigQuery', 'dbt Cloud']
    },
    {
      id: 'adk-data-llm-evaluator',
      name: 'LLM Quality & Hallucination Auditor',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'High',
      category: 'AI Governance',
      role: 'LLM Evaluator Agent',
      description: 'Google ADK agent auditing 10,000 customer service LLM outputs against ground-truth catalog specs to detect hallucinations.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Audit LLM agent responses against TMF620 catalog specs and compute hallucination scores.`,
      tools: ['audit_llm_responses', 'calculate_groundedness_score', 'update_prompt_guardrails'],
      pythonCode: `from google.adk import Agent

def audit_llm_responses(eval_batch_id: str) -> dict:
    return {"batch": eval_batch_id, "hallucination_rate_pct": 0.01, "status": "PASSED"}

agent = Agent(name="LLM_Evaluator", model="gemini-2.5-pro", tools=[audit_llm_responses])`,
      capabilities: ['Vertex AI Auto-Evaluation', 'RAG Groundedness Audit', 'System Prompt Guardrail Tuning'],
      dataSources: ['Vertex AI Evaluation Engine', 'BigQuery', 'TMF620 Catalog']
    },
    {
      id: 'adk-data-feature-store-agent',
      name: 'Vertex AI Feature Store Manager',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Feature Engineering',
      role: 'Feature Store Specialist',
      description: 'Google ADK agent serving sub-10ms real-time churn feature vectors from Cloud Bigtable online feature store.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Compute streaming features and write online vectors to Vertex AI Feature Store.`,
      tools: ['compute_streaming_features', 'write_online_feature_vector', 'serve_feature_query'],
      pythonCode: `from google.adk import Agent

def write_online_feature_vector(entity_id: str, features: dict) -> dict:
    return {"entity": entity_id, "latency_ms": 3.8, "status": "WRITTEN_TO_BIGTABLE"}

agent = Agent(name="Feature_Store_Manager", model="gemini-2.5-pro", tools=[write_online_feature_vector])`,
      capabilities: ['Streaming Feature Calculation', 'Bigtable Online Sync', 'Low-Latency Feature Serving'],
      dataSources: ['Vertex AI Feature Store', 'Cloud Bigtable', 'Dataflow']
    },
        {
      id: 'adk-data-vector-indexer',
      name: 'Vertex AI Vector Search Index Manager',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Low',
      category: 'Vector Search',
      role: 'Vector Indexer Bot',
      description: 'Generates text embeddings using `text-embedding-004` and updates ScaNN vector index for RAG support bots.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Chunk technical documentation, generate vector embeddings, and update ScaNN vector index.`,
      tools: ["execute_vertex_ai_vector_search_action","query_vertex_ai_vector_search","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_vertex_ai_vector_search_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Vertex AI Vector Search", "target_id": target_id}

agent = Agent(name="Vertex_AI_Vector_Search_Index_Manager", model="gemini-2.5-pro", tools=[execute_vertex_ai_vector_search_action])`,
      capabilities: ["Text Chunking & Embedding","ScaNN Vector Index Rebuild","RAG Knowledge Sync"],
      dataSources: ["Vertex AI Vector Search","Confluence Enterprise"]
    },
    {
      id: 'adk-data-telemetry-streamer',
      name: 'Apache Beam Telemetry Pipeline Agent',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'High',
      category: 'Stream Analytics',
      role: 'Stream Analytics Specialist',
      description: 'Google ADK agent executing 1-minute sliding window aggregations on gNMI network telemetry streams in Apache Beam.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Execute sliding window aggregations on gNMI telemetry streams and write to InfluxDB.`,
      tools: ['process_gnmi_protobuf', 'run_beam_window_aggregation', 'write_influxdb_metrics'],
      pythonCode: `from google.adk import Agent

def run_beam_window_aggregation(window_sec: int) -> dict:
    return {"window_sec": window_sec, "events_sec": 1042000, "status": "STREAMING_HEALTHY"}

agent = Agent(name="Telemetry_Streamer", model="gemini-2.5-pro", tools=[run_beam_window_aggregation])`,
      capabilities: ['gNMI Protobuf Parsing', 'Apache Beam Sliding Windows', 'InfluxDB Time-Series Write'],
      dataSources: ['Google Cloud Dataflow', 'InfluxDB', 'Pub/Sub']
    },
    {
      id: 'adk-data-mesh-governor',
      name: 'Dataplex Data Mesh Security Governor',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Data Mesh Security',
      role: 'Data Mesh Governor',
      description: 'Google ADK agent applying BigQuery Policy Tags to dynamically mask PII columns for domain-specific data consumers.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Apply BigQuery Policy Tags to enforce dynamic column-level PII data masking across Data Mesh domains.`,
      tools: ['evaluate_dataplex_policy', 'apply_bq_policy_tags', 'grant_masked_dataset_access'],
      pythonCode: `from google.adk import Agent

def apply_bq_policy_tags(dataset_id: str, columns: list) -> dict:
    return {"dataset": dataset_id, "masked_columns": columns, "status": "POLICY_TAGS_APPLIED"}

agent = Agent(name="Data_Mesh_Governor", model="gemini-2.5-pro", tools=[apply_bq_policy_tags])`,
      capabilities: ['Dataplex Data Mesh Policy Evaluation', 'BigQuery Policy Tag Masking', 'Granular IAM Provisioning'],
      dataSources: ['Google Cloud Dataplex', 'BigQuery Policy Tags']
    },
        {
      id: 'adk-data-synthetic-generator',
      name: 'Generative AI Synthetic Data Engine',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Low',
      category: 'Synthetic Data',
      role: 'Synthetic Data Bot',
      description: 'Generates 10 million realistic synthetic subscriber accounts matching production statistical distributions for staging QA testing.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Extract statistical distributions from real tables and generate synthetic test datasets for staging.`,
      tools: ["execute_vertex_ai_synthetic_engine_action","query_vertex_ai_synthetic_engine","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_vertex_ai_synthetic_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Vertex AI Synthetic Engine", "target_id": target_id}

agent = Agent(name="Generative_AI_Synthetic_Data_Engine", model="gemini-2.5-pro", tools=[execute_vertex_ai_synthetic_engine_action])`,
      capabilities: ["Statistical Distribution Extraction","GAN/Diffusion Data Generation","Staging Database Hydration"],
      dataSources: ["Vertex AI Synthetic Engine","Gretel.ai"]
    },
    {
      id: 'adk-data-mlops-retrainer',
      name: 'Vertex AI MLOps Drift Retrainer',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'High',
      category: 'MLOps',
      role: 'MLOps Lead Agent',
      description: 'Google ADK agent detecting concept drift in radio traffic forecasting models and executing automated Kubeflow retraining pipelines.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Detect ML model accuracy drift and execute automated Kubeflow retraining pipelines.`,
      tools: ['detect_model_drift', 'execute_kubeflow_retrain', 'promote_champion_model'],
      pythonCode: `from google.adk import Agent

def execute_kubeflow_retrain(model_id: str) -> dict:
    return {"model": model_id, "retrained_accuracy_pct": 97.2, "status": "PROMOTED_LIVE"}

agent = Agent(name="MLOps_Retrainer", model="gemini-2.5-pro", tools=[execute_kubeflow_retrain])`,
      capabilities: ['Model Drift Detection', 'Kubeflow Pipeline Retraining', 'Champion-Challenger Model Promotion'],
      dataSources: ['Vertex AI Model Monitoring', 'Kubeflow Pipelines']
    },
        {
      id: 'adk-data-sql-optimizer',
      name: 'BigQuery FinOps SQL Optimizer',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Low',
      category: 'SQL FinOps',
      role: 'SQL Optimizer Bot',
      description: 'Identifies unpartitioned BigQuery queries in INFORMATION_SCHEMA and rewrites them with date partitioning and clustering keys.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Analyze INFORMATION_SCHEMA query logs and optimize dbt model SQL queries to reduce slot usage.`,
      tools: ["execute_bigquery_information_schema_action","query_bigquery_information_schema","verify_execution_status"],
      pythonCode: `from google.adk import Agent

def execute_bigquery_information_schema_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "BigQuery INFORMATION_SCHEMA", "target_id": target_id}

agent = Agent(name="BigQuery_FinOps_SQL_Optimizer", model="gemini-2.5-pro", tools=[execute_bigquery_information_schema_action])`,
      capabilities: ["INFORMATION_SCHEMA Log Audit","SQL Partition Rewrite","dbt Model Commit"],
      dataSources: ["BigQuery INFORMATION_SCHEMA","dbt Cloud"]
    },
    {
      id: 'adk-data-catalog-search-agent',
      name: 'Dataplex Semantic Data Catalog Search Agent',
      directorateId: 'data_ai',
      type: 'high-code',
      complexity: 'Medium',
      category: 'Data Discovery',
      role: 'Catalog Search Agent',
      description: 'Google ADK agent providing natural language semantic search across 10,000 Dataplex data assets and generating ready-to-run SQL snippets.',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: `Provide semantic natural language search across Dataplex data assets and return pre-partitioned BigQuery SQL snippets.`,
      tools: ['search_dataplex_catalog_semantic', 'retrieve_table_lineage', 'generate_sql_snippet'],
      pythonCode: `from google.adk import Agent

def search_dataplex_catalog_semantic(query: str) -> dict:
    return {"query": query, "found_table": "telecom_analytics.cell_tower_churn_v2", "status": "DISCOVERED"}

agent = Agent(name="Catalog_Search_Agent", model="gemini-2.5-pro", tools=[search_dataplex_catalog_semantic])`,
      capabilities: ['Semantic Natural Language Search', 'Data Lineage Graph Retrieval', 'BigQuery SQL Snippet Generation'],
      dataSources: ['Google Cloud Dataplex', 'Vertex AI Vector Search']
    }
,
    {
      id: 'nocode-dataai-pipeline-monitor',
      name: 'Data Pipeline SLA Monitoring Assistant',
      directorateId: 'data_ai',
      type: 'no-code',
      complexity: 'Medium',
      category: 'Data Engineering',
      role: 'Data Pipeline Auditor',
      description: "Gemini Enterprise prompt spec agent checking BigQuery ETL freshness logs and notifying data engineers in Teams.",
      promptTemplate: "You are the Data Pipeline SLA Monitoring Assistant. Monitor BigQuery table update timestamps, flag stale datasets exceeding 6-hour refresh SLAs, and alert data engineers via Microsoft Teams.",
      geminiPromptSpec: {
        systemInstruction: "Query INFORMATION_SCHEMA tables in BigQuery to verify partition freshness and dispatch lag alerts to Microsoft Teams channels.",
        capabilities: ["BigQuery Metadata Inspection","SLA Freshness Verification","Teams Lag Alerting"],
        dataSourceBindings: ["Google BigQuery","Microsoft Teams"]
      },
      mcpTools: ["bigquery.mcp.execute_query","bigquery.mcp.get_table_schema","teams.mcp.send_channel_message"],
      capabilities: ["BigQuery Metadata Inspection","SLA Freshness Verification","Teams Lag Alerting"],
      dataSources: ["Google BigQuery","Microsoft Teams"],
      etomMapping: "eTOM L2: Data Management / L3: Data Pipeline Quality Auditing",
      odaMapping: "ODA Component: Decoupled Analytics Engine"
    },
    {
      id: 'nocode-dataai-governance-checker',
      name: 'Data Privacy & Regulatory Policy Checker',
      directorateId: 'data_ai',
      type: 'no-code',
      complexity: 'High',
      category: 'Data Governance',
      role: 'Privacy Policy Auditor',
      description: "No-Code agent scanning OneDrive governance documentation and answering compliance queries in Teams.",
      promptTemplate: "You are the Data Privacy & Regulatory Policy Checker. Read GDPR, CCPA, and internal telco data retention guidelines in OneDrive to provide immediate policy guidance to data scientists in Teams.",
      geminiPromptSpec: {
        systemInstruction: "Search data privacy and retention rules in Microsoft OneDrive and provide policy compliance feedback in Microsoft Teams.",
        capabilities: ["Privacy Policy Document Search","Compliance Rule Analysis","Teams Advisory Response"],
        dataSourceBindings: ["Microsoft OneDrive","Microsoft Teams"]
      },
      mcpTools: ["drive.mcp.search_files","drive.mcp.read_document","teams.mcp.post_adaptive_card"],
      capabilities: ["Privacy Policy Document Search","Compliance Rule Analysis","Teams Advisory Response"],
      dataSources: ["Microsoft OneDrive","Microsoft Teams"],
      etomMapping: "eTOM L2: Enterprise Security Governance / L3: Data Protection Compliance",
      odaMapping: "ODA Component: Data Governance Domain"
    },
    {
      id: 'nocode-dataai-model-cataloguer',
      name: 'Enterprise AI Model Inventory Reporter',
      directorateId: 'data_ai',
      type: 'no-code',
      complexity: 'Low',
      category: 'AI Governance',
      role: 'AI Model Registrar',
      description: "No-Code agent querying BigQuery model registry tables and updating model governance docs in OneDrive.",
      promptTemplate: "You are the Enterprise AI Model Inventory Reporter. Extract trained model evaluation metrics from BigQuery ML tables, compiling quarterly AI asset governance reports in Microsoft OneDrive.",
      geminiPromptSpec: {
        systemInstruction: "Retrieve model performance and drift statistics from BigQuery and format quarterly governance reports stored in Microsoft OneDrive.",
        capabilities: ["BigQuery Model Metrics Extraction","Drift Report Synthesis","OneDrive Document Archiving"],
        dataSourceBindings: ["Google BigQuery","Microsoft OneDrive"]
      },
      mcpTools: ["bigquery.mcp.execute_query","drive.mcp.search_files","drive.mcp.read_document"],
      capabilities: ["BigQuery Model Metrics Extraction","Drift Report Synthesis","OneDrive Document Archiving"],
      dataSources: ["Google BigQuery","Microsoft OneDrive"],
      etomMapping: "eTOM L2: Technology Management / L3: AI Model Asset Cataloging",
      odaMapping: "ODA Component: AI/ML Lifecycle"
    }
  ]
};
