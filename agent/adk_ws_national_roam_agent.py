from google.adk import Agent

def authorize_national_roaming_hss(msisdn: str, partner: str) -> dict:
    return {"msisdn": msisdn, "partner": partner, "status": "ROAMING_AUTHORIZED"}

agent = Agent(name="National_Roam_Agent", model="gemini-2.5-pro", tools=[authorize_national_roaming_hss])