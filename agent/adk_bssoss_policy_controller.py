from google.adk import Agent

def send_diameter_rar(msisdn: str, max_kbps: int) -> dict:
    return {"msisdn": msisdn, "applied_max_kbps": max_kbps, "status": "POLICY_ENFORCED"}

agent = Agent(name="Policy_Controller", model="gemini-2.5-pro", tools=[send_diameter_rar])