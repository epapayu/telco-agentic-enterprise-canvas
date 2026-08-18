from google.adk import Agent

def check_capex_budget_pool(requisition_amount_usd: float) -> dict:
    return {"requested": requisition_amount_usd, "budget_available": True, "status": "APPROVED"}

agent = Agent(name="CapEx_Approver", model="gemini-2.5-pro", tools=[check_capex_budget_pool])