from google.adk import Agent

def purchase_ecologi_offset(subscriber_id: str) -> dict:
    return {"subscriber": subscriber_id, "trees_planted": 1, "co2_offset_kg": 25.0, "status": "CERTIFICATE_ISSUED"}

agent = Agent(name="Green_Tariff_Agent", model="gemini-2.5-pro", tools=[purchase_ecologi_offset])