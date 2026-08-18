from google.adk import Agent

def issue_carrier_credit_adjustment(dispute_id: str, credit_usd: float) -> dict:
    return {"dispute": dispute_id, "credit_usd": credit_usd, "status": "CREDIT_APPROVED"}

agent = Agent(name="Dispute_Auditor", model="gemini-2.5-pro", tools=[issue_carrier_credit_adjustment])