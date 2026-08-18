from google.adk import Agent

def execute_disney__partner_api_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Disney+ Partner API", "target_id": target_id}

agent = Agent(name="OTT_Partner_Bundle_Onboarding_Agent", model="gemini-2.5-pro", tools=[execute_disney__partner_api_action])