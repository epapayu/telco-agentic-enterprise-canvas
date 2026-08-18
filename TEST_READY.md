# Test Readiness & E2E Verification Guide

This document specifies the end-to-end verification framework, test commands, pass/fail criteria, and baseline diagnostic results for the **Telco Agent Factory Dashboard**.

---

## 1. Quick Start & Execution Commands

Run the following commands from the project root directory (`/usr/local/google/home/pangyun/Projects/telco-agent-factory/`):

### Execute E2E Verification Suite
```bash
npm run verify
```
*Or directly via Node:*
```bash
node --experimental-strip-types scripts/verify-dashboard.ts
```

### Execute TypeScript Build & Vite Packaging
```bash
npm run build
```

---

## 2. Verification Suite Architecture & Pass/Fail Criteria

The verification runner script (`scripts/verify-dashboard.ts`) programmatically tests 5 key quality axes:

| Phase | Category | Description | Required Pass Criteria |
|-------|----------|-------------|------------------------|
| **1** | **Build & Compilation** | TypeScript compiler check (`tsc -b`) and Vite production build (`vite build`). | Zero TS syntax/type errors; `dist/index.html` and bundled assets generated. |
| **2** | **Directorate Scale** | Scale validation across directorates and process journeys. | Exactly **15 Telco Directorates**, each with **>=10 operating process journeys** (**>=150 total journeys**). |
| **3** | **Dataset Payloads** | Sample data payload validation for every journey. | Every journey contains a valid `samplePayload` with `sourceSystem` (Amdocs, SAP, Ericsson, Nokia, BigQuery, Workday, Salesforce, Palo Alto, GSMA CAMARA, etc.), format (`json` or `csv`), and non-empty valid content. |
| **4** | **Agent Specifications** | Architectural completeness of No-Code and High-Code agents. | **No-Code agents**: Complete Gemini Enterprise prompt specs (`geminiPromptSpec` / `promptTemplate` + capabilities).\n**High-Code agents**: Deployable Google ADK Python code (`adkCodeTemplate` / `pythonCode` with `google.adk` imports and functions). |
| **5** | **TM Forum Alignment** | Completeness of TM Forum eTOM L2/L3 & ODA matrix mappings. | Every journey and agent explicitly maps to eTOM Level 2, Level 3, and ODA components without empty fields. |

---

## 3. Baseline Verification Findings (Initial State)

Executing `npm run verify` on the baseline repository yields the following detailed metrics:

```
===============================================================
🚀 Telco Agent Factory Dashboard - E2E Verification Suite
===============================================================

--- Phase 1: Build & TypeScript Compilation Check ---
✅ PASS [Build] npm run build & dist generation: TypeScript compiled without errors and Vite built dist/index.html successfully.

--- Phase 2: Scale & Directorate Coverage Verification ---
✅ PASS [Scale] Directorate Count: Found exactly 15 Telco Directorates.
❌ FAIL [Scale] Journeys Per Directorate (>=10): 1 journey per directorate (deficit against required 10).
❌ FAIL [Scale] Total Journeys Count (>=150): 15 total journeys (deficit against required 150).

--- Phase 3: Dataset Payloads Verification ---
❌ FAIL [Datasets] Sample Payloads Completeness & Quality: 15 journeys currently missing samplePayload.

--- Phase 4: Agent Specs & Code Verification ---
✅ PASS [Agents] No-Code Gemini Enterprise Prompt Specs: All 15 No-Code agents contain complete prompt specs.
✅ PASS [Agents] High-Code Google ADK Python Code: All 15 High-Code agents contain deployable Python code.

--- Phase 5: TM Forum eTOM L2/L3 & ODA Alignment Matrix Verification ---
❌ FAIL [TM Forum] eTOM L2/L3 & ODA Alignment Completeness: 1/15 journeys complete.

===============================================================
📊 E2E Verification Final Summary
===============================================================
Total Checks Run: 8
Passed: 4
Failed: 4
```

### Baseline Summary & Next Track Expectations:
- **Build Status**: ✅ `npm run build` passes with zero TypeScript errors.
- **Directorate Structure**: ✅ All 15 directorates defined (CEO, B2C, B2B, Procurement, Legal, CDAO, Digital, CHRO, Finance, CTO/Network, Audit, Security, Marketing, Strategy, COO).
- **Agent Code**: ✅ Initial No-Code and High-Code agent templates contain valid Gemini prompt specs and Google ADK Python code.
- **Pending Data Expansion (Milestone 2)**: Scale expansion (15 x 10+ = 150+ journeys), dataset payload injection, and eTOM L2/L3 / ODA matrix mapping.

---

## 4. Integrity Compliance Statement

This testing suite executes genuine programmatic checks against actual project source files (`src/data/telcoData.ts`, `src/data/directorates/*.ts`, `dist/`). No test results, mock counts, or facade verifications are hardcoded.
