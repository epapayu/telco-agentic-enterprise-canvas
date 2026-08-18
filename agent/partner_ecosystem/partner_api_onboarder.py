from google.adk import Agent, Tool, Runner

def generate_camara_oauth_keys(dev_id: str) -> dict:
    return {"dev": dev_id, "client_id": f"client_{dev_id}", "quota": 10000, "status": "KEYS_ISSUED"}

onboarder_agent = Agent(
    name="CAMARA_API_Onboarder",
    model="gemini-2.5-pro",
    instruction="Onboard developers and issue GSMA CAMARA API keys.",
    tools=[generate_camara_oauth_keys]
)

runner = Runner(agent=onboarder_agent)