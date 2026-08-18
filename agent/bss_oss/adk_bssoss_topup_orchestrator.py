from google.adk import Agent

def unthrottle_network_bearer(msisdn: str) -> dict:
    return {"msisdn": msisdn, "qci_level": 6, "status": "SPEEDS_RESTORED"}

agent = Agent(name="TopUp_Orchestrator", model="gemini-2.5-pro", tools=[unthrottle_network_bearer])