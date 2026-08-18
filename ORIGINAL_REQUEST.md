# Original User Request

## Initial Request — 2026-08-16T06:48:56Z

Expand the Telco Agent Factory repository by incorporating additional TM Forum eTOM L2/L3 operating process journeys across all 15 Telco Directorates and their sub-organizations. For every added process journey, create corresponding No-Code Gemini Enterprise App prompt specifications (with MCP tool bindings) and High-Code Google ADK Python source code files (`.py`), authentic multi-table CSV/JSON sample data payloads, TM Forum Open API bindings, As-Is vs To-Be process comparisons, and Business Impact telemetry.

Working directory: /usr/local/google/home/pangyun/Projects/telco-agent-factory
Integrity mode: development

## Requirements

### R1. TM Forum Process Journey Expansion across Sub-Organizations
Expand the operating process journeys across all 15 Telco Directorates and their sub-organizations in `src/data/directorates/*.ts`, ensuring every sub-organization has comprehensive, authentic TM Forum eTOM L2/L3 process journeys with explicit `subOrganization`, `tmfApi` standard codes (TMF620, TMF622, TMF638, TMF641, TMF642, TMF674, TMF688), `etomL2`, `etomL3`, `odaComponent`, and `keyTaskAlignment`.

### R2. Corresponding No-Code Gemini Specs & ADK Python Code Files
For all process journey steps and agents added across sub-organizations, provide complete No-Code Gemini Enterprise prompt specifications (with non-empty `mcpTools` array bindings and approved datasource policies) and deployable Google ADK Python source code files (`.py`) stored in the standalone `agent/` repository.

### R3. Journey Datasets, Multi-Table CSV Payloads & Sample Payloads
For every process journey, generate realistic, authentic multi-table CSV sample datasets (~50 rows x 10 cols) stored in `data/` and embedded `samplePayload` JSON/CSV objects for interactive inspection in `PayloadViewer.tsx`.

### R4. As-Is Typical vs. To-Be Agentic Transformation & ROI Telemetry
Include side-by-side As-Is Manual vs To-Be Agentic Process comparison specs (duration, human handoffs, friction vs agentic innovations) and 4-card Business Impact metrics (MTTR reduction %, OPEX savings $, Churn reduction %, CSAT uplift pts) for every journey.

### R5. Automated Verification & Edge Case Suite
Update `scripts/verify-dashboard.ts` (25 E2E checks) and `scripts/test_edge_cases.ts` (38 edge case test suites) to assert 100% TM Forum compliance, dataset existence on disk, ADK `.py` compilation via `python3 -m py_compile`, and successful Vite production build (`dist/`).

## Acceptance Criteria

### TM Forum Journeys & Sub-Organizations
- [ ] Process journeys across all 15 Telco Directorates explicitly map to sub-organization divisions and TM Forum Open APIs.
- [ ] Every sub-organization division contains clickable operating process journeys with step-by-step execution diagrams.

### Agent Fleets & Code Repositories
- [ ] No-Code agents contain complete Gemini Enterprise prompt specifications, approved datasources, and non-empty `mcpTools` array bindings.
- [ ] High-Code agents have deployable `.py` source files stored in `agent/` that compile cleanly via `py_compile`.

### Datasets & ROI Telemetry
- [ ] All process journeys contain multi-table CSV sample datasets in `data/` (~50 rows x 10 cols) and sample payload previews.
- [ ] All process journeys contain realistic Business Impact Metrics and As-Is vs To-Be transformation comparison cards.

### Automated Verification
- [ ] `npx tsc -b` compiles cleanly with 0 errors.
- [ ] `npx tsx scripts/verify-dashboard.ts` passes all 25 E2E verification checks.
- [ ] `npx tsx scripts/test_edge_cases.ts` passes all 38 empirical edge case tests.
- [ ] `npm run build` successfully builds the Vite production bundle in `dist/`.
