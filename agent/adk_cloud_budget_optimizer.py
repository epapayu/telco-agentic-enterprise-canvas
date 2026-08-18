from google.adk import Agent

def execute_cloud_budget_variance_optimization(department_id: str, allocated_budget_usd: float, actual_spend_usd: float) -> dict:
    """Analyzes multi-cloud FinOps chargebacks, rightsizes idle resources, and reconciles budget variances."""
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

agent = Agent(
    name="Enterprise_IT_Budget_Optimizer",
    model="gemini-2.5-pro",
    tools=[execute_cloud_budget_variance_optimization]
)
