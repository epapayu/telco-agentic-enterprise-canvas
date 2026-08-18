from google.adk import Agent

def calculate_darkfiber_sla_penalty(circuit_id: str, outage_min: int) -> dict:
    return {"circuit": circuit_id, "penalty_credit_usd": 3800.0, "status": "CLAIM_APPROVED"}

agent = Agent(name="DarkFiber_SLA_Agent", model="gemini-2.5-pro", tools=[calculate_darkfiber_sla_penalty])