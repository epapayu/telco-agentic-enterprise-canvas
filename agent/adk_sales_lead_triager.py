from google.adk import Agent

def execute_zoominfo_api_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "ZoomInfo API", "target_id": target_id}

agent = Agent(name="B2B_Enterprise_Lead_Triage_Agent", model="gemini-2.5-pro", tools=[execute_zoominfo_api_action])