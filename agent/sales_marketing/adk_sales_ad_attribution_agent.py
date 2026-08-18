from google.adk import Agent

def calculate_blended_cac(campaign_id: str) -> dict:
    return {"campaign": campaign_id, "cac_usd": 62.50, "roas": 3.85, "status": "OPTIMIZED"}

agent = Agent(name="Ad_Attribution_Agent", model="gemini-2.5-pro", tools=[calculate_blended_cac])