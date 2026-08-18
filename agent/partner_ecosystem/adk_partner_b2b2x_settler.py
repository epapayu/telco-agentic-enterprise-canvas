from google.adk import Agent

def parse_b2b2x_contract_splits(total_collected_usd: float) -> dict:
    return {"telco_share": total_collected_usd * 0.40, "drone_share": total_collected_usd * 0.35, "status": "VOUCHERS_GENERATED"}

agent = Agent(name="B2B2X_Settler", model="gemini-2.5-pro", tools=[parse_b2b2x_contract_splits])