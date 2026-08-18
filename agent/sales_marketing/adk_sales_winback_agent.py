from google.adk import Agent

def generate_winback_offer(msisdn: str) -> dict:
    return {"msisdn": msisdn, "offer": "3YEAR_PRICE_LOCK_50USD", "status": "DELIVERED"}

agent = Agent(name="Winback_Agent", model="gemini-2.5-pro", tools=[generate_winback_offer])