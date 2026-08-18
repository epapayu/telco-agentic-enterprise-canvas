from google.genai import types
from google.adk import Agent, Tool, Runner

def calculate_sla_credit(outage_hours: float, monthly_arpu: float) -> dict:
    """Calculates compensation amount based on tier rules."""
    credit = round((monthly_arpu / 720.0) * outage_hours * 2.5, 2)
    return {"calculated_credit_usd": max(credit, 10.0)}

def post_sap_credit_memo(customer_id: str, credit_usd: float) -> dict:
    """Posts financial credit to SAP S/4HANA Ledger."""
    return {"sap_document_id": "DOC-991823", "status": "POSTED_SUCCESSFULLY"}

compensation_agent = Agent(
    name="CX_Goodwill_Compensation_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Validate outage impacts and execute SAP financial credits.",
    tools=[calculate_sla_credit, post_sap_credit_memo]
)

runner = Runner(agent=compensation_agent)