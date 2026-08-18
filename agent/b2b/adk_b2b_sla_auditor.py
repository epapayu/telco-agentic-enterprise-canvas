from google.adk import Agent

def calculate_sla_penalty(downtime_min: int, mrc_usd: float) -> dict:
    return {"credit_usd": mrc_usd * 0.15, "status": "APPROVED"}

agent = Agent(name="SLA_Auditor", model="gemini-2.5-pro", tools=[calculate_sla_penalty])