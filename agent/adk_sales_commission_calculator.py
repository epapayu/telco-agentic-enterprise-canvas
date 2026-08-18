from google.adk import Agent

def calculate_net_commission(dealer_id: str) -> dict:
    return {"dealer": dealer_id, "net_payout_usd": 98500.0, "status": "RECONCILED"}

agent = Agent(name="Commission_Calculator", model="gemini-2.5-pro", tools=[calculate_net_commission])