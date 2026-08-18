from google.adk import Agent

def select_optimal_sip_trunk(destination_prefix: str) -> dict:
    return {"prefix": destination_prefix, "selected_carrier": "Telefonica Brazil", "rate_usd": 0.012, "status": "TRUNK_SELECTED"}

agent = Agent(name="LCR_Optimizer", model="gemini-2.5-pro", tools=[select_optimal_sip_trunk])