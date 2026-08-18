from google.adk import Agent

def execute_network_capex_budget_allocation(region: str, requested_capex_usd: float, projected_yield_irr: float) -> dict:
    """Models multi-year 5G cell site, optical fiber, and cloud core CapEx investment envelopes against traffic yields."""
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

agent = Agent(
    name="Network_CapEx_Budget_Allocator",
    model="gemini-2.5-pro",
    tools=[execute_network_capex_budget_allocation]
)
