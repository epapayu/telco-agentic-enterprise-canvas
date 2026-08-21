# Telco Agentic Enterprise - Complete Agent Architecture Diagrams Catalog

This catalog provides the end-to-end architecture diagrams for all **250 AI Agents** (74 No-Code Gemini Enterprise Agents and 176 High-Code Google ADK Agents) across all **15 Telco Directorates** and **60 Specialized Enterprise Divisions**.

### Invocation & Trigger Execution Mode Taxonomies:
- ⚡ **Background Event-Driven**: Real-time event streams (Kafka topics, SNMP traps, REST/TMF APIs, network state changes).
- ⏱️ **Scheduled Batch / Cron**: Recurring time-based schedules (hourly capacity projections, daily energy sleep schedules, end-of-month reconciliations).
- 👤 **Human-Triggered Copilot**: On-demand workspace/chat user prompts from engineers, CSRs, enterprise clients, or planners.
- 🛡️ **Hybrid (Event + HITL)**: Event-triggered execution with mandatory Human-in-the-Loop review gates for critical operational thresholds.

---

## Table of Contents

1. [Customer Experience & Omni-Channel Operations (CX)](#cx)
2. [CTO Strategy, Network Architecture & Operations (NET)](#network)
3. [BSS/OSS Integration & Orchestration (BSS/OSS)](#bss_oss)
4. [Enterprise B2B & Vertical Solutions (B2B)](#b2b)
5. [Cybersecurity & Threat Intelligence (SEC)](#security)
6. [Cloud & IT Infrastructure (CLOUD)](#cloud_it)
7. [Product Management & Commercial Innovation (PROD)](#product)
8. [Finance, Revenue Assurance & Procurement (FIN)](#finance)
9. [Regulatory, Legal & Compliance (REG)](#regulatory)
10. [Sales & Digital Marketing (MKT)](#sales_marketing)
11. [Data, AI & Analytics Platforms (DATA)](#data_ai)
12. [Field Operations & Dispatch Management (FIELD)](#field_ops)
13. [Wholesale, Roaming & Interconnect (WS)](#wholesale)
14. [HR & Workforce Transformation (HR)](#hr_workforce)
15. [Strategic Sourcing, Procurement & Partner Ecosystem (PARTNER)](#partner_ecosystem)

---

<a id="cx"></a>
# Customer Experience & Omni-Channel Operations (CX)

**Total Agents**: 16 &bull; **Divisions**: 4

### Smart IVR Routing Optimizer (`adk-cx-routing-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `IVR Optimization Specialist`
- **Division / Sub-Org**: `Omni-Channel Customer Care & Contact Center`
- **Description**: Google ADK agent that analyzes caller profiles and routes calls to optimal care queues.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cx_adk_cx_routing_optimizer_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **CX Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: cx.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Smart IVR Routing Optimizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cx_adk_cx_routing_optimizer_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["CX Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Autonomous Bill Inquiry Explainer (`nocode-cx-billing-explainer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Bill Inquiry Specialist`
- **Division / Sub-Org**: `Digital Self-Service, Mobile App & Device Lifecycle`
- **Description**: Gemini Enterprise prompt spec agent breaking down monthly billing variances for subscribers.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: cx.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Autonomous Bill Inquiry Explainer<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Proactive Outage Communicator (`adk-cx-outage-notifier`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Outage Notification Bot`
- **Division / Sub-Org**: `Billing Dispute Mediation & Roaming Advisory`
- **Description**: Declarative Gemini agent that synthesizes NOC fiber cut alerts into subscriber SMS & push messages with goodwill offers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_ericsson_enm_alarm_feed_action()` — *Google ADK Tool / TMF688 Event Management* (Ericsson ENM Alarm Feed): Executes domain operations against Ericsson ENM Alarm Feed with input validation and audit telemetry.
- `query_ericsson_enm_alarm_feed()` — *Google ADK Tool / TMF638 Service Inventory* (Amdocs Customer Database): Executes domain operations against Amdocs Customer Database with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication Management* (Ericsson ENM Alarm Feed): Executes domain operations against Ericsson ENM Alarm Feed with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ericsson ENM Alarm Feed** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Customer Database** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Ericsson ENM SNMP Trap: Loss of Signal on OLT-04-NORTH"]:::trigger
        TR_1["Kafka Event Topic: network.outages.gpon"]:::trigger
        TR_2["Impact list generated (1,420 MSISDNs)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Proactive Outage Communicator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_ericsson_enm_alarm_feed_action()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["query_ericsson_enm_alarm_feed()<br/><i>Google ADK Tool / TMF638 Service Inventory</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ericsson ENM Alarm Feed<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs Customer Database<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Goodwill Compensation Orchestrator (`adk-cx-compensation-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Compensation Automation Specialist`
- **Division / Sub-Org**: `Customer Experience Analytics & Retention Advocacy`
- **Description**: Google ADK Python agent that validates outage durations against SLA thresholds and posts bill credits directly to SAP S/4HANA.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_sla_credit()` — *Google ADK Tool / TMF680 Recommendation API* (SAP S/4HANA Finance): Executes domain operations against SAP S/4HANA Finance with input validation and audit telemetry.
- `post_sap_credit_memo()` — *Google ADK Tool / TMF620 Product Catalog* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.
- `update_amdocs_account_balance()` — *Google ADK Tool / TMF677 Customer Impact* (NOC Alarm History): Executes domain operations against NOC Alarm History with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP S/4HANA Finance** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **NOC Alarm History** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Daily Customer Health Score recalculation in CDP"]:::trigger
        TR_1["High Churn Risk alert raised"]:::trigger
        TR_2["Subscriber accepts digital offer prompt"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Goodwill Compensation Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_sla_credit()<br/><i>Google ADK Tool / TMF680 Recommendation API</i>"]:::tool
        TL_1["post_sap_credit_memo()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_2["update_amdocs_account_balance()<br/><i>Google ADK Tool / TMF677 Customer Impact</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP S/4HANA Finance<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_2["NOC Alarm History<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### VIP Churn Retention Specialist (`nocode-cx-churn-retention`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Retention Offer Engine`
- **Division / Sub-Org**: `Omni-Channel Customer Care & Contact Center`
- **Description**: Gemini Enterprise prompt spec agent generating personalized retention proposals for high-value subscribers.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["User submits IMEI in Mobile App"]:::trigger
        TR_1["EID verification complete"]:::trigger
        TR_2["Profile ready on SM-DP+"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["VIP Churn Retention Specialist<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### eSIM SM-DP+ Automation Orchestrator (`adk-cx-esim-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `eSIM Provisioner`
- **Division / Sub-Org**: `Digital Self-Service, Mobile App & Device Lifecycle`
- **Description**: Google ADK Python agent interacting with Thales SM-DP+ servers to release profile packages and trigger over-the-air installs.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `validate_eid_format()` — *Google ADK Tool / TMF622 Product Ordering* (Thales SM-DP+ Server): Executes domain operations against Thales SM-DP+ Server with input validation and audit telemetry.
- `request_smdp_profile()` — *Google ADK Tool / TMF641 Service Ordering* (GSMA TAC Database): Executes domain operations against GSMA TAC Database with input validation and audit telemetry.
- `push_ota_notification()` — *Google ADK Tool / TMF639 Resource Inventory* (Thales SM-DP+ Server): Executes domain operations against Thales SM-DP+ Server with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Thales SM-DP+ Server** [Database / Lakehouse] — Access Mode: `Read`
- **GSMA TAC Database** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["User submits IMEI in Mobile App"]:::trigger
        TR_1["EID verification complete"]:::trigger
        TR_2["Profile ready on SM-DP+"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["eSIM SM-DP+ Automation Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["validate_eid_format()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["request_smdp_profile()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["push_ota_notification()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Thales SM-DP+ Server<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["GSMA TAC Database<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Conversational Bill Explainer (`adk-cx-bill-explainer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Bill Explainer Bot`
- **Division / Sub-Org**: `Billing Dispute Mediation & Roaming Advisory`
- **Description**: Generates line-item invoice comparisons and explains fee variances in simple conversational English.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_amdocs_billing_system_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing System): Executes domain operations against Amdocs Billing System with input validation and audit telemetry.
- `query_amdocs_billing_system()` — *Google ADK Tool / TMF674 Geographic Location Management* (Amdocs Billing System): Executes domain operations against Amdocs Billing System with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (Amdocs Billing System): Executes domain operations against Amdocs Billing System with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Billing System** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["User messages 'Why is my bill $40 higher this month?'"]:::trigger
        TR_1["Invoices fetched"]:::trigger
        TR_2["Variance computed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Conversational Bill Explainer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_amdocs_billing_system_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_amdocs_billing_system()<br/><i>Google ADK Tool / TMF674 Geographic Location Management</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Billing System<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 <--> DS_0
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Call Center Speech QA & Sentiment Auditor (`adk-cx-qa-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `QA Analyst Agent`
- **Division / Sub-Org**: `Customer Experience Analytics & Retention Advocacy`
- **Description**: Google ADK agent auditing 100% of contact center call transcripts for regulatory compliance and representative sentiment.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_call_audio()` — *Google ADK Tool / TMF681 Communication* (Genesys Call Stream): Executes domain operations against Genesys Call Stream with input validation and audit telemetry.
- `score_script_compliance()` — *Google ADK Tool / TMF680 Recommendation* (Google Cloud Speech API): Executes domain operations against Google Cloud Speech API with input validation and audit telemetry.
- `generate_coaching_card()` — *Google ADK Tool / TMF677 Customer Impact* (Genesys Call Stream): Executes domain operations against Genesys Call Stream with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Genesys Call Stream** [Event Stream] — Access Mode: `Stream Ingest`
- **Google Cloud Speech API** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Call termination webhook from Genesys"]:::trigger
        TR_1["Transcript ready"]:::trigger
        TR_2["QA Score < 70% or Negative Sentiment detected"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Call Center Speech QA & Sentiment Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_call_audio()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_1["score_script_compliance()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_coaching_card()<br/><i>Google ADK Tool / TMF677 Customer Impact</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Genesys Call Stream<br/><i>Event Stream (Stream Ingest)</i>"]:::data
        DS_1["Google Cloud Speech API<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Global Roaming Travel Assistant (`adk-cx-roaming-assistant`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Roaming Assistant`
- **Division / Sub-Org**: `Omni-Channel Customer Care & Contact Center`
- **Description**: Sends localized welcome messages upon international attach and presents optimal pass options.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_hlr_hss_attach_stream_action()` — *Google ADK Tool / TMF635 Usage Management* (HLR/HSS Attach Stream): Executes domain operations against HLR/HSS Attach Stream with input validation and audit telemetry.
- `query_hlr_hss_attach_stream()` — *Google ADK Tool / TMF681 Communication* (Tariff Catalog): Executes domain operations against Tariff Catalog with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (HLR/HSS Attach Stream): Executes domain operations against HLR/HSS Attach Stream with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **HLR/HSS Attach Stream** [Event Stream] — Access Mode: `Stream Ingest`
- **Tariff Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["MAP/S6a Update Location request from Vodafone UK switch"]:::trigger
        TR_1["Roaming event received"]:::trigger
        TR_2["Subscriber consumes > 1MB roaming data"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Global Roaming Travel Assistant<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_hlr_hss_attach_stream_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_hlr_hss_attach_stream()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["HLR/HSS Attach Stream<br/><i>Event Stream (Stream Ingest)</i>"]:::data
        DS_1["Tariff Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Home Broadband & Wi-Fi Diagnostic Agent (`adk-cx-broadband-diagnostician`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Wi-Fi Diagnostician`
- **Division / Sub-Org**: `Digital Self-Service, Mobile App & Device Lifecycle`
- **Description**: Executes TR-069 ACS commands to optimize Wi-Fi channels and troubleshoot GPON modem performance.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_acs_telemetry()` — *Google ADK Tool / TMF628 Performance Management* (Incognito ACS): Executes domain operations against Incognito ACS with input validation and audit telemetry.
- `reconfigure_wifi_channel()` — *Google ADK Tool / TMF641 Service Ordering* (TR-069 Data Stream): Executes domain operations against TR-069 Data Stream with input validation and audit telemetry.
- `run_speedtest_probe()` — *Google ADK Tool / TMF680 Recommendation* (Incognito ACS): Executes domain operations against Incognito ACS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Incognito ACS** [Database / Lakehouse] — Access Mode: `Read`
- **TR-069 Data Stream** [Event Stream] — Access Mode: `Stream Ingest`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Subscriber taps 'Fix My Wi-Fi' in mobile app"]:::trigger
        TR_1["Diagnostic payload returns high 2.4GHz interference"]:::trigger
        TR_2["Wi-Fi optimization complete"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Home Broadband & Wi-Fi Diagnostic Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_acs_telemetry()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["reconfigure_wifi_channel()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["run_speedtest_probe()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Incognito ACS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["TR-069 Data Stream<br/><i>Event Stream (Stream Ingest)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Family Plan Upsell Advisor (`adk-cx-upsell-advisor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Upsell Advisor`
- **Division / Sub-Org**: `Billing Dispute Mediation & Roaming Advisory`
- **Description**: Calculates bundled savings for household accounts with multiple standalone lines.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cdp_household_graph_action()` — *Google ADK Tool / TMF674 Geographic Location Management* (CDP Household Graph): Executes domain operations against CDP Household Graph with input validation and audit telemetry.
- `query_cdp_household_graph()` — *Google ADK Tool / TMF620 Product Catalog* (Product Catalog): Executes domain operations against Product Catalog with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF622 Product Ordering* (CDP Household Graph): Executes domain operations against CDP Household Graph with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **CDP Household Graph** [Analytics Lakehouse] — Access Mode: `Read`
- **Product Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Bi-weekly batch analytics job in CDP"]:::trigger
        TR_1["Segment list passed to offer engine"]:::trigger
        TR_2["Subscriber opens Mobile App dashboard"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Family Plan Upsell Advisor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cdp_household_graph_action()<br/><i>Google ADK Tool / TMF674 Geographic Location Management</i>"]:::tool
        TL_1["query_cdp_household_graph()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["CDP Household Graph<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Product Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Prepaid-to-Postpaid Credit Evaluator (`adk-cx-credit-evaluator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `High` | **Role**: `Credit Risk Evaluator`
- **Division / Sub-Org**: `Customer Experience Analytics & Retention Advocacy`
- **Description**: Analyzes prepaid top-up stability and queries credit bureau APIs for instant postpaid approval.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `analyze_topup_history()` — *Google ADK Tool / TMF635 Usage Management* (Amdocs Prepaid Engine): Executes domain operations against Amdocs Prepaid Engine with input validation and audit telemetry.
- `query_experian_score()` — *Google ADK Tool / TMF680 Recommendation* (Experian Credit API): Executes domain operations against Experian Credit API with input validation and audit telemetry.
- `generate_postpaid_offer()` — *Google ADK Tool / TMF622 Product Ordering* (Amdocs Prepaid Engine): Executes domain operations against Amdocs Prepaid Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Prepaid Engine** [Database / Lakehouse] — Access Mode: `Read`
- **Experian Credit API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Prepaid subscriber completes 12 consecutive months of > $40 top-ups"]:::trigger
        TR_1["Credit score qualifies"]:::trigger
        TR_2["User clicks upgrade link"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Prepaid-to-Postpaid Credit Evaluator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["analyze_topup_history()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_experian_score()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_postpaid_offer()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Prepaid Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Experian Credit API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### SIM Swap Identity Security Shield (`adk-cx-fraud-shield`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `Fraud Prevention Specialist`
- **Division / Sub-Org**: `Omni-Channel Customer Care & Contact Center`
- **Description**: Evaluates real-time SIM replacement risk and triggers biometric identity verification challenges.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `score_sim_swap_risk()` — *Google ADK Tool / TMF674 Geographic Location Management* (FraudGuard Engine): Executes domain operations against FraudGuard Engine with input validation and audit telemetry.
- `trigger_biometric_challenge()` — *Google ADK Tool / TMF681 Communication* (GSMA CAMARA SIM Swap API): Executes domain operations against GSMA CAMARA SIM Swap API with input validation and audit telemetry.
- `notify_camara_banking_api()` — *Google ADK Tool / TMF639 Resource Inventory* (FraudGuard Engine): Executes domain operations against FraudGuard Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **FraudGuard Engine** [Database / Lakehouse] — Access Mode: `Read`
- **GSMA CAMARA SIM Swap API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["SIM Swap requested at unverified web browser or retail store"]:::trigger
        TR_1["High Risk Score threshold triggered"]:::trigger
        TR_2["Biometric verification passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["SIM Swap Identity Security Shield<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["score_sim_swap_risk()<br/><i>Google ADK Tool / TMF674 Geographic Location Management</i>"]:::tool
        TL_1["trigger_biometric_challenge()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["notify_camara_banking_api()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["FraudGuard Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["GSMA CAMARA SIM Swap API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Customer NPS & Sentiment Trend Summarizer (`nocode-cx-feedback-summarizer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Sentiment Trend Analyst`
- **Division / Sub-Org**: `Digital Self-Service, Mobile App & Device Lifecycle`
- **Description**: Gemini Enterprise prompt spec agent analyzing BigQuery post-call survey scores to post weekly sentiment dashboards in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Daily Customer Health Score recalculation in CDP"]:::trigger
        TR_1["High Churn Risk alert raised"]:::trigger
        TR_2["Subscriber accepts digital offer prompt"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Customer NPS & Sentiment Trend Summarizer<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Omnichannel VIP Escalation Briefing Bot (`nocode-cx-escalation-handler`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `VIP Concierge Handler`
- **Division / Sub-Org**: `Billing Dispute Mediation & Roaming Advisory`
- **Description**: No-Code agent compiling VIP complaint context from OneDrive SLAs and broadcasting urgent alert threads in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Ericsson ENM SNMP Trap: Loss of Signal on OLT-04-NORTH"]:::trigger
        TR_1["Kafka Event Topic: network.outages.gpon"]:::trigger
        TR_2["Impact list generated (1,420 MSISDNs)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Omnichannel VIP Escalation Briefing Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Digital Engagement Campaign Reviewer (`nocode-cx-campaign-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Campaign Quality Reviewer`
- **Division / Sub-Org**: `Customer Experience Analytics & Retention Advocacy`
- **Description**: No-Code agent evaluating campaign conversions in BigQuery against creative assets stored in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Bi-weekly batch analytics job in CDP"]:::trigger
        TR_1["Segment list passed to offer engine"]:::trigger
        TR_2["Subscriber opens Mobile App dashboard"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Digital Engagement Campaign Reviewer<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="network"></a>
# CTO Strategy, Network Architecture & Operations (NET)

**Total Agents**: 31 &bull; **Divisions**: 4

### Open RAN RIC xApp Tuner (`adk-net-ric-tuner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `xApp RAN Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK agent that adjusts beamforming parameters via Near-RT RIC.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_network_adk_net_ric_tuner_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **NETWORK Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: network.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Open RAN RIC xApp Tuner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_network_adk_net_ric_tuner_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["NETWORK Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Radio Power Energy Scheduler (`nocode-net-energy-scheduler`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Energy Efficiency Specialist`
- **Division / Sub-Org**: `Optical Transport & Subsea Infrastructure`
- **Description**: Gemini Enterprise prompt spec agent regulating tower sleep modes.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: network.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Radio Power Energy Scheduler<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Autonomous AIOps Self-Healing Orchestrator (`adk-net-aiops-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `AIOps Lead Agent`
- **Division / Sub-Org**: `Customer Network Experience (QoE Optimization)`
- **Description**: Google ADK Python multi-agent orchestrator analyzing real-time SNMP traps, O-RAN RIC events, and triggering automated cell site self-healing.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_ric_cell_status()` — *Google ADK Tool / TMF688 Event Management* (Ericsson ENM): Executes domain operations against Ericsson ENM with input validation and audit telemetry.
- `adjust_antenna_tilt()` — *Google ADK Tool / TMF641 Service Ordering* (Nokia NetAct): Executes domain operations against Nokia NetAct with input validation and audit telemetry.
- `reboot_radio_unit()` — *Google ADK Tool / TMF639 Resource Inventory* (Ciena MCP): Executes domain operations against Ciena MCP with input validation and audit telemetry.
- `reroute_dwdm_lambda()` — *Google ADK Tool / TMF674 Geographic Site Management* (Ericsson ENM): Executes domain operations against Ericsson ENM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ericsson ENM** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia NetAct** [Database / Lakehouse] — Access Mode: `Read`
- **Ciena MCP** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Zero traffic alert on gNodeB-NYC-402 for 10 minutes"]:::trigger
        TR_1["AIOps Engine triggers Near-RT RIC rApp"]:::trigger
        TR_2["Coverage gap filled by neighbors"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Autonomous AIOps Self-Healing Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_ric_cell_status()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["adjust_antenna_tilt()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["reboot_radio_unit()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_3["reroute_dwdm_lambda()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ericsson ENM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Nokia NetAct<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Ciena MCP<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    SA_0 --> TL_3
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_3 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
    TL_3 --> OUT_0
```

---

### DWDM Optical Transport Rerouter (`adk-net-transport-rerouter`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Transport Specialist`
- **Division / Sub-Org**: `Autonomous Network Operations & AIOps`
- **Description**: Google ADK agent interfacing with Ciena MCP SDN controller to shift optical wavelengths ahead of physical fiber cut degradation.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_ber_metrics()` — *Google ADK Tool / TMF628 Performance Management* (Ciena MCP): Executes domain operations against Ciena MCP with input validation and audit telemetry.
- `compute_roadm_path()` — *Google ADK Tool / TMF674 Geographic Site Management* (ONOS SDN Controller): Executes domain operations against ONOS SDN Controller with input validation and audit telemetry.
- `execute_lambda_shift()` — *Google ADK Tool / TMF641 Service Ordering* (Ciena MCP): Executes domain operations against Ciena MCP with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ciena MCP** [Database / Lakehouse] — Access Mode: `Read`
- **ONOS SDN Controller** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Ciena OTN BER breaches 1e-5 threshold"]:::trigger
        TR_1["BER warning published"]:::trigger
        TR_2["Backup path validated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["DWDM Optical Transport Rerouter<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_ber_metrics()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["compute_roadm_path()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_2["execute_lambda_shift()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ciena MCP<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["ONOS SDN Controller<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 5G Network Slice Lifecycle Orchestrator (`adk-net-slice-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `Slice Orchestrator`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK agent translating BSS commercial slice requirements into 5G SA Core UPF containers and RAN PRB allocations.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `deploy_edge_upf()` — *Google ADK Tool / TMF641 Service Ordering* (Nokia CSM): Executes domain operations against Nokia CSM with input validation and audit telemetry.
- `allocate_ran_prb()` — *Google ADK Tool / TMF638 Service Inventory* (Ericsson Orchestrator): Executes domain operations against Ericsson Orchestrator with input validation and audit telemetry.
- `verify_slice_latency()` — *Google ADK Tool / TMF628 Performance Management* (Google Distributed Cloud Edge): Executes domain operations against Google Distributed Cloud Edge with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Nokia CSM** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson Orchestrator** [Database / Lakehouse] — Access Mode: `Read`
- **Google Distributed Cloud Edge** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Stadium Event Organizer orders 5G Broadcast Slice"]:::trigger
        TR_1["NST created"]:::trigger
        TR_2["Slice active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G Network Slice Lifecycle Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["deploy_edge_upf()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["allocate_ran_prb()<br/><i>Google ADK Tool / TMF638 Service Inventory</i>"]:::tool
        TL_2["verify_slice_latency()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Nokia CSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ericsson Orchestrator<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Google Distributed Cloud Edge<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Predictive Core Capacity Planner (`adk-net-capacity-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Capacity Planner Bot`
- **Division / Sub-Org**: `Optical Transport & Subsea Infrastructure`
- **Description**: Gemini Enterprise agent forecasting core network signaling spikes and auto-scaling K8s AMF/UPF pods.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_prometheus_telemetry_action()` — *Google ADK Tool / TMF628 Performance Management* (Prometheus Telemetry): Executes domain operations against Prometheus Telemetry with input validation and audit telemetry.
- `query_prometheus_telemetry()` — *Google ADK Tool / TMF641 Service Ordering* (Kubernetes Metrics): Executes domain operations against Kubernetes Metrics with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (Prometheus Telemetry): Executes domain operations against Prometheus Telemetry with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Prometheus Telemetry** [Database / Lakehouse] — Access Mode: `Read`
- **Kubernetes Metrics** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["AI Model predicts 300% NAS registration spike in 30 minutes"]:::trigger
        TR_1["Surge prediction warning"]:::trigger
        TR_2["New pods healthy"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Predictive Core Capacity Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_prometheus_telemetry_action()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["query_prometheus_telemetry()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Prometheus Telemetry<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Kubernetes Metrics<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### RAN Green Energy Sleep Manager (`adk-net-green-energy-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Energy Manager Agent`
- **Division / Sub-Org**: `Customer Network Experience (QoE Optimization)`
- **Description**: Google ADK agent putting idle 5G Massive MIMO radios into deep sleep mode during off-peak hours.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_site_traffic()` — *Google ADK Tool / TMF628 Performance Management* (Nokia Energy Manager): Executes domain operations against Nokia Energy Manager with input validation and audit telemetry.
- `set_radio_sleep_mode()` — *Google ADK Tool / TMF641 Service Ordering* (O-RAN Non-RT RIC): Executes domain operations against O-RAN Non-RT RIC with input validation and audit telemetry.
- `calculate_co2_savings()` — *Google ADK Tool / TMF642 Alarm Management* (Nokia Energy Manager): Executes domain operations against Nokia Energy Manager with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Nokia Energy Manager** [Database / Lakehouse] — Access Mode: `Read`
- **O-RAN Non-RT RIC** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Clock reaches 01:00 AM local time"]:::trigger
        TR_1["Low traffic confirmed"]:::trigger
        TR_2["Sudden traffic spike or emergency call (911)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["RAN Green Energy Sleep Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_site_traffic()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["set_radio_sleep_mode()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["calculate_co2_savings()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Nokia Energy Manager<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["O-RAN Non-RT RIC<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Open RAN Firmware Canary Auditor (`adk-net-firmware-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Canary Auditor Bot`
- **Division / Sub-Org**: `Autonomous Network Operations & AIOps`
- **Description**: Monitors canary node deployment health and approves fleet promotion or triggers instant GitOps rollback.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_argocd_action()` — *Google ADK Tool / TMF641 Service Ordering* (ArgoCD): Executes domain operations against ArgoCD with input validation and audit telemetry.
- `query_argocd()` — *Google ADK Tool / TMF628 Performance Management* (Prometheus Metrics): Executes domain operations against Prometheus Metrics with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (ArgoCD): Executes domain operations against ArgoCD with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **ArgoCD** [Database / Lakehouse] — Access Mode: `Read`
- **Prometheus Metrics** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["CI/CD pipeline approves new O-DU firmware v2.4"]:::trigger
        TR_1["Canary deployed"]:::trigger
        TR_2["KPI sanity check passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Open RAN Firmware Canary Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_argocd_action()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["query_argocd()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["ArgoCD<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Prometheus Metrics<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise Private 5G SLA Monitor (`adk-net-private-5g-monitor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Private 5G Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK agent monitoring CBRS spectrum grants and indoor small cell performance for smart factory robotics.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_private_5g_latency()` — *Google ADK Tool / TMF628 Performance Management* (Celona Orchestrator): Executes domain operations against Celona Orchestrator with input validation and audit telemetry.
- `reallocate_cbrs_channel()` — *Google ADK Tool / TMF641 Service Ordering* (Federated Wireless SAS): Executes domain operations against Federated Wireless SAS with input validation and audit telemetry.
- `issue_sla_attestation()` — *Google ADK Tool / TMF677 Customer Impact* (Celona Orchestrator): Executes domain operations against Celona Orchestrator with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Celona Orchestrator** [Database / Lakehouse] — Access Mode: `Read`
- **Federated Wireless SAS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["AGV-Robot-42 reports 12ms latency jitter"]:::trigger
        TR_1["Latency SLA breach risk"]:::trigger
        TR_2["Channel switch complete"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise Private 5G SLA Monitor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_private_5g_latency()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["reallocate_cbrs_channel()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["issue_sla_attestation()<br/><i>Google ADK Tool / TMF677 Customer Impact</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Celona Orchestrator<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Federated Wireless SAS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Core Network Disaster Recovery Orchestrator (`adk-net-dr-failover-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `DR Failover Specialist`
- **Division / Sub-Org**: `Optical Transport & Subsea Infrastructure`
- **Description**: Google ADK agent executing BGP anycast route withdrawal and UPF session migration during data center outages.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `trigger_bgp_withdrawal()` — *Google ADK Tool / TMF642 Alarm Management* (Juniper Paragon): Executes domain operations against Juniper Paragon with input validation and audit telemetry.
- `activate_dr_upf_cluster()` — *Google ADK Tool / TMF641 Service Ordering* (Nokia UDM Core): Executes domain operations against Nokia UDM Core with input validation and audit telemetry.
- `sync_hss_subscriber_sessions()` — *Google ADK Tool / TMF639 Resource Inventory* (Juniper Paragon): Executes domain operations against Juniper Paragon with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Juniper Paragon** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia UDM Core** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Primary Miami Core DC loses grid power and generator backup"]:::trigger
        TR_1["Disaster declared"]:::trigger
        TR_2["BGP converges in 14 seconds"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Core Network Disaster Recovery Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["trigger_bgp_withdrawal()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["activate_dr_upf_cluster()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["sync_hss_subscriber_sessions()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Juniper Paragon<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Nokia UDM Core<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Radio Access Network Outage Briefing Bot (`nocode-network-outage-briefing`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `Outage Briefing Agent`
- **Division / Sub-Org**: `Customer Network Experience (QoE Optimization)`
- **Description**: Gemini Enterprise prompt spec agent querying 5G gNodeB outage metrics in BigQuery and posting emergency summaries in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Zero traffic alert on gNodeB-NYC-402 for 10 minutes"]:::trigger
        TR_1["AIOps Engine triggers Near-RT RIC rApp"]:::trigger
        TR_2["Coverage gap filled by neighbors"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Radio Access Network Outage Briefing Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cell Site Engineering Documentation Assistant (`nocode-network-site-doc-assistant`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Site Engineering Assistant`
- **Division / Sub-Org**: `Autonomous Network Operations & AIOps`
- **Description**: No-Code agent searching site CAD/schematic archives in OneDrive to answer field technician inquiries in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.get_channel_history` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["AI Model predicts 300% NAS registration spike in 30 minutes"]:::trigger
        TR_1["Surge prediction warning"]:::trigger
        TR_2["New pods healthy"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Cell Site Engineering Documentation Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.get_channel_history<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Spectrum License & Usage Compliance Auditor (`nocode-network-spectrum-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Spectrum Audit Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: No-Code agent querying frequency allocation logs in BigQuery and comparing with FCC spectrum license files in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Stadium Event Organizer orders 5G Broadcast Slice"]:::trigger
        TR_1["NST created"]:::trigger
        TR_2["Slice active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Spectrum License & Usage Compliance Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 5G SA Cloud Core Capacity Planner (`adk-net-core-capacity-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `5G Core Capacity Dimensioning Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent modeling 5G Standalone AMF signaling TPS, SMF session loads, and UPF data plane throughput across cloud edge sites.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_5g_core_capacity_dimensioning()` — *Google ADK Tool / TMF628 Performance Management* (Ericsson Cloud Core): Executes domain operations against Ericsson Cloud Core with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ericsson Cloud Core** [Analytics Lakehouse] — Access Mode: `Read`
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Automated hourly telemetry sync from regional 5G SA Core sites"]:::trigger
        TR_1["BigQuery telemetry ingestion completes"]:::trigger
        TR_2["Predicted saturation threshold exceeds 75% capacity limit"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G SA Cloud Core Capacity Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_5g_core_capacity_dimensioning()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ericsson Cloud Core<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### 5G SA Core Topology Solution Architect (`adk-net-core-solution-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Core Solution Architecture Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent generating geo-redundant 5G SA Core topologies, CNF descriptors, and inter-UPF N9 routing blueprints.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_5g_sa_topology_design()` — *Google ADK Tool / TMF628 Performance Management* (Nokia Cloud Packet Core): Executes domain operations against Nokia Cloud Packet Core with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Nokia Cloud Packet Core** [Analytics Lakehouse] — Access Mode: `Read`
- **Terraform Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Automated hourly telemetry sync from regional 5G SA Core sites"]:::trigger
        TR_1["BigQuery telemetry ingestion completes"]:::trigger
        TR_2["Predicted saturation threshold exceeds 75% capacity limit"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G SA Core Topology Solution Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_5g_sa_topology_design()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Nokia Cloud Packet Core<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Terraform Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### 5G Massive MIMO & C-Band Radio Capacity Planner (`adk-net-radio-capacity-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Radio Capacity Engineering Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent evaluating physical resource block (PRB) loads and forecasting 12-month spectrum exhaustion horizons.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_radio_prb_capacity_forecast()` — *Google ADK Tool / TMF628 Performance Management* (Samsung CognitiV RAN): Executes domain operations against Samsung CognitiV RAN with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Samsung CognitiV RAN** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery GIS** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Nightly RAN performance data export"]:::trigger
        TR_1["Spatial schema normalization complete"]:::trigger
        TR_2["High congestion predicted on critical sectors"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G Massive MIMO & C-Band Radio Capacity Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_radio_prb_capacity_forecast()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Samsung CognitiV RAN<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery GIS<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Open RAN Multi-Vendor Radio Solution Architect (`adk-net-radio-solution-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Open RAN Solution Architecture Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent designing disaggregated O-RU/O-DU/O-CU compute allocations and 7.2x fronthaul eCPRI configurations.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_open_ran_solution_design()` — *Google ADK Tool / TMF639 Resource Inventory Management* (Infovista Planet): Executes domain operations against Infovista Planet with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Infovista Planet** [Database / Lakehouse] — Access Mode: `Read`
- **O-RAN SMO** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["New coverage expansion requirement initiated in planning tool"]:::trigger
        TR_1["RF coverage topology synthesized"]:::trigger
        TR_2["Compute and fronthaul topology sized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Open RAN Multi-Vendor Radio Solution Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_open_ran_solution_design()<br/><i>Google ADK Tool / TMF639 Resource Inventory Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Infovista Planet<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["O-RAN SMO<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### 800G DWDM & IP/MPLS Transport Capacity Planner (`adk-net-transport-capacity-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Optical Transport Capacity Specialist`
- **Division / Sub-Org**: `Optical Transport & Subsea Infrastructure`
- **Description**: Google ADK Python agent modeling optical fiber OSNR, wavelength occupancy, and 800G coherent optics dimensioning.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_optical_dwdm_capacity_planning()` — *Google ADK Tool / TMF628 Performance Management* (Ciena Waveserver): Executes domain operations against Ciena Waveserver with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ciena Waveserver** [Database / Lakehouse] — Access Mode: `Read`
- **Cisco Crosswork** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Periodic transport telemetry stream"]:::trigger
        TR_1["Telemetry stream updated"]:::trigger
        TR_2["Wavelength capacity reaches critical threshold"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["800G DWDM & IP/MPLS Transport Capacity Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_optical_dwdm_capacity_planning()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ciena Waveserver<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Cisco Crosswork<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Segment Routing SRv6 Transport Solution Architect (`adk-net-ip-solution-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `IP Transport Solution Architecture Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent calculating SRv6 Flex-Algo low-latency path graphs and TI-LFA sub-50ms protection matrices.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_srv6_flex_algo_solution_design()` — *Google ADK Tool / TMF639 Resource Inventory Management* (Juniper Paragon): Executes domain operations against Juniper Paragon with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Juniper Paragon** [Database / Lakehouse] — Access Mode: `Read`
- **Cisco CNC** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Network topology change event or new enterprise slice requirement"]:::trigger
        TR_1["Graph model synchronized"]:::trigger
        TR_2["Flex-Algo computation finalized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Segment Routing SRv6 Transport Solution Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_srv6_flex_algo_solution_design()<br/><i>Google ADK Tool / TMF639 Resource Inventory Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Juniper Paragon<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Cisco CNC<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### B2B Enterprise Multi-Site Network Solution Architect (`adk-net-b2b-solution-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Enterprise Solution Architecture Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent synthesizing customized enterprise topologies, combining Dedicated Internet Access, SASE, and cloud on-ramps.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_b2b_multi_site_solution_design()` — *Google ADK Tool / TMF620 Product Catalog Management* (Salesforce CPQ): Executes domain operations against Salesforce CPQ with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce CPQ** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud Interconnect** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Enterprise Sales submits multi-site solution request in CPQ"]:::trigger
        TR_1["Technical design intent ingested"]:::trigger
        TR_2["Connectivity topology validated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["B2B Enterprise Multi-Site Network Solution Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_b2b_multi_site_solution_design()<br/><i>Google ADK Tool / TMF620 Product Catalog Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CPQ<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud Interconnect<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise Private 5G Slice Capacity & SLA Sizing Planner (`adk-net-b2b-capacity-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Private 5G Capacity Specialist`
- **Division / Sub-Org**: `Customer Network Experience (QoE Optimization)`
- **Description**: Google ADK Python agent sizing dedicated campus UPF MEC throughput and RAN PRB reservations for mission-critical enterprise workloads.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_private_5g_slice_capacity_sizing()` — *Google ADK Tool / TMF628 Performance Management* (Nokia DAC): Executes domain operations against Nokia DAC with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Nokia DAC** [Database / Lakehouse] — Access Mode: `Read`
- **AWS IoT Greengrass** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Continuous streaming from enterprise industrial IoT gateway"]:::trigger
        TR_1["Payload profiles aggregated"]:::trigger
        TR_2["Capacity model indicates oncoming peak shift shift-change surge"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise Private 5G Slice Capacity & SLA Sizing Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_private_5g_slice_capacity_sizing()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Nokia DAC<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["AWS IoT Greengrass<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Core Network Capacity Forecast & Dimensioning Advisor (`nocode-net-capacity-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Capacity Forecast Advisor`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent querying 5G SA Core signaling metrics in BigQuery and drafting capacity expansion summaries in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Automated hourly telemetry sync from regional 5G SA Core sites"]:::trigger
        TR_1["BigQuery telemetry ingestion completes"]:::trigger
        TR_2["Predicted saturation threshold exceeds 75% capacity limit"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Core Network Capacity Forecast & Dimensioning Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Core Network Topology & Blueprint Design Assistant (`nocode-net-design-assistant`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Topology Design Assistant`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent searching multi-region 5G SA Core blueprints in OneDrive and generating ODA-aligned design summaries.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `jira.mcp.get_issue` — *Model Context Protocol (MCP)* (Atlassian Jira Service Desk): Queries Atlassian Jira Service Desk to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Atlassian Jira** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Enterprise Architecture team submits high-availability Core expansion intent"]:::trigger
        TR_1["Blueprint translated into network model"]:::trigger
        TR_2["Simulation satisfies latency and resilience criteria"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Core Network Topology & Blueprint Design Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["jira.mcp.get_issue<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Atlassian Jira<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Radio Access Network Capacity & PRB Briefing Bot (`nocode-net-ran-capacity-briefing`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `RAN Capacity Briefing Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent querying physical resource block (PRB) utilization in BigQuery and broadcasting cell congestion alerts in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Nightly RAN performance data export"]:::trigger
        TR_1["Spatial schema normalization complete"]:::trigger
        TR_2["High congestion predicted on critical sectors"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Radio Access Network Capacity & PRB Briefing Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Open RAN RF Engineering & Solution Design Copilot (`nocode-net-rf-design-copilot`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `RF Design Copilot`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent searching 3D RF coverage ray-tracing models in OneDrive and generating O-RAN BOM reports in Confluence.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `confluence.mcp.create_page` — *Model Context Protocol (MCP)* (Confluence Knowledge Base): Queries Confluence Knowledge Base to fetch grounding context or deliver notifications.
- `confluence.mcp.update_page` — *Model Context Protocol (MCP)* (Confluence Knowledge Base): Queries Confluence Knowledge Base to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Atlassian Confluence** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["New coverage expansion requirement initiated in planning tool"]:::trigger
        TR_1["RF coverage topology synthesized"]:::trigger
        TR_2["Compute and fronthaul topology sized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Open RAN RF Engineering & Solution Design Copilot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["confluence.mcp.create_page<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["confluence.mcp.update_page<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Atlassian Confluence<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Optical DWDM & IP Transport Capacity Auditor (`nocode-net-transport-capacity-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Transport Capacity Auditor`
- **Division / Sub-Org**: `Optical Transport & Subsea Infrastructure`
- **Description**: Gemini Enterprise prompt spec agent querying optical spectrum transponder utilization in BigQuery and verifying dark fiber lease terms in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Periodic transport telemetry stream"]:::trigger
        TR_1["Telemetry stream updated"]:::trigger
        TR_2["Wavelength capacity reaches critical threshold"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Optical DWDM & IP Transport Capacity Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### SRv6 IP Network Design & Flex-Algo Assistant (`nocode-net-ip-design-assistant`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `IP Network Design Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent searching SRv6 Segment Routing configuration templates in OneDrive and logging design change tickets in Jira.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `jira.mcp.create_issue` — *Model Context Protocol (MCP)* (Atlassian Jira Service Desk): Queries Atlassian Jira Service Desk to fetch grounding context or deliver notifications.
- `jira.mcp.search_issues` — *Model Context Protocol (MCP)* (Atlassian Jira Service Desk): Queries Atlassian Jira Service Desk to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Atlassian Jira** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Network topology change event or new enterprise slice requirement"]:::trigger
        TR_1["Graph model synchronized"]:::trigger
        TR_2["Flex-Algo computation finalized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["SRv6 IP Network Design & Flex-Algo Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["jira.mcp.create_issue<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["jira.mcp.search_issues<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Atlassian Jira<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise B2B Solution Design & Proposal Advisor (`nocode-net-b2b-solution-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `Enterprise Solution Proposal Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent querying enterprise customer RFP criteria in Salesforce and assembling multi-site technical design proposals in Confluence.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.
- `confluence.mcp.create_page` — *Model Context Protocol (MCP)* (Confluence Knowledge Base): Queries Confluence Knowledge Base to fetch grounding context or deliver notifications.
- `confluence.mcp.update_page` — *Model Context Protocol (MCP)* (Confluence Knowledge Base): Queries Confluence Knowledge Base to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce** [Database / Lakehouse] — Access Mode: `Read`
- **Atlassian Confluence** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Enterprise Sales submits multi-site solution request in CPQ"]:::trigger
        TR_1["Technical design intent ingested"]:::trigger
        TR_2["Connectivity topology validated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise B2B Solution Design & Proposal Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["confluence.mcp.create_page<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["confluence.mcp.update_page<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Atlassian Confluence<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B Private 5G Slice Capacity Briefing Bot (`nocode-net-b2b-capacity-briefing`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Private 5G Capacity Specialist`
- **Division / Sub-Org**: `Customer Network Experience (QoE Optimization)`
- **Description**: Gemini Enterprise prompt spec agent querying industrial IoT campus telemetry in BigQuery and sending VIP SLA capacity reports in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Continuous streaming from enterprise industrial IoT gateway"]:::trigger
        TR_1["Payload profiles aggregated"]:::trigger
        TR_2["Capacity model indicates oncoming peak shift shift-change surge"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["B2B Private 5G Slice Capacity Briefing Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### CTO Network CapEx/OpEx Budget Allocator (`adk-net-budget-allocator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Network Capital Allocation Specialist`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Google ADK Python agent modeling multi-year 5G cell site, optical fiber, and cloud core CapEx investment envelopes against traffic yields.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_network_capex_budget_allocation()` — *Google ADK Tool / TMF678 Customer Bill Management* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **BigQuery ROI Engine** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Annual capital budget planning cycle initiation"]:::trigger
        TR_1["Asset expenditure aggregated"]:::trigger
        TR_2["ROI simulations meet corporate return hurdle (> 14.5% IRR)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["CTO Network CapEx/OpEx Budget Allocator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_network_capex_budget_allocation()<br/><i>Google ADK Tool / TMF678 Customer Bill Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["BigQuery ROI Engine<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 <--> DS_0
    TL_0 --> OUT_0
```

---

### Network Infrastructure Budget & Investment Advisor (`nocode-network-budget-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Network Budget Advisor`
- **Division / Sub-Org**: `5G Core, Open RAN & IP Transport`
- **Description**: Gemini Enterprise prompt spec agent querying cell site lease ledgers and infrastructure amortization in BigQuery, broadcasting allocation cards in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Annual capital budget planning cycle initiation"]:::trigger
        TR_1["Asset expenditure aggregated"]:::trigger
        TR_2["ROI simulations meet corporate return hurdle (> 14.5% IRR)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Network Infrastructure Budget & Investment Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="bss_oss"></a>
# BSS/OSS Integration & Orchestration (BSS/OSS)

**Total Agents**: 15 &bull; **Divisions**: 4

### Real-Time CCS Rating Engine (`adk-bssoss-rating-engine`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Charging System Specialist`
- **Division / Sub-Org**: `BSS Billing, Charging & Revenue Management`
- **Description**: Google ADK agent executing sub-millisecond rating checks.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_bss_oss_adk_bssoss_rating_engine_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **BSS_OSS Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: bss_oss.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Real-Time CCS Rating Engine<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_bss_oss_adk_bssoss_rating_engine_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["BSS_OSS Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Autonomous Dunning & Reminders Bot (`nocode-bssoss-dunning-bot`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Credit & Dunning Specialist`
- **Division / Sub-Org**: `OSS Service Fulfillment & Order Management`
- **Description**: Gemini Enterprise prompt spec agent handling payment recovery notifications.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Kafka Event Topic: bss_oss.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Autonomous Dunning & Reminders Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### O2A Order Decomposition Orchestrator (`adk-bssoss-order-decomposer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `O2A Orchestration Lead`
- **Division / Sub-Org**: `Telecom Asset Inventory & Resource Catalog`
- **Description**: Google ADK Python agent decomposing TMF622 commercial product orders into TMF641 service orders and TMF639 resource allocations.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_tmf622_order()` — *Google ADK Tool / TMF622 Product Ordering* (Amdocs BSS Catalog): Executes domain operations against Amdocs BSS Catalog with input validation and audit telemetry.
- `generate_tmf641_service_order()` — *Google ADK Tool / TMF641 Service Ordering* (Netcracker Orchestrator): Executes domain operations against Netcracker Orchestrator with input validation and audit telemetry.
- `reserve_tmf639_resources()` — *Google ADK Tool / TMF638 Service Inventory* (Amdocs BSS Catalog): Executes domain operations against Amdocs BSS Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs BSS Catalog** [Database / Lakehouse] — Access Mode: `Read`
- **Netcracker Orchestrator** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Customer submits order for '5G SA Unlimited Ultra Plan'"]:::trigger
        TR_1["Order validated"]:::trigger
        TR_2["TMF641 order dispatched"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["O2A Order Decomposition Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_tmf622_order()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["generate_tmf641_service_order()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["reserve_tmf639_resources()<br/><i>Google ADK Tool / TMF638 Service Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs BSS Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Netcracker Orchestrator<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Real-Time Mediation & Rating Guard (`adk-bssoss-mediation-guard`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Mediation Specialist`
- **Division / Sub-Org**: `Decoupled Integration Layer & ODA API Gateway`
- **Description**: Google ADK Python agent deduplicating 250k CDR/s and streaming rated events into Amdocs OCS.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `decode_asn1_cdr()` — *Google ADK Tool / TMF688 Event Management* (DigitalRoute MediationZone): Executes domain operations against DigitalRoute MediationZone with input validation and audit telemetry.
- `deduplicate_bloom_filter()` — *Google ADK Tool / TMF635 Usage Management* (Redis Enterprise): Executes domain operations against Redis Enterprise with input validation and audit telemetry.
- `submit_ocs_rating_batch()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs OCS): Executes domain operations against Amdocs OCS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **DigitalRoute MediationZone** [Database / Lakehouse] — Access Mode: `Read`
- **Redis Enterprise** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs OCS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Nokia MSC drops binary ASN.1 CDR file batch"]:::trigger
        TR_1["JSON stream parsed"]:::trigger
        TR_2["Deduplicated records ready"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Real-Time Mediation & Rating Guard<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["decode_asn1_cdr()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["deduplicate_bloom_filter()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_2["submit_ocs_rating_batch()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["DigitalRoute MediationZone<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Redis Enterprise<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs OCS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### AI Invoice Discrepancy Auditor (`adk-bssoss-bill-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Bill Auditor Bot`
- **Division / Sub-Org**: `BSS Billing, Charging & Revenue Management`
- **Description**: Gemini Enterprise agent comparing calculated monthly bills against past cycles to catch fee spikes before PDF generation.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_amdocs_billing_engine_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing Engine): Executes domain operations against Amdocs Billing Engine with input validation and audit telemetry.
- `query_amdocs_billing_engine()` — *Google ADK Tool / TMF681 Communication* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing Engine): Executes domain operations against Amdocs Billing Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Billing Engine** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Billing Cycle 15 execution window begins"]:::trigger
        TR_1["Calculated bill produced"]:::trigger
        TR_2["Audit passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["AI Invoice Discrepancy Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_amdocs_billing_engine_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_amdocs_billing_engine()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Billing Engine<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 <--> DS_1
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Commercial-to-Technical Catalog Syncer (`adk-bssoss-catalog-syncer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Catalog Syncer Agent`
- **Division / Sub-Org**: `OSS Service Fulfillment & Order Management`
- **Description**: Google ADK agent synchronizing TMF620 product specifications from Amdocs into TMF633 service specifications in Ericsson OSS.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `read_tmf620_catalog()` — *Google ADK Tool / TMF620 Product Catalog* (Amdocs Master Catalog): Executes domain operations against Amdocs Master Catalog with input validation and audit telemetry.
- `transform_to_tmf633_spec()` — *Google ADK Tool / TMF633 Service Catalog* (Ericsson Order Care): Executes domain operations against Ericsson Order Care with input validation and audit telemetry.
- `push_oss_service_catalog()` — *Google ADK Tool / TMF620 Product Catalog* (Amdocs Master Catalog): Executes domain operations against Amdocs Master Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Master Catalog** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson Order Care** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Product Manager publishes '5G Gaming Turbo Offer' in Amdocs Catalog"]:::trigger
        TR_1["Event received"]:::trigger
        TR_2["Spec transformed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Commercial-to-Technical Catalog Syncer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["read_tmf620_catalog()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["transform_to_tmf633_spec()<br/><i>Google ADK Tool / TMF633 Service Catalog</i>"]:::tool
        TL_2["push_oss_service_catalog()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Master Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ericsson Order Care<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### NETCONF / YANG Router Provisioner (`adk-bssoss-netconf-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `NETCONF Specialist`
- **Division / Sub-Org**: `Telecom Asset Inventory & Resource Catalog`
- **Description**: Google ADK agent rendering YANG XML edit-config payloads and pushing configuration to Cisco/Juniper PE routers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `render_yang_xml()` — *Google ADK Tool / TMF641 Service Ordering* (Cisco NSO): Executes domain operations against Cisco NSO with input validation and audit telemetry.
- `execute_netconf_edit_config()` — *Google ADK Tool / TMF639 Resource Inventory* (Juniper NorthStar): Executes domain operations against Juniper NorthStar with input validation and audit telemetry.
- `verify_interface_status()` — *Google ADK Tool / TMF641 Service Ordering* (Cisco NSO): Executes domain operations against Cisco NSO with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Cisco NSO** [Database / Lakehouse] — Access Mode: `Read`
- **Juniper NorthStar** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Service Order SO-9901 received from BSS Orchestrator"]:::trigger
        TR_1["Devices identified"]:::trigger
        TR_2["NETCONF commit OK"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["NETCONF / YANG Router Provisioner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["render_yang_xml()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["execute_netconf_edit_config()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["verify_interface_status()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Cisco NSO<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Juniper NorthStar<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### OCS Gy/Gx Data Throttle Enforcer (`adk-bssoss-policy-controller`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Policy Control Specialist`
- **Division / Sub-Org**: `Decoupled Integration Layer & ODA API Gateway`
- **Description**: Google ADK agent issuing Diameter RAR commands to PCF/UPF when data quota threshold is reached.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `send_diameter_rar()` — *Google ADK Tool / TMF688 Event Management* (Amdocs OCS): Executes domain operations against Amdocs OCS with input validation and audit telemetry.
- `update_pcf_policy_rule()` — *Google ADK Tool / TMF641 Service Ordering* (Nokia PCF): Executes domain operations against Nokia PCF with input validation and audit telemetry.
- `notify_customer_sms()` — *Google ADK Tool / TMF639 Resource Inventory* (Amdocs OCS): Executes domain operations against Amdocs OCS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs OCS** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia PCF** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["OCS detects subscriber data usage reaches 20.0 GB quota limit"]:::trigger
        TR_1["Quota breach event received"]:::trigger
        TR_2["PGW receives RAR"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["OCS Gy/Gx Data Throttle Enforcer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["send_diameter_rar()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["update_pcf_policy_rule()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["notify_customer_sms()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs OCS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Nokia PCF<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### TMF639 Resource Inventory Reclaim Auditor (`adk-bssoss-inventory-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Inventory Auditor Bot`
- **Division / Sub-Org**: `BSS Billing, Charging & Revenue Management`
- **Description**: Scans live network topology against TMF639 database to find and release orphaned IP addresses and VLAN ports.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_netcracker_inventory_db_action()` — *Google ADK Tool / TMF639 Resource Inventory* (Netcracker Inventory DB): Executes domain operations against Netcracker Inventory DB with input validation and audit telemetry.
- `query_netcracker_inventory_db()` — *Google ADK Tool / TMF639 Resource Inventory* (SNMP Discovery Engine): Executes domain operations against SNMP Discovery Engine with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (Netcracker Inventory DB): Executes domain operations against Netcracker Inventory DB with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Netcracker Inventory DB** [Database / Lakehouse] — Access Mode: `Read`
- **SNMP Discovery Engine** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Weekly cron job runs TMF639 audit pipeline"]:::trigger
        TR_1["Mismatch list generated"]:::trigger
        TR_2["Reclamation approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["TMF639 Resource Inventory Reclaim Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_netcracker_inventory_db_action()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["query_netcracker_inventory_db()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Netcracker Inventory DB<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SNMP Discovery Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Third-Party Merchant Settlement Agent (`adk-bssoss-dispute-settler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `Dispute Settlement Agent`
- **Division / Sub-Org**: `OSS Service Fulfillment & Order Management`
- **Description**: Google ADK agent querying OTT partner APIs (Netflix, Apple) to process charge reversals and balance financial ledgers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_partner_reversal_api()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Netflix Merchant API): Executes domain operations against Netflix Merchant API with input validation and audit telemetry.
- `post_billing_credit()` — *Google ADK Tool / TMF622 Product Ordering* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.
- `update_partner_ledger()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Netflix Merchant API** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Customer disputes $14.99 Netflix charge in self-care app"]:::trigger
        TR_1["Dispute validated"]:::trigger
        TR_2["Partner reversal authorized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Third-Party Merchant Settlement Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_partner_reversal_api()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["post_billing_credit()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_2["update_partner_ledger()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Netflix Merchant API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_2["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Stripe Real-Time Balance Top-Up Orchestrator (`adk-bssoss-topup-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Top-Up Orchestrator`
- **Division / Sub-Org**: `Telecom Asset Inventory & Resource Catalog`
- **Description**: Google ADK agent parsing payment webhooks and restoring network data access instantly.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `verify_stripe_webhook()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Stripe Webhook Gateway): Executes domain operations against Stripe Webhook Gateway with input validation and audit telemetry.
- `credit_ocs_balance()` — *Google ADK Tool / TMF641 Service Ordering* (Amdocs OCS): Executes domain operations against Amdocs OCS with input validation and audit telemetry.
- `unthrottle_network_bearer()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Nokia PCF): Executes domain operations against Nokia PCF with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Stripe Webhook Gateway** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs OCS** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia PCF** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Stripe emits payment.intent.succeeded webhook ($25.00)"]:::trigger
        TR_1["Payment event published"]:::trigger
        TR_2["OCS balance positive"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Stripe Real-Time Balance Top-Up Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["verify_stripe_webhook()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["credit_ocs_balance()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["unthrottle_network_bearer()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Stripe Webhook Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs OCS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Nokia PCF<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Apigee CAMARA API Quota & Overage Manager (`adk-bssoss-api-quota-manager`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Quota Manager Bot`
- **Division / Sub-Org**: `Decoupled Integration Layer & ODA API Gateway`
- **Description**: Monitors developer API consumption against subscription tiers and triggers HTTP 429 throttling or overage billing.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_google_cloud_apigee_action()` — *Google ADK Tool / TMF688 Event Management* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.
- `query_google_cloud_apigee()` — *Google ADK Tool / TMF681 Communication* (Amdocs BSS): Executes domain operations against Amdocs BSS with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF635 Usage Management* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`
- **Amdocs BSS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["FinTech developer app makes 10,000 CAMARA SIM Swap API calls/min"]:::trigger
        TR_1["Quota tier exceeded (Limit: 5,000 calls/min)"]:::trigger
        TR_2["Rate limit policy allows paid overage"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Apigee CAMARA API Quota & Overage Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_google_cloud_apigee_action()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["query_google_cloud_apigee()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs BSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Billing Reconciliation & Variance Auditor (`nocode-bssoss-billing-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Billing Variance Auditor`
- **Division / Sub-Org**: `BSS Billing, Charging & Revenue Management`
- **Description**: Gemini Enterprise prompt spec agent auditing BigQuery rating tables against OneDrive tariff schedules to flag billing anomalies.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `bigquery.mcp.get_table_schema` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Customer submits order for '5G SA Unlimited Ultra Plan'"]:::trigger
        TR_1["Order validated"]:::trigger
        TR_2["TMF641 order dispatched"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Billing Reconciliation & Variance Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["bigquery.mcp.get_table_schema<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Order Fallout Team Channel Notifier (`nocode-bssoss-order-notifier`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `Fallout Incident Notifier`
- **Division / Sub-Org**: `OSS Service Fulfillment & Order Management`
- **Description**: No-Code agent querying stuck provisioning orders in BigQuery and broadcasting structured failure cards to Microsoft Teams engineering channels.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Billing Cycle 15 execution window begins"]:::trigger
        TR_1["Calculated bill produced"]:::trigger
        TR_2["Audit passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Order Fallout Team Channel Notifier<br/><i>Model: Gemini Enterprise</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### TMF Product Catalogue Documentation Assistant (`nocode-bssoss-catalogue-doc-assistant`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Catalogue Doc Specialist`
- **Division / Sub-Org**: `Telecom Asset Inventory & Resource Catalog`
- **Description**: No-Code agent indexing TM Forum product catalogue specs in OneDrive to answer architectural questions in Microsoft Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.get_channel_history` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Product Manager publishes '5G Gaming Turbo Offer' in Amdocs Catalog"]:::trigger
        TR_1["Event received"]:::trigger
        TR_2["Spec transformed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["TMF Product Catalogue Documentation Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.get_channel_history<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="b2b"></a>
# Enterprise B2B & Vertical Solutions (B2B)

**Total Agents**: 15 &bull; **Divisions**: 4

### Multi-Cloud SD-WAN Orchestrator (`adk-b2b-sdwan-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `SD-WAN Deployment Specialist`
- **Division / Sub-Org**: `Enterprise Solution Architecture & CPQ Sales`
- **Description**: Google ADK agent provisioning multi-cloud edge routers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_b2b_adk_b2b_sdwan_orchestrator_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **B2B Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: b2b.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Multi-Cloud SD-WAN Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_b2b_adk_b2b_sdwan_orchestrator_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["B2B Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise SLA Credit Auditor (`nocode-b2b-sla-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `B2B SLA Specialist`
- **Division / Sub-Org**: `Enterprise SD-WAN & Managed Corporate Services`
- **Description**: Gemini Enterprise prompt spec agent validating SLA uptime agreements.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: b2b.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise SLA Credit Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Multi-Site SD-WAN & SASE Provisioner (`adk-b2b-sdwan-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `SD-WAN Lead Agent`
- **Division / Sub-Org**: `Private 5G, MEC & Industrial IoT Solutions`
- **Description**: Google ADK Python agent rendering ZTP templates and configuring Fortinet/Cisco SD-WAN nodes for enterprise branch networks.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `render_ztp_template()` — *Google ADK Tool / TMF674 Geographic Site Management* (Salesforce CPQ): Executes domain operations against Salesforce CPQ with input validation and audit telemetry.
- `deploy_fortimanager_node()` — *Google ADK Tool / TMF641 Service Ordering* (Fortinet FortiManager): Executes domain operations against Fortinet FortiManager with input validation and audit telemetry.
- `verify_ipsec_mesh()` — *Google ADK Tool / TMF639 Resource Inventory* (Cisco vManage): Executes domain operations against Cisco vManage with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce CPQ** [Database / Lakehouse] — Access Mode: `Read`
- **Fortinet FortiManager** [Database / Lakehouse] — Access Mode: `Read`
- **Cisco vManage** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Bank signs $1.2M annual SD-WAN agreement in Salesforce"]:::trigger
        TR_1["Location list parsed"]:::trigger
        TR_2["Branch CPE hardware plugged in by field team"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Multi-Site SD-WAN & SASE Provisioner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["render_ztp_template()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_1["deploy_fortimanager_node()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_ipsec_mesh()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CPQ<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Fortinet FortiManager<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Cisco vManage<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B RFQ CPQ & CapEx Architect (`adk-b2b-cpq-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `High` | **Role**: `CPQ Architect`
- **Division / Sub-Org**: `Enterprise SLA Engineering & VIP Operations`
- **Description**: Google ADK agent parsing 200-page enterprise RFQ PDFs, calculating fiber trenching CapEx, and requesting executive discount approvals.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_rfq_pdf()` — *Google ADK Tool / TMF620 Product Catalog* (Salesforce CPQ): Executes domain operations against Salesforce CPQ with input validation and audit telemetry.
- `calculate_gis_fiber_distance()` — *Google ADK Tool / TMF680 Recommendation* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.
- `compute_npv_irr()` — *Google ADK Tool / TMF622 Product Ordering* (Document AI): Executes domain operations against Document AI with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce CPQ** [Database / Lakehouse] — Access Mode: `Read`
- **SpatialNet GIS** [Database / Lakehouse] — Access Mode: `Read`
- **Document AI** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Sales Rep uploads PDF RFQ from logistics client"]:::trigger
        TR_1["Line items parsed"]:::trigger
        TR_2["Discount request exceeds 25% margin threshold"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["B2B RFQ CPQ & CapEx Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_rfq_pdf()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["calculate_gis_fiber_distance()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["compute_npv_irr()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CPQ<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SpatialNet GIS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Document AI<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Global IoT Fleet Telemetry Monitor (`adk-b2b-iot-fleet-monitor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `IoT Fleet Monitor Bot`
- **Division / Sub-Org**: `Enterprise Solution Architecture & CPQ Sales`
- **Description**: Monitors international container roaming profiles and triggers emergency maintenance for temperature-sensitive cargo breaches.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cisco_jasper_iot_action()` — *Google ADK Tool / TMF635 Usage Management* (Cisco Jasper IoT): Executes domain operations against Cisco Jasper IoT with input validation and audit telemetry.
- `query_cisco_jasper_iot()` — *Google ADK Tool / TMF688 Event Management* (Google Cloud IoT Core): Executes domain operations against Google Cloud IoT Core with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (Cisco Jasper IoT): Executes domain operations against Cisco Jasper IoT with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Cisco Jasper IoT** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud IoT Core** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["IoT SIM connects to Port of Rotterdam LTE-M network"]:::trigger
        TR_1["Container #CONT-8802 temperature rises above 4°C limit"]:::trigger
        TR_2["Alert raised"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Global IoT Fleet Telemetry Monitor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cisco_jasper_iot_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_cisco_jasper_iot()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Cisco Jasper IoT<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud IoT Core<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Private Corporate APN Provisioner (`adk-b2b-apn-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `APN Provisioning Agent`
- **Division / Sub-Org**: `Enterprise SD-WAN & Managed Corporate Services`
- **Description**: Google ADK agent configuring dedicated Access Point Names on 5G Core SMFs and allocating static enterprise IP pools.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `create_smf_dnn_entry()` — *Google ADK Tool / TMF641 Service Ordering* (Ericsson 5G SMF): Executes domain operations against Ericsson 5G SMF with input validation and audit telemetry.
- `assign_ip_subnet()` — *Google ADK Tool / TMF639 Resource Inventory* (Microsoft Intune): Executes domain operations against Microsoft Intune with input validation and audit telemetry.
- `push_intune_mdm_profile()` — *Google ADK Tool / TMF681 Communication* (Ericsson 5G SMF): Executes domain operations against Ericsson 5G SMF with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ericsson 5G SMF** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Intune** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Enterprise Admin requests 'apn.corp-finance.telecom.com'"]:::trigger
        TR_1["Subnet assigned"]:::trigger
        TR_2["APN live on SMF"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Private Corporate APN Provisioner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["create_smf_dnn_entry()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["assign_ip_subnet()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["push_intune_mdm_profile()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ericsson 5G SMF<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Intune<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise SLA Breach Auditor (`adk-b2b-sla-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `SLA Audit Specialist`
- **Division / Sub-Org**: `Private 5G, MEC & Industrial IoT Solutions`
- **Description**: Google ADK agent auditing network downtime logs against enterprise contracts to calculate and post bill credits.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_uptime_logs()` — *Google ADK Tool / TMF621 Trouble Ticket* (BigQuery Network Data Lake): Executes domain operations against BigQuery Network Data Lake with input validation and audit telemetry.
- `calculate_sla_penalty()` — *Google ADK Tool / TMF628 Performance Management* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.
- `post_sap_credit_memo()` — *Google ADK Tool / TMF678 Applied Billing Charge* (BigQuery Network Data Lake): Executes domain operations against BigQuery Network Data Lake with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Network Data Lake** [Analytics Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Enterprise Client files claim for 99.5% monthly uptime (Contract: 99.99%)"]:::trigger
        TR_1["Probe logs retrieved"]:::trigger
        TR_2["Breach confirmed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise SLA Breach Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_uptime_logs()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
        TL_1["calculate_sla_penalty()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_2["post_sap_credit_memo()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Network Data Lake<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B MSSP Threat Analyst (`adk-b2b-mssp-analyst`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `MSSP Threat Analyst Bot`
- **Division / Sub-Org**: `Enterprise SLA Engineering & VIP Operations`
- **Description**: Gemini Enterprise agent correlating security logs across multiple corporate clients to isolate global botnets and push firewall block rules.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_splunk_enterprise_security_action()` — *Google ADK Tool / TMF642 Alarm Management* (Splunk Enterprise Security): Executes domain operations against Splunk Enterprise Security with input validation and audit telemetry.
- `query_splunk_enterprise_security()` — *Google ADK Tool / TMF641 Service Ordering* (Palo Alto XSOAR): Executes domain operations against Palo Alto XSOAR with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF642 Alarm Management* (Splunk Enterprise Security): Executes domain operations against Splunk Enterprise Security with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Splunk Enterprise Security** [Database / Lakehouse] — Access Mode: `Read`
- **Palo Alto XSOAR** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Client Fortinet firewalls stream 50,000 EPS (events/sec)"]:::trigger
        TR_1["Brute force SSH attack detected on 4 separate client networks"]:::trigger
        TR_2["Global threat identified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["B2B MSSP Threat Analyst<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_splunk_enterprise_security_action()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["query_splunk_enterprise_security()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Splunk Enterprise Security<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Palo Alto XSOAR<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### NB-IoT Smart City Grid Provisioner (`adk-b2b-nbiot-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `NB-IoT Specialist`
- **Division / Sub-Org**: `Enterprise Solution Architecture & CPQ Sales`
- **Description**: Google ADK agent configuring eDRX power saving modes for 100,000 municipal smart water meters.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `bulk_register_nbiot_imei()` — *Google ADK Tool / TMF622 Product Ordering* (Software AG Cumulocity): Executes domain operations against Software AG Cumulocity with input validation and audit telemetry.
- `configure_edrx_timers()` — *Google ADK Tool / TMF641 Service Ordering* (Nokia HSS): Executes domain operations against Nokia HSS with input validation and audit telemetry.
- `setup_scada_webhook()` — *Google ADK Tool / TMF635 Usage Management* (Software AG Cumulocity): Executes domain operations against Software AG Cumulocity with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Software AG Cumulocity** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia HSS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["City of San Jose uploads 100,000 water meter IMEIs"]:::trigger
        TR_1["Profiles created"]:::trigger
        TR_2["Devices active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["NB-IoT Smart City Grid Provisioner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["bulk_register_nbiot_imei()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["configure_edrx_timers()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["setup_scada_webhook()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Software AG Cumulocity<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Nokia HSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Wireless Priority Service (WPS) Provisioner (`adk-b2b-wps-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `WPS Specialist`
- **Division / Sub-Org**: `Enterprise SD-WAN & Managed Corporate Services`
- **Description**: Google ADK agent provisioning ARP Level 1 emergency priority access for government responder mobile lines.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `validate_dhs_authorization()` — *Google ADK Tool / TMF622 Product Ordering* (DHS Government Portal): Executes domain operations against DHS Government Portal with input validation and audit telemetry.
- `update_hss_arp_level()` — *Google ADK Tool / TMF639 Resource Inventory* (Ericsson HSS): Executes domain operations against Ericsson HSS with input validation and audit telemetry.
- `test_cell_preemption()` — *Google ADK Tool / TMF641 Service Ordering* (DHS Government Portal): Executes domain operations against DHS Government Portal with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **DHS Government Portal** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson HSS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Department of Homeland Security submits WPS authorization code"]:::trigger
        TR_1["Authorization validated"]:::trigger
        TR_2["HSS updated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Wireless Priority Service (WPS) Provisioner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["validate_dhs_authorization()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["update_hss_arp_level()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["test_cell_preemption()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["DHS Government Portal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ericsson HSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Corporate Mobility Onboarding Assistant (`adk-b2b-mobility-admin`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Mobility Admin Bot`
- **Division / Sub-Org**: `Private 5G, MEC & Industrial IoT Solutions`
- **Description**: Processes bulk Workday CSV files to email eSIM QR codes to new corporate employees.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_workday_hr_system_action()` — *Google ADK Tool / TMF622 Product Ordering* (Workday HR System): Executes domain operations against Workday HR System with input validation and audit telemetry.
- `query_workday_hr_system()` — *Google ADK Tool / TMF681 Communication* (Thales SM-DP+): Executes domain operations against Thales SM-DP+ with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Workday HR System): Executes domain operations against Workday HR System with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday HR System** [Database / Lakehouse] — Access Mode: `Read`
- **Thales SM-DP+** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["HR Admin uploads Workday CSV file with 50 new hire lines"]:::trigger
        TR_1["Order batch created"]:::trigger
        TR_2["eSIMs claimed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Corporate Mobility Onboarding Assistant<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_workday_hr_system_action()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["query_workday_hr_system()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday HR System<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Thales SM-DP+<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Subsea Optical Interconnect Orchestrator (`adk-b2b-subsea-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `Subsea Orchestrator`
- **Division / Sub-Org**: `Enterprise SLA Engineering & VIP Operations`
- **Description**: Google ADK agent reconfiguring subsea line terminal equipment to scale Trans-Pacific bandwidth on-demand.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `reconfigure_slte_transponder()` — *Google ADK Tool / TMF641 Service Ordering* (Ciena Waveserver 5): Executes domain operations against Ciena Waveserver 5 with input validation and audit telemetry.
- `allocate_100g_wave()` — *Google ADK Tool / TMF639 Resource Inventory* (SubCom SLTE): Executes domain operations against SubCom SLTE with input validation and audit telemetry.
- `emit_hourly_usage_billing()` — *Google ADK Tool / TMF635 Usage Management* (Ciena Waveserver 5): Executes domain operations against Ciena Waveserver 5 with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ciena Waveserver 5** [Database / Lakehouse] — Access Mode: `Read`
- **SubCom SLTE** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["AWS API requests subsea expansion on Trans-Pacific cable"]:::trigger
        TR_1["Capacity validated"]:::trigger
        TR_2["Channels active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Subsea Optical Interconnect Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["reconfigure_slte_transponder()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["allocate_100g_wave()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["emit_hourly_usage_billing()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ciena Waveserver 5<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SubCom SLTE<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise B2B Contract SLA Reviewer (`nocode-b2b-contract-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `B2B Contract Auditor`
- **Division / Sub-Org**: `Enterprise Solution Architecture & CPQ Sales`
- **Description**: Gemini Enterprise prompt spec agent analyzing enterprise service contracts in OneDrive to verify custom SLA commitments and auto-flag billing penalty clauses.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Bank signs $1.2M annual SD-WAN agreement in Salesforce"]:::trigger
        TR_1["Location list parsed"]:::trigger
        TR_2["Branch CPE hardware plugged in by field team"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise B2B Contract SLA Reviewer<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B Enterprise RFP Lead Triager (`nocode-b2b-lead-triage`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `RFP Lead Evaluator`
- **Division / Sub-Org**: `Enterprise SD-WAN & Managed Corporate Services`
- **Description**: No-Code agent querying BigQuery B2B pipeline metrics to score incoming enterprise RFPs and post adaptive card alerts for high-value quotes in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Sales Rep uploads PDF RFQ from logistics client"]:::trigger
        TR_1["Line items parsed"]:::trigger
        TR_2["Discount request exceeds 25% margin threshold"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["B2B Enterprise RFP Lead Triager<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B Service Level Agreement Reporter (`nocode-b2b-sla-reporter`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Executive SLA Reporter`
- **Division / Sub-Org**: `Private 5G, MEC & Industrial IoT Solutions`
- **Description**: No-Code agent cross-referencing BigQuery network outage logs against OneDrive client SLA templates to generate monthly executive compliance reports.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Enterprise Client files claim for 99.5% monthly uptime (Contract: 99.99%)"]:::trigger
        TR_1["Probe logs retrieved"]:::trigger
        TR_2["Breach confirmed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["B2B Service Level Agreement Reporter<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="security"></a>
# Cybersecurity & Threat Intelligence (SEC)

**Total Agents**: 15 &bull; **Divisions**: 4

### DDoS Volumetric Scrubber (`adk-sec-ddos-scrubber`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `DDoS Mitigation Specialist`
- **Division / Sub-Org**: `Security Operations Center (SOC) & Threat Defense`
- **Description**: Google ADK agent triggering automated BGP scrubbing.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_security_adk_sec_ddos_scrubber_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **SECURITY Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: security.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["DDoS Volumetric Scrubber<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_security_adk_sec_ddos_scrubber_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["SECURITY Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Cloud Security Posture Auditor (`nocode-sec-cspm-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `CSPM Specialist`
- **Division / Sub-Org**: `Subscriber Identity, Anti-Fraud & Zero-Trust IAM`
- **Description**: Gemini Enterprise prompt spec agent scanning cloud bucket permissions.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: security.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Cloud Security Posture Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Autonomous DDoS BGP Flowspec Mitigator (`adk-sec-ddos-mitigator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `DDoS Defense Lead`
- **Division / Sub-Org**: `Telecom Signaling & 5G Infrastructure Security`
- **Description**: Google ADK Python agent detecting 800 Gbps SYN floods and pushing BGP Flowspec rules to Tier-1 carrier peers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_netflow_volume()` — *Google ADK Tool / TMF688 Event Management* (NETSCOUT Arbor Sightline): Executes domain operations against NETSCOUT Arbor Sightline with input validation and audit telemetry.
- `push_bgp_flowspec_rule()` — *Google ADK Tool / TMF641 Service Ordering* (Juniper MX Routers): Executes domain operations against Juniper MX Routers with input validation and audit telemetry.
- `divert_to_scrubbing_center()` — *Google ADK Tool / TMF639 Resource Inventory* (Radware DefensePro): Executes domain operations against Radware DefensePro with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **NETSCOUT Arbor Sightline** [Database / Lakehouse] — Access Mode: `Read`
- **Juniper MX Routers** [Database / Lakehouse] — Access Mode: `Read`
- **Radware DefensePro** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Arbor Sightline detects 800 Gbps SYN flood targeting 198.51.100.1"]:::trigger
        TR_1["Alert raised"]:::trigger
        TR_2["Flowspec active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Autonomous DDoS BGP Flowspec Mitigator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_netflow_volume()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["push_bgp_flowspec_rule()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["divert_to_scrubbing_center()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["NETSCOUT Arbor Sightline<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Juniper MX Routers<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Radware DefensePro<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Rogue Base Station / IMSI Catcher Hunter (`adk-sec-rogue-tower-hunter`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `RF Threat Hunter`
- **Division / Sub-Org**: `Cyber Governance, Risk & SAIF AI Compliance`
- **Description**: Google ADK agent triangulating fake cell towers from A5/0 cipher downgrade reports and notifying law enforcement.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `triangulate_rf_vectors()` — *Google ADK Tool / TMF642 Alarm Management* (Rohde & Schwarz Testing): Executes domain operations against Rohde & Schwarz Testing with input validation and audit telemetry.
- `block_handover_to_pci()` — *Google ADK Tool / TMF639 Resource Inventory* (Nokia NetAct): Executes domain operations against Nokia NetAct with input validation and audit telemetry.
- `dispatch_law_enforcement_api()` — *Google ADK Tool / TMF681 Communication* (Rohde & Schwarz Testing): Executes domain operations against Rohde & Schwarz Testing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Rohde & Schwarz Testing** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia NetAct** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["20 handsets report unencrypted A5/0 cipher downgrade in downtown area"]:::trigger
        TR_1["Anomaly flagged"]:::trigger
        TR_2["Location pinpointed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Rogue Base Station / IMSI Catcher Hunter<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["triangulate_rf_vectors()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["block_handover_to_pci()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["dispatch_law_enforcement_api()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Rohde & Schwarz Testing<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Nokia NetAct<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Zero-Trust API Token Quarantiner (`adk-sec-token-quarantiner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Token Security Agent`
- **Division / Sub-Org**: `Security Operations Center (SOC) & Threat Defense`
- **Description**: Google ADK agent blacklisting compromised OAuth JWT tokens globally in under 100ms.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `detect_travel_anomaly()` — *Google ADK Tool / TMF642 Alarm Management* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.
- `blacklist_jwt_jti()` — *Google ADK Tool / TMF641 Service Ordering* (Okta Identity): Executes domain operations against Okta Identity with input validation and audit telemetry.
- `terminate_user_session()` — *Google ADK Tool / TMF621 Trouble Ticket* (Redis Enterprise): Executes domain operations against Redis Enterprise with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`
- **Okta Identity** [Database / Lakehouse] — Access Mode: `Read`
- **Redis Enterprise** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Apigee detects admin API token used simultaneously from US and Russia"]:::trigger
        TR_1["Breach alert raised"]:::trigger
        TR_2["Token blacklisted"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Zero-Trust API Token Quarantiner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["detect_travel_anomaly()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["blacklist_jwt_jti()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["terminate_user_session()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Okta Identity<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Redis Enterprise<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### SIM Box & Grey Route Hunter (`adk-sec-simbox-hunter`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `SIM Box Hunter Bot`
- **Division / Sub-Org**: `Subscriber Identity, Anti-Fraud & Zero-Trust IAM`
- **Description**: Gemini Enterprise agent identifying GSM gateways and suspending IMSIs on HSS within 15 minutes of activation.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_subex_roc_fraud_engine_action()` — *Google ADK Tool / TMF635 Usage Management* (Subex ROC Fraud Engine): Executes domain operations against Subex ROC Fraud Engine with input validation and audit telemetry.
- `query_subex_roc_fraud_engine()` — *Google ADK Tool / TMF641 Service Ordering* (Ericsson HSS): Executes domain operations against Ericsson HSS with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (Subex ROC Fraud Engine): Executes domain operations against Subex ROC Fraud Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Subex ROC Fraud Engine** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson HSS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["50 SIMs on same cell tower make 100% outbound calls with zero inbound calls"]:::trigger
        TR_1["Fraud Score > 0.95"]:::trigger
        TR_2["SIMs suspended"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["SIM Box & Grey Route Hunter<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_subex_roc_fraud_engine_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_subex_roc_fraud_engine()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Subex ROC Fraud Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ericsson HSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Infrastructure Ransomware Micro-Isolator (`adk-sec-ransomware-isolator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `SOAR Containment Lead`
- **Division / Sub-Org**: `Telecom Signaling & 5G Infrastructure Security`
- **Description**: Google ADK agent isolating infected billing server VLANs via VMware NSX in under 30 seconds to contain ransomware.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `isolate_nsx_vlan()` — *Google ADK Tool / TMF642 Alarm Management* (CrowdStrike Falcon): Executes domain operations against CrowdStrike Falcon with input validation and audit telemetry.
- `trigger_rubrik_restore()` — *Google ADK Tool / TMF641 Service Ordering* (VMware NSX-T): Executes domain operations against VMware NSX-T with input validation and audit telemetry.
- `notify_soc_commander()` — *Google ADK Tool / TMF639 Resource Inventory* (Rubrik Vault): Executes domain operations against Rubrik Vault with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **CrowdStrike Falcon** [Database / Lakehouse] — Access Mode: `Read`
- **VMware NSX-T** [Database / Lakehouse] — Access Mode: `Read`
- **Rubrik Vault** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["CrowdStrike detects unauthorized file encryption on Billing Server #42"]:::trigger
        TR_1["EDR alert raised"]:::trigger
        TR_2["VLAN isolated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Infrastructure Ransomware Micro-Isolator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["isolate_nsx_vlan()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["trigger_rubrik_restore()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["notify_soc_commander()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["CrowdStrike Falcon<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["VMware NSX-T<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Rubrik Vault<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### PAM SSH Key Rotation Specialist (`adk-sec-pam-key-rotator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `PAM Specialist`
- **Division / Sub-Org**: `Cyber Governance, Risk & SAIF AI Compliance`
- **Description**: Google ADK agent rotating 90-day SSH keys across 10,000 Linux core routers using CyberArk and Ansible Tower.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `generate_rsa_keypair()` — *Google ADK Tool / TMF688 Event Management* (CyberArk PAM): Executes domain operations against CyberArk PAM with input validation and audit telemetry.
- `run_ansible_key_push()` — *Google ADK Tool / TMF641 Service Ordering* (HashiCorp Vault): Executes domain operations against HashiCorp Vault with input validation and audit telemetry.
- `revoke_old_vault_key()` — *Google ADK Tool / TMF681 Communication* (Ansible Tower): Executes domain operations against Ansible Tower with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **CyberArk PAM** [Database / Lakehouse] — Access Mode: `Read`
- **HashiCorp Vault** [Database / Lakehouse] — Access Mode: `Read`
- **Ansible Tower** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Quarterly compliance schedule executes"]:::trigger
        TR_1["Key list identified"]:::trigger
        TR_2["New key injected"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["PAM SSH Key Rotation Specialist<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["generate_rsa_keypair()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["run_ansible_key_push()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["revoke_old_vault_key()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["CyberArk PAM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["HashiCorp Vault<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Ansible Tower<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Customer PII Data Loss Prevention Guardian (`adk-sec-dlp-guardian`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `DLP Guardian Bot`
- **Division / Sub-Org**: `Security Operations Center (SOC) & Threat Defense`
- **Description**: Terminates rogue SQL database queries attempting to dump subscriber PII tables and locks compromised accounts.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_imperva_securesphere_action()` — *Google ADK Tool / TMF688 Event Management* (Imperva SecureSphere): Executes domain operations against Imperva SecureSphere with input validation and audit telemetry.
- `query_imperva_securesphere()` — *Google ADK Tool / TMF641 Service Ordering* (Oracle Database Vault): Executes domain operations against Oracle Database Vault with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF621 Trouble Ticket* (Imperva SecureSphere): Executes domain operations against Imperva SecureSphere with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Imperva SecureSphere** [Database / Lakehouse] — Access Mode: `Read`
- **Oracle Database Vault** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Contractor account executes SELECT * FROM subscriber_pii LIMIT 5000000"]:::trigger
        TR_1["DLP alert raised"]:::trigger
        TR_2["Session killed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Customer PII Data Loss Prevention Guardian<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_imperva_securesphere_action()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["query_imperva_securesphere()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Imperva SecureSphere<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Oracle Database Vault<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 5G AKA Vector Security Shield (`adk-sec-aka-shield`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `5G AKA Security Agent`
- **Division / Sub-Org**: `Subscriber Identity, Anti-Fraud & Zero-Trust IAM`
- **Description**: Google ADK agent freezing 5G AKA vector generation upon brute-force MAC failure detection and triggering USIM re-keying.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `freeze_aka_vector_gen()` — *Google ADK Tool / TMF642 Alarm Management* (Nokia AUSF): Executes domain operations against Nokia AUSF with input validation and audit telemetry.
- `trigger_usim_ota_rekey()` — *Google ADK Tool / TMF641 Service Ordering* (Ericsson ARPF): Executes domain operations against Ericsson ARPF with input validation and audit telemetry.
- `log_5g_security_event()` — *Google ADK Tool / TMF639 Resource Inventory* (Thales OTA): Executes domain operations against Thales OTA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Nokia AUSF** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson ARPF** [Database / Lakehouse] — Access Mode: `Read`
- **Thales OTA** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["AUSF registers 1,000 AUTH_FAILURE responses for single SUPI in 1 minute"]:::trigger
        TR_1["Anomaly alert raised"]:::trigger
        TR_2["Temporary block active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G AKA Vector Security Shield<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["freeze_aka_vector_gen()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["trigger_usim_ota_rekey()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["log_5g_security_event()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Nokia AUSF<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ericsson ARPF<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Thales OTA<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Zero-Day Edge Kernel Patch Automator (`adk-sec-patch-automator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Patch Automation Agent`
- **Division / Sub-Org**: `Telecom Signaling & 5G Infrastructure Security`
- **Description**: Google ADK agent applying live kernel Kpatch updates across 5,000 edge MEC nodes without rebooting active workloads.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `scan_kernel_cve()` — *Google ADK Tool / TMF639 Resource Inventory* (Tenable.io): Executes domain operations against Tenable.io with input validation and audit telemetry.
- `deploy_kpatch_binary()` — *Google ADK Tool / TMF641 Service Ordering* (Red Hat Ansible): Executes domain operations against Red Hat Ansible with input validation and audit telemetry.
- `verify_patch_status()` — *Google ADK Tool / TMF681 Communication* (Qualys Cloud): Executes domain operations against Qualys Cloud with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Tenable.io** [Database / Lakehouse] — Access Mode: `Read`
- **Red Hat Ansible** [Database / Lakehouse] — Access Mode: `Read`
- **Qualys Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["NIST publishes CVE-2026-8801 (CVSS Score: 9.8 Critical)"]:::trigger
        TR_1["Vulnerable node list generated"]:::trigger
        TR_2["Kpatch completed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Zero-Day Edge Kernel Patch Automator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["scan_kernel_cve()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["deploy_kpatch_binary()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_patch_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Tenable.io<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Red Hat Ansible<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Qualys Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### STIX / TAXII Threat Intelligence Syncer (`adk-sec-threat-intel-syncer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Threat Intel Bot`
- **Division / Sub-Org**: `Cyber Governance, Risk & SAIF AI Compliance`
- **Description**: Ingests STIX 2.1 IOC threat feeds from CISA/MISP and pushes dynamic blocklists to Palo Alto Panorama.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_anomali_threatstream_action()` — *Google ADK Tool / TMF642 Alarm Management* (Anomali ThreatStream): Executes domain operations against Anomali ThreatStream with input validation and audit telemetry.
- `query_anomali_threatstream()` — *Google ADK Tool / TMF674 Geographic Location Management* (Palo Alto Panorama): Executes domain operations against Palo Alto Panorama with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (Anomali ThreatStream): Executes domain operations against Anomali ThreatStream with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Anomali ThreatStream** [Event Stream] — Access Mode: `Stream Ingest`
- **Palo Alto Panorama** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["MISP Threat Exchange pushes 2,000 new malicious IP/domain IOCs"]:::trigger
        TR_1["IOCs parsed"]:::trigger
        TR_2["Policy commit ready"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["STIX / TAXII Threat Intelligence Syncer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_anomali_threatstream_action()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["query_anomali_threatstream()<br/><i>Google ADK Tool / TMF674 Geographic Location Management</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Anomali ThreatStream<br/><i>Event Stream (Stream Ingest)</i>"]:::data
        DS_1["Palo Alto Panorama<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Sim Swap & Telecom Fraud Alerting Bot (`nocode-security-fraud-alerting`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `High` | **Role**: `Fraud Alerting Analyst`
- **Division / Sub-Org**: `Security Operations Center (SOC) & Threat Defense`
- **Description**: Gemini Enterprise prompt spec agent querying anomalous SIM swap velocity in BigQuery and dispatching high-priority alerts in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["20 handsets report unencrypted A5/0 cipher downgrade in downtown area"]:::trigger
        TR_1["Anomaly flagged"]:::trigger
        TR_2["Location pinpointed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Sim Swap & Telecom Fraud Alerting Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Zero Trust Access Policy Auditor (`nocode-security-policy-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `IAM Policy Auditor`
- **Division / Sub-Org**: `Subscriber Identity, Anti-Fraud & Zero-Trust IAM`
- **Description**: No-Code agent searching security architecture policies in OneDrive and answering IAM queries in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.get_channel_history` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["50 SIMs on same cell tower make 100% outbound calls with zero inbound calls"]:::trigger
        TR_1["Fraud Score > 0.95"]:::trigger
        TR_2["SIMs suspended"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Zero Trust Access Policy Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.get_channel_history<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Network Vulnerability & CVE Impact Reporter (`nocode-security-vulnerability-reporter`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Vulnerability Audit Bot`
- **Division / Sub-Org**: `Telecom Signaling & 5G Infrastructure Security`
- **Description**: No-Code agent cross-referencing BigQuery network patch scans against CVE severity bulletins in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Arbor Sightline detects 800 Gbps SYN flood targeting 198.51.100.1"]:::trigger
        TR_1["Alert raised"]:::trigger
        TR_2["Flowspec active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Network Vulnerability & CVE Impact Reporter<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="cloud_it"></a>
# Cloud & IT Infrastructure (CLOUD)

**Total Agents**: 23 &bull; **Divisions**: 4

### FinOps Resource Rightsizer (`adk-cloud-finops-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `FinOps Optimization Specialist`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Google ADK agent downsizing idle cloud compute instances.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cloud_it_adk_cloud_finops_optimizer_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **CLOUD_IT Core API** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: cloud_it.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["FinOps Resource Rightsizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cloud_it_adk_cloud_finops_optimizer_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["CLOUD_IT Core API<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### ITSM Incident Severity Escalator (`nocode-cloud-itsm-escalator`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `ITSM Escalation Specialist`
- **Division / Sub-Org**: `Core Telco IT & Database Modernization`
- **Description**: Gemini Enterprise prompt spec agent categorizing incident tickets.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Kafka Event Topic: cloud_it.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["ITSM Incident Severity Escalator<br/><i>Model: Gemini Enterprise</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### GKE Multi-Cloud Cluster Spot Autoscaler (`adk-cloud-k8s-autoscaler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `K8s Autoscaling Lead`
- **Division / Sub-Org**: `Application Modernization & DevSecOps`
- **Description**: Google ADK Python agent consolidating GKE pod workloads onto Spot VMs to cut cloud compute bill by 42%.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_cluster_cpu()` — *Google ADK Tool / TMF688 Event Management* (Google Cloud Monitoring): Executes domain operations against Google Cloud Monitoring with input validation and audit telemetry.
- `provision_spot_nodepool()` — *Google ADK Tool / TMF641 Service Ordering* (GKE API): Executes domain operations against GKE API with input validation and audit telemetry.
- `drain_ondemand_nodes()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Kubecost): Executes domain operations against Kubecost with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Monitoring** [Analytics Lakehouse] — Access Mode: `Read`
- **GKE API** [Database / Lakehouse] — Access Mode: `Read`
- **Kubecost** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["GKE metrics detect 65% idle CPU capacity across 200 nodes"]:::trigger
        TR_1["Right-sizing plan generated"]:::trigger
        TR_2["Pods rescheduled on Spot VMs"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["GKE Multi-Cloud Cluster Spot Autoscaler<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_cluster_cpu()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["provision_spot_nodepool()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["drain_ondemand_nodes()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Monitoring<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["GKE API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Kubecost<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Hybrid Cloud Spanner Replicator (`adk-cloud-db-replicator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Replication Agent`
- **Division / Sub-Org**: `IT Operations & Infrastructure Engineering (ITSM)`
- **Description**: Google ADK agent managing CDC mutation streams from Oracle DB to Google Cloud Spanner for zero RPO disaster recovery.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_cdc_stream_lag()` — *Google ADK Tool / TMF688 Event Management* (Oracle GoldenGate): Executes domain operations against Oracle GoldenGate with input validation and audit telemetry.
- `apply_spanner_mutations()` — *Google ADK Tool / TMF639 Resource Inventory* (Google Cloud Spanner): Executes domain operations against Google Cloud Spanner with input validation and audit telemetry.
- `verify_rpo_compliance()` — *Google ADK Tool / TMF628 Performance Management* (Pub/Sub): Executes domain operations against Pub/Sub with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Oracle GoldenGate** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud Spanner** [Analytics Lakehouse] — Access Mode: `Read`
- **Pub/Sub** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Oracle GoldenGate captures redolog changes"]:::trigger
        TR_1["Delta stream received"]:::trigger
        TR_2["Replication complete"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Hybrid Cloud Spanner Replicator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_cdc_stream_lag()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["apply_spanner_mutations()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["verify_rpo_compliance()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Oracle GoldenGate<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud Spanner<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Pub/Sub<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 5G MEC Edge Application Deployer (`adk-cloud-mec-deployer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `MEC Specialist`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Google ADK agent deploying edge AI container workloads onto Google Distributed Cloud Edge nodes with NVIDIA GPU slicing.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `allocate_nvidia_mig_slice()` — *Google ADK Tool / TMF641 Service Ordering* (Google Distributed Cloud Edge): Executes domain operations against Google Distributed Cloud Edge with input validation and audit telemetry.
- `deploy_anthos_edge_pod()` — *Google ADK Tool / TMF639 Resource Inventory* (NVIDIA MIG): Executes domain operations against NVIDIA MIG with input validation and audit telemetry.
- `configure_upf_local_breakout()` — *Google ADK Tool / TMF641 Service Ordering* (Ericsson UPF): Executes domain operations against Ericsson UPF with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Distributed Cloud Edge** [Analytics Lakehouse] — Access Mode: `Read`
- **NVIDIA MIG** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson UPF** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Automotive OEM submits Container Image to Telco Edge Registry"]:::trigger
        TR_1["Security gate passed"]:::trigger
        TR_2["Container active on MEC"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G MEC Edge Application Deployer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["allocate_nvidia_mig_slice()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["deploy_anthos_edge_pod()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["configure_upf_local_breakout()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Distributed Cloud Edge<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["NVIDIA MIG<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Ericsson UPF<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Terraform IaC Drift Auditor (`adk-cloud-iac-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `IaC Auditor Bot`
- **Division / Sub-Org**: `Core Telco IT & Database Modernization`
- **Description**: Gemini Enterprise agent detecting console configuration drift and executing `terraform apply` to restore GitOps state.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_hashicorp_terraform_cloud_action()` — *Google ADK Tool / TMF642 Alarm Management* (HashiCorp Terraform Cloud): Executes domain operations against HashiCorp Terraform Cloud with input validation and audit telemetry.
- `query_hashicorp_terraform_cloud()` — *Google ADK Tool / TMF639 Resource Inventory* (GCP Audit Logs): Executes domain operations against GCP Audit Logs with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF641 Service Ordering* (HashiCorp Terraform Cloud): Executes domain operations against HashiCorp Terraform Cloud with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **HashiCorp Terraform Cloud** [Analytics Lakehouse] — Access Mode: `Read`
- **GCP Audit Logs** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Cloud Audit Logs detect manual firewall rule edit in GCP Console"]:::trigger
        TR_1["Drift alert raised"]:::trigger
        TR_2["Corrective plan generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Terraform IaC Drift Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_hashicorp_terraform_cloud_action()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["query_hashicorp_terraform_cloud()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["HashiCorp Terraform Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["GCP Audit Logs<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Oracle-to-Spanner AI Schema Migrator (`adk-cloud-db-migrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `DB Migration Agent`
- **Division / Sub-Org**: `Application Modernization & DevSecOps`
- **Description**: Google ADK agent translating legacy Oracle PL/SQL DDL and procedures to Cloud Spanner DDL.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `extract_oracle_ddl()` — *Google ADK Tool / TMF639 Resource Inventory* (Google Cloud DMS): Executes domain operations against Google Cloud DMS with input validation and audit telemetry.
- `translate_plsql_to_spanner()` — *Google ADK Tool / TMF641 Service Ordering* (Oracle 19c): Executes domain operations against Oracle 19c with input validation and audit telemetry.
- `validate_dual_write_hash()` — *Google ADK Tool / TMF639 Resource Inventory* (Cloud Spanner): Executes domain operations against Cloud Spanner with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud DMS** [Analytics Lakehouse] — Access Mode: `Read`
- **Oracle 19c** [Database / Lakehouse] — Access Mode: `Read`
- **Cloud Spanner** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Database Modernization project sprint kickoff"]:::trigger
        TR_1["DDL extracted"]:::trigger
        TR_2["Spanner DDL deployed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Oracle-to-Spanner AI Schema Migrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["extract_oracle_ddl()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["translate_plsql_to_spanner()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["validate_dual_write_hash()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud DMS<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Oracle 19c<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Cloud Spanner<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cloud Storage & VM FinOps Cleaner (`adk-cloud-finops-cleaner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `FinOps Cleaner Bot`
- **Division / Sub-Org**: `IT Operations & Infrastructure Engineering (ITSM)`
- **Description**: Identifies unattached persistent disks and idle dev VMs, giving owner 24-hour warning before deletion.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_gcp_asset_inventory_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (GCP Asset Inventory): Executes domain operations against GCP Asset Inventory with input validation and audit telemetry.
- `query_gcp_asset_inventory()` — *Google ADK Tool / TMF681 Communication* (Slack Enterprise): Executes domain operations against Slack Enterprise with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (GCP Asset Inventory): Executes domain operations against GCP Asset Inventory with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **GCP Asset Inventory** [Database / Lakehouse] — Access Mode: `Read`
- **Slack Enterprise** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Nightly FinOps scan executes across GCP and AWS accounts"]:::trigger
        TR_1["Abandoned assets listed"]:::trigger
        TR_2["24-hour timeout expires with no response"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Cloud Storage & VM FinOps Cleaner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_gcp_asset_inventory_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_gcp_asset_inventory()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["GCP Asset Inventory<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Slack Enterprise<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### ETSI MANO VNF Lifecycle Manager (`adk-cloud-vnf-lifecycle-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `VNF Lifecycle Agent`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Google ADK agent executing hitless Blue-Green VNF package upgrades for virtual Session Border Controllers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `instantiate_green_vnf()` — *Google ADK Tool / TMF641 Service Ordering* (OpenStack Tacker): Executes domain operations against OpenStack Tacker with input validation and audit telemetry.
- `migrate_sip_trunks()` — *Google ADK Tool / TMF639 Resource Inventory* (ETSI MANO): Executes domain operations against ETSI MANO with input validation and audit telemetry.
- `teardown_blue_vnf()` — *Google ADK Tool / TMF641 Service Ordering* (Cisco ESC): Executes domain operations against Cisco ESC with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **OpenStack Tacker** [Database / Lakehouse] — Access Mode: `Read`
- **ETSI MANO** [Database / Lakehouse] — Access Mode: `Read`
- **Cisco ESC** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Oracle vSBC release 9.2 ready in MANO catalog"]:::trigger
        TR_1["Image staged"]:::trigger
        TR_2["Green instance healthy"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["ETSI MANO VNF Lifecycle Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["instantiate_green_vnf()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["migrate_sip_trunks()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["teardown_blue_vnf()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["OpenStack Tacker<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["ETSI MANO<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Cisco ESC<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cloud IAM Least Privilege Auditor (`adk-cloud-iam-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `IAM Auditor Bot`
- **Division / Sub-Org**: `Core Telco IT & Database Modernization`
- **Description**: Identifies overly-permissive Cloud IAM roles and replaces them with minimal granular permissions.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_gcp_iam_recommender_action()` — *Google ADK Tool / TMF639 Resource Inventory* (GCP IAM Recommender): Executes domain operations against GCP IAM Recommender with input validation and audit telemetry.
- `query_gcp_iam_recommender()` — *Google ADK Tool / TMF680 Recommendation* (GCP Resource Manager): Executes domain operations against GCP Resource Manager with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF641 Service Ordering* (GCP IAM Recommender): Executes domain operations against GCP IAM Recommender with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **GCP IAM Recommender** [Database / Lakehouse] — Access Mode: `Read`
- **GCP Resource Manager** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Weekly Cloud IAM recommender job executes"]:::trigger
        TR_1["Excessive roles identified"]:::trigger
        TR_2["Replacement plan approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Cloud IAM Least Privilege Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_gcp_iam_recommender_action()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["query_gcp_iam_recommender()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["GCP IAM Recommender<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["GCP Resource Manager<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Artifact Registry Container Security Shield (`adk-cloud-container-shield`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Container Security Agent`
- **Division / Sub-Org**: `Application Modernization & DevSecOps`
- **Description**: Google ADK agent scanning Docker images for CVEs and setting Binary Authorization policies to block unpatched containers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `scan_container_image()` — *Google ADK Tool / TMF642 Alarm Management* (Google Artifact Registry): Executes domain operations against Google Artifact Registry with input validation and audit telemetry.
- `set_binary_authorization_deny()` — *Google ADK Tool / TMF641 Service Ordering* (Google Binary Authorization): Executes domain operations against Google Binary Authorization with input validation and audit telemetry.
- `create_jira_fix_ticket()` — *Google ADK Tool / TMF681 Communication* (Trivy): Executes domain operations against Trivy with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Artifact Registry** [Database / Lakehouse] — Access Mode: `Read`
- **Google Binary Authorization** [Database / Lakehouse] — Access Mode: `Read`
- **Trivy** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Developer pushes new billing image `billing-service:v3.2`"]:::trigger
        TR_1["Scan detects High/Critical CVE-2026-1192 in base OS image"]:::trigger
        TR_2["Binary Authorization blocked"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Artifact Registry Container Security Shield<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["scan_container_image()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["set_binary_authorization_deny()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["create_jira_fix_ticket()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Artifact Registry<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Binary Authorization<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Trivy<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Anthos Service Mesh Topology Optimizer (`adk-cloud-mesh-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Mesh Optimizer Agent`
- **Division / Sub-Org**: `IT Operations & Infrastructure Engineering (ITSM)`
- **Description**: Google ADK agent configuring same-zone Envoy proxy routing in Anthos Service Mesh to reduce gRPC latency to < 1ms.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `trace_grpc_latency()` — *Google ADK Tool / TMF628 Performance Management* (Anthos Service Mesh): Executes domain operations against Anthos Service Mesh with input validation and audit telemetry.
- `apply_istio_destination_rule()` — *Google ADK Tool / TMF641 Service Ordering* (Google Cloud Trace): Executes domain operations against Google Cloud Trace with input validation and audit telemetry.
- `verify_mtls_strict()` — *Google ADK Tool / TMF628 Performance Management* (Anthos Service Mesh): Executes domain operations against Anthos Service Mesh with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Anthos Service Mesh** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud Trace** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Jaeger / Cloud Trace reports 15ms latency between Order and Inventory microservices"]:::trigger
        TR_1["Cross-zone hops identified"]:::trigger
        TR_2["DestinationRule active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Anthos Service Mesh Topology Optimizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["trace_grpc_latency()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["apply_istio_destination_rule()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_mtls_strict()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Anthos Service Mesh<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud Trace<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cloud FinOps & Infrastructure Cost Advisor (`nocode-cloudit-finops-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `FinOps Cost Analyst`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Gemini Enterprise prompt spec agent analyzing BigQuery cloud billing exports to post weekly cost optimization tips in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["GKE metrics detect 65% idle CPU capacity across 200 nodes"]:::trigger
        TR_1["Right-sizing plan generated"]:::trigger
        TR_2["Pods rescheduled on Spot VMs"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Cloud FinOps & Infrastructure Cost Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### VM Patching & Compliance Coordinator (`nocode-cloudit-patch-coordinator`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Low` | **Role**: `Patch Compliance Specialist`
- **Division / Sub-Org**: `Core Telco IT & Database Modernization`
- **Description**: No-Code agent cross-referencing OneDrive OS patch standards with Teams maintenance notifications for sysadmins.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Automotive OEM submits Container Image to Telco Edge Registry"]:::trigger
        TR_1["Security gate passed"]:::trigger
        TR_2["Container active on MEC"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["VM Patching & Compliance Coordinator<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Data Center Storage Capacity Planner (`nocode-cloudit-capacity-planner`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Storage Capacity Analyst`
- **Division / Sub-Org**: `Application Modernization & DevSecOps`
- **Description**: No-Code agent querying SAN/NAS telemetry in BigQuery and comparing growth rates against OneDrive forecast models.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Oracle GoldenGate captures redolog changes"]:::trigger
        TR_1["Delta stream received"]:::trigger
        TR_2["Replication complete"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Data Center Storage Capacity Planner<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise IT Hybrid Cloud Capacity Planner (`adk-cloud-it-capacity-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `IT Capacity Planning Specialist`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Google ADK Python agent modeling multi-cloud Kubernetes node pool requirements and forecasting quarterly compute expansion.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cloud_it_capacity_planning()` — *Google ADK Tool / TMF628 Performance Management* (Google Cloud Monitoring): Executes domain operations against Google Cloud Monitoring with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Monitoring** [Analytics Lakehouse] — Access Mode: `Read`
- **Datadog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Continuous telemetry stream from hybrid cloud environments"]:::trigger
        TR_1["Telemetry aggregation completes"]:::trigger
        TR_2["Capacity thresholds projected to breach in under 60 days"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise IT Hybrid Cloud Capacity Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cloud_it_capacity_planning()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Monitoring<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Datadog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise Application Solution Architect (`adk-cloud-app-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Enterprise Application Architect`
- **Division / Sub-Org**: `Application Modernization & DevSecOps`
- **Description**: Google ADK Python agent synthesizing ODA-compliant microservice schemas, OpenAPI contracts, and service mesh routing rules.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_enterprise_app_architecture_design()` — *Google ADK Tool / TMF620 Product Catalog Management* (Backstage Portal): Executes domain operations against Backstage Portal with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Backstage Portal** [Database / Lakehouse] — Access Mode: `Read`
- **GitLab CI** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["New digital service product requirement submitted in catalog"]:::trigger
        TR_1["API contracts synthesized"]:::trigger
        TR_2["Resilience simulation passes SLA criteria"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise Application Solution Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_enterprise_app_architecture_design()<br/><i>Google ADK Tool / TMF620 Product Catalog Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Backstage Portal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["GitLab CI<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### IT Solution RFP & Vendor Scoring Evaluator (`adk-cloud-rfp-evaluator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `IT Sourcing & Evaluation Specialist`
- **Division / Sub-Org**: `Core Telco IT & Database Modernization`
- **Description**: Google ADK Python agent evaluating vendor RFP responses against technical, security, and TCO cost matrices.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_it_rfp_vendor_scoring()` — *Google ADK Tool / TMF620 Product Catalog Management* (SAP Ariba): Executes domain operations against SAP Ariba with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP Ariba** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **BigQuery Analytics** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["CIO initiative launched for core database modernization"]:::trigger
        TR_1["Requirements matrix structured"]:::trigger
        TR_2["Vendor proposal submission deadline reached"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["IT Solution RFP & Vendor Scoring Evaluator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_it_rfp_vendor_scoring()<br/><i>Google ADK Tool / TMF620 Product Catalog Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP Ariba<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["BigQuery Analytics<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 <--> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise IT FinOps & Budget Optimizer (`adk-cloud-budget-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `IT Financial Management Specialist`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Google ADK Python agent analyzing multi-cloud FinOps chargebacks, rightsizing idle resources, and reconciling budget variances.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cloud_budget_variance_optimization()` — *Google ADK Tool / TMF678 Customer Bill Management* (Google Cloud Billing): Executes domain operations against Google Cloud Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **SAP ERP** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly cloud billing export ingestion"]:::trigger
        TR_1["FinOps data normalization complete"]:::trigger
        TR_2["Budget overrun anomaly detected on specific business unit"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise IT FinOps & Budget Optimizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cloud_budget_variance_optimization()<br/><i>Google ADK Tool / TMF678 Customer Bill Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["SAP ERP<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 <--> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise IT Capacity Forecast Advisor (`nocode-cloudit-capacity-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `IT Capacity Advisor`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Gemini Enterprise prompt spec agent querying multi-cloud compute utilization in BigQuery and posting capacity advisories in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Continuous telemetry stream from hybrid cloud environments"]:::trigger
        TR_1["Telemetry aggregation completes"]:::trigger
        TR_2["Capacity thresholds projected to breach in under 60 days"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise IT Capacity Forecast Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise Application Design Copilot (`nocode-cloudit-app-design-copilot`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `Application Architecture Specialist`
- **Division / Sub-Org**: `Application Modernization & DevSecOps`
- **Description**: Gemini Enterprise prompt spec agent searching ODA component blueprints in OneDrive and publishing Architecture Review Board (ARB) docs in Confluence.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `confluence.mcp.create_page` — *Model Context Protocol (MCP)* (Confluence Knowledge Base): Queries Confluence Knowledge Base to fetch grounding context or deliver notifications.
- `confluence.mcp.update_page` — *Model Context Protocol (MCP)* (Confluence Knowledge Base): Queries Confluence Knowledge Base to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Atlassian Confluence** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["New digital service product requirement submitted in catalog"]:::trigger
        TR_1["API contracts synthesized"]:::trigger
        TR_2["Resilience simulation passes SLA criteria"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise Application Design Copilot<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["confluence.mcp.create_page<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["confluence.mcp.update_page<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Atlassian Confluence<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### IT Solution RFP Drafting & Sourcing Assistant (`nocode-cloudit-rfp-drafter`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `IT Sourcing Specialist`
- **Division / Sub-Org**: `Core Telco IT & Database Modernization`
- **Description**: Gemini Enterprise prompt spec agent querying product discovery requirements in Jira and drafting RFP documents in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `jira.mcp.get_issue` — *Model Context Protocol (MCP)* (Atlassian Jira Service Desk): Queries Atlassian Jira Service Desk to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Atlassian Jira** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["CIO initiative launched for core database modernization"]:::trigger
        TR_1["Requirements matrix structured"]:::trigger
        TR_2["Vendor proposal submission deadline reached"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["IT Solution RFP Drafting & Sourcing Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["jira.mcp.get_issue<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Atlassian Jira<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise IT Budgeting & Cost Allocation Advisor (`nocode-cloudit-budget-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `IT Budgeting Specialist`
- **Division / Sub-Org**: `Hybrid Multi-Cloud Architecture & FinOps`
- **Description**: Gemini Enterprise prompt spec agent querying multi-cloud FinOps billing exports in BigQuery and broadcasting cost variance cards in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Monthly cloud billing export ingestion"]:::trigger
        TR_1["FinOps data normalization complete"]:::trigger
        TR_2["Budget overrun anomaly detected on specific business unit"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise IT Budgeting & Cost Allocation Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="product"></a>
# Product Management & Commercial Innovation (PROD)

**Total Agents**: 15 &bull; **Divisions**: 4

### OTT Partner Bundle Creator (`adk-prod-bundle-creator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Product Bundling Specialist`
- **Division / Sub-Org**: `Product Strategy & 5G Tariff Innovation`
- **Description**: Google ADK agent configuring entertainment bundle entitlements.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_product_adk_prod_bundle_creator_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **PRODUCT Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: product.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["OTT Partner Bundle Creator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_product_adk_prod_bundle_creator_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["PRODUCT Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Legacy Tariff Sunset Planner (`nocode-prod-sunset-planner`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Catalog Lifecycle Specialist`
- **Division / Sub-Org**: `Product Catalog Management & TMF Compliance`
- **Description**: Gemini Enterprise prompt spec agent mapping legacy subscribers to 5G plans.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: product.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Legacy Tariff Sunset Planner<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### TMF620 Catalog Offer Architect (`adk-prod-catalog-architect`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Catalog Architect Lead`
- **Division / Sub-Org**: `Pricing Analytics, Elasticity & Dynamic Promotions`
- **Description**: Google ADK Python agent validating commercial tariff specifications against TMF620 schema and triggering omnichannel publication.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `validate_tmf620_schema()` — *Google ADK Tool / TMF620 Product Catalog* (Amdocs Product Catalog): Executes domain operations against Amdocs Product Catalog with input validation and audit telemetry.
- `publish_catalog_offer()` — *Google ADK Tool / TMF622 Product Ordering* (Salesforce Digital Commerce): Executes domain operations against Salesforce Digital Commerce with input validation and audit telemetry.
- `sync_omnichannel_stores()` — *Google ADK Tool / TMF620 Product Catalog* (Amdocs Product Catalog): Executes domain operations against Amdocs Product Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Product Catalog** [Database / Lakehouse] — Access Mode: `Read`
- **Salesforce Digital Commerce** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Product Manager defines '5G Ultra Gamer Plan' parameters"]:::trigger
        TR_1["Parameters specified"]:::trigger
        TR_2["Schema validated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["TMF620 Catalog Offer Architect<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["validate_tmf620_schema()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["publish_catalog_offer()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_2["sync_omnichannel_stores()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Product Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Salesforce Digital Commerce<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Price Elasticity & Cannibalization Agent (`adk-prod-price-elasticity-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Elasticity Analyst Agent`
- **Division / Sub-Org**: `Partnership Bundling & Ecosystem Commercialization`
- **Description**: Google ADK agent running 100,000 Monte Carlo subscriber migration simulations to prevent ARPU dilution before plan launches.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `run_monte_carlo_simulation()` — *Google ADK Tool / TMF680 Recommendation* (BigQuery ML): Executes domain operations against BigQuery ML with input validation and audit telemetry.
- `calculate_arpu_dilution()` — *Google ADK Tool / TMF620 Product Catalog* (Google Cloud Vertex AI): Executes domain operations against Google Cloud Vertex AI with input validation and audit telemetry.
- `formulate_eligibility_guardrail()` — *Google ADK Tool / TMF680 Recommendation* (BigQuery ML): Executes domain operations against BigQuery ML with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery ML** [Analytics Lakehouse] — Access Mode: `Read`
- **Google Cloud Vertex AI** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Pricing Team submits draft $60 5G plan specification"]:::trigger
        TR_1["Parameters submitted"]:::trigger
        TR_2["ARPU dilution risk identified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Price Elasticity & Cannibalization Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["run_monte_carlo_simulation()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_1["calculate_arpu_dilution()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_2["formulate_eligibility_guardrail()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery ML<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud Vertex AI<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### OTT Partner Bundle Onboarding Agent (`adk-prod-ott-bundler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `OTT Bundler Bot`
- **Division / Sub-Org**: `Product Strategy & 5G Tariff Innovation`
- **Description**: Integrates third-party streaming APIs (Disney+, Netflix) to generate instant perk redemption links for postpaid subscribers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_disney__partner_api_action()` — *Google ADK Tool / TMF620 Product Catalog* (Disney+ Partner API): Executes domain operations against Disney+ Partner API with input validation and audit telemetry.
- `query_disney__partner_api()` — *Google ADK Tool / TMF622 Product Ordering* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Disney+ Partner API): Executes domain operations against Disney+ Partner API with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Disney+ Partner API** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["New partnership signed with Disney+"]:::trigger
        TR_1["Subscriber selects Disney+ perk in self-care app"]:::trigger
        TR_2["Subscriber completes Disney+ login"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["OTT Partner Bundle Onboarding Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_disney__partner_api_action()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["query_disney__partner_api()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Disney+ Partner API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Tariff Sunset & Migration Assistant (`adk-prod-tariff-migrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Tariff Sunset Bot`
- **Division / Sub-Org**: `Product Catalog Management & TMF Compliance`
- **Description**: Identifies legacy 3G/4G plans for retirement and maps subscribers to modern 5G plans with 30-day notice automation.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_amdocs_catalog_action()` — *Google ADK Tool / TMF620 Product Catalog* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.
- `query_amdocs_catalog()` — *Google ADK Tool / TMF680 Recommendation* (Salesforce Marketing Cloud): Executes domain operations against Salesforce Marketing Cloud with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF622 Product Ordering* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Catalog** [Database / Lakehouse] — Access Mode: `Read`
- **Salesforce Marketing Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Product Team flags 'Legacy 3G Data 2015 Plan' for retirement"]:::trigger
        TR_1["Cohort generated"]:::trigger
        TR_2["Mapping approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Tariff Sunset & Migration Assistant<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_amdocs_catalog_action()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["query_amdocs_catalog()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Salesforce Marketing Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### FTTH Multi-Gigabit Fiber Packager (`adk-prod-fiber-packager`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Fiber Packager Agent`
- **Division / Sub-Org**: `Pricing Analytics, Elasticity & Dynamic Promotions`
- **Description**: Google ADK agent packaging symmetrical 2.5Gbps FTTH tiers and binding address serviceability from GIS maps.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_gis_fiber_serviceability()` — *Google ADK Tool / TMF620 Product Catalog* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.
- `create_ftth_offer_spec()` — *Google ADK Tool / TMF638 Service Inventory* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.
- `launch_upgrade_campaign()` — *Google ADK Tool / TMF681 Communication* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SpatialNet GIS** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["GPON XGS-PON upgrade complete in 50,000 homes"]:::trigger
        TR_1["Offer published"]:::trigger
        TR_2["Serviceability mapped"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["FTTH Multi-Gigabit Fiber Packager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_gis_fiber_serviceability()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["create_ftth_offer_spec()<br/><i>Google ADK Tool / TMF638 Service Inventory</i>"]:::tool
        TL_2["launch_upgrade_campaign()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SpatialNet GIS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Satellite Direct-to-Cell Offer Packager (`adk-prod-satellite-packager`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Satellite Product Agent`
- **Division / Sub-Org**: `Partnership Bundling & Ecosystem Commercialization`
- **Description**: Google ADK agent defining 3GPP Rel-17 NTN satellite direct-to-cell messaging add-on offers and verifying device TACs.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `validate_tac_ntn_support()` — *Google ADK Tool / TMF620 Product Catalog* (GSMA TAC Database): Executes domain operations against GSMA TAC Database with input validation and audit telemetry.
- `create_sat_addon_offer()` — *Google ADK Tool / TMF622 Product Ordering* (Starlink NTN API): Executes domain operations against Starlink NTN API with input validation and audit telemetry.
- `sync_starlink_hlr_gateway()` — *Google ADK Tool / TMF641 Service Ordering* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **GSMA TAC Database** [Database / Lakehouse] — Access Mode: `Read`
- **Starlink NTN API** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["3GPP Rel-17 Satellite Direct-to-Cell network live"]:::trigger
        TR_1["Add-on created"]:::trigger
        TR_2["Subscriber adds NTN pass"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Satellite Direct-to-Cell Offer Packager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["validate_tac_ntn_support()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["create_sat_addon_offer()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_2["sync_starlink_hlr_gateway()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["GSMA TAC Database<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Starlink NTN API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Prepaid Emergency Micro-Loan Advisor (`adk-prod-microloan-advisor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Micro-Loan Bot`
- **Division / Sub-Org**: `Product Strategy & 5G Tariff Innovation`
- **Description**: Scores prepaid user reload stability and offers instant 1GB emergency data loans auto-deducted on next top-up.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_amdocs_ocs_action()` — *Google ADK Tool / TMF680 Recommendation* (Amdocs OCS): Executes domain operations against Amdocs OCS with input validation and audit telemetry.
- `query_amdocs_ocs()` — *Google ADK Tool / TMF622 Product Ordering* (Prepaid Engine): Executes domain operations against Prepaid Engine with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs OCS): Executes domain operations against Amdocs OCS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs OCS** [Database / Lakehouse] — Access Mode: `Read`
- **Prepaid Engine** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Prepaid user reaches $0 balance while browsing"]:::trigger
        TR_1["User accepts loan prompt"]:::trigger
        TR_2["Loan approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Prepaid Emergency Micro-Loan Advisor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_amdocs_ocs_action()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_1["query_amdocs_ocs()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs OCS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Prepaid Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Green Energy Tariff & Carbon Offset Agent (`adk-prod-green-tariff-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Green Tariff Agent`
- **Division / Sub-Org**: `Product Catalog Management & TMF Compliance`
- **Description**: Google ADK agent automating monthly tree planting and carbon offset credit purchases for Eco 5G subscribers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `purchase_ecologi_offset()` — *Google ADK Tool / TMF620 Product Catalog* (Ecologi Carbon API): Executes domain operations against Ecologi Carbon API with input validation and audit telemetry.
- `issue_tree_certificate()` — *Google ADK Tool / TMF681 Communication* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.
- `update_app_esg_dashboard()` — *Google ADK Tool / TMF677 Customer Impact* (Telco App UI): Executes domain operations against Telco App UI with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ecologi Carbon API** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Catalog** [Database / Lakehouse] — Access Mode: `Read`
- **Telco App UI** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Sustainability Taskforce approves Carbon-Neutral Plan"]:::trigger
        TR_1["Subscriber subscribes to Eco Plan"]:::trigger
        TR_2["Tree planted"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Green Energy Tariff & Carbon Offset Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["purchase_ecologi_offset()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["issue_tree_certificate()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["update_app_esg_dashboard()<br/><i>Google ADK Tool / TMF677 Customer Impact</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ecologi Carbon API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Telco App UI<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Gamified Loyalty & Rewards Manager (`adk-prod-loyalty-manager`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Loyalty Manager Bot`
- **Division / Sub-Org**: `Pricing Analytics, Elasticity & Dynamic Promotions`
- **Description**: Manages points balance redemptions and issues digital merchant gift card barcodes directly to app wallets.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_sessionm_loyalty_engine_action()` — *Google ADK Tool / TMF620 Product Catalog* (SessionM Loyalty Engine): Executes domain operations against SessionM Loyalty Engine with input validation and audit telemetry.
- `query_sessionm_loyalty_engine()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Starbucks Merchant API): Executes domain operations against Starbucks Merchant API with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (SessionM Loyalty Engine): Executes domain operations against SessionM Loyalty Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SessionM Loyalty Engine** [Database / Lakehouse] — Access Mode: `Read`
- **Starbucks Merchant API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly rewards catalog update schedule"]:::trigger
        TR_1["User redeems 500 points for Starbucks card"]:::trigger
        TR_2["Voucher code received"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Gamified Loyalty & Rewards Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_sessionm_loyalty_engine_action()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["query_sessionm_loyalty_engine()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SessionM Loyalty Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Starbucks Merchant API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise B2B Edge AI Offer Packager (`adk-prod-b2b-edge-packager`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Edge Product Agent`
- **Division / Sub-Org**: `Partnership Bundling & Ecosystem Commercialization`
- **Description**: Google ADK agent bundling dedicated MEC GPU servers with 5G Private Slicing for industrial automation clients.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `check_mec_gpu_capacity()` — *Google ADK Tool / TMF620 Product Catalog* (Salesforce CPQ): Executes domain operations against Salesforce CPQ with input validation and audit telemetry.
- `bundle_5g_private_slice()` — *Google ADK Tool / TMF622 Product Ordering* (Google Distributed Cloud Edge): Executes domain operations against Google Distributed Cloud Edge with input validation and audit telemetry.
- `generate_b2b_cpq_quote()` — *Google ADK Tool / TMF641 Service Ordering* (Amdocs Catalog): Executes domain operations against Amdocs Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce CPQ** [Database / Lakehouse] — Access Mode: `Read`
- **Google Distributed Cloud Edge** [Analytics Lakehouse] — Access Mode: `Read`
- **Amdocs Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["B2B Product Team creates 'Factory Edge AI Package'"]:::trigger
        TR_1["Enterprise Sales Rep configures deal"]:::trigger
        TR_2["Quote signed by client"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise B2B Edge AI Offer Packager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["check_mec_gpu_capacity()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["bundle_5g_private_slice()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_2["generate_b2b_cpq_quote()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CPQ<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Distributed Cloud Edge<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 5G Tariff Launch Readiness Coordinator (`nocode-product-launch-coordinator`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Launch Readiness Coordinator`
- **Division / Sub-Org**: `Product Strategy & 5G Tariff Innovation`
- **Description**: Gemini Enterprise prompt spec agent evaluating launch checklists in OneDrive and updating product managers in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Product Manager defines '5G Ultra Gamer Plan' parameters"]:::trigger
        TR_1["Parameters specified"]:::trigger
        TR_2["Schema validated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["5G Tariff Launch Readiness Coordinator<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Competitor Tariff & Bundle Analyst (`nocode-product-pricing-analyst`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Competitive Intelligence Analyst`
- **Division / Sub-Org**: `Product Catalog Management & TMF Compliance`
- **Description**: No-Code agent querying market elasticity data in BigQuery and broadcasting pricing recommendations in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Pricing Team submits draft $60 5G plan specification"]:::trigger
        TR_1["Parameters submitted"]:::trigger
        TR_2["ARPU dilution risk identified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Competitor Tariff & Bundle Analyst<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Legacy Tariff Retirement & Migration Auditor (`nocode-product-lifecycle-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Tariff Sunset Auditor`
- **Division / Sub-Org**: `Pricing Analytics, Elasticity & Dynamic Promotions`
- **Description**: No-Code agent matching subscriber counts on legacy plans in BigQuery against sunset policies in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["New partnership signed with Disney+"]:::trigger
        TR_1["Subscriber selects Disney+ perk in self-care app"]:::trigger
        TR_2["Subscriber completes Disney+ login"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Legacy Tariff Retirement & Migration Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="finance"></a>
# Finance, Revenue Assurance & Procurement (FIN)

**Total Agents**: 15 &bull; **Divisions**: 4

### Revenue Leakage Detector (`adk-fin-leakage-detector`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Revenue Assurance Specialist`
- **Division / Sub-Org**: `Revenue Assurance & Fraud Management (RAFM)`
- **Description**: Google ADK agent reconciling switch CDRs against billing engines.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_finance_adk_fin_leakage_detector_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **FINANCE Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: finance.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Revenue Leakage Detector<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_finance_adk_fin_leakage_detector_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["FINANCE Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise Tax Exemption Verifier (`nocode-fin-tax-verifier`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Tax Compliance Specialist`
- **Division / Sub-Org**: `Financial Operations & Billing Ledger Settlement`
- **Description**: Gemini Enterprise prompt spec agent auditing tax exemption certificates.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: finance.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise Tax Exemption Verifier<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Revenue Assurance & Leakage Guard (`adk-fin-revenue-guard`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `Revenue Guard Lead`
- **Division / Sub-Org**: `CapEx/OpEx Planning & Enterprise Treasury`
- **Description**: Google ADK Python agent scanning 100M CDRs against rated billing invoices to catch rating anomalies and recover unbilled revenue.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_unbilled_cdrs()` — *Google ADK Tool / TMF635 Usage Management* (Subex ROC): Executes domain operations against Subex ROC with input validation and audit telemetry.
- `formulate_rating_rule()` — *Google ADK Tool / TMF678 Applied Billing Charge* (BigQuery Data Lake): Executes domain operations against BigQuery Data Lake with input validation and audit telemetry.
- `execute_backbill_transaction()` — *Google ADK Tool / TMF635 Usage Management* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Subex ROC** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery Data Lake** [Analytics Lakehouse] — Access Mode: `Read`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Daily Revenue Assurance audit job executes at 02:00 AM"]:::trigger
        TR_1["Unbilled CDRs identified"]:::trigger
        TR_2["Rating rule updated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Revenue Assurance & Leakage Guard<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_unbilled_cdrs()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["formulate_rating_rule()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["execute_backbill_transaction()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Subex ROC<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery Data Lake<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### SAP S/4HANA 3-Way Invoice Matcher (`adk-fin-sap-invoice-matcher`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Invoice Matcher Agent`
- **Division / Sub-Org**: `Tax Compliance & Regulatory Asset Accounting`
- **Description**: Google ADK agent parsing vendor invoice PDFs via Document AI and performing 3-way matching against SAP POs.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_pdf_invoice_ai()` — *Google ADK Tool / TMF688 Event Management* (Google Document AI): Executes domain operations against Google Document AI with input validation and audit telemetry.
- `execute_3way_sap_match()` — *Google ADK Tool / TMF639 Resource Inventory* (SAP S/4HANA Finance): Executes domain operations against SAP S/4HANA Finance with input validation and audit telemetry.
- `release_ach_payment()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Citi Direct API): Executes domain operations against Citi Direct API with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Document AI** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA Finance** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **Citi Direct API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Nokia emails $1.4M invoice for 5G gNodeB hardware"]:::trigger
        TR_1["Invoice parsed"]:::trigger
        TR_2["3-Way Match verified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["SAP S/4HANA 3-Way Invoice Matcher<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_pdf_invoice_ai()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["execute_3way_sap_match()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["release_ach_payment()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Document AI<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA Finance<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_2["Citi Direct API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Inter-Carrier Wholesale Netting Agent (`adk-fin-wholesale-settler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Wholesale Netting Bot`
- **Division / Sub-Org**: `Revenue Assurance & Fraud Management (RAFM)`
- **Description**: Consolidates international TAP3 roaming files and computes net settlement positions with carrier partners.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_mach_clearing_house_action()` — *Google ADK Tool / TMF635 Usage Management* (Mach Clearing House): Executes domain operations against Mach Clearing House with input validation and audit telemetry.
- `query_mach_clearing_house()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF635 Usage Management* (Mach Clearing House): Executes domain operations against Mach Clearing House with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Mach Clearing House** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly TAP3 file exchange window closes"]:::trigger
        TR_1["Usage consolidated"]:::trigger
        TR_2["Netting approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Inter-Carrier Wholesale Netting Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_mach_clearing_house_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_mach_clearing_house()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Mach Clearing House<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### CapEx Equipment PO Governance Agent (`adk-fin-capex-approver`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `CapEx Governance Specialist`
- **Division / Sub-Org**: `Financial Operations & Billing Ledger Settlement`
- **Description**: Google ADK agent auditing 5G hardware purchase requisitions against regional CapEx budgets and vendor SLA ratings.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `check_capex_budget_pool()` — *Google ADK Tool / TMF639 Resource Inventory* (SAP Ariba): Executes domain operations against SAP Ariba with input validation and audit telemetry.
- `score_vendor_performance()` — *Google ADK Tool / TMF680 Recommendation* (SAP S/4HANA Finance): Executes domain operations against SAP S/4HANA Finance with input validation and audit telemetry.
- `generate_cfo_approval_pack()` — *Google ADK Tool / TMF641 Service Ordering* (SAP Ariba): Executes domain operations against SAP Ariba with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP Ariba** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **SAP S/4HANA Finance** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["CTO submits $5.2M Purchase Requisition for 200 Ericsson 5G Radios"]:::trigger
        TR_1["Requisition submitted"]:::trigger
        TR_2["CFO approves requisition"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["CapEx Equipment PO Governance Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["check_capex_budget_pool()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["score_vendor_performance()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_cfo_approval_pack()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP Ariba<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["SAP S/4HANA Finance<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 <--> DS_1
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise Bad Debt Risk Analyst (`adk-fin-credit-risk-analyst`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Credit Risk Analyst Agent`
- **Division / Sub-Org**: `CapEx/OpEx Planning & Enterprise Treasury`
- **Description**: Google ADK agent querying Dun & Bradstreet APIs to predict default risk on 60-day overdue enterprise accounts.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_dnb_credit_rating()` — *Google ADK Tool / TMF678 Applied Billing Charge* (HighRadius Collections): Executes domain operations against HighRadius Collections with input validation and audit telemetry.
- `predict_default_probability()` — *Google ADK Tool / TMF680 Recommendation* (Dun & Bradstreet): Executes domain operations against Dun & Bradstreet with input validation and audit telemetry.
- `issue_dunning_escalation()` — *Google ADK Tool / TMF621 Trouble Ticket* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **HighRadius Collections** [Database / Lakehouse] — Access Mode: `Read`
- **Dun & Bradstreet** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Daily aging schedule scans accounts > 60 days past due"]:::trigger
        TR_1["High-risk accounts flagged"]:::trigger
        TR_2["High default risk score"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Enterprise Bad Debt Risk Analyst<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_dnb_credit_rating()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["predict_default_probability()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["issue_dunning_escalation()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["HighRadius Collections<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Dun & Bradstreet<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Treasury FX Risk Exposure Hedger (`adk-fin-fx-treasury-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Treasury Hedger Bot`
- **Division / Sub-Org**: `Tax Compliance & Regulatory Asset Accounting`
- **Description**: Aggregates multi-currency cash positions and recommends FX forward contracts on Bloomberg to protect group EBITDA.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_sap_trm_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP TRM): Executes domain operations against SAP TRM with input validation and audit telemetry.
- `query_sap_trm()` — *Google ADK Tool / TMF680 Recommendation* (Bloomberg Terminal API): Executes domain operations against Bloomberg Terminal API with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP TRM): Executes domain operations against SAP TRM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP TRM** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **Bloomberg Terminal API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Daily Treasury FX scan executes"]:::trigger
        TR_1["Exposure calculated"]:::trigger
        TR_2["Hedging recommendation approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Treasury FX Risk Exposure Hedger<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_sap_trm_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_sap_trm()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP TRM<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["Bloomberg Terminal API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### IFRS-16 Spectrum Amortization Accountant (`adk-fin-asset-accountant`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Asset Accountant Agent`
- **Division / Sub-Org**: `Revenue Assurance & Fraud Management (RAFM)`
- **Description**: Google ADK agent calculating 20-year C-band spectrum license straight-line amortization and posting SAP general ledger entries.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_asset_amortization()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Asset Accounting (FI-AA)): Executes domain operations against SAP Asset Accounting (FI-AA) with input validation and audit telemetry.
- `audit_ifrs16_compliance()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Asset Accounting (FI-AA)): Executes domain operations against SAP Asset Accounting (FI-AA) with input validation and audit telemetry.
- `post_gl_journal_entry()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Asset Accounting (FI-AA)): Executes domain operations against SAP Asset Accounting (FI-AA) with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP Asset Accounting (FI-AA)** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Financial month-end closing process begins"]:::trigger
        TR_1["Amortization calculated"]:::trigger
        TR_2["Audit passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["IFRS-16 Spectrum Amortization Accountant<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_asset_amortization()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["audit_ifrs16_compliance()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["post_gl_journal_entry()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP Asset Accounting (FI-AA)<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 <--> DS_0
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### OpEx Budget Variance Controller (`adk-fin-opex-controller`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `OpEx Controller Bot`
- **Division / Sub-Org**: `Financial Operations & Billing Ledger Settlement`
- **Description**: Monitors real-time operational expenses against monthly targets and flags electricity/utility cost spikes.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_sap_controlling__co_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Controlling (CO)): Executes domain operations against SAP Controlling (CO) with input validation and audit telemetry.
- `query_sap_controlling__co()` — *Google ADK Tool / TMF680 Recommendation* (PowerBI): Executes domain operations against PowerBI with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (SAP Controlling (CO)): Executes domain operations against SAP Controlling (CO) with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP Controlling (CO)** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **PowerBI** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Mid-month financial controlling check executes on Day 15"]:::trigger
        TR_1["Budget consumption threshold breached"]:::trigger
        TR_2["Variance report compiled"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["OpEx Budget Variance Controller<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_sap_controlling__co_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_sap_controlling__co()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP Controlling (CO)<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["PowerBI<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Multi-State Telecom Tax Compliance Agent (`adk-fin-tax-compliance-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Tax Compliance Specialist`
- **Division / Sub-Org**: `CapEx/OpEx Planning & Enterprise Treasury`
- **Description**: Google ADK agent calculating E911 surcharges, USF fees, and sales tax across 50 state tax jurisdictions.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_telecom_taxes()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Avalara AvaTax for Telecom): Executes domain operations against Avalara AvaTax for Telecom with input validation and audit telemetry.
- `compile_state_tax_returns()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.
- `disburse_tax_remittance()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Avalara AvaTax for Telecom): Executes domain operations against Avalara AvaTax for Telecom with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Avalara AvaTax for Telecom** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly tax filing window opens"]:::trigger
        TR_1["Tax calculated"]:::trigger
        TR_2["Tax returns compiled"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Multi-State Telecom Tax Compliance Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_telecom_taxes()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["compile_state_tax_returns()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["disburse_tax_remittance()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Avalara AvaTax for Telecom<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cell Tower Lease Valuation Specialist (`adk-fin-lease-accountant`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Lease Valuation Agent`
- **Division / Sub-Org**: `Tax Compliance & Regulatory Asset Accounting`
- **Description**: Google ADK agent calculating Right-of-Use asset values and lease liability schedules for 15,000 tower ground locations.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_rou_asset_pv()` — *Google ADK Tool / TMF639 Resource Inventory* (Siterra Tower Management): Executes domain operations against Siterra Tower Management with input validation and audit telemetry.
- `generate_lease_liability_schedule()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Real Estate (RE-FX)): Executes domain operations against SAP Real Estate (RE-FX) with input validation and audit telemetry.
- `post_lease_journal()` — *Google ADK Tool / TMF639 Resource Inventory* (Siterra Tower Management): Executes domain operations against Siterra Tower Management with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Siterra Tower Management** [Database / Lakehouse] — Access Mode: `Read`
- **SAP Real Estate (RE-FX)** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["New 10-year ground lease signed for Chicago tower site"]:::trigger
        TR_1["Lease parameters parsed"]:::trigger
        TR_2["Monthly billing cycle executes"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Cell Tower Lease Valuation Specialist<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_rou_asset_pv()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["generate_lease_liability_schedule()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["post_lease_journal()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Siterra Tower Management<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP Real Estate (RE-FX)<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Revenue Leakage & CDR Dispute Analyst (`nocode-finance-revassurance-analyst`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `High` | **Role**: `RevAssurance Analyst`
- **Division / Sub-Org**: `Revenue Assurance & Fraud Management (RAFM)`
- **Description**: Gemini Enterprise prompt spec agent querying unbilled CDR volume in BigQuery and comparing with OneDrive dispute files.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `bigquery.mcp.list_datasets` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Daily Revenue Assurance audit job executes at 02:00 AM"]:::trigger
        TR_1["Unbilled CDRs identified"]:::trigger
        TR_2["Rating rule updated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Revenue Leakage & CDR Dispute Analyst<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["bigquery.mcp.list_datasets<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### CAPEX Budget Variance Alerting Bot (`nocode-finance-budget-notifier`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `CAPEX Variance Monitor`
- **Division / Sub-Org**: `Financial Operations & Billing Ledger Settlement`
- **Description**: No-Code agent querying network build expenditure in BigQuery and posting budget alert cards in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Daily Treasury FX scan executes"]:::trigger
        TR_1["Exposure calculated"]:::trigger
        TR_2["Hedging recommendation approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["CAPEX Budget Variance Alerting Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Telecom Vendor Invoice Reconciliation Bot (`nocode-finance-vendor-invoice-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Low` | **Role**: `Invoice Audit Bot`
- **Division / Sub-Org**: `CapEx/OpEx Planning & Enterprise Treasury`
- **Description**: No-Code agent parsing network vendor invoices in OneDrive and verifying approval statuses in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Nokia emails $1.4M invoice for 5G gNodeB hardware"]:::trigger
        TR_1["Invoice parsed"]:::trigger
        TR_2["3-Way Match verified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Telecom Vendor Invoice Reconciliation Bot<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="regulatory"></a>
# Regulatory, Legal & Compliance (REG)

**Total Agents**: 15 &bull; **Divisions**: 4

### E911 Location Accuracy Verifier (`adk-reg-e911-verifier`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `E911 Compliance Specialist`
- **Division / Sub-Org**: `Government Affairs & Spectrum Licensing`
- **Description**: Google ADK agent testing caller location accuracy.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_regulatory_adk_reg_e911_verifier_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **REGULATORY Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: regulatory.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["E911 Location Accuracy Verifier<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_regulatory_adk_reg_e911_verifier_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["REGULATORY Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### GDPR Data Erasure Purger (`nocode-reg-gdpr-purger`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Privacy Compliance Specialist`
- **Division / Sub-Org**: `Data Privacy, GDPR & Lawful Intercept Compliance`
- **Description**: Gemini Enterprise prompt spec agent orchestrating subscriber PII purging.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: regulatory.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["GDPR Data Erasure Purger<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Lawful Interception (LI) Compliance Orchestrator (`adk-reg-li-compliance-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `LI Lead Agent`
- **Division / Sub-Org**: `Telecommunications Safety, E911 & STIR/SHAKEN Compliance`
- **Description**: Google ADK Python agent validating cryptographic federal court warrants and provisioning ETSI TS 102 232 taps on 5G UPF nodes.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `verify_warrant_signature()` — *Google ADK Tool / TMF641 Service Ordering* (LEMF Portal): Executes domain operations against LEMF Portal with input validation and audit telemetry.
- `provision_etsi_li_tap()` — *Google ADK Tool / TMF639 Resource Inventory* (Utimaco LI Gateway): Executes domain operations against Utimaco LI Gateway with input validation and audit telemetry.
- `log_hsm_audit_trail()` — *Google ADK Tool / TMF681 Communication* (BAE NetReveal): Executes domain operations against BAE NetReveal with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **LEMF Portal** [Database / Lakehouse] — Access Mode: `Read`
- **Utimaco LI Gateway** [Database / Lakehouse] — Access Mode: `Read`
- **BAE NetReveal** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Federal Law Enforcement submits e-warrant via secure gateway"]:::trigger
        TR_1["Warrant verified"]:::trigger
        TR_2["IAP activated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Lawful Interception (LI) Compliance Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["verify_warrant_signature()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["provision_etsi_li_tap()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["log_hsm_audit_trail()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["LEMF Portal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Utimaco LI Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["BAE NetReveal<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### NG911 Emergency Location Accuracy Auditor (`adk-reg-e911-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `NG911 Auditor Agent`
- **Division / Sub-Org**: `ESG Sustainability & Responsible AI Ethics Governance`
- **Description**: Google ADK agent auditing E-SMLC Z-axis vertical location accuracy metrics to comply with FCC emergency call mandates.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_esmlc_zaxis_logs()` — *Google ADK Tool / TMF628 Performance Management* (Comtech E-SMLC): Executes domain operations against Comtech E-SMLC with input validation and audit telemetry.
- `calculate_fcc_compliance_pct()` — *Google ADK Tool / TMF680 Recommendation* (West Safety NG911 Gateway): Executes domain operations against West Safety NG911 Gateway with input validation and audit telemetry.
- `generate_puc_filing()` — *Google ADK Tool / TMF681 Communication* (Comtech E-SMLC): Executes domain operations against Comtech E-SMLC with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Comtech E-SMLC** [Database / Lakehouse] — Access Mode: `Read`
- **West Safety NG911 Gateway** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly FCC 911 Audit Job executes"]:::trigger
        TR_1["Logs parsed"]:::trigger
        TR_2["Compliance verified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["NG911 Emergency Location Accuracy Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_esmlc_zaxis_logs()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["calculate_fcc_compliance_pct()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_puc_filing()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Comtech E-SMLC<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["West Safety NG911 Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### GDPR / CCPA Right-to-be-Forgotten Erasure Agent (`adk-reg-gdpr-erasure-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `GDPR Erasure Specialist`
- **Division / Sub-Org**: `Government Affairs & Spectrum Licensing`
- **Description**: Google ADK agent orchestrating cascade PII deletion across 40 BSS/OSS databases within 24 hours of GDPR Article 17 request.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_gdpr_cascade_purge()` — *Google ADK Tool / TMF622 Product Ordering* (OneTrust Privacy): Executes domain operations against OneTrust Privacy with input validation and audit telemetry.
- `verify_database_deletion()` — *Google ADK Tool / TMF639 Resource Inventory* (BigQuery CDP): Executes domain operations against BigQuery CDP with input validation and audit telemetry.
- `issue_erasure_certificate()` — *Google ADK Tool / TMF681 Communication* (Salesforce CRM): Executes domain operations against Salesforce CRM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **OneTrust Privacy** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["EU Customer submits Right-to-be-Forgotten request in privacy portal"]:::trigger
        TR_1["Identity verified"]:::trigger
        TR_2["Purge completed across 40 DBs"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["GDPR / CCPA Right-to-be-Forgotten Erasure Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_gdpr_cascade_purge()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["verify_database_deletion()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["issue_erasure_certificate()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["OneTrust Privacy<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### FCC Spectrum License Buildout Auditor (`adk-reg-spectrum-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Spectrum Auditor Bot`
- **Division / Sub-Org**: `Data Privacy, GDPR & Lawful Intercept Compliance`
- **Description**: Audits 5G cell tower GIS coverage against census blocks and generates official FCC Form 601 construction notifications.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_spatialnet_gis_action()` — *Google ADK Tool / TMF674 Geographic Site Management* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.
- `query_spatialnet_gis()` — *Google ADK Tool / TMF680 Recommendation* (FCC Universal Licensing System): Executes domain operations against FCC Universal Licensing System with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SpatialNet GIS** [Database / Lakehouse] — Access Mode: `Read`
- **FCC Universal Licensing System** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Annual FCC Spectrum Buildout deadline approaches"]:::trigger
        TR_1["GIS calculation complete"]:::trigger
        TR_2["Attestation formulated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["FCC Spectrum License Buildout Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_spatialnet_gis_action()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_1["query_spatialnet_gis()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SpatialNet GIS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["FCC Universal Licensing System<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Net Neutrality QoS Compliance Auditor (`adk-reg-net-neutrality-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Net Neutrality Auditor`
- **Division / Sub-Org**: `Telecommunications Safety, E911 & STIR/SHAKEN Compliance`
- **Description**: Google ADK agent sampling DPI packet scheduling metrics to verify zero unlawful video streaming throttling.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `sample_dpi_traffic_metrics()` — *Google ADK Tool / TMF628 Performance Management* (Sandvine Active Network): Executes domain operations against Sandvine Active Network with input validation and audit telemetry.
- `verify_equal_packet_scheduling()` — *Google ADK Tool / TMF680 Recommendation* (Allot Service Gateway): Executes domain operations against Allot Service Gateway with input validation and audit telemetry.
- `publish_transparency_disclosure()` — *Google ADK Tool / TMF681 Communication* (Sandvine Active Network): Executes domain operations against Sandvine Active Network with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Sandvine Active Network** [Database / Lakehouse] — Access Mode: `Read`
- **Allot Service Gateway** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Continuous Net Neutrality compliance monitor executes"]:::trigger
        TR_1["DPI sample collected"]:::trigger
        TR_2["Audit verified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Net Neutrality QoS Compliance Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["sample_dpi_traffic_metrics()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["verify_equal_packet_scheduling()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["publish_transparency_disclosure()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Sandvine Active Network<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Allot Service Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Mobile Number Portability (MNP) SLA Agent (`adk-reg-mnp-sla-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `MNP SLA Specialist`
- **Division / Sub-Org**: `ESG Sustainability & Responsible AI Ethics Governance`
- **Description**: Google ADK agent monitoring NPAC clearinghouse transactions to complete number transfers within mandatory 2-hour SLA window.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_npac_clearinghouse()` — *Google ADK Tool / TMF674 Geographic Site Management* (Iconectiv NPAC): Executes domain operations against Iconectiv NPAC with input validation and audit telemetry.
- `validate_donor_release_pin()` — *Google ADK Tool / TMF641 Service Ordering* (Telco MNP Gateway): Executes domain operations against Telco MNP Gateway with input validation and audit telemetry.
- `broadcast_lnp_routing()` — *Google ADK Tool / TMF639 Resource Inventory* (Nokia HLR): Executes domain operations against Nokia HLR with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Iconectiv NPAC** [Database / Lakehouse] — Access Mode: `Read`
- **Telco MNP Gateway** [Database / Lakehouse] — Access Mode: `Read`
- **Nokia HLR** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Competitor subscriber requests port-in to Telco"]:::trigger
        TR_1["Porting order initiated"]:::trigger
        TR_2["Release token received"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Mobile Number Portability (MNP) SLA Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_npac_clearinghouse()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_1["validate_donor_release_pin()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["broadcast_lnp_routing()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Iconectiv NPAC<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Telco MNP Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Nokia HLR<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### STIR / SHAKEN Call Authentication Agent (`adk-reg-stir-shaken-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `STIR/SHAKEN Specialist`
- **Division / Sub-Org**: `Government Affairs & Spectrum Licensing`
- **Description**: Google ADK agent signing SIP voice headers with X.509 STI certificates (Full A-Level Attestation) to eliminate robocalls.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `verify_calling_number_owner()` — *Google ADK Tool / TMF641 Service Ordering* (TransNexus ClearIP): Executes domain operations against TransNexus ClearIP with input validation and audit telemetry.
- `sign_sip_passport_token()` — *Google ADK Tool / TMF639 Resource Inventory* (Neustar STI-AS): Executes domain operations against Neustar STI-AS with input validation and audit telemetry.
- `inject_sip_header()` — *Google ADK Tool / TMF641 Service Ordering* (Ribbon SBC): Executes domain operations against Ribbon SBC with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **TransNexus ClearIP** [Database / Lakehouse] — Access Mode: `Read`
- **Neustar STI-AS** [Database / Lakehouse] — Access Mode: `Read`
- **Ribbon SBC** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Customer initiates outbound phone call"]:::trigger
        TR_1["Auth query received"]:::trigger
        TR_2["Header signed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["STIR / SHAKEN Call Authentication Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["verify_calling_number_owner()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["sign_sip_passport_token()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["inject_sip_header()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["TransNexus ClearIP<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Neustar STI-AS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Ribbon SBC<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### State PUC Regulatory Tariff Notice Agent (`adk-reg-tariff-notice-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Tariff Notice Bot`
- **Division / Sub-Org**: `Data Privacy, GDPR & Lawful Intercept Compliance`
- **Description**: Renders mandatory 30-day legal price change notice filings across state Public Utility Commissions prior to commercial updates.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_salesforce_legal_action()` — *Google ADK Tool / TMF620 Product Catalog* (Salesforce Legal): Executes domain operations against Salesforce Legal with input validation and audit telemetry.
- `query_salesforce_legal()` — *Google ADK Tool / TMF681 Communication* (State PUC Web Portals): Executes domain operations against State PUC Web Portals with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF620 Product Catalog* (Salesforce Legal): Executes domain operations against Salesforce Legal with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce Legal** [Database / Lakehouse] — Access Mode: `Read`
- **State PUC Web Portals** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Product Team requests $3/mo price adjustment on international roaming"]:::trigger
        TR_1["Filing workflow initiated"]:::trigger
        TR_2["Notices rendered"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["State PUC Regulatory Tariff Notice Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_salesforce_legal_action()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["query_salesforce_legal()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce Legal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["State PUC Web Portals<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### ESG Carbon Emissions Compliance Auditor (`adk-reg-esg-carbon-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `ESG Carbon Auditor Agent`
- **Division / Sub-Org**: `Telecommunications Safety, E911 & STIR/SHAKEN Compliance`
- **Description**: Google ADK agent aggregating utility power and fuel metrics across 15,000 cell towers to generate SEC / CSRD climate filings.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `aggregate_tower_power_kwh()` — *Google ADK Tool / TMF628 Performance Management* (Schneider Electric EcoStruxure): Executes domain operations against Schneider Electric EcoStruxure with input validation and audit telemetry.
- `calculate_mtco2e_emissions()` — *Google ADK Tool / TMF680 Recommendation* (SAP Sustainability Tower): Executes domain operations against SAP Sustainability Tower with input validation and audit telemetry.
- `format_sec_edgar_filing()` — *Google ADK Tool / TMF681 Communication* (Schneider Electric EcoStruxure): Executes domain operations against Schneider Electric EcoStruxure with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Schneider Electric EcoStruxure** [Database / Lakehouse] — Access Mode: `Read`
- **SAP Sustainability Tower** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Annual ESG audit window opens"]:::trigger
        TR_1["Metrics aggregated"]:::trigger
        TR_2["Report formulated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["ESG Carbon Emissions Compliance Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["aggregate_tower_power_kwh()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["calculate_mtco2e_emissions()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["format_sec_edgar_filing()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Schneider Electric EcoStruxure<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP Sustainability Tower<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### EU Cross-Border Data Sovereignty Auditor (`adk-reg-sovereignty-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Sovereignty Auditor Agent`
- **Division / Sub-Org**: `ESG Sustainability & Responsible AI Ethics Governance`
- **Description**: Google ADK agent auditing cloud database replication targets to ensure EU subscriber data remains inside EU borders.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_db_replication_targets()` — *Google ADK Tool / TMF639 Resource Inventory* (Google Cloud Data Armor): Executes domain operations against Google Cloud Data Armor with input validation and audit telemetry.
- `validate_scc_agreements()` — *Google ADK Tool / TMF680 Recommendation* (OneTrust Privacy): Executes domain operations against OneTrust Privacy with input validation and audit telemetry.
- `issue_dpo_attestation()` — *Google ADK Tool / TMF681 Communication* (Google Cloud Data Armor): Executes domain operations against Google Cloud Data Armor with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Data Armor** [Analytics Lakehouse] — Access Mode: `Read`
- **OneTrust Privacy** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Continuous Data Sovereignty monitor runs"]:::trigger
        TR_1["Replication targets verified"]:::trigger
        TR_2["Verification passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["EU Cross-Border Data Sovereignty Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_db_replication_targets()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["validate_scc_agreements()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["issue_dpo_attestation()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Data Armor<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["OneTrust Privacy<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Lawful Intercept & Subpoena Compliance Auditor (`nocode-regulatory-lawful-audit`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Subpoena Audit Specialist`
- **Division / Sub-Org**: `Government Affairs & Spectrum Licensing`
- **Description**: Gemini Enterprise prompt spec agent auditing LEA request logs in OneDrive and alerting legal compliance officers in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Federal Law Enforcement submits e-warrant via secure gateway"]:::trigger
        TR_1["Warrant verified"]:::trigger
        TR_2["IAP activated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Lawful Intercept & Subpoena Compliance Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Telco ESG Energy & Carbon Emissions Reporter (`nocode-regulatory-esg-reporter`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `ESG Carbon Reporter`
- **Division / Sub-Org**: `Data Privacy, GDPR & Lawful Intercept Compliance`
- **Description**: No-Code agent querying cell site power consumption in BigQuery and publishing ESG carbon cards in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Annual FCC Spectrum Buildout deadline approaches"]:::trigger
        TR_1["GIS calculation complete"]:::trigger
        TR_2["Attestation formulated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Telco ESG Energy & Carbon Emissions Reporter<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### National Numbering Plan Allocation Auditor (`nocode-regulatory-numbering-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Low` | **Role**: `Numbering Resource Auditor`
- **Division / Sub-Org**: `Telecommunications Safety, E911 & STIR/SHAKEN Compliance`
- **Description**: No-Code agent checking MSISDN block utilization in BigQuery against regulatory filing limits in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Continuous Net Neutrality compliance monitor executes"]:::trigger
        TR_1["DPI sample collected"]:::trigger
        TR_2["Audit verified"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["National Numbering Plan Allocation Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="sales_marketing"></a>
# Sales & Digital Marketing (MKT)

**Total Agents**: 15 &bull; **Divisions**: 4

### Contextual NBA Offer Engine (`adk-sales-nba-engine`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Sales Recommendation Specialist`
- **Division / Sub-Org**: `Digital Sales, Campaign Operations & Ad Spend`
- **Description**: Google ADK agent evaluating subscriber real-time context for offers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_sales_marketing_adk_sales_nba_engine_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **SALES_MARKETING Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: sales_marketing.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Contextual NBA Offer Engine<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_sales_marketing_adk_sales_nba_engine_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["SALES_MARKETING Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise RFP Response Drafter (`nocode-sales-rfp-drafter`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `B2B Sales Specialist`
- **Division / Sub-Org**: `Commercial Lead Triage & B2B Sales Channel`
- **Description**: Gemini Enterprise prompt spec agent drafting corporate RFP proposals.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Kafka Event Topic: sales_marketing.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise RFP Response Drafter<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Next-Best-Offer (NBO) Personalization Orchestrator (`adk-sales-nbo-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `NBO Lead Agent`
- **Division / Sub-Org**: `Brand Reputation & Lifecycle Customer Growth`
- **Description**: Google ADK Python agent synthesizing CDP signals, device age, and network availability to formulate hyper-targeted 5G upgrade offers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_cdp_profile()` — *Google ADK Tool / TMF680 Recommendation* (BigQuery CDP): Executes domain operations against BigQuery CDP with input validation and audit telemetry.
- `calculate_nbo_score()` — *Google ADK Tool / TMF620 Product Catalog* (Google Cloud Vertex AI): Executes domain operations against Google Cloud Vertex AI with input validation and audit telemetry.
- `generate_personalized_offer_card()` — *Google ADK Tool / TMF622 Product Ordering* (Salesforce Commerce): Executes domain operations against Salesforce Commerce with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`
- **Google Cloud Vertex AI** [Analytics Lakehouse] — Access Mode: `Read`
- **Salesforce Commerce** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Subscriber opens Telco Mobile App home screen"]:::trigger
        TR_1["NBO score > 0.85"]:::trigger
        TR_2["Subscriber taps offer banner"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Next-Best-Offer (NBO) Personalization Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_cdp_profile()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_1["calculate_nbo_score()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_2["generate_personalized_offer_card()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud Vertex AI<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Salesforce Commerce<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B Enterprise Lead Triage Agent (`adk-sales-lead-triager`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Lead Triage Bot`
- **Division / Sub-Org**: `Retail Store Operations & Device Trade-In Logistics`
- **Description**: Scores inbound web leads using ZoomInfo firmographics and assigns qualified leads to local B2B Account Executives.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_zoominfo_api_action()` — *Google ADK Tool / TMF622 Product Ordering* (ZoomInfo API): Executes domain operations against ZoomInfo API with input validation and audit telemetry.
- `query_zoominfo_api()` — *Google ADK Tool / TMF674 Geographic Location Management* (Salesforce Sales Cloud): Executes domain operations against Salesforce Sales Cloud with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (ZoomInfo API): Executes domain operations against ZoomInfo API with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **ZoomInfo API** [Database / Lakehouse] — Access Mode: `Read`
- **Salesforce Sales Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Prospect submits 'Contact Sales' for 50-site SD-WAN quote"]:::trigger
        TR_1["Firmographic data enriched"]:::trigger
        TR_2["Lead assigned to AE"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["B2B Enterprise Lead Triage Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_zoominfo_api_action()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["query_zoominfo_api()<br/><i>Google ADK Tool / TMF674 Geographic Location Management</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["ZoomInfo API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Salesforce Sales Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Omnichannel POS & BOPIS Inventory Agent (`adk-sales-pos-inventory-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `POS Inventory Agent`
- **Division / Sub-Org**: `Digital Sales, Campaign Operations & Ad Spend`
- **Description**: Google ADK agent syncing real-time smartphone inventory across 500 retail stores to enable 1-hour Buy-Online-Pick-Up-In-Store.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `reserve_store_pos_item()` — *Google ADK Tool / TMF638 Service Inventory* (Salesforce Omnichannel): Executes domain operations against Salesforce Omnichannel with input validation and audit telemetry.
- `send_retail_pick_alert()` — *Google ADK Tool / TMF641 Service Ordering* (Oracle Retail POS): Executes domain operations against Oracle Retail POS with input validation and audit telemetry.
- `generate_locker_pin()` — *Google ADK Tool / TMF681 Communication* (Salesforce Omnichannel): Executes domain operations against Salesforce Omnichannel with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce Omnichannel** [Database / Lakehouse] — Access Mode: `Read`
- **Oracle Retail POS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Customer selects 'Pick up in 1 Hour at 5th Ave Store'"]:::trigger
        TR_1["Inventory reserved"]:::trigger
        TR_2["Barcode scanned"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Omnichannel POS & BOPIS Inventory Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["reserve_store_pos_item()<br/><i>Google ADK Tool / TMF638 Service Inventory</i>"]:::tool
        TL_1["send_retail_pick_alert()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["generate_locker_pin()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce Omnichannel<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Oracle Retail POS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Multi-Touch Ad Attribution & ROAS Agent (`adk-sales-ad-attribution-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Ad Attribution Specialist`
- **Division / Sub-Org**: `Commercial Lead Triage & B2B Sales Channel`
- **Description**: Google ADK agent running Markov Chain attribution across Google Ads, Meta, and TikTok to optimize digital ad spend.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `run_markov_attribution()` — *Google ADK Tool / TMF635 Usage Management* (Google Analytics 4): Executes domain operations against Google Analytics 4 with input validation and audit telemetry.
- `calculate_blended_cac()` — *Google ADK Tool / TMF680 Recommendation* (Google Ads API): Executes domain operations against Google Ads API with input validation and audit telemetry.
- `update_google_ads_bidding()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Meta Ads API): Executes domain operations against Meta Ads API with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Analytics 4** [Database / Lakehouse] — Access Mode: `Read`
- **Google Ads API** [Database / Lakehouse] — Access Mode: `Read`
- **Meta Ads API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Customer completes online 5G plan order from Google Search Ad"]:::trigger
        TR_1["Conversion event published"]:::trigger
        TR_2["ROAS calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Multi-Touch Ad Attribution & ROAS Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["run_markov_attribution()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["calculate_blended_cac()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["update_google_ads_bidding()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Analytics 4<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Ads API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Meta Ads API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cart Abandonment Recovery Agent (`adk-sales-cart-recovery-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Cart Recovery Bot`
- **Division / Sub-Org**: `Brand Reputation & Lifecycle Customer Growth`
- **Description**: Detects abandoned e-commerce checkouts and delivers 1-click recovery links with waived activation fee incentives.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_salesforce_digital_commerce_action()` — *Google ADK Tool / TMF688 Event Management* (Salesforce Digital Commerce): Executes domain operations against Salesforce Digital Commerce with input validation and audit telemetry.
- `query_salesforce_digital_commerce()` — *Google ADK Tool / TMF681 Communication* (Twilio SMS): Executes domain operations against Twilio SMS with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF622 Product Ordering* (Salesforce Digital Commerce): Executes domain operations against Salesforce Digital Commerce with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce Digital Commerce** [Database / Lakehouse] — Access Mode: `Read`
- **Twilio SMS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["User leaves checkout page at Step 3 (Plan Selection) for 15 minutes"]:::trigger
        TR_1["Cart abandonment confirmed"]:::trigger
        TR_2["SMS delivered"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Cart Abandonment Recovery Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_salesforce_digital_commerce_action()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["query_salesforce_digital_commerce()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce Digital Commerce<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Twilio SMS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Postpaid Subscriber Win-Back Agent (`adk-sales-winback-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Win-Back Specialist`
- **Division / Sub-Org**: `Retail Store Operations & Device Trade-In Logistics`
- **Description**: Google ADK agent identifying former high-value subscribers at 90-day port-out mark and delivering competitive price-lock offers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `identify_churned_cohort()` — *Google ADK Tool / TMF680 Recommendation* (BigQuery CDP): Executes domain operations against BigQuery CDP with input validation and audit telemetry.
- `generate_winback_offer()` — *Google ADK Tool / TMF681 Communication* (Salesforce Marketing Cloud): Executes domain operations against Salesforce Marketing Cloud with input validation and audit telemetry.
- `issue_express_esim()` — *Google ADK Tool / TMF622 Product Ordering* (Thales SM-DP+): Executes domain operations against Thales SM-DP+ with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`
- **Salesforce Marketing Cloud** [Analytics Lakehouse] — Access Mode: `Read`
- **Thales SM-DP+** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Subscriber port-out tenure reaches 90 days"]:::trigger
        TR_1["Target list generated"]:::trigger
        TR_2["Former subscriber clicks win-back link"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Postpaid Subscriber Win-Back Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["identify_churned_cohort()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_1["generate_winback_offer()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["issue_express_esim()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Salesforce Marketing Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Thales SM-DP+<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Retail Dealer Commission Accounting Agent (`adk-sales-commission-calculator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Commission Accountant`
- **Division / Sub-Org**: `Digital Sales, Campaign Operations & Ad Spend`
- **Description**: Google ADK agent calculating monthly commission payouts and chargeback deductions for 2,000 retail dealer partners.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `reconcile_dealer_activations()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Callidus Cloud): Executes domain operations against SAP Callidus Cloud with input validation and audit telemetry.
- `calculate_net_commission()` — *Google ADK Tool / TMF681 Communication* (Amdocs Commission Manager): Executes domain operations against Amdocs Commission Manager with input validation and audit telemetry.
- `disburse_ach_payout()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Callidus Cloud): Executes domain operations against SAP Callidus Cloud with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SAP Callidus Cloud** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **Amdocs Commission Manager** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Commission calculation window opens on 1st of month"]:::trigger
        TR_1["Activations reconciled"]:::trigger
        TR_2["Payout calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Retail Dealer Commission Accounting Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["reconcile_dealer_activations()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["calculate_net_commission()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["disburse_ach_payout()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SAP Callidus Cloud<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["Amdocs Commission Manager<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Social Media PR Crisis Response Agent (`adk-sales-pr-crisis-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `PR Crisis Bot`
- **Division / Sub-Org**: `Commercial Lead Triage & B2B Sales Channel`
- **Description**: Monitors viral negative social sentiment during network outages and drafts official PR statements incorporate NOC repair ETAs.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_sprinklr_action()` — *Google ADK Tool / TMF642 Alarm Management* (Sprinklr): Executes domain operations against Sprinklr with input validation and audit telemetry.
- `query_sprinklr()` — *Google ADK Tool / TMF681 Communication* (Brandwatch): Executes domain operations against Brandwatch with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF642 Alarm Management* (X API): Executes domain operations against X API with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Sprinklr** [Database / Lakehouse] — Access Mode: `Read`
- **Brandwatch** [Database / Lakehouse] — Access Mode: `Read`
- **X API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Twitter/X mentions of #TelcoDown spike 500% in 10 minutes"]:::trigger
        TR_1["Crisis alert raised"]:::trigger
        TR_2["CMO approves statement"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Social Media PR Crisis Response Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_sprinklr_action()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["query_sprinklr()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Sprinklr<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Brandwatch<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["X API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Smartphone Trade-In Valuation Agent (`adk-sales-tradein-evaluator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Trade-In Evaluator`
- **Division / Sub-Org**: `Brand Reputation & Lifecycle Customer Growth`
- **Description**: Google ADK agent assessing phone condition survey data and issuing instant guaranteed 30-day trade-in credit vouchers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_device_tradein_value()` — *Google ADK Tool / TMF620 Product Catalog* (HYLA Mobile API): Executes domain operations against HYLA Mobile API with input validation and audit telemetry.
- `check_gsma_blocklist()` — *Google ADK Tool / TMF680 Recommendation* (GSMA Blocklist API): Executes domain operations against GSMA Blocklist API with input validation and audit telemetry.
- `generate_shipping_label_pdf()` — *Google ADK Tool / TMF681 Communication* (Pitney Bowes): Executes domain operations against Pitney Bowes with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **HYLA Mobile API** [Database / Lakehouse] — Access Mode: `Read`
- **GSMA Blocklist API** [Database / Lakehouse] — Access Mode: `Read`
- **Pitney Bowes** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["User selects 'Trade-in iPhone 13 Pro 128GB (Good Condition)' in app"]:::trigger
        TR_1["Survey answers received"]:::trigger
        TR_2["Customer accepts trade-in quote"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Smartphone Trade-In Valuation Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_device_tradein_value()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
        TL_1["check_gsma_blocklist()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_shipping_label_pdf()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["HYLA Mobile API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["GSMA Blocklist API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Pitney Bowes<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Stadium & Event Location Target Marketing Bot (`adk-sales-geomarketing-bot`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Geo-Marketing Bot`
- **Division / Sub-Org**: `Retail Store Operations & Device Trade-In Logistics`
- **Description**: Detects stadium concert crowd concentration and pushes 1-day $3.00 5G Speed Boost pass offers to mobile devices.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_cisco_location_action()` — *Google ADK Tool / TMF674 Geographic Location Management* (Cisco Location): Executes domain operations against Cisco Location with input validation and audit telemetry.
- `query_cisco_location()` — *Google ADK Tool / TMF681 Communication* (Salesforce Marketing Cloud): Executes domain operations against Salesforce Marketing Cloud with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF641 Service Ordering* (Cisco Location): Executes domain operations against Cisco Location with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Cisco Location** [Database / Lakehouse] — Access Mode: `Read`
- **Salesforce Marketing Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Stadium cell site registers 45,000 subscriber attaches in 1 hour"]:::trigger
        TR_1["Geo-campaign triggered"]:::trigger
        TR_2["User taps 'Activate VIP Speed'"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Stadium & Event Location Target Marketing Bot<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_cisco_location_action()<br/><i>Google ADK Tool / TMF674 Geographic Location Management</i>"]:::tool
        TL_1["query_cisco_location()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Cisco Location<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Salesforce Marketing Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Omnichannel Retail Sales Campaign Notifier (`nocode-sales-campaign-bot`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `Retail Campaign Alerting Bot`
- **Division / Sub-Org**: `Digital Sales, Campaign Operations & Ad Spend`
- **Description**: Gemini Enterprise prompt spec agent tracking retail store device sales in BigQuery and broadcasting goal updates in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Subscriber opens Telco Mobile App home screen"]:::trigger
        TR_1["NBO score > 0.85"]:::trigger
        TR_2["Subscriber taps offer banner"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Omnichannel Retail Sales Campaign Notifier<br/><i>Model: Gemini Enterprise</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Retail Channel Commission Audit Assistant (`nocode-sales-commission-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Commission Audit Bot`
- **Division / Sub-Org**: `Commercial Lead Triage & B2B Sales Channel`
- **Description**: No-Code agent checking dealer payout calculations in BigQuery against rate sheets in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Customer completes online 5G plan order from Google Search Ad"]:::trigger
        TR_1["Conversion event published"]:::trigger
        TR_2["ROAS calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Retail Channel Commission Audit Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise Sales Enablement Doc Assistant (`nocode-sales-collateral-assistant`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Sales Collateral Specialist`
- **Division / Sub-Org**: `Brand Reputation & Lifecycle Customer Growth`
- **Description**: No-Code agent retrieving sales pitch decks from OneDrive to support enterprise reps in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.get_channel_history` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Prospect submits 'Contact Sales' for 50-site SD-WAN quote"]:::trigger
        TR_1["Firmographic data enriched"]:::trigger
        TR_2["Lead assigned to AE"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise Sales Enablement Doc Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.get_channel_history<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="data_ai"></a>
# Data, AI & Analytics Platforms (DATA)

**Total Agents**: 15 &bull; **Divisions**: 4

### Vertex AI Feature Store Manager (`adk-cdo-feature-store-mgr`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `MLOps Feature Engineer`
- **Division / Sub-Org**: `Enterprise Data Governance, Mesh & Lineage`
- **Description**: Google ADK agent managing real-time feature store ingestion.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_data_ai_adk_cdo_feature_store_mgr_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **DATA_AI Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: data_ai.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Vertex AI Feature Store Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_data_ai_adk_cdo_feature_store_mgr_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["DATA_AI Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Enterprise Data Mesh Governor (`nocode-cdo-data-governor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Data Governance Specialist`
- **Division / Sub-Org**: `Lakehouse Streaming Pipelines & Spatial Analytics`
- **Description**: Gemini Enterprise prompt spec agent cataloging data assets.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Kafka Event Topic: data_ai.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise Data Mesh Governor<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### BigQuery Data Lakehouse Pipeline Orchestrator (`adk-data-lakehouse-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Critical` | **Role**: `Data Engineering Lead`
- **Division / Sub-Org**: `AI/ML Model Lifecycle & Feature Store Infrastructure`
- **Description**: Google ADK Python agent orchestrating 1.2 PB daily streaming data ingestion into BigQuery with dbt Cloud lineage mapping.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `trigger_dataflow_pipeline()` — *Google ADK Tool / TMF688 Event Management* (Google Cloud Dataflow): Executes domain operations against Google Cloud Dataflow with input validation and audit telemetry.
- `run_dbt_transformations()` — *Google ADK Tool / TMF628 Performance Management* (BigQuery): Executes domain operations against BigQuery with input validation and audit telemetry.
- `quarantine_corrupt_batch()` — *Google ADK Tool / TMF642 Alarm Management* (dbt Cloud): Executes domain operations against dbt Cloud with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Dataflow** [Analytics Lakehouse] — Access Mode: `Read`
- **BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **dbt Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka ingests 1.2 PB daily stream of network telemetry and CDR events"]:::trigger
        TR_1["Streaming records written"]:::trigger
        TR_2["dbt test assertion fails (NULL values > 0.01%)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["BigQuery Data Lakehouse Pipeline Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["trigger_dataflow_pipeline()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["run_dbt_transformations()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_2["quarantine_corrupt_batch()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Dataflow<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["dbt Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### LLM Quality & Hallucination Auditor (`adk-data-llm-evaluator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `LLM Evaluator Agent`
- **Division / Sub-Org**: `GenAI Agent Platform, Speech NLP & LLM Evaluation`
- **Description**: Google ADK agent auditing 10,000 customer service LLM outputs against ground-truth catalog specs to detect hallucinations.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_llm_responses()` — *Google ADK Tool / TMF681 Communication* (Vertex AI Evaluation Engine): Executes domain operations against Vertex AI Evaluation Engine with input validation and audit telemetry.
- `calculate_groundedness_score()` — *Google ADK Tool / TMF680 Recommendation* (BigQuery): Executes domain operations against BigQuery with input validation and audit telemetry.
- `update_prompt_guardrails()` — *Google ADK Tool / TMF681 Communication* (TMF620 Catalog): Executes domain operations against TMF620 Catalog with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Vertex AI Evaluation Engine** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **TMF620 Catalog** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Customer service agent interaction logs saved to BigQuery"]:::trigger
        TR_1["Evaluation dataset ready"]:::trigger
        TR_2["Hallucination score > 0.05% on specific plan query"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["LLM Quality & Hallucination Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_llm_responses()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_1["calculate_groundedness_score()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["update_prompt_guardrails()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Vertex AI Evaluation Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["TMF620 Catalog<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Vertex AI Feature Store Manager (`adk-data-feature-store-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Feature Store Specialist`
- **Division / Sub-Org**: `Enterprise Data Governance, Mesh & Lineage`
- **Description**: Google ADK agent serving sub-10ms real-time churn feature vectors from Cloud Bigtable online feature store.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `compute_streaming_features()` — *Google ADK Tool / TMF688 Event Management* (Vertex AI Feature Store): Executes domain operations against Vertex AI Feature Store with input validation and audit telemetry.
- `write_online_feature_vector()` — *Google ADK Tool / TMF639 Resource Inventory* (Cloud Bigtable): Executes domain operations against Cloud Bigtable with input validation and audit telemetry.
- `serve_feature_query()` — *Google ADK Tool / TMF680 Recommendation* (Dataflow): Executes domain operations against Dataflow with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Vertex AI Feature Store** [Database / Lakehouse] — Access Mode: `Read`
- **Cloud Bigtable** [Analytics Lakehouse] — Access Mode: `Read`
- **Dataflow** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Streaming network dropped call event received"]:::trigger
        TR_1["Features computed"]:::trigger
        TR_2["Customer calls contact center"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Vertex AI Feature Store Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["compute_streaming_features()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["write_online_feature_vector()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["serve_feature_query()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Vertex AI Feature Store<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Cloud Bigtable<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Dataflow<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Vertex AI Vector Search Index Manager (`adk-data-vector-indexer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Vector Indexer Bot`
- **Division / Sub-Org**: `Lakehouse Streaming Pipelines & Spatial Analytics`
- **Description**: Generates text embeddings using `text-embedding-004` and updates ScaNN vector index for RAG support bots.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_vertex_ai_vector_search_action()` — *Google ADK Tool / TMF681 Communication* (Vertex AI Vector Search): Executes domain operations against Vertex AI Vector Search with input validation and audit telemetry.
- `query_vertex_ai_vector_search()` — *Google ADK Tool / TMF680 Recommendation* (Confluence Enterprise): Executes domain operations against Confluence Enterprise with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (Vertex AI Vector Search): Executes domain operations against Vertex AI Vector Search with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Vertex AI Vector Search** [Database / Lakehouse] — Access Mode: `Read`
- **Confluence Enterprise** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Technical Writer updates 'eSIM Troubleshooting Guide v4.2'"]:::trigger
        TR_1["Chunks parsed"]:::trigger
        TR_2["Embeddings generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Vertex AI Vector Search Index Manager<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_vertex_ai_vector_search_action()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_1["query_vertex_ai_vector_search()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Vertex AI Vector Search<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Confluence Enterprise<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Apache Beam Telemetry Pipeline Agent (`adk-data-telemetry-streamer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Stream Analytics Specialist`
- **Division / Sub-Org**: `AI/ML Model Lifecycle & Feature Store Infrastructure`
- **Description**: Google ADK agent executing 1-minute sliding window aggregations on gNMI network telemetry streams in Apache Beam.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `process_gnmi_protobuf()` — *Google ADK Tool / TMF688 Event Management* (Google Cloud Dataflow): Executes domain operations against Google Cloud Dataflow with input validation and audit telemetry.
- `run_beam_window_aggregation()` — *Google ADK Tool / TMF628 Performance Management* (InfluxDB): Executes domain operations against InfluxDB with input validation and audit telemetry.
- `write_influxdb_metrics()` — *Google ADK Tool / TMF681 Communication* (Pub/Sub): Executes domain operations against Pub/Sub with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Dataflow** [Analytics Lakehouse] — Access Mode: `Read`
- **InfluxDB** [Database / Lakehouse] — Access Mode: `Read`
- **Pub/Sub** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Cell towers stream gNMI protocol buffer metrics"]:::trigger
        TR_1["Protobuf messages received"]:::trigger
        TR_2["Aggregated metrics ready"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Apache Beam Telemetry Pipeline Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["process_gnmi_protobuf()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_1["run_beam_window_aggregation()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_2["write_influxdb_metrics()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Dataflow<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["InfluxDB<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Pub/Sub<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Dataplex Data Mesh Security Governor (`adk-data-mesh-governor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Data Mesh Governor`
- **Division / Sub-Org**: `GenAI Agent Platform, Speech NLP & LLM Evaluation`
- **Description**: Google ADK agent applying BigQuery Policy Tags to dynamically mask PII columns for domain-specific data consumers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `evaluate_dataplex_policy()` — *Google ADK Tool / TMF639 Resource Inventory* (Google Cloud Dataplex): Executes domain operations against Google Cloud Dataplex with input validation and audit telemetry.
- `apply_bq_policy_tags()` — *Google ADK Tool / TMF674 Geographic Site Management* (BigQuery Policy Tags): Executes domain operations against BigQuery Policy Tags with input validation and audit telemetry.
- `grant_masked_dataset_access()` — *Google ADK Tool / TMF681 Communication* (Google Cloud Dataplex): Executes domain operations against Google Cloud Dataplex with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Dataplex** [Analytics Lakehouse] — Access Mode: `Read`
- **BigQuery Policy Tags** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Marketing Data Scientist requests access to `customer_billing` dataset"]:::trigger
        TR_1["Policy rules evaluated"]:::trigger
        TR_2["Masking policy active"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Dataplex Data Mesh Security Governor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["evaluate_dataplex_policy()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["apply_bq_policy_tags()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_2["grant_masked_dataset_access()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Dataplex<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery Policy Tags<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Generative AI Synthetic Data Engine (`adk-data-synthetic-generator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Synthetic Data Bot`
- **Division / Sub-Org**: `Enterprise Data Governance, Mesh & Lineage`
- **Description**: Generates 10 million realistic synthetic subscriber accounts matching production statistical distributions for staging QA testing.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_vertex_ai_synthetic_engine_action()` — *Google ADK Tool / TMF639 Resource Inventory* (Vertex AI Synthetic Engine): Executes domain operations against Vertex AI Synthetic Engine with input validation and audit telemetry.
- `query_vertex_ai_synthetic_engine()` — *Google ADK Tool / TMF641 Service Ordering* (Gretel.ai): Executes domain operations against Gretel.ai with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF639 Resource Inventory* (Vertex AI Synthetic Engine): Executes domain operations against Vertex AI Synthetic Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Vertex AI Synthetic Engine** [Database / Lakehouse] — Access Mode: `Read`
- **Gretel.ai** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["QA Team requests 10M test accounts for BSS load test"]:::trigger
        TR_1["Metadata extracted"]:::trigger
        TR_2["Synthetic batch ready"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Generative AI Synthetic Data Engine<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_vertex_ai_synthetic_engine_action()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["query_vertex_ai_synthetic_engine()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Vertex AI Synthetic Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Gretel.ai<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Vertex AI MLOps Drift Retrainer (`adk-data-mlops-retrainer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `MLOps Lead Agent`
- **Division / Sub-Org**: `Lakehouse Streaming Pipelines & Spatial Analytics`
- **Description**: Google ADK agent detecting concept drift in radio traffic forecasting models and executing automated Kubeflow retraining pipelines.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `detect_model_drift()` — *Google ADK Tool / TMF642 Alarm Management* (Vertex AI Model Monitoring): Executes domain operations against Vertex AI Model Monitoring with input validation and audit telemetry.
- `execute_kubeflow_retrain()` — *Google ADK Tool / TMF641 Service Ordering* (Kubeflow Pipelines): Executes domain operations against Kubeflow Pipelines with input validation and audit telemetry.
- `promote_champion_model()` — *Google ADK Tool / TMF639 Resource Inventory* (Vertex AI Model Monitoring): Executes domain operations against Vertex AI Model Monitoring with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Vertex AI Model Monitoring** [Database / Lakehouse] — Access Mode: `Read`
- **Kubeflow Pipelines** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Vertex AI Model Monitoring detects prediction accuracy drop from 96% to 88%"]:::trigger
        TR_1["Retrain alert raised"]:::trigger
        TR_2["New model accuracy reaches 97.2%"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Vertex AI MLOps Drift Retrainer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["detect_model_drift()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["execute_kubeflow_retrain()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["promote_champion_model()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Vertex AI Model Monitoring<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Kubeflow Pipelines<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### BigQuery FinOps SQL Optimizer (`adk-data-sql-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `SQL Optimizer Bot`
- **Division / Sub-Org**: `AI/ML Model Lifecycle & Feature Store Infrastructure`
- **Description**: Identifies unpartitioned BigQuery queries in INFORMATION_SCHEMA and rewrites them with date partitioning and clustering keys.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_bigquery_information_schema_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (BigQuery INFORMATION_SCHEMA): Executes domain operations against BigQuery INFORMATION_SCHEMA with input validation and audit telemetry.
- `query_bigquery_information_schema()` — *Google ADK Tool / TMF680 Recommendation* (dbt Cloud): Executes domain operations against dbt Cloud with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (BigQuery INFORMATION_SCHEMA): Executes domain operations against BigQuery INFORMATION_SCHEMA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery INFORMATION_SCHEMA** [Analytics Lakehouse] — Access Mode: `Read`
- **dbt Cloud** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["INFORMATION_SCHEMA scan identifies query scanning 45TB without partition filter"]:::trigger
        TR_1["Inefficient query flagged"]:::trigger
        TR_2["Optimized SQL generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["BigQuery FinOps SQL Optimizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_bigquery_information_schema_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_bigquery_information_schema()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery INFORMATION_SCHEMA<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["dbt Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Dataplex Semantic Data Catalog Search Agent (`adk-data-catalog-search-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Catalog Search Agent`
- **Division / Sub-Org**: `GenAI Agent Platform, Speech NLP & LLM Evaluation`
- **Description**: Google ADK agent providing natural language semantic search across 10,000 Dataplex data assets and generating ready-to-run SQL snippets.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `search_dataplex_catalog_semantic()` — *Google ADK Tool / TMF639 Resource Inventory* (Google Cloud Dataplex): Executes domain operations against Google Cloud Dataplex with input validation and audit telemetry.
- `retrieve_table_lineage()` — *Google ADK Tool / TMF680 Recommendation* (Vertex AI Vector Search): Executes domain operations against Vertex AI Vector Search with input validation and audit telemetry.
- `generate_sql_snippet()` — *Google ADK Tool / TMF681 Communication* (Google Cloud Dataplex): Executes domain operations against Google Cloud Dataplex with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Dataplex** [Analytics Lakehouse] — Access Mode: `Read`
- **Vertex AI Vector Search** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Data Analyst types 'Where is 5G cell tower churn telemetry stored?'"]:::trigger
        TR_1["Search query processed"]:::trigger
        TR_2["Table retrieved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Dataplex Semantic Data Catalog Search Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["search_dataplex_catalog_semantic()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["retrieve_table_lineage()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_sql_snippet()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Dataplex<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Vertex AI Vector Search<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Data Pipeline SLA Monitoring Assistant (`nocode-dataai-pipeline-monitor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Data Pipeline Auditor`
- **Division / Sub-Org**: `Enterprise Data Governance, Mesh & Lineage`
- **Description**: Gemini Enterprise prompt spec agent checking BigQuery ETL freshness logs and notifying data engineers in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `bigquery.mcp.get_table_schema` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka ingests 1.2 PB daily stream of network telemetry and CDR events"]:::trigger
        TR_1["Streaming records written"]:::trigger
        TR_2["dbt test assertion fails (NULL values > 0.01%)"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Data Pipeline SLA Monitoring Assistant<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["bigquery.mcp.get_table_schema<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Data Privacy & Regulatory Policy Checker (`nocode-dataai-governance-checker`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Privacy Policy Auditor`
- **Division / Sub-Org**: `Lakehouse Streaming Pipelines & Spatial Analytics`
- **Description**: No-Code agent scanning OneDrive governance documentation and answering compliance queries in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Customer service agent interaction logs saved to BigQuery"]:::trigger
        TR_1["Evaluation dataset ready"]:::trigger
        TR_2["Hallucination score > 0.05% on specific plan query"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Data Privacy & Regulatory Policy Checker<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Enterprise AI Model Inventory Reporter (`nocode-dataai-model-cataloguer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Low` | **Role**: `AI Model Registrar`
- **Division / Sub-Org**: `AI/ML Model Lifecycle & Feature Store Infrastructure`
- **Description**: No-Code agent querying BigQuery model registry tables and updating model governance docs in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Streaming network dropped call event received"]:::trigger
        TR_1["Features computed"]:::trigger
        TR_2["Customer calls contact center"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Enterprise AI Model Inventory Reporter<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="field_ops"></a>
# Field Operations & Dispatch Management (FIELD)

**Total Agents**: 15 &bull; **Divisions**: 4

### Autonomous Tower Drone Inspector (`adk-field-drone-inspector`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Drone Inspection Specialist`
- **Division / Sub-Org**: `Workforce Management & Dispatch Optimization`
- **Description**: Google ADK agent analyzing tower thermal imaging.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_field_ops_adk_field_drone_inspector_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **FIELD_OPS Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: field_ops.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Autonomous Tower Drone Inspector<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_field_ops_adk_field_drone_inspector_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["FIELD_OPS Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Emergency Field Route Optimizer (`nocode-field-dispatch-router`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Field Dispatch Specialist`
- **Division / Sub-Org**: `Cell Tower & Physical Infrastructure Engineering`
- **Description**: Gemini Enterprise prompt spec agent optimizing field technician travel routes.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Kafka Event Topic: field_ops.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Emergency Field Route Optimizer<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Intelligent Field Route & Dispatch Optimizer (`adk-field-dispatch-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Dispatch Lead Agent`
- **Division / Sub-Org**: `Outside Plant (OSP) Fiber Splicing & AR Diagnostics`
- **Description**: Google ADK Python agent matching technician skills and van spare parts inventory against Google Maps route optimization.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `match_technician_skills()` — *Google ADK Tool / TMF674 Geographic Site Management* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.
- `verify_van_inventory()` — *Google ADK Tool / TMF639 Resource Inventory* (Google Maps API): Executes domain operations against Google Maps API with input validation and audit telemetry.
- `compute_google_maps_route()` — *Google ADK Tool / TMF641 Service Ordering* (Salesforce Field Service): Executes domain operations against Salesforce Field Service with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`
- **Google Maps API** [Database / Lakehouse] — Access Mode: `Read`
- **Salesforce Field Service** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["NOC creates High-Priority Fiber Outage ticket #TICK-99018"]:::trigger
        TR_1["Skills matched"]:::trigger
        TR_2["Route optimized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Intelligent Field Route & Dispatch Optimizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["match_technician_skills()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_1["verify_van_inventory()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["compute_google_maps_route()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Maps API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Salesforce Field Service<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Emergency Fiber Cut Splicing Dispatcher (`adk-field-emergency-splicer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Fiber Splicing Specialist`
- **Division / Sub-Org**: `Spare Parts Logistics & Contractor Quality Governance`
- **Description**: Google ADK agent localizing physical fiber cuts from OTDR traces and dispatching emergency fusion splicing crews.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_otdr_distance_trace()` — *Google ADK Tool / TMF642 Alarm Management* (EXFO OTDR Test System): Executes domain operations against EXFO OTDR Test System with input validation and audit telemetry.
- `query_gis_fiber_map()` — *Google ADK Tool / TMF674 Geographic Site Management* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.
- `dispatch_splicing_crew()` — *Google ADK Tool / TMF621 Trouble Ticket* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **EXFO OTDR Test System** [Database / Lakehouse] — Access Mode: `Read`
- **SpatialNet GIS** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["OTDR trace locates fiber break at 4.2 km from CO-EAST"]:::trigger
        TR_1["GPS coordinates pinpointed"]:::trigger
        TR_2["Technician completes 144-strand fusion splice"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Emergency Fiber Cut Splicing Dispatcher<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_otdr_distance_trace()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["query_gis_fiber_map()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_2["dispatch_splicing_crew()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["EXFO OTDR Test System<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SpatialNet GIS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Generator & Facility Maintenance Planner (`adk-field-maintenance-planner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Maintenance Planner Bot`
- **Division / Sub-Org**: `Workforce Management & Dispatch Optimization`
- **Description**: Audits cell tower backup generator telemetry and generates bulk preventive work orders prior to hurricane season.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_generac_mobile_link_action()` — *Google ADK Tool / TMF639 Resource Inventory* (Generac Mobile Link): Executes domain operations against Generac Mobile Link with input validation and audit telemetry.
- `query_generac_mobile_link()` — *Google ADK Tool / TMF641 Service Ordering* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF621 Trouble Ticket* (Generac Mobile Link): Executes domain operations against Generac Mobile Link with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Generac Mobile Link** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Annual pre-hurricane season maintenance job runs"]:::trigger
        TR_1["Low health generators identified"]:::trigger
        TR_2["Technician replaces oil, filter, and starter battery"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Generator & Facility Maintenance Planner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_generac_mobile_link_action()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["query_generac_mobile_link()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Generac Mobile Link<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Augmented Reality (AR) Field Guidance Agent (`adk-field-ar-guidance-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `AR Specialist Agent`
- **Division / Sub-Org**: `Cell Tower & Physical Infrastructure Engineering`
- **Description**: Google ADK agent projecting 3D CAD visual overlays onto technician AR smart glasses to guide complex RAN card swaps.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `load_cad_model_overlay()` — *Google ADK Tool / TMF681 Communication* (PTC Vuforia): Executes domain operations against PTC Vuforia with input validation and audit telemetry.
- `verify_cable_insertion_cv()` — *Google ADK Tool / TMF639 Resource Inventory* (TeamViewer Frontline): Executes domain operations against TeamViewer Frontline with input validation and audit telemetry.
- `approve_hardware_powerup()` — *Google ADK Tool / TMF641 Service Ordering* (Gemini Vision AI): Executes domain operations against Gemini Vision AI with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **PTC Vuforia** [Database / Lakehouse] — Access Mode: `Read`
- **TeamViewer Frontline** [Database / Lakehouse] — Access Mode: `Read`
- **Gemini Vision AI** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Junior Tech arrives at tower site for Nokia AirScale card replacement"]:::trigger
        TR_1["Headset camera scans Nokia AirScale cabinet"]:::trigger
        TR_2["Technician plugs fiber cables into new card"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Augmented Reality (AR) Field Guidance Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["load_cad_model_overlay()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_1["verify_cable_insertion_cv()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["approve_hardware_powerup()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["PTC Vuforia<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["TeamViewer Frontline<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Gemini Vision AI<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Autonomous Drone Spare Parts Logistics Agent (`adk-field-drone-logistics-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `Drone Logistics Agent`
- **Division / Sub-Org**: `Outside Plant (OSP) Fiber Splicing & AR Diagnostics`
- **Description**: Google ADK agent orchestrating autonomous drone delivery of urgent replacement SFP+ optical transceivers to mountain towers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_drone_flight_path()` — *Google ADK Tool / TMF639 Resource Inventory* (Zipline Drone API): Executes domain operations against Zipline Drone API with input validation and audit telemetry.
- `request_faa_utm_clearance()` — *Google ADK Tool / TMF641 Service Ordering* (FAA UTM System): Executes domain operations against FAA UTM System with input validation and audit telemetry.
- `release_parachute_payload()` — *Google ADK Tool / TMF681 Communication* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Zipline Drone API** [Database / Lakehouse] — Access Mode: `Read`
- **FAA UTM System** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Technician on mountain site discovers faulty 100G SFP+ module"]:::trigger
        TR_1["Warehouse confirms SFP+ in stock"]:::trigger
        TR_2["Drone arrives above mountain site"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Autonomous Drone Spare Parts Logistics Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_drone_flight_path()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["request_faa_utm_clearance()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["release_parachute_payload()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Zipline Drone API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["FAA UTM System<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### FTTH Home Install Quality Validator (`adk-field-install-validator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Install Validator Bot`
- **Division / Sub-Org**: `Spare Parts Logistics & Contractor Quality Governance`
- **Description**: Validates fiber optical power levels (dBm) and executes automated Speedtest probes before technician leaves customer home.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_exfo_power_meter_action()` — *Google ADK Tool / TMF628 Performance Management* (EXFO Power Meter): Executes domain operations against EXFO Power Meter with input validation and audit telemetry.
- `query_exfo_power_meter()` — *Google ADK Tool / TMF641 Service Ordering* (Incognito ACS): Executes domain operations against Incognito ACS with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF622 Product Ordering* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **EXFO Power Meter** [Database / Lakehouse] — Access Mode: `Read`
- **Incognito ACS** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Field Tech completes fiber ONT installation in residential home"]:::trigger
        TR_1["Optical power passed (-18.2 dBm is within -12 to -25 range)"]:::trigger
        TR_2["Gateway online"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["FTTH Home Install Quality Validator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_exfo_power_meter_action()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["query_exfo_power_meter()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["EXFO Power Meter<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Incognito ACS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Hazardous Weather Tower Site Hardener (`adk-field-disaster-hardener`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Disaster Hardening Agent`
- **Division / Sub-Org**: `Workforce Management & Dispatch Optimization`
- **Description**: Google ADK agent dispatching emergency crews to coastal towers to tie down antennas and top off fuel before hurricanes.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `overlay_hurricane_path_gis()` — *Google ADK Tool / TMF674 Geographic Site Management* (NWS Weather API): Executes domain operations against NWS Weather API with input validation and audit telemetry.
- `create_hardening_work_orders()` — *Google ADK Tool / TMF688 Event Management* (SpatialNet GIS): Executes domain operations against SpatialNet GIS with input validation and audit telemetry.
- `verify_site_shelter_photos()` — *Google ADK Tool / TMF621 Trouble Ticket* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **NWS Weather API** [Database / Lakehouse] — Access Mode: `Read`
- **SpatialNet GIS** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["NWS issues Hurricane Warning for Florida Coast"]:::trigger
        TR_1["High-risk sites identified"]:::trigger
        TR_2["Crews complete site tie-downs"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Hazardous Weather Tower Site Hardener<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["overlay_hurricane_path_gis()<br/><i>Google ADK Tool / TMF674 Geographic Site Management</i>"]:::tool
        TL_1["create_hardening_work_orders()<br/><i>Google ADK Tool / TMF688 Event Management</i>"]:::tool
        TL_2["verify_site_shelter_photos()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["NWS Weather API<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SpatialNet GIS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Contractor Proof-of-Work Vision Auditor (`adk-field-contractor-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Contractor Auditor Agent`
- **Division / Sub-Org**: `Cell Tower & Physical Infrastructure Engineering`
- **Description**: Google ADK agent auditing contractor tower grounding wire photos using Gemini Computer Vision before approving SAP payments.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `analyze_grounding_photo_cv()` — *Google ADK Tool / TMF621 Trouble Ticket* (Gemini Vision AI): Executes domain operations against Gemini Vision AI with input validation and audit telemetry.
- `verify_wire_gauge()` — *Google ADK Tool / TMF680 Recommendation* (ServiceNow Vendor Portal): Executes domain operations against ServiceNow Vendor Portal with input validation and audit telemetry.
- `approve_sap_invoice_payment()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Gemini Vision AI** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow Vendor Portal** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Contractor submits invoice & photos for 'Grounding Wire Installation'"]:::trigger
        TR_1["Photos ingested"]:::trigger
        TR_2["AI inspection passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Contractor Proof-of-Work Vision Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["analyze_grounding_photo_cv()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
        TL_1["verify_wire_gauge()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["approve_sap_invoice_payment()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Gemini Vision AI<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["ServiceNow Vendor Portal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### RF Drive Test & Coverage Map Analyst (`adk-field-rf-survey-analyst`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `RF Survey Bot`
- **Division / Sub-Org**: `Outside Plant (OSP) Fiber Splicing & AR Diagnostics`
- **Description**: Ingests drive-test RSRP measurement logs and builds updated 5G coverage heatmaps for public website.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_rohde___schwarz_romes_action()` — *Google ADK Tool / TMF628 Performance Management* (Rohde & Schwarz ROMES): Executes domain operations against Rohde & Schwarz ROMES with input validation and audit telemetry.
- `query_rohde___schwarz_romes()` — *Google ADK Tool / TMF681 Communication* (BigQuery GIS): Executes domain operations against BigQuery GIS with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF628 Performance Management* (Mapbox): Executes domain operations against Mapbox with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Rohde & Schwarz ROMES** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery GIS** [Analytics Lakehouse] — Access Mode: `Read`
- **Mapbox** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Survey vehicle finishes 200 km drive test in Seattle metro"]:::trigger
        TR_1["Log file parsed"]:::trigger
        TR_2["Coverage tiles generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["RF Drive Test & Coverage Map Analyst<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_rohde___schwarz_romes_action()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["query_rohde___schwarz_romes()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Rohde & Schwarz ROMES<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery GIS<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Mapbox<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Facility Physical Access & BLE Key Agent (`adk-field-site-access-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Site Access Agent`
- **Division / Sub-Org**: `Spare Parts Logistics & Contractor Quality Governance`
- **Description**: Google ADK agent issuing temporary Bluetooth Low Energy (BLE) door unlock passes to field techs arriving at central offices.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `verify_gps_proximity()` — *Google ADK Tool / TMF641 Service Ordering* (SALTO KS Access Control): Executes domain operations against SALTO KS Access Control with input validation and audit telemetry.
- `issue_ble_smart_pass()` — *Google ADK Tool / TMF681 Communication* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.
- `log_facility_entry_siem()` — *Google ADK Tool / TMF642 Alarm Management* (SALTO KS Access Control): Executes domain operations against SALTO KS Access Control with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **SALTO KS Access Control** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Technician arrives at Central Office CO-CHICAGO-01 door"]:::trigger
        TR_1["Work order verified"]:::trigger
        TR_2["Technician taps smartphone against electronic lock"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Facility Physical Access & BLE Key Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["verify_gps_proximity()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["issue_ble_smart_pass()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["log_facility_entry_siem()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["SALTO KS Access Control<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Fiber Field Dispatch Incident Coordinator (`nocode-fieldops-dispatch-coordinator`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `Field Dispatch Coordinator`
- **Division / Sub-Org**: `Workforce Management & Dispatch Optimization`
- **Description**: Gemini Enterprise prompt spec agent tracking fiber cut incidents in BigQuery and notifying regional technician leads in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["NOC creates High-Priority Fiber Outage ticket #TICK-99018"]:::trigger
        TR_1["Skills matched"]:::trigger
        TR_2["Route optimized"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Fiber Field Dispatch Incident Coordinator<br/><i>Model: Gemini Enterprise</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Spares & Equipment Inventory Auditor (`nocode-fieldops-inventory-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Low` | **Role**: `Field Spares Auditor`
- **Division / Sub-Org**: `Cell Tower & Physical Infrastructure Engineering`
- **Description**: No-Code agent cross-referencing depot stock levels in BigQuery against field consumption guidelines in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Annual pre-hurricane season maintenance job runs"]:::trigger
        TR_1["Low health generators identified"]:::trigger
        TR_2["Technician replaces oil, filter, and starter battery"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Spares & Equipment Inventory Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Field Crew Safety Incident Reporter (`nocode-fieldops-safety-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `EHS Incident Auditor`
- **Division / Sub-Org**: `Outside Plant (OSP) Fiber Splicing & AR Diagnostics`
- **Description**: No-Code agent parsing field safety reports in OneDrive and publishing safety advisories to Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Junior Tech arrives at tower site for Nokia AirScale card replacement"]:::trigger
        TR_1["Headset camera scans Nokia AirScale cabinet"]:::trigger
        TR_2["Technician plugs fiber cables into new card"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Field Crew Safety Incident Reporter<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="wholesale"></a>
# Wholesale, Roaming & Interconnect (WS)

**Total Agents**: 15 &bull; **Divisions**: 4

### Voice Carrier LCR Optimizer (`adk-ws-lcr-optimizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Wholesale Voice Specialist`
- **Division / Sub-Org**: `International Roaming Settlement & Steering (SoR)`
- **Description**: Google ADK agent updating SBC routing tables based on carrier rates.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_wholesale_adk_ws_lcr_optimizer_action()` — *Google ADK Tool / TMF638 Service Inventory* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **WHOLESALE Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Call initiated to Brazil (+55 11 9901-8234)"]:::trigger
        TR_1["Tariff matrix queried"]:::trigger
        TR_2["Primary route selected"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Voice Carrier LCR Optimizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_wholesale_adk_ws_lcr_optimizer_action()<br/><i>Google ADK Tool / TMF638 Service Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["WHOLESALE Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### NRTRDE Roaming Fraud Auditor (`nocode-ws-nrtrde-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Roaming Fraud Specialist`
- **Division / Sub-Org**: `Carrier Voice, A2P SMS Trading & Interconnect Routing`
- **Description**: Gemini Enterprise prompt spec agent processing NRTRDE roaming exchange files.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: wholesale.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["NRTRDE Roaming Fraud Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### International Roaming NRTRDE Fraud Auditor (`adk-ws-nrtrde-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Critical` | **Role**: `NRTRDE Lead Agent`
- **Division / Sub-Org**: `Subsea Cable, Dark Fiber & IPX Peering Infrastructure`
- **Description**: Google ADK Python agent decoding near-real-time NRTRDE roaming files within 4 minutes to detect high-velocity roaming fraud.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `decode_nrtrde_file()` — *Google ADK Tool / TMF635 Usage Management* (MACH Clearinghouse): Executes domain operations against MACH Clearinghouse with input validation and audit telemetry.
- `detect_roaming_velocity_fraud()` — *Google ADK Tool / TMF642 Alarm Management* (Syniverse Gateway): Executes domain operations against Syniverse Gateway with input validation and audit telemetry.
- `send_map_cancel_location()` — *Google ADK Tool / TMF641 Service Ordering* (Ericsson HSS): Executes domain operations against Ericsson HSS with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **MACH Clearinghouse** [Database / Lakehouse] — Access Mode: `Read`
- **Syniverse Gateway** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson HSS** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Vodafone UK transmits NRTRDE file via secure FTP"]:::trigger
        TR_1["NRTRDE decoded"]:::trigger
        TR_2["Fraud alert raised"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["International Roaming NRTRDE Fraud Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["decode_nrtrde_file()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["detect_roaming_velocity_fraud()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_2["send_map_cancel_location()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["MACH Clearinghouse<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Syniverse Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Ericsson HSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### MVNO Wholesale Core Slice Provisioner (`adk-ws-mvno-provisioner`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `MVNO Provisioner Agent`
- **Division / Sub-Org**: `MVNO Hosting, CAMARA API & Wholesale Partner Delivery`
- **Description**: Google ADK agent spinning up containerized UPFs and configuring multi-tenant billing isolation for MVNO clients.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `deploy_mvno_upf_container()` — *Google ADK Tool / TMF641 Service Ordering* (Amdocs Wholesale BSS): Executes domain operations against Amdocs Wholesale BSS with input validation and audit telemetry.
- `configure_mvno_apn()` — *Google ADK Tool / TMF639 Resource Inventory* (Ericsson 5G Core): Executes domain operations against Ericsson 5G Core with input validation and audit telemetry.
- `initiate_wholesale_rating_stream()` — *Google ADK Tool / TMF635 Usage Management* (DigitalRoute): Executes domain operations against DigitalRoute with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Wholesale BSS** [Database / Lakehouse] — Access Mode: `Read`
- **Ericsson 5G Core** [Database / Lakehouse] — Access Mode: `Read`
- **DigitalRoute** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["MVNO client 'Mint Mobile' orders 20Gbps Core Capacity Expansion"]:::trigger
        TR_1["Order validated"]:::trigger
        TR_2["UPF live"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["MVNO Wholesale Core Slice Provisioner<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["deploy_mvno_upf_container()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["configure_mvno_apn()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["initiate_wholesale_rating_stream()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Wholesale BSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ericsson 5G Core<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["DigitalRoute<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Voice Interconnect Least Cost Routing (LCR) Agent (`adk-ws-voice-interconnect-lcr`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `LCR Optimizer Agent`
- **Division / Sub-Org**: `International Roaming Settlement & Steering (SoR)`
- **Description**: Google ADK agent dynamically routing international SIP calls across 40 wholesale carrier partners using AI LCR algorithms.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `query_lcr_rate_matrix()` — *Google ADK Tool / TMF641 Service Ordering* (Oracle LCR Engine): Executes domain operations against Oracle LCR Engine with input validation and audit telemetry.
- `evaluate_carrier_asr_score()` — *Google ADK Tool / TMF641 Service Ordering* (Ribbon SBC): Executes domain operations against Ribbon SBC with input validation and audit telemetry.
- `select_optimal_sip_trunk()` — *Google ADK Tool / TMF641 Service Ordering* (Oracle LCR Engine): Executes domain operations against Oracle LCR Engine with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Oracle LCR Engine** [Database / Lakehouse] — Access Mode: `Read`
- **Ribbon SBC** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: wholesale.ws.voice.interconnect.lcr"]:::trigger
        TR_1["REST API / TM Forum Webhook Trigger"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Voice Interconnect Least Cost Routing (LCR) Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["query_lcr_rate_matrix()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["evaluate_carrier_asr_score()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["select_optimal_sip_trunk()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Oracle LCR Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Ribbon SBC<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Subsea Cable Optical Wave Lease Agent (`adk-ws-subsea-lease-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Subsea Lease Specialist`
- **Division / Sub-Org**: `Carrier Voice, A2P SMS Trading & Interconnect Routing`
- **Description**: Google ADK agent reconfiguring Submarine Line Terminal Equipment to provision 100G transatlantic optical wave leases.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `activate_slte_optical_wave()` — *Google ADK Tool / TMF622 Product Ordering* (Ciena Waveserver 5): Executes domain operations against Ciena Waveserver 5 with input validation and audit telemetry.
- `measure_subsea_latency()` — *Google ADK Tool / TMF641 Service Ordering* (SubCom SLTE): Executes domain operations against SubCom SLTE with input validation and audit telemetry.
- `start_lease_recurring_billing()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ciena Waveserver 5** [Database / Lakehouse] — Access Mode: `Read`
- **SubCom SLTE** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["London Stock Exchange signs 100G Transatlantic Subsea lease"]:::trigger
        TR_1["Order triggered"]:::trigger
        TR_2["Wave activated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Subsea Cable Optical Wave Lease Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["activate_slte_optical_wave()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["measure_subsea_latency()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["start_lease_recurring_billing()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ciena Waveserver 5<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SubCom SLTE<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Wholesale A2P SMS Rating & Anti-Spam Agent (`adk-ws-a2p-rating-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Low` | **Role**: `A2P Rating Bot`
- **Division / Sub-Org**: `Subsea Cable, Dark Fiber & IPX Peering Infrastructure`
- **Description**: Screens 50M daily wholesale A2P SMS messages for brand impersonation spam and applies bulk rating fees.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_sinch_smpp_gateway_action()` — *Google ADK Tool / TMF635 Usage Management* (Sinch SMPP Gateway): Executes domain operations against Sinch SMPP Gateway with input validation and audit telemetry.
- `query_sinch_smpp_gateway()` — *Google ADK Tool / TMF641 Service Ordering* (MEF Registry): Executes domain operations against MEF Registry with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Sinch SMPP Gateway** [Database / Lakehouse] — Access Mode: `Read`
- **MEF Registry** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Sinch SMS Aggregator submits 1,000,000 banking OTP SMS messages"]:::trigger
        TR_1["SMPP messages parsed"]:::trigger
        TR_2["Sender ID approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Wholesale A2P SMS Rating & Anti-Spam Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_sinch_smpp_gateway_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_sinch_smpp_gateway()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Sinch SMPP Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["MEF Registry<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Interconnect Carrier Dispute Auditor (`adk-ws-dispute-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **🛡️ Hybrid (Event + HITL)** — *Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.*
- **Complexity**: `Medium` | **Role**: `Dispute Auditor Agent`
- **Division / Sub-Org**: `MVNO Hosting, CAMARA API & Wholesale Partner Delivery`
- **Description**: Google ADK agent analyzing call trace logs to settle artificial inflation of traffic (IAT) disputes with international carrier partners.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_call_trace_histograms()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Wholesale Dispute Portal): Executes domain operations against Wholesale Dispute Portal with input validation and audit telemetry.
- `identify_iat_robocalls()` — *Google ADK Tool / TMF680 Recommendation* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.
- `issue_carrier_credit_adjustment()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Wholesale Dispute Portal** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (🛡️ Hybrid (Event + HITL))"]
        TR_0["Orange France files $120,000 dispute for suspected IAT traffic to Latvia"]:::trigger
        TR_1["Logs retrieved"]:::trigger
        TR_2["Audit confirmed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Interconnect Carrier Dispute Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[🛡️ Hybrid (Event + HITL)]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_call_trace_histograms()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["identify_iat_robocalls()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["issue_carrier_credit_adjustment()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Wholesale Dispute Portal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_2["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### GSMA CAMARA QoD OpenAPI Agent (`adk-ws-camara-qod-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `CAMARA QoD Agent`
- **Division / Sub-Org**: `International Roaming Settlement & Steering (SoR)`
- **Description**: Google ADK agent exposing GSMA CAMARA Quality-on-Demand APIs to dynamic 5G gaming apps and billing $0.15 per session.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `authenticate_camara_oauth()` — *Google ADK Tool / TMF641 Service Ordering* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.
- `instruct_pcf_qos_boost()` — *Google ADK Tool / TMF635 Usage Management* (Nokia PCF): Executes domain operations against Nokia PCF with input validation and audit telemetry.
- `charge_developer_api_account()` — *Google ADK Tool / TMF641 Service Ordering* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`
- **Nokia PCF** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Mobile Gaming App issues POST to `/camara/qod/v0/sessions`"]:::trigger
        TR_1["API call authenticated"]:::trigger
        TR_2["QoD session established"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["GSMA CAMARA QoD OpenAPI Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["authenticate_camara_oauth()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["instruct_pcf_qos_boost()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_2["charge_developer_api_account()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Nokia PCF<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### National Roaming Partner Execution Agent (`adk-ws-national-roam-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `National Roam Agent`
- **Division / Sub-Org**: `Carrier Voice, A2P SMS Trading & Interconnect Routing`
- **Description**: Google ADK agent authorizing national roaming attachments on T-Mobile in rural areas and metering inter-carrier rates.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `authorize_national_roaming_hss()` — *Google ADK Tool / TMF635 Usage Management* (Ericsson HSS): Executes domain operations against Ericsson HSS with input validation and audit telemetry.
- `set_roaming_throttle_cap()` — *Google ADK Tool / TMF641 Service Ordering* (T-Mobile Core): Executes domain operations against T-Mobile Core with input validation and audit telemetry.
- `meter_intercarrier_usage()` — *Google ADK Tool / TMF635 Usage Management* (Amdocs Wholesale): Executes domain operations against Amdocs Wholesale with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ericsson HSS** [Database / Lakehouse] — Access Mode: `Read`
- **T-Mobile Core** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Wholesale** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Subscriber enters rural Alaska dead-zone"]:::trigger
        TR_1["Attach request received"]:::trigger
        TR_2["Data consumed on partner network"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["National Roaming Partner Execution Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["authorize_national_roaming_hss()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["set_roaming_throttle_cap()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["meter_intercarrier_usage()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ericsson HSS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["T-Mobile Core<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Wholesale<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Co-Location Rack & Power Billing Accountant (`adk-ws-colocation-accountant`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Co-Location Accountant Bot`
- **Division / Sub-Org**: `Subsea Cable, Dark Fiber & IPX Peering Infrastructure`
- **Description**: Meters smart PDU electricity kWh counters for tenant racks and generates itemized SAP monthly invoices.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_raritan_smart_pdu_action()` — *Google ADK Tool / TMF635 Usage Management* (Raritan Smart PDU): Executes domain operations against Raritan Smart PDU with input validation and audit telemetry.
- `query_raritan_smart_pdu()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF635 Usage Management* (Raritan Smart PDU): Executes domain operations against Raritan Smart PDU with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Raritan Smart PDU** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly co-location billing cycle executes"]:::trigger
        TR_1["Power metric parsed"]:::trigger
        TR_2["Invoice calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Co-Location Rack & Power Billing Accountant<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_raritan_smart_pdu_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_raritan_smart_pdu()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Raritan Smart PDU<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Leased Dark Fiber SLA Audit Agent (`adk-ws-darkfiber-sla-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Dark Fiber SLA Agent`
- **Division / Sub-Org**: `MVNO Hosting, CAMARA API & Wholesale Partner Delivery`
- **Description**: Google ADK agent auditing dark fiber optical loss-of-signal events to claim contractual SLA penalty credits from vendors.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_optical_outage_duration()` — *Google ADK Tool / TMF642 Alarm Management* (Ciena MCP): Executes domain operations against Ciena MCP with input validation and audit telemetry.
- `calculate_darkfiber_sla_penalty()` — *Google ADK Tool / TMF680 Recommendation* (Zayo Carrier Portal): Executes domain operations against Zayo Carrier Portal with input validation and audit telemetry.
- `submit_vendor_credit_claim()` — *Google ADK Tool / TMF621 Trouble Ticket* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Ciena MCP** [Database / Lakehouse] — Access Mode: `Read`
- **Zayo Carrier Portal** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Optical probe detects 45-minute outage on Zayo leased fiber link"]:::trigger
        TR_1["Claim event raised"]:::trigger
        TR_2["Penalty calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Leased Dark Fiber SLA Audit Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_optical_outage_duration()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["calculate_darkfiber_sla_penalty()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["submit_vendor_credit_claim()<br/><i>Google ADK Tool / TMF621 Trouble Ticket</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Ciena MCP<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Zayo Carrier Portal<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### International Voice LCR Settlement Auditor (`nocode-wholesale-interconnect-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `LCR Audit Specialist`
- **Division / Sub-Org**: `International Roaming Settlement & Steering (SoR)`
- **Description**: Gemini Enterprise prompt spec agent auditing international voice CDRs in BigQuery against carrier rate cards in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Vodafone UK transmits NRTRDE file via secure FTP"]:::trigger
        TR_1["NRTRDE decoded"]:::trigger
        TR_2["Fraud alert raised"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["International Voice LCR Settlement Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Cross-Border Fiber Link Capacity Notifier (`nocode-wholesale-capacity-notifier`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Medium` | **Role**: `Wholesale Link Capacity Notifier`
- **Division / Sub-Org**: `Carrier Voice, A2P SMS Trading & Interconnect Routing`
- **Description**: No-Code agent monitoring subsea lambda utilization in BigQuery and broadcasting high-usage alerts in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["London Stock Exchange signs 100G Transatlantic Subsea lease"]:::trigger
        TR_1["Order triggered"]:::trigger
        TR_2["Wave activated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Cross-Border Fiber Link Capacity Notifier<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Carrier Bilateral Peering Agreement Reviewer (`nocode-wholesale-contract-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Peering Contract Reviewer`
- **Division / Sub-Org**: `Subsea Cable, Dark Fiber & IPX Peering Infrastructure`
- **Description**: No-Code agent searching IP peering agreements in OneDrive to support wholesale account managers in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.get_channel_history` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["MVNO client 'Mint Mobile' orders 20Gbps Core Capacity Expansion"]:::trigger
        TR_1["Order validated"]:::trigger
        TR_2["UPF live"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Carrier Bilateral Peering Agreement Reviewer<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.get_channel_history<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="hr_workforce"></a>
# HR & Workforce Transformation (HR)

**Total Agents**: 15 &bull; **Divisions**: 4

### Field Safety Certification Tracker (`adk-hr-safety-tracker`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Safety Compliance Specialist`
- **Division / Sub-Org**: `Talent Acquisition, Onboarding & Internal Mobility`
- **Description**: Google ADK agent tracking technician high-voltage certifications.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_hr_workforce_adk_hr_safety_tracker_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **HR_WORKFORCE Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: hr_workforce.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Field Safety Certification Tracker<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_hr_workforce_adk_hr_safety_tracker_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["HR_WORKFORCE Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Call Center Shift WFM Scheduler (`nocode-hr-wfm-scheduler`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Workforce Management Specialist`
- **Division / Sub-Org**: `AI & Telco Cloud Workforce Upskilling`
- **Description**: Gemini Enterprise prompt spec agent balancing agent shift preferences.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: hr_workforce.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Call Center Shift WFM Scheduler<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### Field Technician Safety Certification Auditor (`adk-hr-safety-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Safety Audit Lead`
- **Division / Sub-Org**: `Field Force Safety, Certification & Contingent Workforce`
- **Description**: Google ADK Python agent auditing OSHA tower climbing certifications and blocking uncertified field technician dispatch.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_osha_certifications()` — *Google ADK Tool / TMF639 Resource Inventory* (Workday HR): Executes domain operations against Workday HR with input validation and audit telemetry.
- `lock_servicenow_dispatch()` — *Google ADK Tool / TMF641 Service Ordering* (Cornerstone LMS): Executes domain operations against Cornerstone LMS with input validation and audit telemetry.
- `enroll_vr_recertification()` — *Google ADK Tool / TMF681 Communication* (ServiceNow FSM): Executes domain operations against ServiceNow FSM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday HR** [Database / Lakehouse] — Access Mode: `Read`
- **Cornerstone LMS** [Database / Lakehouse] — Access Mode: `Read`
- **ServiceNow FSM** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Weekly OSHA safety compliance scan runs"]:::trigger
        TR_1["Expiring certifications identified"]:::trigger
        TR_2["Technician passes VR high-climb safety exam"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Field Technician Safety Certification Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_osha_certifications()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["lock_servicenow_dispatch()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["enroll_vr_recertification()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday HR<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Cornerstone LMS<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["ServiceNow FSM<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Telco AI Upskilling Pathway Agent (`adk-hr-upskilling-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Upskilling Bot`
- **Division / Sub-Org**: `Workforce Operations, Shift Scheduling & Employee Health`
- **Description**: Scans engineer GitHub commits and Workday skills to enroll network engineers into Google ADK AI certification courses.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_workday_skills_cloud_action()` — *Google ADK Tool / TMF680 Recommendation* (Workday Skills Cloud): Executes domain operations against Workday Skills Cloud with input validation and audit telemetry.
- `query_workday_skills_cloud()` — *Google ADK Tool / TMF681 Communication* (GitHub Enterprise): Executes domain operations against GitHub Enterprise with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF680 Recommendation* (Pluralsight): Executes domain operations against Pluralsight with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday Skills Cloud** [Analytics Lakehouse] — Access Mode: `Read`
- **GitHub Enterprise** [Database / Lakehouse] — Access Mode: `Read`
- **Pluralsight** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Quarterly TechCo Transformation Audit runs"]:::trigger
        TR_1["Skill gap cohort identified"]:::trigger
        TR_2["Engineer passes Google ADK Certification Exam"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Telco AI Upskilling Pathway Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_workday_skills_cloud_action()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_1["query_workday_skills_cloud()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday Skills Cloud<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["GitHub Enterprise<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Pluralsight<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Workday New Hire IT Onboarding Orchestrator (`adk-hr-onboarding-orchestrator`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Onboarding Lead Agent`
- **Division / Sub-Org**: `Talent Acquisition, Onboarding & Internal Mobility`
- **Description**: Google ADK agent zero-touch provisioning Okta, Slack, Google Workspace, and SAP accounts for new hires in 8 minutes.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `create_okta_sso_account()` — *Google ADK Tool / TMF641 Service Ordering* (Workday HR): Executes domain operations against Workday HR with input validation and audit telemetry.
- `provision_workspace_email()` — *Google ADK Tool / TMF639 Resource Inventory* (Okta Identity): Executes domain operations against Okta Identity with input validation and audit telemetry.
- `invite_slack_channels()` — *Google ADK Tool / TMF681 Communication* (Google Workspace API): Executes domain operations against Google Workspace API with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday HR** [Database / Lakehouse] — Access Mode: `Read`
- **Okta Identity** [Database / Lakehouse] — Access Mode: `Read`
- **Google Workspace API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["HR signs new Software Engineer in Workday"]:::trigger
        TR_1["Workday event received"]:::trigger
        TR_2["Accounts provisioned"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Workday New Hire IT Onboarding Orchestrator<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["create_okta_sso_account()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["provision_workspace_email()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_2["invite_slack_channels()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday HR<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Okta Identity<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Google Workspace API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Contact Center Erlang C WFM Scheduler (`adk-hr-wfm-scheduler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `WFM Scheduler Agent`
- **Division / Sub-Org**: `AI & Telco Cloud Workforce Upskilling`
- **Description**: Google ADK agent scheduling shift rotations for 3,000 contact center agents using Erlang C predictive call models.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_erlang_headcount()` — *Google ADK Tool / TMF628 Performance Management* (NICE WFM): Executes domain operations against NICE WFM with input validation and audit telemetry.
- `optimize_shift_schedule()` — *Google ADK Tool / TMF680 Recommendation* (Genesys Cloud CX): Executes domain operations against Genesys Cloud CX with input validation and audit telemetry.
- `publish_nice_roster()` — *Google ADK Tool / TMF681 Communication* (NICE WFM): Executes domain operations against NICE WFM with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **NICE WFM** [Database / Lakehouse] — Access Mode: `Read`
- **Genesys Cloud CX** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["WFM engine predicts 40% call spike next Monday at 10 AM"]:::trigger
        TR_1["Headcount requirement calculated"]:::trigger
        TR_2["Roster generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Contact Center Erlang C WFM Scheduler<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_erlang_headcount()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["optimize_shift_schedule()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["publish_nice_roster()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["NICE WFM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Genesys Cloud CX<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Contractor Timesheet & Payroll Auditor (`adk-hr-contractor-payroll-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Contractor Payroll Bot`
- **Division / Sub-Org**: `Field Force Safety, Certification & Contingent Workforce`
- **Description**: Audits geotagged check-in timesheets for 500 freelance fiber technicians and approves weekly direct deposits.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_field_nation_action()` — *Google ADK Tool / TMF635 Usage Management* (Field Nation): Executes domain operations against Field Nation with input validation and audit telemetry.
- `query_field_nation()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Workday Payroll): Executes domain operations against Workday Payroll with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF635 Usage Management* (Field Nation): Executes domain operations against Field Nation with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Field Nation** [Database / Lakehouse] — Access Mode: `Read`
- **Workday Payroll** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Weekly payroll cutoff window on Friday 5 PM"]:::trigger
        TR_1["Timesheets ingested"]:::trigger
        TR_2["Timesheets approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Contractor Timesheet & Payroll Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_field_nation_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_field_nation()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Field Nation<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Workday Payroll<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Employee Burnout & Attrition Early Warning Monitor (`adk-hr-attrition-monitor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Well-Being Agent`
- **Division / Sub-Org**: `Workforce Operations, Shift Scheduling & Employee Health`
- **Description**: Google ADK agent analyzing anonymized work patterns to detect burnout risks and issue manager well-being coaching.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `audit_work_pattern_analytics()` — *Google ADK Tool / TMF628 Performance Management* (Microsoft Viva Insights): Executes domain operations against Microsoft Viva Insights with input validation and audit telemetry.
- `issue_wellbeing_coaching_card()` — *Google ADK Tool / TMF680 Recommendation* (Workday Analytics): Executes domain operations against Workday Analytics with input validation and audit telemetry.
- `recommend_recharge_leave()` — *Google ADK Tool / TMF681 Communication* (Microsoft Viva Insights): Executes domain operations against Microsoft Viva Insights with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Microsoft Viva Insights** [Database / Lakehouse] — Access Mode: `Read`
- **Workday Analytics** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly HR Analytics scan runs"]:::trigger
        TR_1["Burnout risk identified"]:::trigger
        TR_2["Recommendation approved"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Employee Burnout & Attrition Early Warning Monitor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["audit_work_pattern_analytics()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_1["issue_wellbeing_coaching_card()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["recommend_recharge_leave()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft Viva Insights<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Workday Analytics<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Union Collective Bargaining Impact Modeler (`adk-hr-labor-relations-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Labor Relations Agent`
- **Division / Sub-Org**: `Talent Acquisition, Onboarding & Internal Mobility`
- **Description**: Google ADK agent modeling 3-year OpEx financial impacts of CWA union wage proposals across 15,000 employees.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `model_union_wage_proposal()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Workday Payroll): Executes domain operations against Workday Payroll with input validation and audit telemetry.
- `calculate_3year_opex_impact()` — *Google ADK Tool / TMF680 Recommendation* (SAP Controlling): Executes domain operations against SAP Controlling with input validation and audit telemetry.
- `generate_bargaining_deck()` — *Google ADK Tool / TMF681 Communication* (Workday Payroll): Executes domain operations against Workday Payroll with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday Payroll** [Database / Lakehouse] — Access Mode: `Read`
- **SAP Controlling** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["CWA Union submits 4% annual wage increase proposal"]:::trigger
        TR_1["Parameters submitted"]:::trigger
        TR_2["Simulation completed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Union Collective Bargaining Impact Modeler<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["model_union_wage_proposal()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["calculate_3year_opex_impact()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["generate_bargaining_deck()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday Payroll<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP Controlling<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Remote Work Infrastructure Stipend Agent (`adk-hr-remote-stipend-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Remote Stipend Bot`
- **Division / Sub-Org**: `AI & Telco Cloud Workforce Upskilling`
- **Description**: Processes monthly $75 home internet reimbursements for 8,000 remote call center agents directly into payroll.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_workday_hr_action()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Workday HR): Executes domain operations against Workday HR with input validation and audit telemetry.
- `query_workday_hr()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP Payroll): Executes domain operations against SAP Payroll with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Workday HR): Executes domain operations against Workday HR with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday HR** [Database / Lakehouse] — Access Mode: `Read`
- **SAP Payroll** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly payroll processing begins"]:::trigger
        TR_1["Recipient list compiled"]:::trigger
        TR_2["Stipend calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Remote Work Infrastructure Stipend Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_workday_hr_action()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["query_workday_hr()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday HR<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP Payroll<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Internal Mobility AI Talent Matcher (`adk-hr-internal-mobility-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Talent Matcher Agent`
- **Division / Sub-Org**: `Field Force Safety, Certification & Contingent Workforce`
- **Description**: Google ADK agent scanning internal employee profiles to match internal candidates with open 5G Cloud Architect roles.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_job_req_skills()` — *Google ADK Tool / TMF680 Recommendation* (Workday Recruiting): Executes domain operations against Workday Recruiting with input validation and audit telemetry.
- `match_internal_employee_profiles()` — *Google ADK Tool / TMF681 Communication* (Eightfold.ai): Executes domain operations against Eightfold.ai with input validation and audit telemetry.
- `send_internal_invite()` — *Google ADK Tool / TMF680 Recommendation* (GitHub Enterprise): Executes domain operations against GitHub Enterprise with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Workday Recruiting** [Database / Lakehouse] — Access Mode: `Read`
- **Eightfold.ai** [Database / Lakehouse] — Access Mode: `Read`
- **GitHub Enterprise** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Cloud Team posts 'Senior 5G Core Architect' job requisition"]:::trigger
        TR_1["Job posted"]:::trigger
        TR_2["Top candidates matched"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Internal Mobility AI Talent Matcher<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_job_req_skills()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_1["match_internal_employee_profiles()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["send_internal_invite()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Workday Recruiting<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Eightfold.ai<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["GitHub Enterprise<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 360 Performance Review Synthesizer (`adk-hr-performance-synthesizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Performance Synthesizer Bot`
- **Division / Sub-Org**: `Workforce Operations, Shift Scheduling & Employee Health`
- **Description**: Synthesizes 360-degree peer feedback and self-evaluations into concise 1-page executive performance summaries.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_lattice_action()` — *Google ADK Tool / TMF681 Communication* (Lattice): Executes domain operations against Lattice with input validation and audit telemetry.
- `query_lattice()` — *Google ADK Tool / TMF680 Recommendation* (Workday Performance): Executes domain operations against Workday Performance with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (Lattice): Executes domain operations against Lattice with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Lattice** [Database / Lakehouse] — Access Mode: `Read`
- **Workday Performance** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Annual performance review feedback window closes"]:::trigger
        TR_1["Feedback text aggregated"]:::trigger
        TR_2["Summary card generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["360 Performance Review Synthesizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_lattice_action()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_1["query_lattice()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Lattice<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Workday Performance<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Telco Employee Onboarding Guide (`nocode-hr-onboarding-assistant`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Onboarding Concierge`
- **Division / Sub-Org**: `Talent Acquisition, Onboarding & Internal Mobility`
- **Description**: Gemini Enterprise prompt spec agent retrieving onboarding guides from OneDrive and assisting new hires in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["HR signs new Software Engineer in Workday"]:::trigger
        TR_1["Workday event received"]:::trigger
        TR_2["Accounts provisioned"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Telco Employee Onboarding Guide<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Network Engineering Certification Tracker (`nocode-hr-certification-tracker`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Certification Auditor`
- **Division / Sub-Org**: `AI & Telco Cloud Workforce Upskilling`
- **Description**: No-Code agent querying employee Cisco/Nokia/5G certification records in BigQuery and broadcasting renewal alerts in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Weekly OSHA safety compliance scan runs"]:::trigger
        TR_1["Expiring certifications identified"]:::trigger
        TR_2["Technician passes VR high-climb safety exam"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Network Engineering Certification Tracker<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Remote Work & Field Policy Advisor (`nocode-hr-policy-advisor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Workplace Policy Advisor`
- **Division / Sub-Org**: `Field Force Safety, Certification & Contingent Workforce`
- **Description**: No-Code agent searching work-from-home and field shift policy docs in OneDrive to support HR teams in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.get_channel_history` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["WFM engine predicts 40% call spike next Monday at 10 AM"]:::trigger
        TR_1["Headcount requirement calculated"]:::trigger
        TR_2["Roster generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Remote Work & Field Policy Advisor<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.get_channel_history<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

<a id="partner_ecosystem"></a>
# Strategic Sourcing, Procurement & Partner Ecosystem (PARTNER)

**Total Agents**: 15 &bull; **Divisions**: 4

### CAMARA API Monetization Settler (`adk-partner-camara-settler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `API Monetization Specialist`
- **Division / Sub-Org**: `Strategic Sourcing & Vendor Scorecard Governance`
- **Description**: Google ADK agent tracking developer API usage and billing.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_partner_ecosystem_adk_partner_camara_settler_action()` — *Google ADK Tool / TMF631 Event Management* (BigQuery Telco Data Lakehouse): Executes domain operations against BigQuery Telco Data Lakehouse with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Telco Data Lakehouse** [Analytics Lakehouse] — Access Mode: `Read`
- **PARTNER_ECOSYSTEM Core API** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Kafka Event Topic: partner_ecosystem.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["CAMARA API Monetization Settler<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_partner_ecosystem_adk_partner_camara_settler_action()<br/><i>Google ADK Tool / TMF631 Event Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Telco Data Lakehouse<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["PARTNER_ECOSYSTEM Core API<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    TL_0 --> DS_0
    TL_0 --> OUT_0
```

---

### Partner MDF Budget Auditor (`nocode-partner-mdf-auditor`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `Partner MDF Specialist`
- **Division / Sub-Org**: `Open API (GSMA CAMARA) & Developer Ecosystem`
- **Description**: Gemini Enterprise prompt spec agent validating co-marketing budget claims.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `salesforce.mcp.query_records` — *Model Context Protocol (MCP)* (Salesforce CRM): Queries Salesforce CRM to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Salesforce CRM** [Database / Lakehouse] — Access Mode: `Read`
- **BigQuery CDP** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Kafka Event Topic: partner_ecosystem.events.j11"]:::trigger
        TR_1["Event validated & parsed"]:::trigger
        TR_2["Policy conditions satisfied"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Partner MDF Budget Auditor<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["salesforce.mcp.query_records<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce CRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["BigQuery CDP<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_0 --> OUT_0
    TL_1 --> OUT_1
```

---

### GSMA CAMARA Developer API Onboarder (`adk-partner-api-onboarder`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `API Onboarding Lead`
- **Division / Sub-Org**: `Cloud Marketplace & SaaS Partner Enablement`
- **Description**: Google ADK Python agent issuing OAuth2 client credentials and provisioning sandbox quotas for GSMA CAMARA developer APIs.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `validate_developer_company()` — *Google ADK Tool / TMF622 Product Ordering* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.
- `generate_camara_oauth_keys()` — *Google ADK Tool / TMF641 Service Ordering* (Stripe Identity): Executes domain operations against Stripe Identity with input validation and audit telemetry.
- `assign_apigee_sandbox_quota()` — *Google ADK Tool / TMF681 Communication* (Postman Gateway): Executes domain operations against Postman Gateway with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`
- **Stripe Identity** [Database / Lakehouse] — Access Mode: `Read`
- **Postman Gateway** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["FinTech developer signs up on Telco Developer Portal"]:::trigger
        TR_1["Registration validated"]:::trigger
        TR_2["Keys generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["GSMA CAMARA Developer API Onboarder<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["validate_developer_company()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["generate_camara_oauth_keys()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["assign_apigee_sandbox_quota()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Stripe Identity<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Postman Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Marketplace B2B 70/30 Rev-Share Settler (`adk-partner-revshare-settler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Rev-Share Settler Agent`
- **Division / Sub-Org**: `System Integrator & Co-Selling Alliances`
- **Description**: Google ADK agent calculating 70/30 revenue-share splits for third-party B2B software sales on Telco Marketplace.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `calculate_revshare_split()` — *Google ADK Tool / TMF622 Product Ordering* (Salesforce Commerce): Executes domain operations against Salesforce Commerce with input validation and audit telemetry.
- `disburse_vendor_ach()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA Finance): Executes domain operations against SAP S/4HANA Finance with input validation and audit telemetry.
- `deliver_software_licenses()` — *Google ADK Tool / TMF681 Communication* (AppDirect): Executes domain operations against AppDirect with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce Commerce** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA Finance** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **AppDirect** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Enterprise client buys 100 licenses of 'Cisco Webex' via Telco Portal"]:::trigger
        TR_1["Purchase recorded"]:::trigger
        TR_2["Rev-share calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Marketplace B2B 70/30 Rev-Share Settler<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["calculate_revshare_split()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
        TL_1["disburse_vendor_ach()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["deliver_software_licenses()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce Commerce<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["SAP S/4HANA Finance<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_2["AppDirect<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### B2B2X Multi-Party Solution Settlement Agent (`adk-partner-b2b2x-settler`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Multi-Party Settlement Agent`
- **Division / Sub-Org**: `Strategic Sourcing & Vendor Scorecard Governance`
- **Description**: Google ADK agent orchestrating multi-party financial royalty splits for bundled IoT, drone, and cloud solution deals.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `parse_b2b2x_contract_splits()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.
- `generate_vendor_payout_vouchers()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA Finance): Executes domain operations against SAP S/4HANA Finance with input validation and audit telemetry.
- `execute_swift_wire_payouts()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`
- **SAP S/4HANA Finance** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Agricultural Enterprise pays $120,000 annual B2B2X solution invoice"]:::trigger
        TR_1["Payment locked"]:::trigger
        TR_2["Payout vouchers generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["B2B2X Multi-Party Solution Settlement Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["parse_b2b2x_contract_splits()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["generate_vendor_payout_vouchers()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["execute_swift_wire_payouts()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
        DS_1["SAP S/4HANA Finance<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 <--> DS_0
    TL_1 <--> DS_1
    TL_2 <--> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Edge Compute ISV App Certifier (`adk-partner-isv-certifier`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `ISV Certifier Agent`
- **Division / Sub-Org**: `Open API (GSMA CAMARA) & Developer Ecosystem`
- **Description**: Google ADK agent running 2-hour sandbox stress tests on third-party MEC containers to verify zero memory leaks or CVEs.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `scan_container_cves_isv()` — *Google ADK Tool / TMF641 Service Ordering* (Google Artifact Registry): Executes domain operations against Google Artifact Registry with input validation and audit telemetry.
- `run_sandbox_stress_test()` — *Google ADK Tool / TMF628 Performance Management* (Tenable.io): Executes domain operations against Tenable.io with input validation and audit telemetry.
- `publish_edge_app_store()` — *Google ADK Tool / TMF620 Product Catalog* (Google Cloud Sandbox): Executes domain operations against Google Cloud Sandbox with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Artifact Registry** [Database / Lakehouse] — Access Mode: `Read`
- **Tenable.io** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud Sandbox** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["AI Startup uploads 'Smart Vision Traffic Control' container image"]:::trigger
        TR_1["Package received"]:::trigger
        TR_2["Sandbox test passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Edge Compute ISV App Certifier<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["scan_container_cves_isv()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["run_sandbox_stress_test()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_2["publish_edge_app_store()<br/><i>Google ADK Tool / TMF620 Product Catalog</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Artifact Registry<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Tenable.io<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Google Cloud Sandbox<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Apigee Partner API Quota Monetizer (`adk-partner-api-monetizer`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `API Monetizer Bot`
- **Division / Sub-Org**: `Cloud Marketplace & SaaS Partner Enablement`
- **Description**: Monitors developer API call velocity and auto-promotes developer clients to higher paid subscription tiers.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_google_cloud_apigee_action()` — *Google ADK Tool / TMF635 Usage Management* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.
- `query_google_cloud_apigee()` — *Google ADK Tool / TMF680 Recommendation* (Amdocs Billing): Executes domain operations against Amdocs Billing with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF622 Product Ordering* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`
- **Amdocs Billing** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Ride-Share Partner reaches 100% of 1M/month CAMARA Location API quota"]:::trigger
        TR_1["Alert raised"]:::trigger
        TR_2["Developer accepts tier upgrade"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Apigee Partner API Quota Monetizer<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_google_cloud_apigee_action()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["query_google_cloud_apigee()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF622 Product Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Amdocs Billing<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 <--> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Partner Co-Marketing MDF Audit Agent (`adk-partner-mdf-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `MDF Auditor Agent`
- **Division / Sub-Org**: `System Integrator & Co-Selling Alliances`
- **Description**: Google ADK agent analyzing retail partner TV ad video files using Gemini Vision AI to verify 50% MDF reimbursement claims.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `analyze_ad_video_vision_ai()` — *Google ADK Tool / TMF678 Applied Billing Charge* (Salesforce PRM): Executes domain operations against Salesforce PRM with input validation and audit telemetry.
- `verify_mdf_guidelines()` — *Google ADK Tool / TMF680 Recommendation* (Gemini Vision AI): Executes domain operations against Gemini Vision AI with input validation and audit telemetry.
- `reimburse_sap_mdf_credit()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salesforce PRM** [Database / Lakehouse] — Access Mode: `Read`
- **Gemini Vision AI** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Retailer Best Buy submits $50,000 MDF reimbursement claim for 5G TV ad"]:::trigger
        TR_1["Claim submitted"]:::trigger
        TR_2["Audit passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Partner Co-Marketing MDF Audit Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["analyze_ad_video_vision_ai()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_1["verify_mdf_guidelines()<br/><i>Google ADK Tool / TMF680 Recommendation</i>"]:::tool
        TL_2["reimburse_sap_mdf_credit()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salesforce PRM<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Gemini Vision AI<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### 5G IoT Hardware Module Certifier (`adk-partner-iot-hardware-certifier`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `Hardware Certifier Agent`
- **Division / Sub-Org**: `Strategic Sourcing & Vendor Scorecard Governance`
- **Description**: Google ADK agent orchestrating 48-hour RF spurious emission lab tests for new 3GPP Rel-17 IoT modules.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `run_anritsu_rf_lab_test()` — *Google ADK Tool / TMF641 Service Ordering* (Anritsu Test System): Executes domain operations against Anritsu Test System with input validation and audit telemetry.
- `verify_3gpp_rel17_compliance()` — *Google ADK Tool / TMF628 Performance Management* (GSMA TAC Database): Executes domain operations against GSMA TAC Database with input validation and audit telemetry.
- `register_whitelisted_tac()` — *Google ADK Tool / TMF639 Resource Inventory* (Amdocs Inventory): Executes domain operations against Amdocs Inventory with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Anritsu Test System** [Database / Lakehouse] — Access Mode: `Read`
- **GSMA TAC Database** [Database / Lakehouse] — Access Mode: `Read`
- **Amdocs Inventory** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Quectel submits 5G RedCap IoT module for network certification"]:::trigger
        TR_1["Lab test started"]:::trigger
        TR_2["Compliance passed"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["5G IoT Hardware Module Certifier<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["run_anritsu_rf_lab_test()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_1["verify_3gpp_rel17_compliance()<br/><i>Google ADK Tool / TMF628 Performance Management</i>"]:::tool
        TL_2["register_whitelisted_tac()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Anritsu Test System<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["GSMA TAC Database<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Amdocs Inventory<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### FinTech Payment Gateway Health Agent (`adk-partner-payment-health-agent`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Low` | **Role**: `Payment Health Bot`
- **Division / Sub-Org**: `Open API (GSMA CAMARA) & Developer Ecosystem`
- **Description**: Monitors real-time PayPal/Stripe API latency and triggers automatic traffic failover if latency breaches 1.0s.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `execute_datadog_action()` — *Google ADK Tool / TMF642 Alarm Management* (Datadog): Executes domain operations against Datadog with input validation and audit telemetry.
- `query_datadog()` — *Google ADK Tool / TMF641 Service Ordering* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.
- `verify_execution_status()` — *Google ADK Tool / TMF681 Communication* (Stripe Gateway): Executes domain operations against Stripe Gateway with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Datadog** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`
- **Stripe Gateway** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["PayPal payment gateway latency spikes to 4.2s (Threshold: 1.0s)"]:::trigger
        TR_1["Degradation alert raised"]:::trigger
        TR_2["Traffic failover complete"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["FinTech Payment Gateway Health Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["execute_datadog_action()<br/><i>Google ADK Tool / TMF642 Alarm Management</i>"]:::tool
        TL_1["query_datadog()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
        TL_2["verify_execution_status()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Datadog<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_2["Stripe Gateway<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Digital Content Royalty Accounting Agent (`adk-partner-royalty-accountant`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `Medium` | **Role**: `Royalty Accountant Agent`
- **Division / Sub-Org**: `Cloud Marketplace & SaaS Partner Enablement`
- **Description**: Google ADK agent parsing 45M track plays from BigQuery and computing per-stream royalty payouts for Sony Music.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `aggregate_track_play_logs()` — *Google ADK Tool / TMF635 Usage Management* (BigQuery Data Lake): Executes domain operations against BigQuery Data Lake with input validation and audit telemetry.
- `calculate_publisher_royalties()` — *Google ADK Tool / TMF678 Applied Billing Charge* (SessionM Content Meter): Executes domain operations against SessionM Content Meter with input validation and audit telemetry.
- `disburse_publisher_ach()` — *Google ADK Tool / TMF635 Usage Management* (SAP S/4HANA): Executes domain operations against SAP S/4HANA with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **BigQuery Data Lake** [Analytics Lakehouse] — Access Mode: `Read`
- **SessionM Content Meter** [Database / Lakehouse] — Access Mode: `Read`
- **SAP S/4HANA** [Transactional Core (BSS/OSS)] — Access Mode: `Read/Write`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Monthly music streaming log aggregation window closes"]:::trigger
        TR_1["Play counts parsed"]:::trigger
        TR_2["Royalty calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Digital Content Royalty Accounting Agent<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["aggregate_track_play_logs()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
        TL_1["calculate_publisher_royalties()<br/><i>Google ADK Tool / TMF678 Applied Billing Charge</i>"]:::tool
        TL_2["disburse_publisher_ach()<br/><i>Google ADK Tool / TMF635 Usage Management</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["BigQuery Data Lake<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["SessionM Content Meter<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["SAP S/4HANA<br/><i>Transactional Core (BSS/OSS) (Read/Write)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 <--> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Zero-Trust Partner API Security Auditor (`adk-partner-security-auditor`)
- **Framework & Type**: ⚡ High-Code Google ADK
- **Trigger & Execution Mode**: **⚡ Background Event-Driven** — *Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.*
- **Complexity**: `High` | **Role**: `API Security Auditor`
- **Division / Sub-Org**: `System Integrator & Co-Selling Alliances`
- **Description**: Google ADK agent auditing 300 third-party partner API integrations quarterly for OWASP BOLA vulnerabilities.
- **Model Target**: `Gemini 2.5 Pro (Google ADK)`

**Tools Calling & API Protocols**:
- `scan_partner_api_bola()` — *Google ADK Tool / TMF639 Resource Inventory* (Salt Security API Engine): Executes domain operations against Salt Security API Engine with input validation and audit telemetry.
- `issue_remediation_ticket()` — *Google ADK Tool / TMF681 Communication* (Noname Security): Executes domain operations against Noname Security with input validation and audit telemetry.
- `rescan_partner_endpoint()` — *Google ADK Tool / TMF641 Service Ordering* (Google Cloud Apigee): Executes domain operations against Google Cloud Apigee with input validation and audit telemetry.

**Authorized Datasets & System Storage**:
- **Salt Security API Engine** [Database / Lakehouse] — Access Mode: `Read`
- **Noname Security** [Database / Lakehouse] — Access Mode: `Read`
- **Google Cloud Apigee** [Analytics Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⚡ Background Event-Driven)"]
        TR_0["Quarterly security audit schedule executes across 300 partner integrations"]:::trigger
        TR_1["Vulnerabilities identified"]:::trigger
        TR_2["Partner deploys security fix"]:::trigger
    end

    subgraph CoreAgent ["🧠 Google ADK Autonomous Agent Core"]
        AG["Zero-Trust Partner API Security Auditor<br/><i>Model: Gemini 2.5 Pro (Google ADK)</i><br/><b>[⚡ Background Event-Driven]</b>"]:::agent
        SA_0["Event Ingestion & Schema Validator"]:::subagent
        SA_1["SLA & Policy Decision Engine"]:::subagent
        SA_2["Autonomous Action Orchestrator"]:::subagent
    end

    subgraph ToolLayer ["🛠️ ADK Tool Functions & TM Forum APIs"]
        TL_0["scan_partner_api_bola()<br/><i>Google ADK Tool / TMF639 Resource Inventory</i>"]:::tool
        TL_1["issue_remediation_ticket()<br/><i>Google ADK Tool / TMF681 Communication</i>"]:::tool
        TL_2["rescan_partner_endpoint()<br/><i>Google ADK Tool / TMF641 Service Ordering</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Salt Security API Engine<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Noname Security<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_2["Google Cloud Apigee<br/><i>Analytics Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Automated Configuration / Provisioning Execution (TMF641 / Netconf)"]:::output
        OUT_1["Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)"]:::output
        OUT_2["Human-in-the-Loop Escalation Notification upon Threshold Breach"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_2
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### MVNO & Reseller Onboarding Reviewer (`nocode-partner-onboarding-reviewer`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `Medium` | **Role**: `MVNO Compliance Reviewer`
- **Division / Sub-Org**: `Strategic Sourcing & Vendor Scorecard Governance`
- **Description**: Gemini Enterprise prompt spec agent reviewing wholesale partner contracts in OneDrive and notifying onboarding teams in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["FinTech developer signs up on Telco Developer Portal"]:::trigger
        TR_1["Registration validated"]:::trigger
        TR_2["Keys generated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["MVNO & Reseller Onboarding Reviewer<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Partner Revenue Sharing Settlement Reporter (`nocode-partner-settlement-reporter`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **⏱️ Scheduled Batch / Cron** — *Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).*
- **Complexity**: `High` | **Role**: `Revenue Share Analyst`
- **Division / Sub-Org**: `Open API (GSMA CAMARA) & Developer Ecosystem`
- **Description**: No-Code agent summarizing monthly OTT app revenue shares from BigQuery and generating settlement cards in Teams.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `teams.mcp.post_adaptive_card` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.
- `teams.mcp.send_channel_message` — *Model Context Protocol (MCP)* (Microsoft Teams Workspace): Queries Microsoft Teams Workspace to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft Teams** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (⏱️ Scheduled Batch / Cron)"]
        TR_0["Enterprise client buys 100 licenses of 'Cisco Webex' via Telco Portal"]:::trigger
        TR_1["Purchase recorded"]:::trigger
        TR_2["Rev-share calculated"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Partner Revenue Sharing Settlement Reporter<br/><i>Model: Gemini Enterprise</i><br/><b>[⏱️ Scheduled Batch / Cron]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["teams.mcp.post_adaptive_card<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["teams.mcp.send_channel_message<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft Teams<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---

### Inter-Carrier Roaming SLA Tracker (`nocode-partner-sla-tracker`)
- **Framework & Type**: 🌱 No-Code Gemini Enterprise
- **Trigger & Execution Mode**: **👤 Human-Triggered Copilot** — *Invoked on-demand by enterprise workspace users, engineers, or customer prompts.*
- **Complexity**: `Low` | **Role**: `Roaming SLA Tracker`
- **Division / Sub-Org**: `Cloud Marketplace & SaaS Partner Enablement`
- **Description**: No-Code agent monitoring roaming QoS parameters in BigQuery against bilateral SLA agreements in OneDrive.
- **Model Target**: `Gemini Enterprise`

**Tools Calling & API Protocols**:
- `bigquery.mcp.execute_query` — *Model Context Protocol (MCP)* (Google BigQuery Data Lakehouse): Queries Google BigQuery Data Lakehouse to fetch grounding context or deliver notifications.
- `drive.mcp.read_document` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.
- `drive.mcp.search_files` — *Model Context Protocol (MCP)* (Microsoft OneDrive / SharePoint): Queries Microsoft OneDrive / SharePoint to fetch grounding context or deliver notifications.

**Authorized Datasets & System Storage**:
- **Google BigQuery** [Analytics Lakehouse] — Access Mode: `Read`
- **Microsoft OneDrive** [Database / Lakehouse] — Access Mode: `Read`

```mermaid
graph TD
    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;
    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;
    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;
    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;
    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;
    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;

    subgraph Ingestion ["📡 Ingestion & Trigger Layer (👤 Human-Triggered Copilot)"]
        TR_0["Ride-Share Partner reaches 100% of 1M/month CAMARA Location API quota"]:::trigger
        TR_1["Alert raised"]:::trigger
        TR_2["Developer accepts tier upgrade"]:::trigger
    end

    subgraph CoreAgent ["🧠 Gemini Enterprise Reasoning Core"]
        AG["Inter-Carrier Roaming SLA Tracker<br/><i>Model: Gemini Enterprise</i><br/><b>[👤 Human-Triggered Copilot]</b>"]:::agent
        SA_0["Intent & Context Parser"]:::subagent
        SA_1["Enterprise Policy Verifier"]:::subagent
        SA_2["Executive Briefing Synthesizer"]:::subagent
    end

    subgraph ToolLayer ["🛠️ MCP Tool Calling Layer"]
        TL_0["bigquery.mcp.execute_query<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_1["drive.mcp.read_document<br/><i>Model Context Protocol (MCP)</i>"]:::tool
        TL_2["drive.mcp.search_files<br/><i>Model Context Protocol (MCP)</i>"]:::tool
    end

    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]
        DS_0["Google BigQuery<br/><i>Analytics Lakehouse (Read)</i>"]:::data
        DS_1["Microsoft OneDrive<br/><i>Database / Lakehouse (Read)</i>"]:::data
    end

    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]
        OUT_0["Adaptive Cards & Executive Summaries in Microsoft Teams"]:::output
        OUT_1["Grounded Knowledge Briefings in Microsoft OneDrive / Confluence"]:::output
        OUT_2["Audit Trail & Sentiment Telemetry Log"]:::output
    end

    TR_0 --> AG
    TR_1 --> AG
    TR_2 --> AG
    AG --> SA_0
    AG --> SA_1
    AG --> SA_2
    SA_0 --> TL_0
    SA_1 --> TL_1
    SA_2 --> TL_2
    TL_0 --> DS_0
    TL_1 --> DS_1
    TL_2 --> DS_0
    TL_0 --> OUT_0
    TL_1 --> OUT_1
    TL_2 --> OUT_2
```

---
