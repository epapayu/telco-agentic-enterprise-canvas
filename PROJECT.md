# Project: Telco Agentic Enterprise Canvas

## Architecture
- React 18 + Vite + TypeScript frontend architecture under `src/`
- 15 Telco Directorates, 60 Specialized Enterprise Divisions (4 per Directorate), 300 Process Journeys (20 per Directorate), 224 Agent Specifications (61 No-Code Gemini Enterprise, 163 High-Code Google ADK Python)
- `agent/` folder containing 163 deployable Google ADK Python agent source files (.py)
- `data/` folder containing multi-table CSV datasets (~50 rows x 10 cols)
- `scripts/` folder containing automated verification test runners (`verify-dashboard.ts` with 24 E2E checks, `test_edge_cases.ts` with 44 empirical tests)

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Directorate & Process Journey Expansion (R1) | 15 Directorates x 20 journeys = 300 journeys with explicit subOrganization divisions, TMF APIs (TMF620, TMF622, TMF638, TMF641, TMF642, TMF674, TMF688), eTOM L2/L3, ODA components, keyTaskAlignment | M1 | survey |
| 2 | Agent Specifications & ADK Python Fleets (R2) | 61 No-Code Gemini Enterprise prompt specs (whitelisted dataSources, mcpTools) & 163 High-Code ADK Python files (.py in agent/) | M2 | survey |
| 3 | CSV Datasets & Sample Payloads (R3) | Multi-table CSV datasets in data/ (~50x10) with foreign key alignment & embedded samplePayload JSON/CSV in PayloadViewer.tsx | M3 | survey |
| 4 | As-Is vs To-Be Comparisons & Business Impact Metrics (R4) | Side-by-side As-Is vs To-Be process comparisons & 4-card Business Impact metrics (MTTR, OPEX, Churn, CSAT) | M4 | survey |
| 5 | E2E & Edge Case Verification Suite Hardening (R5) | Update scripts/verify-dashboard.ts & scripts/test_edge_cases.ts, passing npx tsc -b, py_compile, and npm run build | M5 | survey |
| 6 | Division Expansion & Journey Mapping Alignment (Canvas Fix) | Rebrand to "Telco Agentic Enterprise Canvas" and ensure 100% of 300 journeys map cleanly across 4 specialized enterprise divisions per directorate (60 total divisions) | M6 | user_request |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Directorate & Process Journey Hardening (M1) | Ensure all 300 journeys in `src/data/directorates/*.ts` have explicit subOrganization keys and include TMF674 / TMF688 API annotations | None | DONE |
| 2 | Agent Specification & ADK Code Verification (M2) | Verify all 61 No-Code specs and 163 High-Code ADK Python source files (.py in agent/) compile and conform to schema | M1 | DONE |
| 3 | Multi-Table Datasets & Sample Payload Audit (M3) | Ensure CSV dataset generation (~50x10) and PayloadViewer sample payloads meet specifications | M1 | DONE |
| 4 | Process Comparison & ROI Telemetry Hardening (M4) | Verify explicit comparison specs and 4-card ROI metrics (MTTR, OPEX, Churn, CSAT) across all 300 journeys | M1 | DONE |
| 5 | E2E Verification & Edge Case Hardening (M5) | Run E2E checks, edge case tests, tsc -b, py_compile, and npm run build cleanly | M1, M2, M3, M4 | DONE |
| 6 | Division Mapping & Branding Alignment (M6) | Rebrand to "Telco Agentic Enterprise Canvas" and verify 60 enterprise divisions across 15 directorates | M1 - M5 | DONE |

## Interface Contracts
### Directorate Data ↔ UI Views
- `Directorate` interface: id, name, icon, color, description, subOrganizations, journeys, agents
- `OperatingProcessJourney` interface: id, title, subOrganization, etomL2, etomL3, odaComponent, keyTaskAlignment, steps, businessImpactMetrics, comparisonSpec, csvDataset, samplePayload
- `AgentSpec` interface: id, name, type ('no-code' | 'high-code'), directorateId, role, capabilities, promptTemplate/geminiPromptSpec, mcpTools, dataSources, adkPythonFile

## Code Layout
- `src/data/directorates/*.ts`: 15 directorate data files defining 300 operating process journeys mapped across 60 divisions
- `src/data/telcoData.ts`: Central dataset aggregator & registry
- `src/data/types.ts`: Core TypeScript interface definitions
- `src/utils/journeyProcessUtils.ts`: Comparison & process transformation generator
- `src/components/JourneyComparisonView.tsx`: As-Is vs To-Be side-by-side comparison view
- `agent/*.py`: 163 High-Code Google ADK Python agent source files
- `data/**/*.csv`: Multi-table CSV datasets per directorate
- `scripts/verify-dashboard.ts`: Automated E2E verification test suite
- `scripts/test_edge_cases.ts`: Empirical edge case test suites
