import type { CsvTable, JourneyCsvDataset } from '../types.ts';
import { SeededPRNG } from './seedPrng.ts';

function createRawCsv(headers: string[], rows: string[][]): string {
  const headerLine = headers.join(',');
  const rowLines = rows.map((r) =>
    r
      .map((val) => {
        if (typeof val === 'string' && val.includes(',')) {
          return `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      })
      .join(',')
  );
  return [headerLine, ...rowLines].join('\n');
}

// -----------------------------------------------------------------------------
// Pattern 1: Orders + Order Line Items (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern1Orders(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const orderHeaders = [
    'order_id',
    'customer_id',
    'order_type',
    'order_date',
    'priority',
    'total_amount_usd',
    'order_status',
    'sales_channel',
    'account_manager',
    'payment_terms',
  ];

  const lineHeaders = [
    'line_item_id',
    'order_id',
    'product_spec_id',
    'action_type',
    'quantity',
    'unit_price_usd',
    'extended_price_usd',
    'delivery_site_id',
    'sla_tier',
    'fulfillment_status',
  ];

  const orderRows: string[][] = [];
  const lineRows: string[][] = [];

  const orderTypes = ['New Provisioning', 'Modification', 'eSIM Swap', 'Tariff Upgrade', 'Disconnection'];
  const priorities = ['P1-Critical', 'P2-High', 'P3-Standard', 'P4-Low'];
  const statuses = ['COMPLETED', 'IN_PROGRESS', 'PENDING_PROVISIONING', 'SUBMITTED', 'DISPATCHED'];
  const channels = ['Self-Service Portal', 'Enterprise Sales', 'Retail Store POS', 'API Partner Gateway'];
  const managers = ['Alex Rivera', 'Sarah Jenkins', 'David Kim', 'Elena Rostova', 'Marcus Vance'];
  const terms = ['Net 30', 'Net 60', 'Immediate AutoPay', 'Prepaid Balance'];

  const productSpecs = ['PROD-5G-ULTRA', 'PROD-SDWAN-ENT', 'PROD-ESIM-GLOBAL', 'PROD-FTTH-1GBPS', 'PROD-IOT-SIM'];
  const actionTypes = ['ADD', 'MODIFY', 'CEASE', 'RESUME'];
  const slaTiers = ['Platinum-99.999%', 'Gold-99.99%', 'Silver-99.9%', 'Standard-BestEffort'];

  for (let i = 1; i <= rowCount; i++) {
    const orderId = `ORD-2026-${prng.pad(i, 5)}`;
    const custId = `CUST-${prng.choice(['ENT', 'SUB', 'GOV'])}-${prng.pad(prng.nextInt(1000, 9999), 4)}`;
    const totalAmount = (prng.nextInt(49, 1200) + 0.99).toFixed(2);

    orderRows.push([
      orderId,
      custId,
      prng.choice(orderTypes),
      prng.timestamp(i % 10),
      prng.choice(priorities),
      `$${totalAmount}`,
      prng.choice(statuses),
      prng.choice(channels),
      prng.choice(managers),
      prng.choice(terms),
    ]);

    const unitPrice = prng.nextInt(20, 300);
    const qty = prng.nextInt(1, 5);
    const extPrice = (unitPrice * qty).toFixed(2);

    lineRows.push([
      `LINE-${prng.pad(i, 5)}`,
      orderId,
      prng.choice(productSpecs),
      prng.choice(actionTypes),
      String(qty),
      `$${unitPrice}.00`,
      `$${extPrice}`,
      `SITE-${prng.choice(['SFO', 'NYC', 'CHI', 'DFW', 'SEA'])}-${prng.nextInt(10, 99)}`,
      prng.choice(slaTiers),
      prng.choice(statuses),
    ]);
  }

  const table1: CsvTable = {
    tableName: 'orders_header',
    filename: 'orders_header.csv',
    headers: orderHeaders,
    rows: orderRows,
    rawCsv: createRawCsv(orderHeaders, orderRows),
  };

  const table2: CsvTable = {
    tableName: 'order_line_items',
    filename: 'order_line_items.csv',
    headers: lineHeaders,
    rows: lineRows,
    rawCsv: createRawCsv(lineHeaders, lineRows),
  };

  return {
    sourceSystem: 'Amdocs Order Management & Salesforce Communications Cloud',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 2: Network Alarms + Incident Resolution Logs (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern2Alarms(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const alarmHeaders = [
    'alarm_id',
    'alarm_timestamp',
    'device_id',
    'severity',
    'trap_event_code',
    'impacted_subscribers',
    'location_postcode',
    'managed_element',
    'oda_component',
    'alarm_status',
  ];

  const logHeaders = [
    'log_id',
    'alarm_id',
    'action_timestamp',
    'action_type',
    'actor_system',
    'remediation_details',
    'restored_capacity_pct',
    'execution_time_ms',
    'verification_status',
    'engineer_id',
  ];

  const alarmRows: string[][] = [];
  const logRows: string[][] = [];

  const severities = ['CRITICAL', 'MAJOR', 'MINOR', 'WARNING'];
  const trapCodes = ['TRAP-OPT-CUT-04', 'TRAP-VSWR-HIGH', 'TRAP-UPF-CONGESTION', 'TRAP-BGP-NEIGHBOR-DOWN', 'TRAP-POWER-FAIL'];
  const elements = ['OLT-04-NORTH', 'gNodeB-EAST-402', 'UPF-CORE-SFO-01', 'DU-RAN-BAY-12', 'ROUTER-IP-PEER-03'];
  const odaComps = ['ODA Resource Assurance', 'ODA Core Commerce', 'ODA Network Management', 'ODA Security Operations'];
  const alarmStatuses = ['CLEARED', 'ACTIVE_ACKNOWLEDGED', 'IN_REMEDIATION', 'AUTO_HEALED'];

  const actionTypes = ['AUTO_REROUTE', 'CELL_RESET', 'TRAFFIC_SHAPING', 'POWER_BOOST', 'FAILOVER_TRIGGERED'];
  const actorSystems = ['Ericsson ENM Agent', 'Nokia NetAct AI Orchestrator', 'Cisco Crosswork', 'Auto-Healing Daemon'];
  const verificationStatuses = ['VERIFIED_PASSED', 'PENDING_VALIDATION', 'AUTO_CLOSED'];

  for (let i = 1; i <= rowCount; i++) {
    const alarmId = `ALM-2026-${prng.pad(i, 5)}`;
    const subs = prng.nextInt(120, 4800);

    alarmRows.push([
      alarmId,
      prng.timestamp(i % 5),
      prng.nodeId(),
      prng.choice(severities),
      prng.choice(trapCodes),
      String(subs),
      `941${prng.pad(prng.nextInt(1, 99), 2)}`,
      prng.choice(elements),
      prng.choice(odaComps),
      prng.choice(alarmStatuses),
    ]);

    logRows.push([
      `LOG-${prng.pad(i, 5)}`,
      alarmId,
      prng.timestamp(i % 5),
      prng.choice(actionTypes),
      prng.choice(actorSystems),
      `Executing dynamic traffic reroute to secondary fiber path.`,
      `${prng.nextInt(90, 100)}%`,
      `${prng.nextInt(120, 850)}ms`,
      prng.choice(verificationStatuses),
      `ENG-${prng.pad(prng.nextInt(100, 999), 3)}`,
    ]);
  }

  const table1: CsvTable = {
    tableName: 'network_alarms',
    filename: 'network_alarms.csv',
    headers: alarmHeaders,
    rows: alarmRows,
    rawCsv: createRawCsv(alarmHeaders, alarmRows),
  };

  const table2: CsvTable = {
    tableName: 'incident_resolution_logs',
    filename: 'incident_resolution_logs.csv',
    headers: logHeaders,
    rows: logRows,
    rawCsv: createRawCsv(logHeaders, logRows),
  };

  return {
    sourceSystem: 'Ericsson ENM & Nokia NetAct Fault Management',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 3: Subscriber Profiles + CDR Usage Records (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern3Subscribers(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const subHeaders = [
    'subscriber_id',
    'msisdn',
    'account_type',
    'current_tariff_plan',
    'tenure_months',
    'monthly_arpu_usd',
    'churn_risk_score',
    'credit_limit_usd',
    'auto_renew_flag',
    'region',
  ];

  const cdrHeaders = [
    'cdr_id',
    'subscriber_id',
    'usage_timestamp',
    'service_type',
    'duration_sec',
    'data_volume_mb',
    'cell_id',
    'rated_amount_usd',
    'anomaly_flag',
    'roaming_partner',
  ];

  const subRows: string[][] = [];
  const cdrRows: string[][] = [];

  const plans = ['5G Unlimited Max', 'Enterprise Pro 100GB', 'Family Share Ultra', 'Prepaid Flex Data', 'IoT Fleet Machine'];
  const regions = ['US-WEST-NORTH', 'US-EAST-CENTRAL', 'EU-CENTRAL-1', 'APAC-SOUTH-1'];
  const serviceTypes = ['5G_DATA_STREAM', 'VoNR_HD_VOICE', 'A2P_SMS_BROADCAST', 'ROAMING_DATA'];

  for (let i = 1; i <= rowCount; i++) {
    const subId = `SUB-2026-${prng.pad(i, 5)}`;
    const arpu = (prng.nextInt(35, 180) + 0.50).toFixed(2);
    const churn = (prng.next() * 0.4 + 0.05).toFixed(2);

    subRows.push([
      subId,
      prng.msisdn(),
      i % 3 === 0 ? 'Postpaid Enterprise' : 'Postpaid Consumer',
      prng.choice(plans),
      String(prng.nextInt(6, 72)),
      `$${arpu}`,
      churn,
      `$${prng.nextInt(200, 1000)}.00`,
      prng.choice(['TRUE', 'FALSE']),
      prng.choice(regions),
    ]);

    const dataMb = prng.nextInt(150, 4500);
    const duration = prng.nextInt(30, 1800);
    const rated = (dataMb * 0.002).toFixed(2);

    cdrRows.push([
      `CDR-${prng.pad(i, 6)}`,
      subId,
      prng.timestamp(i % 7),
      prng.choice(serviceTypes),
      String(duration),
      `${dataMb} MB`,
      `CELL-${prng.pad(prng.nextInt(100, 999), 3)}`,
      `$${rated}`,
      prng.choice(['NORMAL', 'FLAGGED_ANOMALY']),
      prng.choice(['Vodafone UK', 'Deutsche Telekom', 'NTT Docomo', 'HOME_NETWORK']),
    ]);
  }

  const table1: CsvTable = {
    tableName: 'subscriber_profiles',
    filename: 'subscriber_profiles.csv',
    headers: subHeaders,
    rows: subRows,
    rawCsv: createRawCsv(subHeaders, subRows),
  };

  const table2: CsvTable = {
    tableName: 'cdr_usage_records',
    filename: 'cdr_usage_records.csv',
    headers: cdrHeaders,
    rows: cdrRows,
    rawCsv: createRawCsv(cdrHeaders, cdrRows),
  };

  return {
    sourceSystem: 'Amdocs Billing & Revenue Management (BRM) & Real-Time Rating Engine',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 4: Billing Accounts + Applied Charges Receipts (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern4Billing(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const acctHeaders = [
    'account_id',
    'customer_name',
    'tax_id',
    'billing_cycle',
    'current_balance_usd',
    'overdue_amount_usd',
    'payment_method',
    'autopay_status',
    'currency',
    'risk_status',
  ];

  const chargeHeaders = [
    'transaction_id',
    'account_id',
    'charge_date',
    'charge_type',
    'description',
    'pre_tax_amount_usd',
    'tax_amount_usd',
    'total_amount_usd',
    'tmf678_charge_code',
    'rerate_audit_flag',
  ];

  const acctRows: string[][] = [];
  const chargeRows: string[][] = [];

  const companyNames = ['Acme Telecom Global', 'Nexus Systems Inc', 'Apex Cloud Tech', 'Horizon Logistics', 'Vanguard Health'];
  const methods = ['ACH Direct Debit', 'Corporate Credit Card', 'Wire Transfer', 'Invoice Bill-Me'];
  const chargeTypes = ['MONTHLY_RECURRING', 'USAGE_OVERAGE', 'ROAMING_PASSTHROUGH', 'GOODWILL_CREDIT'];

  for (let i = 1; i <= rowCount; i++) {
    const acctId = `ACCT-${prng.pad(i, 5)}`;
    const bal = (prng.nextInt(120, 5400) + 0.45).toFixed(2);
    const overdue = i % 4 === 0 ? (prng.nextInt(50, 400) + 0.00).toFixed(2) : '0.00';

    acctRows.push([
      acctId,
      `${prng.choice(companyNames)} #${i}`,
      `TAX-US-${prng.pad(prng.nextInt(10000, 99999), 5)}`,
      `Cycle-${prng.choice(['01', '15', '28'])}`,
      `$${bal}`,
      `$${overdue}`,
      prng.choice(methods),
      prng.choice(['ACTIVE', 'INACTIVE']),
      'USD',
      prng.choice(['LOW_RISK', 'CREDIT_OK', 'WARNING_OVERDUE']),
    ]);

    const preTax = prng.nextInt(80, 500);
    const tax = (preTax * 0.0825).toFixed(2);
    const total = (preTax + parseFloat(tax)).toFixed(2);

    chargeRows.push([
      `TXN-${prng.pad(i, 6)}`,
      acctId,
      prng.timestamp(i % 12),
      prng.choice(chargeTypes),
      `Monthly 5G Enterprise Access & Overage Surcharge`,
      `$${preTax}.00`,
      `$${tax}`,
      `$${total}`,
      `TMF678-${prng.choice(['RC-01', 'UC-04', 'ADJ-09'])}`,
      prng.choice(['PASSED_AUDIT', 'PENDING_RERATE']),
    ]);
  }

  const table1: CsvTable = {
    tableName: 'billing_accounts',
    filename: 'billing_accounts.csv',
    headers: acctHeaders,
    rows: acctRows,
    rawCsv: createRawCsv(acctHeaders, acctRows),
  };

  const table2: CsvTable = {
    tableName: 'applied_charges_receipts',
    filename: 'applied_charges_receipts.csv',
    headers: chargeHeaders,
    rows: chargeRows,
    rawCsv: createRawCsv(chargeHeaders, chargeRows),
  };

  return {
    sourceSystem: 'SAP S/4HANA Finance & Amdocs Billing Ledger',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 5: SLA Monitored Circuits + SLA Breach Events (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern5Sla(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const cktHeaders = [
    'circuit_id',
    'customer_name',
    'sla_grade',
    'guaranteed_bandwidth_gbps',
    'target_latency_ms',
    'uptime_target_pct',
    'primary_path',
    'backup_path',
    'contract_start',
    'circuit_status',
  ];

  const breachHeaders = [
    'event_id',
    'circuit_id',
    'breach_timestamp',
    'measured_latency_ms',
    'measured_packet_loss_pct',
    'breach_duration_sec',
    'penalty_amount_usd',
    'auto_credit_triggered',
    'resolution_status',
    'root_cause',
  ];

  const cktRows: string[][] = [];
  const breachRows: string[][] = [];

  const enterpriseCustomers = ['JPMorgan Chase', 'UnitedHealth Group', 'Tesla Gigafactory', 'Federal Reserve Bank', 'Boeing Aerospace'];
  const slaGrades = ['Ultra-99.999%', 'Platinum-99.99%', 'Gold-99.9%'];
  const rootCauses = ['FIBER_CUT_PRIMARY', 'ROUTER_BUFFER_BLOAT', 'BGP_FLAPPING', 'OPTICAL_ATTENUATION'];

  for (let i = 1; i <= rowCount; i++) {
    const cktId = `CKT-5G-${prng.pad(i, 5)}`;

    cktRows.push([
      cktId,
      `${prng.choice(enterpriseCustomers)} Node-${i}`,
      prng.choice(slaGrades),
      `${prng.choice([10, 40, 100])} Gbps`,
      `< ${prng.nextInt(5, 15)} ms`,
      '99.999%',
      `PATH-PRI-${prng.pad(i, 3)}`,
      `PATH-SEC-${prng.pad(i, 3)}`,
      '2025-01-15',
      prng.choice(['HEALTHY', 'DEGRADED', 'SLA_BREACH_ACTIVE']),
    ]);

    const breachLat = prng.nextInt(45, 180);
    const loss = (prng.next() * 2.5).toFixed(2);
    const duration = prng.nextInt(120, 2400);
    const penalty = (duration * 0.85).toFixed(2);

    breachRows.push([
      `EVT-SLA-${prng.pad(i, 5)}`,
      cktId,
      prng.timestamp(i % 4),
      `${breachLat} ms`,
      `${loss}%`,
      `${duration}s`,
      `$${penalty}`,
      prng.choice(['TRUE', 'FALSE']),
      prng.choice(['RESOLVED_CREDITED', 'UNDER_INVESTIGATION']),
      prng.choice(rootCauses),
    ]);
  }

  const table1: CsvTable = {
    tableName: 'sla_monitored_circuits',
    filename: 'sla_monitored_circuits.csv',
    headers: cktHeaders,
    rows: cktRows,
    rawCsv: createRawCsv(cktHeaders, cktRows),
  };

  const table2: CsvTable = {
    tableName: 'sla_breach_events',
    filename: 'sla_breach_events.csv',
    headers: breachHeaders,
    rows: breachRows,
    rawCsv: createRawCsv(breachHeaders, breachRows),
  };

  return {
    sourceSystem: 'Cisco Crosswork & Juniper Paragon Telemetry Engine',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 6: Field Operations Work Orders + Task Logs (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern6FieldOps(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const woHeaders = [
    'work_order_id',
    'site_id',
    'priority',
    'asset_type',
    'scheduled_date',
    'assigned_tech_id',
    'required_skill',
    'estimated_duration_hrs',
    'site_location',
    'wo_status',
  ];

  const taskHeaders = [
    'task_log_id',
    'work_order_id',
    'task_timestamp',
    'action_performed',
    'spare_part_sku',
    'quantity_used',
    'drone_delivery_ref',
    'safety_check_passed',
    'tech_notes',
    'proof_image_hash',
  ];

  const woRows: string[][] = [];
  const taskRows: string[][] = [];

  const assetTypes = ['5G gNodeB Tower', 'Fiber Splice Enclosure', 'Diesel Backup Generator', 'MEC Edge Server Unit'];
  const skills = ['Fiber Splicing Expert', 'High-Altitude Tower Tech', 'Power & HVAC Specialist', 'RF Calibration Tech'];

  for (let i = 1; i <= rowCount; i++) {
    const woId = `WO-2026-${prng.pad(i, 5)}`;

    woRows.push([
      woId,
      `SITE-BAY-${prng.pad(i, 4)}`,
      prng.choice(['EMERGENCY', 'HIGH', 'ROUTINE']),
      prng.choice(assetTypes),
      prng.timestamp(i % 3),
      `TECH-${prng.pad(prng.nextInt(100, 999), 3)}`,
      prng.choice(skills),
      `${prng.nextInt(1, 4)} hrs`,
      `37.77${i}, -122.41${i}`,
      prng.choice(['IN_PROGRESS', 'DISPATCHED', 'COMPLETED', 'PENDING_PARTS']),
    ]);

    taskRows.push([
      `TLOG-${prng.pad(i, 5)}`,
      woId,
      prng.timestamp(i % 3),
      'Replaced optical SFP+ transceiver and re-spliced feeder cable.',
      `SKU-SFP-${prng.pad(prng.nextInt(100, 999), 3)}`,
      String(prng.nextInt(1, 4)),
      `DRONE-REF-${prng.pad(i, 4)}`,
      'PASSED',
      'Site restored to full RF capacity. OTDR test verified zero loss.',
      `HASH-SHA256-${prng.pad(i, 6)}`,
    ]);
  }

  const table1: CsvTable = {
    tableName: 'field_work_orders',
    filename: 'field_work_orders.csv',
    headers: woHeaders,
    rows: woRows,
    rawCsv: createRawCsv(woHeaders, woRows),
  };

  const table2: CsvTable = {
    tableName: 'work_order_task_logs',
    filename: 'work_order_task_logs.csv',
    headers: taskHeaders,
    rows: taskRows,
    rawCsv: createRawCsv(taskHeaders, taskRows),
  };

  return {
    sourceSystem: 'ServiceNow Field Service Management & GE Smallworld GIS',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 7: Security Events + Forensic Audit Logs (Multi-Table)
// -----------------------------------------------------------------------------
function generatePattern7Security(prng: SeededPRNG, _journeyId: string, rowCount: number): JourneyCsvDataset {
  const evtHeaders = [
    'event_id',
    'event_timestamp',
    'source_ip_cell_id',
    'target_endpoint',
    'threat_category',
    'severity_level',
    'sim_swap_score',
    'detection_system',
    'initial_status',
    'soc_operator',
  ];

  const auditHeaders = [
    'audit_log_id',
    'event_id',
    'action_timestamp',
    'enforcement_action',
    'isolation_method',
    'firewall_rule_id',
    'affected_msisdn',
    'threat_intel_feed_ref',
    'quarantine_hash',
    'remediation_status',
  ];

  const evtRows: string[][] = [];
  const auditRows: string[][] = [];

  const threatCats = ['SIM_SWAP_FRAUD', 'DDOS_SYN_FLOOD', 'API_KEY_EXFILTRATION', 'ROGUE_BASE_STATION', 'RANSOMWARE_BEACON'];
  const detections = ['Palo Alto XSOAR', 'Splunk SIEM AI Guard', 'GSMA CAMARA Security API', 'Cisco SecureX'];

  for (let i = 1; i <= rowCount; i++) {
    const evtId = `SEC-EVT-${prng.pad(i, 5)}`;

    evtRows.push([
      evtId,
      prng.timestamp(i % 2),
      prng.ipAddress(),
      `https://api.telecom.com/v1/subscribers/${i}`,
      prng.choice(threatCats),
      prng.choice(['CRITICAL', 'HIGH', 'MEDIUM']),
      (prng.next() * 0.8 + 0.2).toFixed(2),
      prng.choice(detections),
      'QUARANTINED',
      `SOC-ANALYST-${prng.pad(prng.nextInt(1, 20), 2)}`,
    ]);

    auditRows.push([
      `AUDIT-${prng.pad(i, 5)}`,
      evtId,
      prng.timestamp(i % 2),
      'AUTOMATED_IP_BLOCK_AND_SESSION_TERMINATE',
      'BGP_BLACKHOLE_AND_K8S_POD_QUARANTINE',
      `FW-RULE-DENY-${prng.pad(i, 4)}`,
      prng.msisdn(),
      `IOC-FEED-TAXII-${prng.pad(i, 3)}`,
      `SHA256-QUAR-${prng.pad(i, 6)}`,
      'MITIGATED_SUCCESSFULLY',
    ]);
  }

  const table1: CsvTable = {
    tableName: 'security_events',
    filename: 'security_events.csv',
    headers: evtHeaders,
    rows: evtRows,
    rawCsv: createRawCsv(evtHeaders, evtRows),
  };

  const table2: CsvTable = {
    tableName: 'forensic_audit_logs',
    filename: 'forensic_audit_logs.csv',
    headers: auditHeaders,
    rows: auditRows,
    rawCsv: createRawCsv(auditHeaders, auditRows),
  };

  return {
    sourceSystem: 'Palo Alto XSOAR & Splunk Enterprise Security SIEM',
    tables: [table1, table2],
  };
}

// -----------------------------------------------------------------------------
// Pattern 8: Specialized Single-Table Domain Datasets (Single-Table)
// -----------------------------------------------------------------------------
function generatePattern8SingleTable(prng: SeededPRNG, journeyId: string, rowCount: number): JourneyCsvDataset {
  const headers = [
    'record_id',
    'entity_code',
    'domain_category',
    'timestamp',
    'metric_name',
    'metric_value',
    'status_code',
    'source_node',
    'confidence_score',
    'governance_compliance',
  ];

  const rows: string[][] = [];

  for (let i = 1; i <= rowCount; i++) {
    rows.push([
      `REC-${journeyId.toUpperCase()}-${prng.pad(i, 4)}`,
      `ENT-${prng.pad(prng.nextInt(100, 999), 3)}`,
      'Telco Operational Analytics',
      prng.timestamp(i % 5),
      prng.choice(['KPI_LATENCY_MS', 'THROUGHPUT_GBPS', 'UTILIZATION_PCT', 'ACCURACY_RATE', 'COMPLIANCE_SCORE']),
      `${(prng.next() * 90 + 10).toFixed(2)}`,
      prng.choice(['OPTIMAL', 'NORMAL', 'ALERT_THRESHOLD']),
      prng.nodeId(),
      (prng.next() * 0.2 + 0.8).toFixed(3),
      'ISO-27001 / eTOM Compliant',
    ]);
  }

  const tableName = `${journeyId.replace(/-/g, '_')}_dataset`;
  const table: CsvTable = {
    tableName,
    filename: `${tableName}.csv`,
    headers,
    rows,
    rawCsv: createRawCsv(headers, rows),
  };

  return {
    sourceSystem: 'BigQuery Telco Data Lakehouse & Enterprise Catalog',
    tables: [table],
  };
}

// -----------------------------------------------------------------------------
// Core Mapping Function across all 150 Journeys
// -----------------------------------------------------------------------------
export function getJourneyCsvDataset(journeyId: string): JourneyCsvDataset {
  const prng = new SeededPRNG(journeyId);
  const rowCount = 50; // Guaranteed target ~50 rows (between 40 and 60)

  // Pattern 1: Orders + Order Line Items
  if (
    [
      'j-cx-02',
      'j-cx-08',
      'j-bssoss-01',
      'j-bssoss-05',
      'j-b2b-01',
      'j-b2b-02',
      'j-b2b-04',
      'j-b2b-09',
      'j-cloud-03',
      'j-prod-01',
      'j-prod-03',
      'j-prod-05',
      'j-prod-10',
      'j-fin-04',
      'j-reg-06',
      'j-sales-02',
      'j-sales-03',
      'j-sales-05',
      'j-sales-09',
      'j-ws-02',
      'j-ws-04',
      'j-network-22',
      'j-network-24',
      'j-cloud_it-23',
    ].includes(journeyId)
  ) {
    return generatePattern1Orders(prng, journeyId, rowCount);
  }

  // Pattern 2: Network Alarms + Incident Logs
  if (
    [
      'j-cx-01',
      'j-cx-07',
      'j-net-01',
      'j-net-02',
      'j-net-04',
      'j-net-06',
      'j-net-08',
      'j-net-10',
      'j-cloud-02',
      'j-ws-08',
      'j-network-21',
      'j-network-23',
      'j-network-25',
      'j-cloud_it-21',
    ].includes(journeyId)
  ) {
    return generatePattern2Alarms(prng, journeyId, rowCount);
  }

  // Pattern 3: Subscriber Profiles + CDR Usage Records
  if (
    [
      'j-cx-03',
      'j-cx-06',
      'j-cx-09',
      'j-bssoss-02',
      'j-bssoss-06',
      'j-b2b-03',
      'j-sec-04',
      'j-prod-06',
      'j-sales-01',
      'j-sales-06',
      'j-sales-10',
      'j-ws-01',
      'j-ws-03',
      'j-ws-05',
    ].includes(journeyId)
  ) {
    return generatePattern3Subscribers(prng, journeyId, rowCount);
  }

  // Pattern 4: Billing Accounts + Applied Charges Receipts
  if (
    [
      'j-cx-04',
      'j-bssoss-03',
      'j-bssoss-08',
      'j-bssoss-09',
      'j-prod-07',
      'j-fin-01',
      'j-fin-02',
      'j-fin-03',
      'j-fin-05',
      'j-fin-08',
      'j-sales-07',
      'j-ws-06',
      'j-ws-09',
      'j-hr-05',
      'j-hr-08',
      'j-partner-02',
      'j-partner-03',
      'j-partner-09',
      'j-cloud_it-24',
      'j-network-29',
    ].includes(journeyId)
  ) {
    return generatePattern4Billing(prng, journeyId, rowCount);
  }

  // Pattern 5: SLA Monitored Circuits + SLA Breach Events
  if (
    [
      'j-net-03',
      'j-net-09',
      'j-b2b-05',
      'j-b2b-08',
      'j-b2b-10',
      'j-cloud-06',
      'j-reg-02',
      'j-reg-05',
      'j-ws-07',
      'j-ws-10',
      'j-partner-05',
      'j-network-26',
      'j-network-27',
      'j-network-28',
      'j-cloud_it-22',
    ].includes(journeyId)
  ) {
    return generatePattern5Sla(prng, journeyId, rowCount);
  }

  // Pattern 6: Field Work Orders + Task Logs
  if (journeyId.startsWith('j-field-') || journeyId === 'j-hr-01') {
    return generatePattern6FieldOps(prng, journeyId, rowCount);
  }

  // Pattern 7: Security Events + Forensic Audit Logs
  if (
    [
      'j-cx-10',
      'j-b2b-06',
      'j-sec-01',
      'j-sec-02',
      'j-sec-03',
      'j-sec-05',
      'j-sec-06',
      'j-sec-07',
      'j-sec-08',
      'j-sec-10',
      'j-cloud-08',
      'j-reg-01',
      'j-reg-03',
      'j-reg-07',
      'j-partner-10',
    ].includes(journeyId)
  ) {
    return generatePattern7Security(prng, journeyId, rowCount);
  }

  // Pattern 8: Specialized Single-Table Datasets
  return generatePattern8SingleTable(prng, journeyId, rowCount);
}
