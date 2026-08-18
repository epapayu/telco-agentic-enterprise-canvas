import fs from 'fs';
import path from 'path';

const MAP: Record<string, string> = {
  // CX
  'j-cx-01': 'nocode-cx-escalation-handler',
  'j-cx-02': 'nocode-cx-churn-retention',
  'j-cx-03': 'nocode-cx-feedback-summarizer',
  'j-cx-04': 'nocode-cx-churn-retention',
  'j-cx-05': 'nocode-cx-feedback-summarizer',
  'j-cx-06': 'nocode-cx-escalation-handler',
  'j-cx-07': 'nocode-cx-feedback-summarizer',
  'j-cx-08': 'nocode-cx-campaign-reviewer',
  'j-cx-09': 'nocode-cx-escalation-handler',
  'j-cx-10': 'nocode-cx-campaign-reviewer',

  // NETWORK
  'j-net-01': 'nocode-network-outage-briefing',
  'j-net-02': 'nocode-network-outage-briefing',
  'j-net-03': 'nocode-network-spectrum-auditor',
  'j-net-04': 'nocode-network-site-doc-assistant',
  'j-net-05': 'nocode-network-outage-briefing',
  'j-net-06': 'nocode-network-spectrum-auditor',
  'j-net-07': 'nocode-network-spectrum-auditor',
  'j-net-08': 'nocode-network-site-doc-assistant',
  'j-net-09': 'nocode-network-site-doc-assistant',
  'j-net-10': 'nocode-network-outage-briefing',

  // BSS_OSS
  'j-bssoss-01': 'nocode-bssoss-billing-auditor',
  'j-bssoss-02': 'nocode-bssoss-billing-auditor',
  'j-bssoss-03': 'nocode-bssoss-order-notifier',
  'j-bssoss-04': 'nocode-bssoss-catalogue-doc-assistant',
  'j-bssoss-05': 'nocode-bssoss-catalogue-doc-assistant',
  'j-bssoss-06': 'nocode-bssoss-billing-auditor',
  'j-bssoss-07': 'nocode-bssoss-order-notifier',
  'j-bssoss-08': 'nocode-bssoss-billing-auditor',
  'j-bssoss-09': 'nocode-bssoss-order-notifier',
  'j-bssoss-10': 'nocode-bssoss-order-notifier',

  // B2B
  'j-b2b-01': 'nocode-b2b-contract-reviewer',
  'j-b2b-02': 'nocode-b2b-lead-triage',
  'j-b2b-03': 'nocode-b2b-contract-reviewer',
  'j-b2b-04': 'nocode-b2b-lead-triage',
  'j-b2b-05': 'nocode-b2b-sla-reporter',
  'j-b2b-06': 'nocode-b2b-contract-reviewer',
  'j-b2b-07': 'nocode-b2b-sla-reporter',
  'j-b2b-08': 'nocode-b2b-contract-reviewer',
  'j-b2b-09': 'nocode-b2b-lead-triage',
  'j-b2b-10': 'nocode-b2b-contract-reviewer',

  // SECURITY
  'j-sec-01': 'nocode-security-vulnerability-reporter',
  'j-sec-02': 'nocode-security-fraud-alerting',
  'j-sec-03': 'nocode-security-fraud-alerting',
  'j-sec-04': 'nocode-security-policy-auditor',
  'j-sec-05': 'nocode-security-fraud-alerting',
  'j-sec-06': 'nocode-security-policy-auditor',
  'j-sec-07': 'nocode-security-fraud-alerting',
  'j-sec-08': 'nocode-security-policy-auditor',
  'j-sec-09': 'nocode-security-vulnerability-reporter',
  'j-sec-10': 'nocode-security-vulnerability-reporter',

  // CLOUD_IT
  'j-cloud-01': 'nocode-cloudit-finops-advisor',
  'j-cloud-02': 'nocode-cloudit-capacity-planner',
  'j-cloud-03': 'nocode-cloudit-patch-coordinator',
  'j-cloud-04': 'nocode-cloudit-capacity-planner',
  'j-cloud-05': 'nocode-cloudit-patch-coordinator',
  'j-cloud-06': 'nocode-cloudit-capacity-planner',
  'j-cloud-07': 'nocode-cloudit-finops-advisor',
  'j-cloud-08': 'nocode-cloudit-patch-coordinator',
  'j-cloud-09': 'nocode-cloudit-finops-advisor',
  'j-cloud-10': 'nocode-cloudit-patch-coordinator',

  // PRODUCT
  'j-prod-01': 'nocode-product-launch-coordinator',
  'j-prod-02': 'nocode-product-pricing-analyst',
  'j-prod-03': 'nocode-product-lifecycle-auditor',
  'j-prod-04': 'nocode-product-launch-coordinator',
  'j-prod-05': 'nocode-product-pricing-analyst',
  'j-prod-06': 'nocode-product-launch-coordinator',
  'j-prod-07': 'nocode-product-pricing-analyst',
  'j-prod-08': 'nocode-product-launch-coordinator',
  'j-prod-09': 'nocode-product-pricing-analyst',
  'j-prod-10': 'nocode-product-lifecycle-auditor',

  // FINANCE
  'j-fin-01': 'nocode-finance-revassurance-analyst',
  'j-fin-02': 'nocode-finance-vendor-invoice-reviewer',
  'j-fin-03': 'nocode-finance-revassurance-analyst',
  'j-fin-04': 'nocode-finance-vendor-invoice-reviewer',
  'j-fin-05': 'nocode-finance-revassurance-analyst',
  'j-fin-06': 'nocode-finance-budget-notifier',
  'j-fin-07': 'nocode-finance-revassurance-analyst',
  'j-fin-08': 'nocode-finance-vendor-invoice-reviewer',
  'j-fin-09': 'nocode-finance-budget-notifier',
  'j-fin-10': 'nocode-finance-vendor-invoice-reviewer',

  // REGULATORY
  'j-reg-01': 'nocode-regulatory-lawful-audit',
  'j-reg-02': 'nocode-regulatory-lawful-audit',
  'j-reg-03': 'nocode-regulatory-lawful-audit',
  'j-reg-04': 'nocode-regulatory-esg-reporter',
  'j-reg-05': 'nocode-regulatory-numbering-auditor',
  'j-reg-06': 'nocode-regulatory-esg-reporter',
  'j-reg-07': 'nocode-regulatory-esg-reporter',
  'j-reg-08': 'nocode-regulatory-numbering-auditor',
  'j-reg-09': 'nocode-regulatory-lawful-audit',
  'j-reg-10': 'nocode-regulatory-numbering-auditor',

  // SALES_MARKETING
  'j-sales-01': 'nocode-sales-campaign-bot',
  'j-sales-02': 'nocode-sales-collateral-assistant',
  'j-sales-03': 'nocode-sales-campaign-bot',
  'j-sales-04': 'nocode-sales-commission-reviewer',
  'j-sales-05': 'nocode-sales-collateral-assistant',
  'j-sales-06': 'nocode-sales-campaign-bot',
  'j-sales-07': 'nocode-sales-collateral-assistant',
  'j-sales-08': 'nocode-sales-campaign-bot',
  'j-sales-09': 'nocode-sales-commission-reviewer',
  'j-sales-10': 'nocode-sales-commission-reviewer',

  // DATA_AI
  'j-data-01': 'nocode-dataai-pipeline-monitor',
  'j-data-02': 'nocode-dataai-governance-checker',
  'j-data-03': 'nocode-dataai-model-cataloguer',
  'j-data-04': 'nocode-dataai-model-cataloguer',
  'j-data-05': 'nocode-dataai-pipeline-monitor',
  'j-data-06': 'nocode-dataai-governance-checker',
  'j-data-07': 'nocode-dataai-governance-checker',
  'j-data-08': 'nocode-dataai-model-cataloguer',
  'j-data-09': 'nocode-dataai-pipeline-monitor',
  'j-data-10': 'nocode-dataai-model-cataloguer',

  // FIELD_OPS
  'j-field-01': 'nocode-fieldops-dispatch-coordinator',
  'j-field-02': 'nocode-fieldops-dispatch-coordinator',
  'j-field-03': 'nocode-fieldops-inventory-auditor',
  'j-field-04': 'nocode-fieldops-safety-reviewer',
  'j-field-05': 'nocode-fieldops-inventory-auditor',
  'j-field-06': 'nocode-fieldops-safety-reviewer',
  'j-field-07': 'nocode-fieldops-safety-reviewer',
  'j-field-08': 'nocode-fieldops-safety-reviewer',
  'j-field-09': 'nocode-fieldops-dispatch-coordinator',
  'j-field-10': 'nocode-fieldops-safety-reviewer',

  // WHOLESALE
  'j-ws-01': 'nocode-wholesale-interconnect-auditor',
  'j-ws-02': 'nocode-wholesale-contract-reviewer',
  'j-ws-03': 'nocode-wholesale-interconnect-auditor',
  'j-ws-04': 'nocode-wholesale-capacity-notifier',
  'j-ws-05': 'nocode-wholesale-interconnect-auditor',
  'j-ws-06': 'nocode-wholesale-interconnect-auditor',
  'j-ws-07': 'nocode-wholesale-capacity-notifier',
  'j-ws-08': 'nocode-wholesale-capacity-notifier',
  'j-ws-09': 'nocode-wholesale-contract-reviewer',
  'j-ws-10': 'nocode-wholesale-capacity-notifier',

  // HR_WORKFORCE
  'j-hr-01': 'nocode-hr-certification-tracker',
  'j-hr-02': 'nocode-hr-certification-tracker',
  'j-hr-03': 'nocode-hr-onboarding-assistant',
  'j-hr-04': 'nocode-hr-policy-advisor',
  'j-hr-05': 'nocode-hr-policy-advisor',
  'j-hr-06': 'nocode-hr-policy-advisor',
  'j-hr-07': 'nocode-hr-policy-advisor',
  'j-hr-08': 'nocode-hr-policy-advisor',
  'j-hr-09': 'nocode-hr-onboarding-assistant',
  'j-hr-10': 'nocode-hr-onboarding-assistant',

  // PARTNER_ECOSYSTEM
  'j-partner-01': 'nocode-partner-onboarding-reviewer',
  'j-partner-02': 'nocode-partner-settlement-reporter',
  'j-partner-03': 'nocode-partner-settlement-reporter',
  'j-partner-04': 'nocode-partner-onboarding-reviewer',
  'j-partner-05': 'nocode-partner-sla-tracker',
  'j-partner-06': 'nocode-partner-settlement-reporter',
  'j-partner-07': 'nocode-partner-onboarding-reviewer',
  'j-partner-08': 'nocode-partner-sla-tracker',
  'j-partner-09': 'nocode-partner-settlement-reporter',
  'j-partner-10': 'nocode-partner-sla-tracker'
};

const dirPath = path.resolve('src/data/directorates');
const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const filePath = path.join(dirPath, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Strip all agentInvolved lines from file to get a clean baseline
  content = content.replace(/,\s*agentInvolved:\s*'[^']+'/g, '');
  content = content.replace(/\s*agentInvolved:\s*'[^']+',?/g, '');

  for (const [journeyId, noCodeAgentId] of Object.entries(MAP)) {
    if (!content.includes(`id: '${journeyId}'`)) {
      continue;
    }

    const journeyStartIndex = content.indexOf(`id: '${journeyId}'`);
    let journeyEndIndex = content.indexOf(`id: 'j-`, journeyStartIndex + 10);
    if (journeyEndIndex === -1) {
      journeyEndIndex = content.indexOf(`agents: [`, journeyStartIndex);
    }
    if (journeyEndIndex === -1) {
      journeyEndIndex = content.length;
    }

    let journeyBlock = content.slice(journeyStartIndex, journeyEndIndex);

    // Extract step 2 agent if step 2 has an ADK agent or if primaryAgents has an ADK agent
    let adkAgentId = '';
    const primaryMatch = journeyBlock.match(/primaryAgents:\s*\[([^\]]*)\]/);
    if (primaryMatch) {
      const agents = primaryMatch[1].split(',').map(s => s.trim().replace(/'/g, '')).filter(Boolean);
      adkAgentId = agents.find(a => a.startsWith('adk-')) || '';
    }

    // Set step 1 agentInvolved: noCodeAgentId
    const step1Pos = journeyBlock.indexOf('stepNumber: 1,');
    if (step1Pos !== -1) {
      const tmfApiPos = journeyBlock.indexOf('tmfApi:', step1Pos);
      if (tmfApiPos !== -1) {
        const lineEnd = journeyBlock.indexOf('\n', tmfApiPos);
        const lineText = journeyBlock.slice(tmfApiPos, lineEnd);
        const needsComma = !lineText.trim().endsWith(',');
        journeyBlock =
          journeyBlock.slice(0, lineEnd) +
          (needsComma ? ',' : '') +
          `\n          agentInvolved: '${noCodeAgentId}'` +
          journeyBlock.slice(lineEnd);
      }
    }

    // Set step 2 agentInvolved: adkAgentId (if adkAgentId exists)
    if (adkAgentId) {
      const step2Pos = journeyBlock.indexOf('stepNumber: 2,');
      if (step2Pos !== -1) {
        const tmfApiPos2 = journeyBlock.indexOf('tmfApi:', step2Pos);
        if (tmfApiPos2 !== -1) {
          const lineEnd2 = journeyBlock.indexOf('\n', tmfApiPos2);
          const lineText2 = journeyBlock.slice(tmfApiPos2, lineEnd2);
          const needsComma2 = !lineText2.trim().endsWith(',');
          journeyBlock =
            journeyBlock.slice(0, lineEnd2) +
            (needsComma2 ? ',' : '') +
            `\n          agentInvolved: '${adkAgentId}'` +
            journeyBlock.slice(lineEnd2);
        }
      }
    }

    // Update primaryAgents array with [adkAgentId, noCodeAgentId]
    const newPrimaryList = [adkAgentId, noCodeAgentId].filter(Boolean).map(a => `'${a}'`).join(', ');
    const primaryRegex = /primaryAgents:\s*\[([^\]]*)\]/;
    if (journeyBlock.match(primaryRegex)) {
      journeyBlock = journeyBlock.replace(primaryRegex, `primaryAgents: [${newPrimaryList}]`);
    }

    content = content.slice(0, journeyStartIndex) + journeyBlock + content.slice(journeyEndIndex);
  }

  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Cleaned and processed ${file}`);
}
