from google.adk import Agent

def query_partner_reversal_api(partner_name: str, tx_id: str) -> dict:
    return {"partner": partner_name, "reversal_token": "REV-99102", "status": "APPROVED"}

agent = Agent(name="Dispute_Settler", model="gemini-2.5-pro", tools=[query_partner_reversal_api])