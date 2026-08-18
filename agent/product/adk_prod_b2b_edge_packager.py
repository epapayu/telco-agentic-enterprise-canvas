from google.adk import Agent

def generate_b2b_cpq_quote(client_name: str, bundle_type: str) -> dict:
    return {"client": client_name, "mrc_usd": 1800.0, "status": "QUOTE_GENERATED"}

agent = Agent(name="Edge_AI_Packager", model="gemini-2.5-pro", tools=[generate_b2b_cpq_quote])